/* 독일어 문법 티처 · AI 티처 — 로직 (IIFE: 기존 단어장 스크립트와 격리) */
(function () {
  'use strict';
  var TOPICS = window.G_TOPICS || [];
  var SECTIONS = window.G_SECTIONS || [];
  var QUIZ = window.G_QUIZ || [];
  var SHEETS = window.G_SHEETS || [];
  var QA = window.G_QA || [];

  var PROG_KEY = 'de_grammar_progress_v1';
  var WRONG_KEY = 'de_grammar_wrong_v1';
  var CHAT_KEY = 'de_grammar_chat_v1';
  var KEY_KEY = 'de_grammar_gemini_key_v1';
  var MODEL_KEY = 'de_grammar_gemini_model_v1';
  var SURFACE_KEY = 'de_gemini_surface_v1';
  var PROVIDER_KEY = 'de_ai_provider_v1';
  var GROQ_KEY = 'de_groq_api_key';
  var GROQ_MODEL_KEY = 'de_groq_model_v1';
  var DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite';
  var GEMINI_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.5-flash', 'gemini-3.8-flash', 'gemini-flash-latest'];
  var GEMINI_MODEL_INFO = {
    'gemini-3.5-flash-lite': { desc: '기본 · 초고속', long: '가장 빠르고 가벼운 기본 모델. 일상 질문·회화 연습에 기본 추천합니다.' },
    'gemini-3.5-flash': { desc: '고성능 · 빠른 응답', long: '빠른 응답과 품질의 균형. 문법 설명·작문 첨삭에 뛰어납니다.' },
    'gemini-3.8-flash': { desc: '최신 고성능 · 정밀 문법/작문', long: '최신 고성능 모델. 복잡한 문법 설명·긴 작문 첨삭에 강합니다.' },
    'gemini-flash-latest': { desc: '최신 Flash 별칭', long: 'Google이 지정한 최신 Flash 모델을 자동으로 따라가는 별칭입니다.' }
  };
  var FALLBACK_FAST = ['gemini-3.5-flash-lite', 'gemini-3.5-flash'];
  var GROQ_DEFAULT_MODEL = 'qwen/qwen3.8-27b';
  var GROQ_VISION_FALLBACK = 'qwen/qwen3.8-27b';
  var GROQ_MODELS = ['qwen/qwen3.8-27b', 'openai/gpt-oss-120b'];
  var GROQ_MODEL_INFO = {
    'qwen/qwen3.8-27b': { desc: '추천 · 사진/스크린샷 첨부 지원 · 초고속', short: 'qwen3.8-27b', vision: true },
    'openai/gpt-oss-120b': { desc: '고성능 텍스트 전용', short: 'gpt-oss-120b', vision: false }
  };
  function fallbackOrder(primary) {
    if (GEMINI_MODELS.indexOf(primary) < 0) primary = DEFAULT_GEMINI_MODEL;
    var out = [primary];
    GEMINI_MODELS.forEach(function (m) { if (out.indexOf(m) < 0) out.push(m); });
    return out;
  }
  function fallbackChainText(primary) {
    var rest = fallbackOrder(primary).slice(1);
    return rest.length ? rest.join(' → ') : '없음';
  }

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function loadJSON(k, def) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v === null ? def : v; } catch (e) { return def; } }
  function saveJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ---------- Speech (de-DE) ---------- */
  var deVoice = null;
  function pickVoice() {
    try {
      var vs = window.speechSynthesis.getVoices() || [];
      deVoice = vs.filter(function (v) { return /^de[-_]DE/i.test(v.lang); })[0] || vs.filter(function (v) { return /^de/i.test(v.lang); })[0] || null;
    } catch (e) {}
  }
  if ('speechSynthesis' in window) { pickVoice(); window.speechSynthesis.onvoiceschanged = pickVoice; }
  function gSpeak(text) {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text));
      u.lang = 'de-DE'; u.rate = 0.9;
      if (deVoice) u.voice = deVoice;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* ---------- Top-level app switching (단어장 / 문법 티처) ---------- */
  var currentApp = 'vocab';
  function switchApp(app) {
    currentApp = app;
    var vocab = $('vocabApp'), gram = $('grammarApp');
    if (vocab) vocab.classList.toggle('hidden', app !== 'vocab');
    if (gram) gram.classList.toggle('hidden', app !== 'grammar');
    var gp = $('globalProgress'), grp = $('grammarProgress');
    if (gp) gp.style.display = app === 'vocab' ? '' : 'none';
    if (grp) grp.style.display = 'none';
    var tabs = document.querySelectorAll('#appTabs .app-tab');
    for (var i = 0; i < tabs.length; i++) tabs[i].classList.toggle('active', tabs[i].getAttribute('data-app') === app);
    if (app === 'grammar') { updateProgressPill(); fitChatInput(); }
    window.scrollTo(0, 0);
  }

  /* ---------- Grammar state ---------- */
  var progress = loadJSON(PROG_KEY, { completed: {} });
  if (!progress.completed) progress.completed = {};
  var wrongSet = loadJSON(WRONG_KEY, {});
  var state = { learnSec: 'all', learnSearch: '', openTopic: null, qaCat: 'all', qaSearch: '', qaOpen: {}, quizSec: 'all', quizType: 'all', sheetCat: 'all' };

  function updateProgressPill() {
    var n = TOPICS.filter(function (t) { return progress.completed[t.id]; }).length;
    var el = $('grammarProgress');
    if (el) el.textContent = '학습 ' + n + ' / ' + TOPICS.length;
  }
  function saveProgress() { saveJSON(PROG_KEY, progress); updateProgressPill(); }
  function wrongCount() { return QUIZ.filter(function (q) { return wrongSet[q.id]; }).length; }

  function secCode(sec) { var s = SECTIONS.filter(function (x) { return x.sec === sec; })[0]; return s ? s.code : ('SECTION 0' + sec); }
  function secTitle(sec) { var s = SECTIONS.filter(function (x) { return x.sec === sec; })[0]; return s ? s.title : ''; }

  /* =========================================================
     개념 학습
  ========================================================= */
  function renderLearnTabs() {
    var el = $('gLearnSecTabs');
    var html = '<button class="range-tab ' + (state.learnSec === 'all' ? 'active' : '') + '" data-sec="all">ALL</button>';
    SECTIONS.forEach(function (s) {
      html += '<button class="range-tab ' + (state.learnSec === s.sec ? 'active' : '') + '" data-sec="' + s.sec + '">' + s.code + '</button>';
    });
    el.innerHTML = html;
    var bs = el.querySelectorAll('button');
    for (var i = 0; i < bs.length; i++) bs[i].onclick = function () {
      state.learnSec = this.getAttribute('data-sec') === 'all' ? 'all' : Number(this.getAttribute('data-sec'));
      state.openTopic = null;
      renderLearnTabs(); renderLearnBody();
    };
  }

  function topicMatches(t, q) {
    if (!q) return true;
    var hay = [t.title, t.sub, (t.keywords || []).join(' '), secCode(t.sec)].join(' ').toLowerCase();
    if (hay.indexOf(q) >= 0) return true;
    for (var i = 0; i < (t.concept || []).length; i++) {
      var c = t.concept[i];
      var s = (c.x || '') + ' ' + (c.items || []).join(' ') + ' ' + (c.rows || []).map(function (r) { return r.join(' '); }).join(' ') + ' ' + (c.note || '');
      if (s.toLowerCase().indexOf(q) >= 0) return true;
    }
    for (var j = 0; j < (t.examples || []).length; j++) {
      if ((t.examples[j].de + ' ' + t.examples[j].ko).toLowerCase().indexOf(q) >= 0) return true;
    }
    for (var k = 0; k < (t.tips || []).length; k++) {
      if ((t.tips[k].t + ' ' + t.tips[k].d).toLowerCase().indexOf(q) >= 0) return true;
    }
    return false;
  }

  function renderLearnBody() {
    var body = $('gLearnBody');
    if (state.openTopic) { renderTopicDetail(state.openTopic); return; }
    var q = (state.learnSearch || '').trim().toLowerCase();
    var list = TOPICS.filter(function (t) {
      if (!q && state.learnSec !== 'all' && t.sec !== state.learnSec) return false;
      return topicMatches(t, q);
    });
    if (!list.length) { body.innerHTML = '<div class="g-empty">검색 결과가 없습니다.</div>'; return; }
    var html = '';
    if (q) html += '<div class="g-sub">"' + esc(state.learnSearch.trim()) + '" 검색 결과 ' + list.length + '개 주제</div>';
    html += '<div class="g-topic-grid">';
    list.forEach(function (t) {
      var done = !!progress.completed[t.id];
      html += '<div class="g-topic-card ' + (done ? 'done' : '') + '" data-topic="' + t.id + '">' +
        '<div class="g-topic-top"><span class="g-sec-tag">' + secCode(t.sec) + '</span>' +
        '<span class="g-badge ' + (done ? 'ok' : '') + '">' + (done ? '학습 완료' : '미완료') + '</span></div>' +
        '<div class="g-topic-title">' + esc(t.title) + '</div>' +
        '<div class="g-topic-sub">' + esc(t.sub) + '</div></div>';
    });
    html += '</div>';
    body.innerHTML = html;
    var cards = body.querySelectorAll('.g-topic-card');
    for (var i = 0; i < cards.length; i++) cards[i].onclick = function () { state.openTopic = this.getAttribute('data-topic'); renderLearnBody(); window.scrollTo(0, 0); };
  }

  function renderBlock(c) {
    if (c.t === 'p') return '<p class="g-p">' + c.x + '</p>';
    if (c.t === 'h') return '<div class="g-h">' + esc(c.x) + '</div>';
    if (c.t === 'ul') return '<ul class="g-ul">' + c.items.map(function (it) { return '<li>' + it + '</li>'; }).join('') + '</ul>';
    if (c.t === 'formula') return '<div class="g-formula"><span class="lbl">' + esc(c.label || 'FORMULA') + '</span><span class="txt">' + esc(c.x) + '</span></div>';
    if (c.t === 'note') return '<div class="g-note">' + c.x + '</div>';
    if (c.t === 'table') {
      var h = '<div class="table-wrap"><table class="g-table"><thead><tr>' + c.head.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>';
      c.rows.forEach(function (r) { h += '<tr>' + r.map(function (x) { return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; });
      h += '</tbody></table></div>';
      if (c.note) h += '<div class="g-note" style="margin-top:6px">' + c.note + '</div>';
      return h;
    }
    return '';
  }

  function renderTopicDetail(id) {
    var t = TOPICS.filter(function (x) { return x.id === id; })[0];
    if (!t) { state.openTopic = null; renderLearnBody(); return; }
    var done = !!progress.completed[t.id];
    var body = $('gLearnBody');
    var html = '<div class="g-backrow"><button class="g-btn" id="gTopicBack">목록</button><div><div class="g-sec-tag">' + secCode(t.sec) + ' · ' + esc(secTitle(t.sec)) + '</div><div class="g-big-title">' + esc(t.title) + '</div></div></div>';
    html += '<div class="g-card g-concept">';
    html += '<div class="g-sub" style="margin-bottom:2px">' + esc(t.sub) + '</div>';
    (t.concept || []).forEach(function (c) { html += renderBlock(c); });
    html += '</div>';
    html += '<div class="g-section-h">예문 · 발음 듣기</div><div class="g-examples">';
    (t.examples || []).forEach(function (ex, i) {
      html += '<div class="g-example"><div><div class="de">' + esc(ex.de) + '</div><div class="ko">' + esc(ex.ko) + '</div></div><button class="speak-btn" data-speak="' + i + '">발음</button></div>';
    });
    html += '</div>';
    html += '<div class="g-section-h">티처 팁 — 한국인이 자주 틀리는 포인트</div><div class="g-tips">';
    (t.tips || []).forEach(function (tp) { html += '<div class="g-tip"><div class="t">' + esc(tp.t) + '</div><div class="d">' + esc(tp.d) + '</div></div>'; });
    html += '</div>';
    html += '<div class="g-footbar">' +
      '<button class="g-btn ' + (done ? 'okbtn' : 'pri') + '" id="gDoneBtn">' + (done ? '학습 완료됨 — 해제' : '학습 완료 체크') + '</button>' +
      '<button class="g-btn" id="gToQuizBtn">이 섹션 퀴즈 풀기</button>' +
      '<button class="g-btn" id="gPrevTopic">이전 주제</button><button class="g-btn" id="gNextTopic">다음 주제</button></div>';
    body.innerHTML = html;

    $('gTopicBack').onclick = function () { state.openTopic = null; renderLearnBody(); };
    var sbs = body.querySelectorAll('[data-speak]');
    for (var i = 0; i < sbs.length; i++) sbs[i].onclick = function () { gSpeak(t.examples[Number(this.getAttribute('data-speak'))].de); };
    $('gDoneBtn').onclick = function () {
      if (progress.completed[t.id]) delete progress.completed[t.id]; else progress.completed[t.id] = true;
      saveProgress(); renderTopicDetail(t.id);
    };
    $('gToQuizBtn').onclick = function () { state.quizSec = t.sec; state.quizType = 'all'; showGView('quiz'); startQuiz(); };
    var idx = TOPICS.indexOf(t);
    $('gPrevTopic').onclick = function () { if (idx > 0) { state.openTopic = TOPICS[idx - 1].id; renderTopicDetail(TOPICS[idx - 1].id); window.scrollTo(0, 0); } };
    $('gNextTopic').onclick = function () { if (idx < TOPICS.length - 1) { state.openTopic = TOPICS[idx + 1].id; renderTopicDetail(TOPICS[idx + 1].id); window.scrollTo(0, 0); } };
  }

  function initLearn() {
    $('gViewLearn').innerHTML =
      '<div class="g-title">개념 학습</div>' +
      '<div class="g-sub">듀오링고 한국어→독일어 코스 SECTION 01~08 진도에 맞춘 ' + TOPICS.length + '개 문법 주제 · 원리와 예외, 예문 발음, 티처 팁</div>' +
      '<div class="g-toolbar"><input type="text" id="gLearnSearch" class="search-input" placeholder="문법 주제·예문·키워드 검색 (예: 분리동사, weil, 여격)"></div>' +
      '<div class="range-tabs" id="gLearnSecTabs"></div><div id="gLearnBody"></div>';
    $('gLearnSearch').addEventListener('input', function (e) { state.learnSearch = e.target.value; state.openTopic = null; renderLearnBody(); });
    renderLearnTabs();
    renderLearnBody();
  }

  /* =========================================================
     티처 Q&A
  ========================================================= */
  function initQa() {
    var cats = [];
    QA.forEach(function (q) { if (cats.indexOf(q.cat) < 0) cats.push(q.cat); });
    $('gViewQa').innerHTML =
      '<div class="g-title">티처 Q&A</div>' +
      '<div class="g-sub">듀오링고 학습 중 실제로 헷갈리는 질문 ' + QA.length + '개 — 왜 그런지 원리부터 설명합니다</div>' +
      '<div class="g-toolbar"><input type="text" id="gQaSearch" class="search-input" placeholder="궁금한 것을 검색 (예: Pizza, einen, ihr, weil, sein)"></div>' +
      '<div class="range-tabs" id="gQaCats"></div><div id="gQaList"></div>';
    $('gQaSearch').addEventListener('input', function (e) { state.qaSearch = e.target.value; renderQa(); });
    renderQaCats();
    renderQa();
  }
  function renderQaCats() {
    var cats = ['all']; QA.forEach(function (q) { if (cats.indexOf(q.cat) < 0) cats.push(q.cat); });
    var el = $('gQaCats');
    el.innerHTML = cats.map(function (c) { return '<button class="range-tab ' + (state.qaCat === c ? 'active' : '') + '" data-cat="' + esc(c) + '">' + (c === 'all' ? 'ALL' : esc(c)) + '</button>'; }).join('');
    var bs = el.querySelectorAll('button');
    for (var i = 0; i < bs.length; i++) bs[i].onclick = function () { state.qaCat = this.getAttribute('data-cat'); renderQaCats(); renderQa(); };
  }
  function renderQa() {
    var q = (state.qaSearch || '').trim().toLowerCase();
    var list = QA.filter(function (item) {
      if (!q && state.qaCat !== 'all' && item.cat !== state.qaCat) return false;
      if (!q) return true;
      return (item.q + ' ' + item.a + ' ' + (item.keywords || []).join(' ') + ' ' + item.cat).toLowerCase().indexOf(q) >= 0;
    });
    var box = $('gQaList');
    if (!list.length) { box.innerHTML = '<div class="g-empty">검색 결과가 없습니다.</div>'; return; }
    box.innerHTML = (q ? '<div class="g-sub">"' + esc(state.qaSearch.trim()) + '" 검색 결과 ' + list.length + '개</div>' : '') + list.map(function (item) {
      var open = q ? true : !!state.qaOpen[item.id];
      return '<div class="g-qa-item"><button class="g-qa-q" data-id="' + item.id + '"><span>' + esc(item.q) + '</span><span class="cat">' + esc(item.cat) + '</span></button>' +
        '<div class="g-qa-a ' + (open ? '' : 'hidden') + '" data-ans="' + item.id + '">' + item.a + '</div></div>';
    }).join('');
    var qs = box.querySelectorAll('.g-qa-q');
    for (var i = 0; i < qs.length; i++) qs[i].onclick = function () {
      var id = this.getAttribute('data-id');
      state.qaOpen[id] = !state.qaOpen[id];
      var ans = box.querySelector('[data-ans="' + id + '"]');
      if (ans) ans.classList.toggle('hidden', !state.qaOpen[id]);
    };
  }

  /* =========================================================
     문법 퀴즈
  ========================================================= */
  var qs = { deck: [], idx: 0, score: 0, answered: false, result: null, wrongRound: [], input: '', pool: [], placed: [], locked: false };

  function initQuiz() {
    $('gViewQuiz').innerHTML =
      '<div class="g-title">문법 퀴즈</div>' +
      '<div class="g-sub">빈칸 채우기 · 어순 배열 · 4지선다 · 섹션별 또는 오답노트로 다시 풀기 · 즉시 해설</div>' +
      '<div class="range-tabs" id="gQuizSecTabs"></div>' +
      '<div class="g-toolbar" id="gQuizTypeChips"></div><div id="gQuizBody"></div>';
    renderQuizTabs();
    startQuiz();
    document.addEventListener('keydown', function (e) {
      if (currentApp !== 'grammar' || currentView !== 'quiz') return;
      if (e.key !== 'Enter') return;
      var t = e.target;
      if (qs.answered && !qs.locked) { e.preventDefault(); nextQuestion(); }
    });
  }
  function renderQuizTabs() {
    var el = $('gQuizSecTabs');
    var html = '<button class="range-tab ' + (state.quizSec === 'all' ? 'active' : '') + '" data-qsec="all">ALL</button>';
    SECTIONS.forEach(function (s) { html += '<button class="range-tab ' + (state.quizSec === s.sec ? 'active' : '') + '" data-qsec="' + s.sec + '">' + s.code + '</button>'; });
    html += '<button class="range-tab ' + (state.quizSec === 'wrong' ? 'active' : '') + '" data-qsec="wrong">오답노트 (' + wrongCount() + ')</button>';
    el.innerHTML = html;
    var bs = el.querySelectorAll('button');
    for (var i = 0; i < bs.length; i++) bs[i].onclick = function () {
      var v = this.getAttribute('data-qsec');
      state.quizSec = v === 'all' || v === 'wrong' ? v : Number(v);
      renderQuizTabs(); startQuiz();
    };
    var types = [['all', '전체 유형'], ['blank', '빈칸 채우기'], ['order', '어순 배열'], ['choice', '4지선다']];
    var tc = $('gQuizTypeChips');
    tc.innerHTML = types.map(function (x) { return '<button class="g-btn ' + (state.quizType === x[0] ? 'pri' : '') + '" data-qtype="' + x[0] + '">' + x[1] + '</button>'; }).join('');
    var tb = tc.querySelectorAll('button');
    for (var j = 0; j < tb.length; j++) tb[j].onclick = function () { state.quizType = this.getAttribute('data-qtype'); renderQuizTabs(); startQuiz(); };
  }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function startQuiz(customDeck) {
    var deck;
    if (customDeck) deck = customDeck.slice();
    else {
      deck = QUIZ.filter(function (q) {
        if (state.quizSec === 'wrong') { if (!wrongSet[q.id]) return false; }
        else if (state.quizSec !== 'all' && q.sec !== state.quizSec) return false;
        if (state.quizType !== 'all' && q.type !== state.quizType) return false;
        return true;
      });
      deck = shuffle(deck.slice());
      if (state.quizSec !== 'wrong' && deck.length > 12) deck = deck.slice(0, 12);
      if (state.quizSec === 'wrong' && deck.length > 15) deck = deck.slice(0, 15);
    }
    qs = { deck: deck, idx: 0, score: 0, answered: false, result: null, wrongRound: [], input: '', pool: [], placed: [], locked: false };
    renderQuiz();
  }

  function qTypeName(t) { return t === 'blank' ? '빈칸 채우기' : t === 'order' ? '어순 배열' : '4지선다'; }
  function normAns(s) {
    return String(s).trim().toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/[.!?,。]+$/g, '').replace(/\s+/g, ' ');
  }
  function blankAnswerText(q) { return q.answers[0]; }
  function fullSentence(q) { return q.prompt.replace('___', q.answers[0]); }

  function recordResult(q, correct) {
    if (correct) { delete wrongSet[q.id]; }
    else { wrongSet[q.id] = true; qs.wrongRound.push(q.id); }
    saveJSON(WRONG_KEY, wrongSet);
    if (wrongSet[q.id] !== undefined) renderQuizTabs();
  }

  function renderQuiz() {
    var body = $('gQuizBody');
    if (!qs.deck.length) {
      var msg = state.quizSec === 'wrong' ? '오답노트가 비어 있습니다. 틀린 문제가 생기면 여기에 모입니다.' : '이 조건에 해당하는 문제가 없습니다.';
      body.innerHTML = '<div class="g-quiz-box"><div class="g-empty">' + msg + '</div></div>';
      return;
    }
    if (qs.idx >= qs.deck.length) { renderQuizSummary(); return; }
    var q = qs.deck[qs.idx];
    var head = '<div class="g-quiz-meta"><span>문제 ' + (qs.idx + 1) + ' / ' + qs.deck.length + '</span><span>점수 ' + qs.score + ' · ' + secCode(q.sec) + '</span></div>' +
      '<span class="g-qtype">' + qTypeName(q.type) + '</span>';
    var inner = '';
    if (q.type === 'blank') {
      var parts = esc(q.prompt).split('___');
      var inp = '<input id="gBlankInput" class="g-blank-input ' + (qs.answered ? (qs.result.correct ? 'ok' : 'bad') : '') + '" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="입력" value="' + esc(qs.input) + '" ' + (qs.answered ? 'disabled' : '') + '>';
      inner = '<div class="g-qprompt">' + parts[0] + inp + (parts[1] || '') + '</div>' + (q.hint ? '<div class="g-qhint">힌트: ' + esc(q.hint) + '</div>' : '');
    } else if (q.type === 'order') {
      inner = '<div class="g-qprompt" style="font-size:15px">다음 뜻이 되도록 단어 칩을 순서대로 배열하세요</div><div class="g-qhint">뜻: ' + esc(q.prompt) + '</div>' +
        '<div class="g-order-slot" id="gOrderSlot">' + qs.placed.map(function (ti) { return '<button class="g-chip placed" data-placed="' + ti + '" ' + (qs.answered ? 'disabled' : '') + '>' + esc(q.tokens[ti]) + '</button>'; }).join('') + '</div>' +
        '<div class="g-order-pool" id="gOrderPool">' + qs.pool.map(function (ti) { return '<button class="g-chip" data-pool="' + ti + '" ' + (qs.answered ? 'disabled' : '') + '>' + esc(q.tokens[ti]) + '</button>'; }).join('') + '</div>';
    } else {
      inner = '<div class="g-qprompt">' + esc(q.prompt) + '</div><div class="g-opts" id="gOpts">' +
        q.options.map(function (o, i) {
          var cls = 'g-opt';
          if (qs.answered) {
            if (i === q.answer) cls += ' correct';
            else if (qs.result.chosen === i) cls += ' wrong';
          }
          return '<button class="' + cls + '" data-opt="' + i + '" ' + (qs.answered ? 'disabled' : '') + '>' + esc(o) + '</button>';
        }).join('') + '</div>';
    }
    var actions = '';
    if (!qs.answered) {
      if (q.type === 'order') actions = '<div class="g-quiz-actions"><button class="g-btn pri" id="gCheckBtn">확인</button><button class="g-btn" id="gResetOrder">처음부터</button></div>';
      else if (q.type === 'blank') actions = '<div class="g-quiz-actions"><button class="g-btn pri" id="gCheckBtn">확인</button></div>';
    } else {
      var fb = '<div class="g-feedback ' + (qs.result.correct ? 'ok' : 'bad') + '">' +
        '<div class="ans">' + (qs.result.correct ? '정답' : '오답 — 정답: ' + esc(qs.result.correctText)) + '</div>' +
        '<div class="exp">' + esc(q.explain) + '</div>' +
        (q.type !== 'choice' ? '<div style="margin-top:8px"><button class="speak-btn" id="gQuizSpeak">정답 문장 발음</button></div>' : '') + '</div>';
      actions = fb + '<div class="g-quiz-actions"><button class="g-btn pri" id="gNextBtn">' + (qs.idx + 1 >= qs.deck.length ? '결과 보기' : '다음 문제') + '</button></div>';
    }
    body.innerHTML = '<div class="g-quiz-box">' + head + inner + actions + '</div>';

    // wire
    if (q.type === 'blank' && !qs.answered) {
      var bi = $('gBlankInput');
      bi.oninput = function () { qs.input = this.value; };
      bi.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); checkQuiz(); } };
      setTimeout(function () { try { bi.focus(); } catch (e) {} }, 30);
    }
    if (q.type === 'order' && !qs.answered) {
      var pool = body.querySelectorAll('[data-pool]');
      for (var i = 0; i < pool.length; i++) pool[i].onclick = function () {
        var ti = Number(this.getAttribute('data-pool'));
        qs.pool = qs.pool.filter(function (x) { return x !== ti; });
        qs.placed.push(ti); renderQuiz();
      };
      var placed = body.querySelectorAll('[data-placed]');
      for (var j = 0; j < placed.length; j++) placed[j].onclick = function () {
        var ti2 = Number(this.getAttribute('data-placed'));
        var pos = qs.placed.indexOf(ti2); if (pos >= 0) qs.placed.splice(pos, 1);
        qs.pool.push(ti2); renderQuiz();
      };
      $('gResetOrder').onclick = function () { qs.pool = shuffle(q.tokens.map(function (_, k) { return k; })); qs.placed = []; renderQuiz(); };
      $('gCheckBtn').onclick = checkQuiz;
    }
    if (q.type === 'choice' && !qs.answered) {
      var opts = body.querySelectorAll('[data-opt]');
      for (var k = 0; k < opts.length; k++) opts[k].onclick = function () { answerChoice(Number(this.getAttribute('data-opt'))); };
    }
    if (q.type === 'blank' && !qs.answered) { $('gCheckBtn').onclick = checkQuiz; }
    if (qs.answered) {
      $('gNextBtn').onclick = nextQuestion;
      if ($('gQuizSpeak')) $('gQuizSpeak').onclick = function () { gSpeak(q.type === 'order' ? q.tokens.join(' ') : (q.type === 'blank' ? fullSentence(q) : q.prompt)); };
    }
  }

  function answerChoice(i) {
    var q = qs.deck[qs.idx];
    var correct = i === q.answer;
    qs.result = { correct: correct, chosen: i, correctText: q.options[q.answer] };
    if (correct) qs.score++;
    recordResult(q, correct);
    qs.answered = true;
    renderQuiz();
  }
  function checkQuiz() {
    if (qs.answered) return;
    var q = qs.deck[qs.idx];
    var correct = false, correctText = '';
    if (q.type === 'blank') {
      var val = qs.input;
      correct = q.answers.some(function (a) { return normAns(a) === normAns(val); });
      correctText = q.answers[0];
    } else if (q.type === 'order') {
      var built = qs.placed.map(function (i) { return q.tokens[i]; }).join(' ');
      correct = built === q.tokens.join(' ');
      correctText = q.tokens.join(' ');
    }
    qs.result = { correct: correct, correctText: correctText };
    if (correct) qs.score++;
    recordResult(q, correct);
    qs.answered = true;
    renderQuiz();
  }
  function nextQuestion() { qs.idx++; qs.answered = false; qs.result = null; qs.input = ''; initOrderForCurrent(); renderQuiz(); }
  function initOrderForCurrent() {
    var q = qs.deck[qs.idx];
    if (q && q.type === 'order') { qs.pool = shuffle(q.tokens.map(function (_, k) { return k; })); qs.placed = []; }
  }
  var _origRenderQuiz = renderQuiz;
  renderQuiz = function () {
    var q = qs.deck[qs.idx];
    if (q && q.type === 'order' && !qs.answered && qs.pool.length === 0 && qs.placed.length === 0) initOrderForCurrent();
    _origRenderQuiz();
  };

  function renderQuizSummary() {
    var total = qs.deck.length;
    var pct = Math.round((qs.score / total) * 100);
    var html = '<div class="g-quiz-box"><div class="g-quiz-meta"><span>퀴즈 완료</span><span>' + secCode(qs.deck[0].sec) + '</span></div>' +
      '<div class="g-qprompt" style="font-size:22px">' + qs.score + ' / ' + total + ' 정답 (' + pct + '%)</div>';
    if (qs.wrongRound.length) {
      html += '<div class="g-sub">틀린 문제 ' + qs.wrongRound.length + '개 — 오답노트에 저장했습니다</div><div class="g-result-list">';
      qs.wrongRound.forEach(function (id) {
        var q = QUIZ.filter(function (x) { return x.id === id; })[0]; if (!q) return;
        var ans = q.type === 'choice' ? q.options[q.answer] : q.type === 'order' ? q.tokens.join(' ') : q.answers[0];
        html += '<div class="g-result-row"><b>' + esc(q.type === 'order' ? q.prompt : q.prompt.replace('___', '___')) + '</b><br>정답: ' + esc(ans) + '</div>';
      });
      html += '</div>';
    } else html += '<div class="g-sub">전부 맞혔습니다!</div>';
    html += '<div class="g-quiz-actions"><button class="g-btn pri" id="gRetryAll">다시 풀기</button>' +
      (qs.wrongRound.length ? '<button class="g-btn" id="gRetryWrong">틀린 문제만 다시</button>' : '') + '</div></div>';
    $('gQuizBody').innerHTML = html;
    $('gRetryAll').onclick = function () { startQuiz(); };
    if ($('gRetryWrong')) $('gRetryWrong').onclick = function () {
      var deck = qs.wrongRound.map(function (id) { return QUIZ.filter(function (x) { return x.id === id; })[0]; }).filter(Boolean);
      startQuiz(deck);
    };
  }

  /* =========================================================
     표 / 치트시트
  ========================================================= */
  function initSheets() {
    $('gViewSheets').innerHTML =
      '<div class="g-title">표 · 치트시트</div>' +
      '<div class="g-sub">정관사·부정관사·인칭대명사 격변화, 주요 불규칙 동사 3단 변화, 전치사 격 지배표 한눈에 보기</div>' +
      '<div class="range-tabs" id="gSheetCats"></div><div id="gSheetList"></div>';
    renderSheets();
  }
  function renderSheets() {
    var cats = ['all']; SHEETS.forEach(function (s) { if (cats.indexOf(s.cat) < 0) cats.push(s.cat); });
    var el = $('gSheetCats');
    el.innerHTML = cats.map(function (c) { return '<button class="range-tab ' + (state.sheetCat === c ? 'active' : '') + '" data-scat="' + esc(c) + '">' + (c === 'all' ? 'ALL' : esc(c)) + '</button>'; }).join('');
    var bs = el.querySelectorAll('button');
    for (var i = 0; i < bs.length; i++) bs[i].onclick = function () { state.sheetCat = this.getAttribute('data-scat'); renderSheets(); };
    var list = SHEETS.filter(function (s) { return state.sheetCat === 'all' || s.cat === state.sheetCat; });
    $('gSheetList').innerHTML = list.map(function (s) {
      var h = '<div class="g-card g-sheet"><div class="g-sheet-title">' + esc(s.title) + '</div><div class="table-wrap"><table class="g-table"><thead><tr>' + s.head.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>';
      s.rows.forEach(function (r) { h += '<tr>' + r.map(function (x) { return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; });
      h += '</tbody></table></div>' + (s.note ? '<div class="g-sheet-note">' + esc(s.note) + '</div>' : '') + '</div>';
      return h;
    }).join('');
  }

  /* =========================================================
     AI 티처 (Gemini 챗봇 + 프로젝트)
  ========================================================= */
  var chat = null;
  var chatUI = { loading: false, pendingImage: null, keyModalOpen: false, projModal: null, streaming: false, streamMsg: null, streamAbort: null, stopRequested: false };

  function defaultProjects() {
    return [
      { id: 'p_grammar', name: '듀오링고 문법 Q&A', note: '듀오링고 SECTION 01~04(A1~A2) 수준의 어휘로 설명해줘. 한 답변에 핵심 하나만, 자주 틀리는 함정을 곁들여.', messages: [] },
      { id: 'p_writing', name: '작문 첨삭', note: '사용자가 쓴 독일어 문장을 ① 고친 문장 ② 고친 이유 ③ 자연스러운 대안 1~2개 순서로 첨삭해줘. 맞은 부분도 한 줄로 짚어줘.', messages: [] },
      { id: 'p_speaking', name: '독일어 회화', note: '짧고 쉬운 독일어로 질문하며 대화를 이어가줘. 내 답이 틀리면 자연스럽게 고쳐서 다시 물어보고, 매 답변 끝에 한국어 힌트 한 줄을 붙여줘.', messages: [] }
    ];
  }
  function loadChat() {
    var d = loadJSON(CHAT_KEY, null);
    if (d && Array.isArray(d.projects) && d.projects.length) {
      d.projects.forEach(function (p) {
        if (!Array.isArray(p.messages)) p.messages = [];
        if (!p.note) p.note = '';
        p.messages = p.messages.filter(function (m) { return !(m && m.streaming && !m.text); });
        p.messages.forEach(function (m) { if (m && m.streaming) { delete m.streaming; if (!m.text) m.text = ''; } });
      });
      return d;
    }
    return { projects: defaultProjects(), activeId: 'p_grammar', mode: '문법 질문' };
  }
  function saveChat() { saveJSON(CHAT_KEY, chat); }
  function activeProject() { return chat.projects.filter(function (p) { return p.id === chat.activeId; })[0] || chat.projects[0]; }
  function getApiKey() { return (localStorage.getItem(KEY_KEY) || '').trim(); }
  function migrateGeminiModel() {
    try {
      var m = localStorage.getItem(MODEL_KEY) || '';
      if (m && GEMINI_MODELS.indexOf(m) < 0) localStorage.setItem(MODEL_KEY, DEFAULT_GEMINI_MODEL);
    } catch (e) {}
  }
  function getModel() {
    var m = '';
    try { m = localStorage.getItem(MODEL_KEY) || ''; } catch (e) {}
    return GEMINI_MODELS.indexOf(m) >= 0 ? m : DEFAULT_GEMINI_MODEL;
  }
  function getProvider() {
    try { return localStorage.getItem(PROVIDER_KEY) === 'groq' ? 'groq' : 'gemini'; } catch (e) { return 'gemini'; }
  }
  function getGroqKey() { try { return (localStorage.getItem(GROQ_KEY) || '').trim(); } catch (e) { return ''; } }
  function getGroqModel() {
    var m = '';
    try { m = localStorage.getItem(GROQ_MODEL_KEY) || ''; } catch (e) {}
    return GROQ_MODELS.indexOf(m) >= 0 ? m : GROQ_DEFAULT_MODEL;
  }
  function getActiveKey() { return getProvider() === 'groq' ? getGroqKey() : getApiKey(); }
  function activeModelName() { return getProvider() === 'groq' ? getGroqModel() : getModel(); }
  function groqFallbackText(m) {
    var rest = GROQ_MODELS.filter(function (x) { return x !== m; });
    return rest.length ? rest.join(' → ') : '없음';
  }
  function groqModelHintText(m) {
    var info = GROQ_MODEL_INFO[m] || {};
    if (m === 'openai/gpt-oss-120b') return info.desc + '. 이미지가 첨부된 대화에서는 자동으로 ' + GROQ_VISION_FALLBACK + '(으)로 전환됩니다. 실패 시 ' + groqFallbackText(m) + ' 자동 폴백.';
    return info.desc + '. 이미지·스크린샷을 그대로 첨부할 수 있습니다. 실패 시 ' + groqFallbackText(m) + ' 자동 폴백.';
  }

  var MODES = ['문법 질문', '작문 첨삭', '회화 연습'];
  var MODE_PROMPT = {
    '문법 질문': '현재 모드: 문법 질문. 문법 원리와 함정을 차근차근 설명하고, 마지막에 짧은 독일어 예문 2개(관사·해석 병기)를 붙여줘.',
    '작문 첨삭': '현재 모드: 작문 첨삭. 사용자의 독일어 문장을 ① 고친 문장 ② 고친 이유 ③ 자연스러운 대안 1~2개 순서로 첨삭해줘. 문법 오류는 한 줄로 짚어줘.',
    '회화 연습': '현재 모드: 회화 연습. 짧고 쉬운 독일어로 질문하며 대화를 이어가줘. 내 답을 자연스럽게 고쳐 주고, 매 답변 끝에 "(힌트: 한국어 한 줄)"을 붙여줘.'
  };
  var BASE_PROMPT = [
    '너는 "독일어 학습" 사이트의 AI 독일어 튜터다. 학습자는 한국의 고등학생이며 듀오링고 한국어→독일어 코스(SECTION 01~08, A1~B2)를 공부하고 있다.',
    '답변 톤·형식(최우선):',
    '- 서론·인사말·감정 표현·칭찬·1인칭 자기지칭("나는 ~", "저는 ~")·불필요한 어미("설명해 드리겠습니다", "~하십니다")를 일체 쓰지 않는다.',
    '- "안녕하세요", "좋은 질문입니다", "설명해 드리겠습니다" 같은 AI 상투어와 "자, 그럼~", "좋은 질문이에요!" 같은 대화체 접속사·감탄사를 쓰지 않는다.',
    '- 첫 줄부터 바로 핵심 결론을 내리고, 원리·규칙·예외·예문만 건조한 요약·메모형(개조식/명사형 종결 또는 군더더기 없는 간결한 문장)으로 정리한다.',
    '답변 원칙:',
    '1. 한국어로, 핵심부터 짧고 명확하게 답한다. 인사말·군더더기·반복을 넣지 않는다.',
    '2. 문법은 "왜 그런지" 원리부터 설명한다. 명사의 성은 화자 성별이 아니라 명사 자체의 문법적 성(Gender)이다. 여성 어미(-ung/-heit/-keit/-schaft/-ion/-tät/-ik/-ei/-in, 대부분 -a/-e), 남성 어미(-er/-ling/-ner/-or/-ismus/-ig, 요일·월·계절·날씨·술), 중성 어미(-chen/-lein/-ment/-um/-o/-nis, Ge-, 동사 명사화)와 예외를 함께 짚는다.',
    '3. 독일어 예문은 반드시 관사(성)와 한국어 해석을 병기한다. 예: der Apfel — 사과(남성), die Pizza — 피자(여성).',
    '4. 문장 첨삭 요청에는 ① 고친 문장 ② 고친 이유 ③ 자연스러운 대안 순으로 답한다.',
    '5. 사용자가 이미 아는 것을 장황하게 반복하지 않는다. 틀린 부분은 "어디가, 왜" 틀렸는지 한 줄로 짚는다.',
    '6. 마크다운(볼드, 목록, 표, 인라인 코드)을 적절히 쓴다. 표는 3~5열 이내로 간결하게.',
    '7. 확실하지 않은 것은 추측하지 말고 확인이 필요하다고 말한다.',
    '8. 이전 대화 맥락을 이어서 꼬리 질문("그럼 복수형은?", "예문 더")에 자연스럽게 답한다.'
  ].join('\n');

  function buildSystemPrompt() {
    var p = activeProject();
    return BASE_PROMPT + '\n\n' + (MODE_PROMPT[chat.mode] || MODE_PROMPT['문법 질문']) +
      '\n\n[프로젝트: ' + p.name + ']\n' + (p.note ? p.note : '(추가 지침 없음)');
  }

  /* ---- Markdown renderer ---- */
  function mdInline(s) {
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    s = s.replace(/(^|[^*\w])\*([^*\n]+)\*/g, '$1<i>$2</i>');
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    return s;
  }
  function mdBody(text) {
    var lines = esc(text).split(/\r?\n/);
    var html = '', list = null;
    function closeList() { if (list) { html += list.ordered ? '<ol>' : '<ul>'; list.items.forEach(function (it) { html += '<li>' + mdInline(it) + '</li>'; }); html += list.ordered ? '</ol>' : '</ul>'; list = null; } }
    var i = 0;
    while (i < lines.length) {
      var line = lines[i];
      if (/^\s*$/.test(line)) { closeList(); i++; continue; }
      if (/^\s*\|.*\|\s*$/.test(line)) {
        closeList();
        var tbl = [];
        while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) { tbl.push(lines[i].trim()); i++; }
        var rows = tbl.map(function (r) { return r.replace(/^\||\|$/g, '').split('|').map(function (c) { return c.trim(); }); });
        if (rows.length > 1 && rows[1].every(function (c) { return /^:?-{2,}:?$/.test(c); })) rows.splice(1, 1);
        if (rows.length) {
          html += '<div class="table-wrap"><table class="g-table md-table"><thead><tr>' + rows[0].map(function (c) { return '<th>' + mdInline(c) + '</th>'; }).join('') + '</tr></thead><tbody>';
          rows.slice(1).forEach(function (r) { html += '<tr>' + r.map(function (c) { return '<td>' + mdInline(c) + '</td>'; }).join('') + '</tr>'; });
          html += '</tbody></table></div>';
        }
        continue;
      }
      var hm = line.match(/^(#{1,4})\s+(.*)$/);
      if (hm) { closeList(); html += '<div class="md-h md-h' + hm[1].length + '">' + mdInline(hm[2]) + '</div>'; i++; continue; }
      if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
        var ordered = /^\s*\d+\.\s+/.test(line);
        if (!list || list.ordered !== ordered) { closeList(); list = { ordered: ordered, items: [] }; }
        list.items.push(line.replace(/^\s*([-*]|\d+\.)\s+/, '')); i++; continue;
      }
      if (/^\s*>\s?/.test(line)) { closeList(); html += '<div class="md-quote">' + mdInline(line.replace(/^\s*>\s?/, '')) + '</div>'; i++; continue; }
      if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) { closeList(); html += '<hr>'; i++; continue; }
      closeList();
      var para = [];
      while (i < lines.length && !/^\s*$/.test(lines[i]) && !/^\s*\|.*\|\s*$/.test(lines[i]) && !/^(#{1,4})\s+/.test(lines[i]) && !/^\s*([-*]|\d+\.)\s+/.test(lines[i]) && !/^\s*>\s?/.test(lines[i])) { para.push(mdInline(lines[i])); i++; }
      html += '<p class="g-p" style="margin:0 0 6px">' + para.join('<br>') + '</p>';
    }
    closeList();
    return html;
  }
  function mdToHtml(src) {
    if (!src) return '';
    var parts = String(src).split(/```/);
    var out = '';
    for (var i = 0; i < parts.length; i++) {
      if (i % 2 === 1) { var code = parts[i].replace(/^[a-zA-Z0-9+#-]+\n/, ''); out += '<pre class="md-pre">' + esc(code.replace(/\n$/, '')) + '</pre>'; }
      else out += mdBody(parts[i]);
    }
    return out;
  }

  /* ---- German extraction for TTS ---- */
  var DE_SIG = /[äöüÄÖÜß]|\b(der|die|das|den|dem|des|ein|eine|einen|einem|einer|ich|du|er|sie|es|wir|ihr|nicht|und|ist|bin|bist|sind|war|hat|haben|hatte|mit|für|auf|von|zu|im|am|ins|zum|zur|weil|dass|wenn|aber|oder|noch|sehr|gern|kann|muss|will|möchte|darf|soll|wird|werden|wurde|worden|sich|mir|dir|mich|dich|kein|keine|keinen|heißt|bitte)\b/i;
  function extractGerman(text) {
    var plain = String(text).replace(/```[\s\S]*?```/g, ' ').replace(/[|`*#>_]+/g, ' ');
    var chunks = plain.split(/\n+|[.!?]\s+/).map(function (s) { return s.trim(); }).filter(Boolean);
    var res = [];
    for (var i = 0; i < chunks.length; i++) {
      var s = chunks[i].replace(/^\s*(\d+[.)]|[-*])\s*/, '').trim();
      if (/[가-힣]/.test(s)) s = s.replace(/[가-힣]+/g, ' ').replace(/[—–:()\[\]~]+/g, ' ').replace(/\s+/g, ' ').trim();
      if (s.length < 4 || s.length > 160) continue;
      if (!/[A-Za-zÄÖÜäöüß]/.test(s) || !DE_SIG.test(s)) continue;
      res.push(s);
      if (res.length >= 8) break;
    }
    var out = []; res.forEach(function (x) { if (out.indexOf(x) < 0) out.push(x); });
    return out;
  }

  /* ---- Gemini API (AI Studio + Vertex AI Express Mode 자동 폴백) ---- */
  var GEMINI_SURFACES = {
    aistudio: { label: 'AI Studio', base: 'https://generativelanguage.googleapis.com/v1beta/models/' },
    vertex: { label: 'Vertex AI Express', base: 'https://aiplatform.googleapis.com/v1beta1/publishers/google/models/' }
  };
  // Vertex AI Express Mode 키는 'AQ.' 접두사로 발급된다.
  function isVertexExpressKey(apiKey) { return String(apiKey || '').indexOf('AQ.') === 0; }
  function keyFingerprint(k) {
    var s = String(k || ''), h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h * 33) + s.charCodeAt(i)) >>> 0;
    return ('0000000' + h.toString(16)).slice(-8) + ':' + s.length;
  }
  function getGeminiSurface(apiKey) {
    var rec = loadJSON(SURFACE_KEY, null);
    if (!rec || rec.fp !== keyFingerprint(apiKey)) return 'aistudio';
    return rec.surface === 'vertex' ? 'vertex' : 'aistudio';
  }
  function setGeminiSurface(apiKey, surface) {
    saveJSON(SURFACE_KEY, { fp: keyFingerprint(apiKey), surface: surface === 'vertex' ? 'vertex' : 'aistudio' });
  }
  function resetGeminiSurfaceIfChanged(newKey) {
    var rec = loadJSON(SURFACE_KEY, null);
    if (rec && (!newKey || rec.fp !== keyFingerprint(newKey))) {
      try { localStorage.removeItem(SURFACE_KEY); } catch (e) {}
    }
  }
  function geminiSurfacePlan(apiKey) {
    if (!isVertexExpressKey(apiKey)) return ['aistudio'];
    return getGeminiSurface(apiKey) === 'vertex' ? ['vertex', 'aistudio'] : ['aistudio', 'vertex'];
  }
  function geminiEndpointUrl(surface, model, stream, apiKey) {
    var cfg = GEMINI_SURFACES[surface] || GEMINI_SURFACES.aistudio;
    return cfg.base + encodeURIComponent(model) + (stream ? ':streamGenerateContent?alt=sse&key=' : ':generateContent?key=') + encodeURIComponent(apiKey);
  }
  // Vertex AI는 contents의 모든 item에 role('user'|'model')이 필수이고 첫 항목이 user여야 한다.
  function normalizeGeminiContents(contents) {
    var out = [];
    (contents || []).forEach(function (c) {
      if (!c) return;
      var role = c.role === 'model' ? 'model' : 'user';
      var parts = (c.parts && c.parts.length) ? c.parts.slice() : [{ text: '' }];
      if (!out.length) {
        if (role === 'user') out.push({ role: 'user', parts: parts });
        return;
      }
      var prev = out[out.length - 1];
      if (prev.role === role) prev.parts = prev.parts.concat(parts);
      else out.push({ role: role, parts: parts });
    });
    return out;
  }
  function geminiRequestBody(systemPrompt, contents, maxTokens) {
    return {
      system_instruction: { parts: [{ text: systemPrompt }] },
      contents: normalizeGeminiContents(contents),
      generationConfig: { temperature: 0.6, maxOutputTokens: maxTokens || 2048 }
    };
  }
  function readErrorResponse(res) {
    return res.text().catch(function () { return ''; }).then(function (t) {
      var data = {};
      try { data = JSON.parse(t); } catch (e) {}
      var err = new Error((data.error && data.error.message) || ('HTTP ' + res.status));
      err.status = res.status;
      throw err;
    });
  }
  function extractPartsText(data) {
    var cand = data && data.candidates && data.candidates[0];
    var parts = (cand && cand.content && cand.content.parts) || [];
    return parts.map(function (p) { return p.text || ''; }).join('');
  }
  // AI Studio로 먼저 시도하고, 'AQ.'(Vertex Express) 키가 400/401/403으로 거절되면
  // Vertex AI Express 엔드포인트로 자동 재시도한다. 성공한 경로는 SURFACE_KEY에 기억한다.
  function geminiFetchWithSurface(apiKey, model, body, onDelta, signal, stream) {
    var plan = geminiSurfacePlan(apiKey);
    var lastErr = null, idx = 0;
    function attempt() {
      if (idx >= plan.length) {
        if (lastErr) lastErr.vertexTried = plan.indexOf('vertex') >= 0;
        return Promise.reject(lastErr);
      }
      var surface = plan[idx++];
      var url = geminiEndpointUrl(surface, model, stream, apiKey);
      var opts = { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
      if (signal) opts.signal = signal;
      return fetch(url, opts).then(function (res) {
        if (!res.ok) return readErrorResponse(res);
        setGeminiSurface(apiKey, surface);
        if (stream) return streamSseGeneric(res, 'gemini', geminiDeltaExtractor, onDelta, model);
        return res.json().catch(function () { return {}; }).then(function (data) {
          var text = extractPartsText(data).trim();
          if (!text) {
            var e2 = new Error('빈 응답' + (data.promptFeedback && data.promptFeedback.blockReason ? ' (차단: ' + data.promptFeedback.blockReason + ')' : '')); e2.status = 422; throw e2;
          }
          return text;
        });
      }).catch(function (err) {
        lastErr = err;
        if (err && err.name === 'AbortError') throw err;
        if (err && [400, 401, 403].indexOf(err.status) >= 0 && idx < plan.length) return attempt();
        throw err;
      });
    }
    return attempt();
  }
  function callGemini(apiKey, model, systemPrompt, contents, maxTokens, signal) {
    var body = geminiRequestBody(systemPrompt, contents, maxTokens);
    return geminiFetchWithSurface(apiKey, model, body, null, signal, false);
  }
  function testGeminiConnection(apiKey, model, signal) {
    var testModel = GEMINI_MODELS.indexOf(model) >= 0 ? model : DEFAULT_GEMINI_MODEL;
    var testContents = [{ role: 'user', parts: [{ text: '안녕' }] }];
    return callGemini(apiKey, testModel, '짧게 한국어로 인사만 해줘.', testContents, 64, signal);
  }
  /* ---- 공통 SSE 스트리밍 리더 (Gemini·Groq 공용) ---- */
  function parseSseJson(s) {
    if (s === '[DONE]') return null;
    try { return JSON.parse(s); } catch (pe) { var ep = new Error('SSE 파싱 실패'); ep.sseParse = true; throw ep; }
  }
  function streamSseGeneric(res, provider, extractDelta, onDelta, model) {
    if (!res.body || typeof res.body.getReader !== 'function' || typeof TextDecoder === 'undefined') {
      var eu = new Error('스트리밍을 지원하지 않는 환경입니다.');
      eu.streamUnsupported = true;
      throw eu;
    }
    var reader = res.body.getReader();
    var decoder = new TextDecoder('utf-8');
    var buf = '', full = '', blocked = '';
    function handleBlock(block) {
      var lines = block.split('\n');
      var datas = [];
      for (var i = 0; i < lines.length; i++) {
        var ln = lines[i];
        if (ln.indexOf('data:') === 0) {
          var s = ln.slice(5).trim();
          if (s && s !== '[DONE]') datas.push(s);
        }
      }
      if (!datas.length) return;
      var objs = [];
      if (datas.length === 1) {
        objs.push(parseSseJson(datas[0]));
      } else {
        var joined = null;
        try { joined = JSON.parse(datas.join('\n')); } catch (e1) { joined = null; }
        if (joined) objs.push(joined);
        else datas.forEach(function (d) { var o = parseSseJson(d); if (o) objs.push(o); });
      }
      objs.forEach(function (data) {
        if (!data) return;
        if (data.error) {
          var ee = new Error(data.error.message || '스트리밍 오류');
          ee.status = (typeof data.error.code === 'number' ? data.error.code : 500);
          ee.provider = provider;
          throw ee;
        }
        var r = extractDelta(data);
        if (r && r.text) {
          full += r.text;
          if (onDelta) onDelta(full, model);
        } else if (!full && r && r.blocked) {
          blocked = r.blocked;
        }
      });
    }
    function pump() {
      return reader.read().then(function (chunk) {
        if (chunk.done) {
          if (buf.trim()) { handleBlock(buf); buf = ''; }
          if (!full) {
            var e0 = new Error('빈 응답' + (blocked ? ' (' + blocked + ')' : ''));
            e0.status = 422;
            if (!blocked) e0.sseParse = true;
            throw e0;
          }
          return full;
        }
        buf += decoder.decode(chunk.value, { stream: true });
        buf = buf.replace(/\r\n/g, '\n');
        var idx;
        while ((idx = buf.indexOf('\n\n')) >= 0) {
          var blk = buf.slice(0, idx);
          buf = buf.slice(idx + 2);
          if (blk.trim()) handleBlock(blk);
        }
        return pump();
      });
    }
    return pump();
  }
  /* 스트리밍: streamGenerateContent?alt=sse → ReadableStream(SSE) 파싱 */
  function geminiDeltaExtractor(data) {
    var cand = data && data.candidates && data.candidates[0];
    var parts = (cand && cand.content && cand.content.parts) || [];
    var text = parts.map(function (p) { return p.text || ''; }).join('');
    var blocked = '';
    if (!text) {
      if (cand && cand.finishReason && cand.finishReason !== 'STOP') blocked = cand.finishReason;
      else if (data && data.promptFeedback && data.promptFeedback.blockReason) blocked = data.promptFeedback.blockReason;
    }
    return { text: text, blocked: blocked };
  }
  function streamGeminiRequest(apiKey, model, systemPrompt, contents, maxTokens, onDelta, signal) {
    var body = geminiRequestBody(systemPrompt, contents, maxTokens);
    return geminiFetchWithSurface(apiKey, model, body, onDelta, signal, true);
  }
  /* 스트리밍 실패(SSE 파싱·환경 미지원·네트워크) 시 같은 모델을 일반 generateContent로 폴백 */
  function callGeminiStream(apiKey, model, systemPrompt, contents, maxTokens, onDelta, signal) {
    return streamGeminiRequest(apiKey, model, systemPrompt, contents, maxTokens, onDelta, signal).catch(function (err) {
      if (err && err.name === 'AbortError') throw err;
      var canNonStreamFallback = err && (err.sseParse || err.streamUnsupported || !err.status);
      if (!canNonStreamFallback) throw err;
      return callGemini(apiKey, model, systemPrompt, contents, maxTokens, signal).then(function (text) {
        if (onDelta) onDelta(text, model);
        return text;
      });
    });
  }

  /* ---- Groq API (OpenAI 호환 · 무료 대용량 · 사진 인식 지원) ---- */
  function readGroqError(res) {
    return res.text().catch(function () { return ''; }).then(function (t) {
      var data = {};
      try { data = JSON.parse(t); } catch (e) {}
      var err = new Error((data.error && data.error.message) || ('HTTP ' + res.status));
      err.status = res.status;
      err.provider = 'groq';
      throw err;
    });
  }
  function contentsHaveImage(contents) {
    for (var i = 0; i < contents.length; i++) {
      var parts = contents[i].parts || [];
      for (var j = 0; j < parts.length; j++) { if (parts[j].inline_data && parts[j].inline_data.data) return true; }
    }
    return false;
  }
  function contentsToGroqMessages(contents, systemPrompt) {
    var out = [{ role: 'system', content: systemPrompt }];
    contents.forEach(function (c) {
      var parts = c.parts || [];
      if (c.role === 'model') {
        out.push({ role: 'assistant', content: parts.map(function (p) { return p.text || ''; }).join('') });
        return;
      }
      var hasImg = parts.some(function (p) { return p.inline_data && p.inline_data.data; });
      if (hasImg) {
        var arr = [];
        parts.forEach(function (p) {
          if (p.inline_data && p.inline_data.data) {
            arr.push({ type: 'image_url', image_url: { url: 'data:' + (p.inline_data.mime_type || 'image/jpeg') + ';base64,' + p.inline_data.data } });
          } else if (p.text !== undefined) {
            arr.push({ type: 'text', text: p.text });
          }
        });
        out.push({ role: 'user', content: arr });
      } else {
        out.push({ role: 'user', content: parts.map(function (p) { return p.text || ''; }).join('') });
      }
    });
    return out;
  }
  function groqRequestBody(model, systemPrompt, contents, maxTokens, stream) {
    var body = {
      model: model,
      messages: contentsToGroqMessages(contents, systemPrompt),
      temperature: 0.6,
      max_tokens: maxTokens || 2048,
      stream: !!stream
    };
    if (model === 'qwen/qwen3.8-27b') {
      body.reasoning_effort = 'none';
      body.reasoning_format = 'hidden';
    }
    return body;
  }
  function callGroq(apiKey, model, systemPrompt, contents, maxTokens, signal) {
    var url = 'https://api.groq.com/openai/v1/chat/completions';
    var opts = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + apiKey },
      body: JSON.stringify(groqRequestBody(model, systemPrompt, contents, maxTokens, false))
    };
    if (signal) opts.signal = signal;
    return fetch(url, opts).then(function (res) {
      if (!res.ok) return readGroqError(res);
      return res.json().catch(function () { return {}; }).then(function (data) {
        var ch = data && data.choices && data.choices[0];
        var text = ((ch && ch.message && ch.message.content) || '').trim();
        if (!text) {
          var e2 = new Error('빈 응답' + (ch && ch.finish_reason ? ' (' + ch.finish_reason + ')' : ''));
          e2.status = 422;
          e2.provider = 'groq';
          throw e2;
        }
        return text;
      });
    });
  }
  function groqDeltaExtractor(data) {
    var ch = data && data.choices && data.choices[0];
    var d = ch && ch.delta && ch.delta.content;
    var blocked = '';
    if (!d && ch && ch.finish_reason && ch.finish_reason !== 'stop') blocked = ch.finish_reason;
    return { text: d || '', blocked: blocked };
  }
  function streamGroqRequest(apiKey, model, systemPrompt, contents, maxTokens, onDelta, signal) {
    var url = 'https://api.groq.com/openai/v1/chat/completions';
    var opts = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + apiKey },
      body: JSON.stringify(groqRequestBody(model, systemPrompt, contents, maxTokens, true))
    };
    if (signal) opts.signal = signal;
    return fetch(url, opts).then(function (res) {
      if (!res.ok) return readGroqError(res);
      return streamSseGeneric(res, 'groq', groqDeltaExtractor, onDelta, model);
    });
  }
  function callGroqStream(apiKey, model, systemPrompt, contents, maxTokens, onDelta, signal) {
    return streamGroqRequest(apiKey, model, systemPrompt, contents, maxTokens, onDelta, signal).catch(function (err) {
      if (err && err.name === 'AbortError') throw err;
      var canNonStreamFallback = err && (err.sseParse || err.streamUnsupported || !err.status);
      if (!canNonStreamFallback) throw err;
      return callGroq(apiKey, model, systemPrompt, contents, maxTokens, signal).then(function (text) {
        if (onDelta) onDelta(text, model);
        return text;
      });
    });
  }
  function modelMaxTokens(provider, model) {
    if (provider === 'groq') return model === 'openai/gpt-oss-120b' ? 8192 : 2048;
    return (model === 'gemini-3.8-flash' || model === 'gemini-3.5-flash') ? 8192 : 4096;
  }
  function retryable(err) { return err && (err.name === 'TypeError' || [404, 429, 500, 502, 503, 504].indexOf(err.status) >= 0); }
  function generateWithFallback(provider, apiKey, contents, onDelta, signal, onModelSwitch) {
    var order;
    if (provider === 'groq') {
      var primary = getGroqModel();
      var hasImage = contentsHaveImage(contents);
      if (hasImage && !(GROQ_MODEL_INFO[primary] || {}).vision) primary = GROQ_VISION_FALLBACK;
      order = [primary].concat(GROQ_MODELS.filter(function (m) { return m !== primary; }));
      if (hasImage) order = order.filter(function (m) { return (GROQ_MODEL_INFO[m] || {}).vision; });
    } else {
      order = fallbackOrder(getModel());
    }
    var lastErr = null, i = 0;
    var systemPrompt = buildSystemPrompt();
    function attempt() {
      if (i >= order.length) return Promise.reject(lastErr);
      var model = order[i++];
      if (i === 1 && provider === 'groq' && model !== getGroqModel() && onModelSwitch) onModelSwitch(getGroqModel(), model, null, 'vision');
      else if (i > 1 && onModelSwitch) onModelSwitch(order[i - 2], model, lastErr, 'fallback');
      var mt = modelMaxTokens(provider, model);
      var runner = provider === 'groq' ? callGroqStream : callGeminiStream;
      return runner(apiKey, model, systemPrompt, contents, mt, function (full) {
        if (onDelta) onDelta(full, model);
      }, signal).then(function (text) {
        return { text: text, model: model, provider: provider };
      }).catch(function (err) {
        lastErr = err;
        if (err && err.name === 'AbortError') throw err;
        if (i < order.length && retryable(err)) return attempt();
        throw err;
      });
    }
    return attempt();
  }
  function errMessage(err) {
    if (!err) return '알 수 없는 오류';
    if (err.name === 'TypeError') return '네트워크 오류: 인터넷 연결 또는 광고 차단 설정을 확인하고 다시 시도해 주세요.';
    if (err.status === 400 || err.status === 401 || err.status === 403) {
      if (err.provider === 'groq') return 'Groq API 키 오류: 키가 올바른지 확인해 주세요. Groq 콘솔(https://console.groq.com/keys)에서 새 키를 발급받을 수 있습니다.';
      if (err.vertexTried) return 'API 키 오류: Google AI Studio와 Vertex AI Express 모드 어디서도 키가 승인되지 않았습니다. 키가 올바른지 확인해 주세요. (Vertex AI Express 키는 AQ.로 시작합니다) Google AI Studio(https://aistudio.google.com/apikey)에서 새 키를 발급받을 수 있습니다.';
      return 'API 키 오류: 키가 올바른지 확인해 주세요. Google AI Studio(https://aistudio.google.com/apikey)에서 새 키를 발급받을 수 있습니다.';
    }
    if (err.status === 429) return '한도 초과(429): 무료 한도를 넘었습니다. 잠시 후 다시 시도하거나 설정에서 다른 모델·공급자를 골라 보세요.';
    if (err.status === 404) return '모델을 찾을 수 없음(404): 설정에서 다른 모델을 선택해 보세요.';
    if (err.status >= 500) return 'AI 서버 오류(' + err.status + '): 잠시 후 다시 시도해 주세요.';
    if (err.status === 422) return '빈 응답: ' + err.message;
    return '요청 실패' + (err.status ? ' (' + err.status + ')' : '') + ': ' + err.message;
  }
  function buildContents(proj) {
    var msgs = proj.messages.filter(function (m) { return !m.error && !m.streaming && (m.role === 'user' || m.role === 'model'); }).slice(-16);
    return msgs.map(function (m) {
      var parts = [];
      if (m.role === 'user') {
        if (m.image && m.image.data) parts.push({ inline_data: { mime_type: m.image.mime || 'image/jpeg', data: m.image.data } });
        parts.push({ text: m.text || '첨부한 이미지를 봐주세요.' });
      } else {
        parts.push({ text: m.text || '' });
      }
      return { role: m.role, parts: parts };
    });
  }

  /* ---- Chat render ---- */
  function fitChatInput() {
    var el = $('gChatInput');
    if (!el) return;
    el.style.height = 'auto';
    var max = 140;
    var full = el.scrollHeight + 2; // border-box: scrollHeight excludes the 1px top/bottom border
    el.style.height = Math.min(full, max) + 'px';
    el.style.overflowY = full > max ? 'auto' : 'hidden';
  }

  function initChat() {
    chat = loadChat();
    $('gViewChat').innerHTML =
      '<div class="g-chat-shell">' +
        '<aside class="g-sidebar" id="gSidebar">' +
          '<div class="g-side-head"><span>프로젝트</span><button class="g-btn" id="gNewProjBtn" style="padding:4px 8px">+ 새 프로젝트</button></div>' +
          '<div id="gProjList" style="display:flex;flex-direction:column;gap:4px"></div>' +
          '<div class="g-proj-meta" style="margin-top:auto">프로젝트마다 대화 기록과 맞춤 지침이 따로 저장됩니다.</div>' +
        '</aside>' +
        '<div id="gDrawerBack"></div>' +
        '<section class="g-chat-main">' +
          '<div class="g-chat-top">' +
            '<div class="g-chat-proj"><button class="g-btn" id="gProjToggle" style="display:none">프로젝트</button><span id="gChatProjName"></span></div>' +
            '<div class="g-mode-chips" id="gModeChips"></div>' +
            '<div class="g-chat-tools"><button class="g-btn" id="gNewChatBtn">새 대화</button><button class="g-btn" id="gKeyBtn">API 키</button></div>' +
          '</div>' +
          '<div class="g-chat-scroll" id="gChatScroll"></div>' +
          '<div class="g-composer">' +
            '<div class="g-attach-preview hidden" id="gAttachPreview"></div>' +
            '<div class="g-composer-row">' +
              '<label class="g-btn" id="gAttachBtn" style="cursor:pointer">이미지<input type="file" id="gFileInput" accept="image/*" style="display:none"></label>' +
              '<textarea id="gChatInput" class="g-chat-input" rows="1" placeholder="독일어 질문 또는 사진 첨부..."></textarea>' +
              '<button class="g-btn pri" id="gSendBtn">전송</button>' +
            '</div>' +
          '</div>' +
        '</section>' +
      '</div>';

    $('gNewProjBtn').onclick = function () { openProjectModal(null); };
    $('gNewChatBtn').onclick = function () {
      var p = activeProject();
      if (!p.messages.length) return;
      if (!window.confirm('"' + p.name + '" 프로젝트의 대화 기록을 모두 지울까요?')) return;
      p.messages = []; saveChat(); renderChatMessages();
    };
    $('gKeyBtn').onclick = function () { openKeyModal(); };
    $('gProjToggle').onclick = function () { $('gSidebar').classList.toggle('open'); $('gDrawerBack').classList.toggle('open'); };
    $('gDrawerBack').onclick = function () { $('gSidebar').classList.remove('open'); $('gDrawerBack').classList.remove('open'); };
    $('gSendBtn').onclick = function () { sendChat(); };
    var input = $('gChatInput');
    input.addEventListener('input', fitChatInput);
    fitChatInput();
    window.addEventListener('resize', fitChatInput);
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) document.fonts.ready.then(fitChatInput);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); sendChat(); } });
    input.addEventListener('paste', function (e) {
      var items = (e.clipboardData && e.clipboardData.items) || [];
      for (var i = 0; i < items.length; i++) {
        if (items[i].type && items[i].type.indexOf('image/') === 0) {
          var f = items[i].getAsFile(); if (f) { e.preventDefault(); attachImage(f); }
          break;
        }
      }
    });
    $('gFileInput').addEventListener('change', function (e) { var f = e.target.files && e.target.files[0]; if (f) attachImage(f); e.target.value = ''; });
    renderChatAll();
    updateSendBtn();
  }

  function renderChatAll() { renderChatSidebar(); renderChatTop(); renderChatMessages(); renderAttachPreview(); }

  function renderChatSidebar() {
    var list = $('gProjList');
    if (!list) return;
    list.innerHTML = chat.projects.map(function (p) {
      var active = p.id === chat.activeId;
      var cnt = p.messages.filter(function (m) { return !m.error; }).length;
      return '<div class="g-proj ' + (active ? 'active' : '') + '" data-pid="' + p.id + '">' +
        '<button class="g-proj-btn" data-psel="' + p.id + '" title="' + esc(p.name) + '">' + esc(p.name) + '<br><span style="font-weight:500;font-size:10.5px;color:var(--muted)">' + cnt + '개 메시지</span></button>' +
        '<div class="g-proj-tools"><button class="g-mini" data-pedit="' + p.id + '">설정</button><button class="g-mini" data-pdel="' + p.id + '">삭제</button></div></div>';
    }).join('');
    var bs = list.querySelectorAll('[data-psel]');
    for (var i = 0; i < bs.length; i++) bs[i].onclick = function () { chat.activeId = this.getAttribute('data-psel'); saveChat(); renderChatAll(); closeDrawer(); };
    var ed = list.querySelectorAll('[data-pedit]');
    for (var j = 0; j < ed.length; j++) ed[j].onclick = function () { openProjectModal(this.getAttribute('data-pedit')); };
    var dl = list.querySelectorAll('[data-pdel]');
    for (var k = 0; k < dl.length; k++) dl[k].onclick = function () { deleteProject(this.getAttribute('data-pdel')); };
  }
  function closeDrawer() { if ($('gSidebar')) { $('gSidebar').classList.remove('open'); $('gDrawerBack').classList.remove('open'); } }

  /* ---- Composer send/stop button ---- */
  function updateSendBtn() {
    var b = $('gSendBtn');
    if (!b) return;
    if (chatUI.loading) {
      b.textContent = '정지';
      b.className = 'g-btn warnbtn';
      b.title = '응답 생성을 멈춥니다';
      b.onclick = function () { stopStream(); };
    } else {
      b.textContent = '전송';
      b.className = 'g-btn pri';
      b.title = '';
      b.onclick = function () { sendChat(); };
    }
  }
  function stopStream() {
    if (!chatUI.loading) return;
    chatUI.stopRequested = true;
    if (chatUI.streamAbort) { try { chatUI.streamAbort.abort(); } catch (e) {} }
  }
  function scrollChatToBottom(force) {
    var sc = $('gChatScroll');
    if (!sc) return;
    if (force || sc.scrollHeight - sc.scrollTop - sc.clientHeight < 140) sc.scrollTop = sc.scrollHeight;
  }
  function loadingDotsHtml() {
    return '<span class="g-loading"><span class="g-dot"></span><span class="g-dot"></span><span class="g-dot"></span></span> <span style="color:var(--muted);font-size:12px">티처가 생각 중입니다...</span>';
  }

  function renderChatTop() {
    var p = activeProject();
    $('gChatProjName').textContent = p.name;
    $('gModeChips').innerHTML = MODES.map(function (m) { return '<button class="g-mode-chip ' + (chat.mode === m ? 'active' : '') + '" data-mode="' + m + '">' + m + '</button>'; }).join('');
    var mc = $('gModeChips').querySelectorAll('button');
    for (var i = 0; i < mc.length; i++) mc[i].onclick = function () { chat.mode = this.getAttribute('data-mode'); saveChat(); renderChatTop(); };
    var key = getActiveKey();
    var prov = getProvider();
    $('gKeyBtn').textContent = key ? (prov === 'groq' ? 'Groq 연결됨' : 'API 키 연결됨') : 'API 키 설정';
    $('gKeyBtn').title = key ? (prov === 'groq' ? 'Groq · ' : 'Gemini · ') + activeModelName() + ' · 공급자/키 변경' : 'AI 공급자(Gemini/Groq)와 API 키 설정';
  }

  function renderChatMessages() {
    var p = activeProject();
    var scroll = $('gChatScroll');
    var html = '';
    if (!p.messages.length && !chatUI.loading) {
      html += '<div class="g-welcome"><h3>독일어 티처에게 무엇이든 물어보세요</h3>' +
        '<div class="g-sub" style="margin:0">문법 원리, 격변화, 어순, 작문 첨삭, 회화 연습까지 — 듀오링고 화면을 캡처해 붙여넣어도 됩니다.</div>' +
        '<div class="g-quick">' +
          '<button data-quick="die Pizza에서 왜 die를 써? 화자가 여자라서?">die Pizza에서 왜 die를 써? 화자가 여자라서?</button>' +
          '<button data-quick="왜 Pizza가 여성명사야?">왜 Pizza가 여성명사야?</button>' +
          '<button data-quick="ein과 einen 차이가 뭐야?">ein과 einen 차이가 뭐야?</button>' +
          '<button data-quick="내 독일어 문장 첨삭해줘: Ich habe einen Hund und eine Katze.">내 독일어 문장 첨삭해줘</button>' +
        '</div>';
      if (!getActiveKey()) {
        html += '<div class="g-keycard"><b>AI 티처를 쓰려면 API 키가 필요합니다 (Gemini 또는 Groq).</b><br>Gemini: Google AI Studio <b>무료 티어</b> · Groq: Groq 콘솔 <b>무료 대용량(사진 인식 지원)</b>. 키를 한 번만 입력하면 이 브라우저(localStorage)에만 저장됩니다.<br>' +
          '<a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">https://aistudio.google.com/apikey</a><br>' +
          '<a href="https://console.groq.com/keys" target="_blank" rel="noopener">https://console.groq.com/keys</a><br><br>' +
          '<button class="g-btn pri" id="gWelcomeKeyBtn">API 키 입력하기</button> <span style="color:var(--muted)">키 없이도 아래 탭(개념 학습·티처 Q&A·문법 퀴즈·표)은 바로 쓸 수 있습니다.</span></div>';
      } else if (getProvider() === 'groq') {
        var gm = getGroqModel();
        html += '<div class="g-keycard">API 키 연결됨 · 공급자 <b>Groq</b> · 모델 <b>' + esc(gm) + '</b> (' + esc((GROQ_MODEL_INFO[gm] || {}).desc || '') + ') · 실패 시 <b>' + esc(groqFallbackText(gm)) + '</b> 자동 폴백</div>';
      } else {
        html += '<div class="g-keycard">API 키 연결됨 · 공급자 <b>Gemini</b> · 기본 모델 <b>' + esc(getModel()) + '</b> (' + esc((GEMINI_MODEL_INFO[getModel()] || {}).desc || '') + ') · 실패 시 <b>' + esc(fallbackChainText(getModel())) + '</b> 순으로 자동 폴백</div>';
      }
      html += '</div>';
    } else {
      p.messages.forEach(function (m, idx) {
        if (m.role === 'user') {
          html += '<div class="g-msg user">' + (m.image ? '<img class="g-msg-img" src="data:' + (m.image.mime || 'image/jpeg') + ';base64,' + m.image.data + '" alt="첨부 이미지">' : '') + esc(m.text || '') + '</div>';
        } else {
          if (m.error) { html += '<div class="g-msg model"><div class="g-err">' + esc(m.text) + '</div></div>'; return; }
          if (m.streaming) {
            html += '<div class="g-msg model streaming" data-mid="' + idx + '" id="gStreamMsg">' +
              '<div class="g-stream-note" id="gStreamNote">' + esc(m.note || '') + '</div>' +
              '<div class="g-stream-content" id="gStreamContent">' + (m.text ? mdToHtml(m.text) + '<span class="g-cursor"></span>' : loadingDotsHtml()) + '</div>' +
              '</div>';
            return;
          }
          html += '<div class="g-msg model" data-mid="' + idx + '">' +
            (m.note ? '<div class="g-stream-note">' + esc(m.note) + '</div>' : '') +
            mdToHtml(m.text) +
            '<div class="g-msg-foot"><button data-tts="' + idx + '">독일어 발음 듣기</button><button data-copy="' + idx + '">복사</button>' + (m.model ? '<span class="g-msg-model">' + esc(m.model) + '</span>' : '') + '</div>' +
            '<div class="g-tts-list hidden" id="gTts-' + idx + '"></div></div>';
        }
      });
      if (chatUI.loading && !chatUI.streamMsg) html += '<div class="g-msg model">' + loadingDotsHtml() + '</div>';
    }
    scroll.innerHTML = html;
    scroll.scrollTop = scroll.scrollHeight;

    var qb = scroll.querySelectorAll('[data-quick]');
    for (var i = 0; i < qb.length; i++) qb[i].onclick = function () { $('gChatInput').value = this.getAttribute('data-quick'); sendChat(); };
    if ($('gWelcomeKeyBtn')) $('gWelcomeKeyBtn').onclick = function () { openKeyModal(); };
    var tb = scroll.querySelectorAll('[data-tts]');
    for (var j = 0; j < tb.length; j++) tb[j].onclick = function () {
      var idx = Number(this.getAttribute('data-tts'));
      var m = activeProject().messages[idx]; if (!m) return;
      var box = $('gTts-' + idx); if (!box) return;
      var items = extractGerman(m.text);
      if (!items.length) { box.classList.remove('hidden'); box.innerHTML = '<span style="font-size:11.5px;color:var(--muted)">독일어 문장을 찾지 못했어요.</span>'; return; }
      if (!box.classList.contains('hidden')) { box.classList.toggle('hidden'); return; }
      box.classList.remove('hidden');
      box.innerHTML = items.map(function (s, k) { return '<button data-say="' + k + '">' + esc(s) + '</button>'; }).join('');
      var sb = box.querySelectorAll('[data-say]');
      for (var k = 0; k < sb.length; k++) sb[k].onclick = function () { gSpeak(items[Number(this.getAttribute('data-say'))]); };
      gSpeak(items[0]);
    };
    var cb = scroll.querySelectorAll('[data-copy]');
    for (var n = 0; n < cb.length; n++) cb[n].onclick = function () {
      var idx = Number(this.getAttribute('data-copy'));
      var m = activeProject().messages[idx]; if (!m) return;
      var btn = this;
      function done() { btn.textContent = '복사됨'; setTimeout(function () { btn.textContent = '복사'; }, 1200); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(m.text).then(done, function () { done(); });
      else done();
    };
  }

  /* ---- Image attach ---- */
  function attachImage(file) {
    if (!file || !/^image\//.test(file.type)) return;
    if (file.size > 8 * 1024 * 1024) { alert('이미지는 8MB 이하만 첨부할 수 있습니다.'); return; }
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        try {
          var max = 1024, w = img.width, h = img.height;
          if (w > max || h > max) { var r = Math.min(max / w, max / h); w = Math.round(w * r); h = Math.round(h * r); }
          var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
          cv.getContext('2d').drawImage(img, 0, 0, w, h);
          var dataUrl = cv.toDataURL('image/jpeg', 0.82);
          chatUI.pendingImage = { mime: 'image/jpeg', data: dataUrl.split(',')[1], name: file.name || 'image.jpg' };
          renderAttachPreview();
        } catch (e) { alert('이미지를 처리하지 못했습니다.'); }
      };
      img.onerror = function () { alert('이미지를 읽지 못했습니다.'); };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }
  function renderAttachPreview() {
    var el = $('gAttachPreview'); if (!el) return;
    if (!chatUI.pendingImage) { el.classList.add('hidden'); el.innerHTML = ''; return; }
    el.classList.remove('hidden');
    el.innerHTML = '<img src="data:' + chatUI.pendingImage.mime + ';base64,' + chatUI.pendingImage.data + '" alt="첨부 미리보기"><span>이미지 첨부됨 · 질문과 함께 전송됩니다</span><button class="g-mini" id="gRemoveImg" style="margin-left:auto">제거</button>';
    $('gRemoveImg').onclick = function () { chatUI.pendingImage = null; renderAttachPreview(); };
  }

  /* ---- Send (SSE streaming + stop) ---- */
  function sendChat() {
    if (chatUI.loading) return;
    var input = $('gChatInput');
    var text = (input.value || '').trim();
    var img = chatUI.pendingImage;
    if (!text && !img) return;
    var provider = getProvider();
    var key = getActiveKey();
    if (!key) { openKeyModal((provider === 'groq' ? 'Groq' : 'Gemini') + ' API 키를 먼저 입력해 주세요.'); return; }
    var p = activeProject();
    p.messages.push({ role: 'user', text: text || '첨부한 이미지를 봐주세요.', image: img ? { mime: img.mime, data: img.data } : null });
    input.value = ''; fitChatInput();
    chatUI.pendingImage = null;
    var contents = buildContents(p);
    var modelMsg = { role: 'model', text: '', streaming: true, note: '', model: '' };
    p.messages.push(modelMsg);
    saveChat();
    chatUI.loading = true;
    chatUI.streaming = true;
    chatUI.stopRequested = false;
    chatUI.streamMsg = modelMsg;
    var ctrl = null;
    try { if (typeof AbortController !== 'undefined') ctrl = new AbortController(); } catch (e) {}
    chatUI.streamAbort = ctrl;
    var signal = ctrl ? ctrl.signal : undefined;
    renderChatMessages(); renderAttachPreview(); renderChatSidebar(); updateSendBtn();
    scrollChatToBottom(true);

    function finishStreaming() {
      chatUI.loading = false;
      chatUI.streaming = false;
      chatUI.streamMsg = null;
      chatUI.streamAbort = null;
      updateSendBtn();
    }
    function onDelta(fullText, model) {
      if (chatUI.stopRequested || chatUI.streamMsg !== modelMsg) return;
      modelMsg.text = fullText;
      if (model) modelMsg.model = model;
      var el = $('gStreamContent');
      if (el) {
        el.innerHTML = mdToHtml(fullText) + '<span class="g-cursor"></span>';
        scrollChatToBottom(false);
      }
    }
    function onModelSwitch(from, to, err, reason) {
      if (chatUI.stopRequested || chatUI.streamMsg !== modelMsg) return;
      modelMsg.text = '';
      modelMsg.model = to;
      if (reason === 'vision') modelMsg.note = '사진(이미지) 첨부 대화라서 ' + to + '(으)로 자동 전환';
      else modelMsg.note = from + ' 호출 실패' + (err && err.status ? ' (HTTP ' + err.status + ')' : '') + ' → ' + to + '(으)로 자동 전환';
      var n = $('gStreamNote'); if (n) n.textContent = modelMsg.note;
      var el = $('gStreamContent'); if (el) el.innerHTML = loadingDotsHtml();
    }

    generateWithFallback(provider, key, contents, onDelta, signal, onModelSwitch).then(function (res) {
      modelMsg.streaming = false;
      modelMsg.text = res.text;
      modelMsg.model = res.model;
      if (!modelMsg.note) delete modelMsg.note;
      finishStreaming();
      saveChat(); renderChatMessages(); renderChatSidebar();
    }).catch(function (err) {
      var aborted = chatUI.stopRequested || (err && err.name === 'AbortError');
      modelMsg.streaming = false;
      if (aborted) {
        if (modelMsg.text) {
          modelMsg.note = (modelMsg.note ? modelMsg.note + ' · ' : '') + '사용자가 중지함';
        } else {
          p.messages = p.messages.filter(function (x) { return x !== modelMsg; });
        }
      } else if (modelMsg.text) {
        modelMsg.note = (modelMsg.note ? modelMsg.note + ' · ' : '') + '응답이 중간에 끊김: ' + errMessage(err);
      } else {
        p.messages = p.messages.filter(function (x) { return x !== modelMsg; });
        p.messages.push({ role: 'model', text: errMessage(err), error: true });
      }
      chatUI.stopRequested = false;
      finishStreaming();
      saveChat(); renderChatMessages(); renderChatSidebar();
    });
  }

  /* ---- Modals ---- */
  function openModal(html) {
    closeModal();
    var back = document.createElement('div'); back.className = 'g-modal-back'; back.id = 'gModalBack';
    back.innerHTML = '<div class="g-modal" id="gModal">' + html + '</div>';
    document.body.appendChild(back);
    back.addEventListener('click', function (e) { if (e.target === back) closeModal(); });
    return back;
  }
  function closeModal() { var m = $('gModalBack'); if (m && m.parentNode) m.parentNode.removeChild(m); }

  function openProjectModal(pid) {
    var editing = pid ? chat.projects.filter(function (p) { return p.id === pid; })[0] : null;
    var html = '<h3>' + (editing ? '프로젝트 설정' : '새 프로젝트') + '</h3>' +
      '<label class="g-field">프로젝트 이름<input type="text" id="gPmName" maxlength="40" placeholder="예: 독일어 작문 첨삭" value="' + (editing ? esc(editing.name) : '') + '"></label>' +
      '<label class="g-field">맞춤 지침 (System Prompt 추가 메모, 선택)<textarea id="gPmNote" placeholder="예: 현재 SECTION 1~2 수준으로만 설명해줘. 예문은 항상 해석을 붙여줘.">' + (editing ? esc(editing.note) : '') + '</textarea></label>' +
      '<div class="g-modal-actions">' +
        (editing ? '<button class="g-btn warnbtn" id="gPmDelete" style="margin-right:auto">삭제</button>' : '') +
        '<button class="g-btn" id="gPmCancel">취소</button><button class="g-btn pri" id="gPmSave">저장</button></div>';
    openModal(html);
    $('gPmCancel').onclick = closeModal;
    $('gPmSave').onclick = function () {
      var name = ($('gPmName').value || '').trim();
      if (!name) { $('gPmName').focus(); return; }
      var note = ($('gPmNote').value || '').trim();
      if (editing) { editing.name = name; editing.note = note; }
      else {
        var np = { id: 'p_' + Date.now(), name: name, note: note, messages: [] };
        chat.projects.push(np); chat.activeId = np.id;
      }
      saveChat(); closeModal(); renderChatAll();
    };
    if (editing) $('gPmDelete').onclick = function () { closeModal(); deleteProject(editing.id); };
  }
  function deleteProject(pid) {
    var p = chat.projects.filter(function (x) { return x.id === pid; })[0]; if (!p) return;
    if (!window.confirm('"' + p.name + '" 프로젝트와 대화 기록을 삭제할까요?')) return;
    chat.projects = chat.projects.filter(function (x) { return x.id !== pid; });
    if (!chat.projects.length) chat.projects = defaultProjects();
    if (!chat.projects.some(function (x) { return x.id === chat.activeId; })) chat.activeId = chat.projects[0].id;
    saveChat(); renderChatAll();
  }

  function modelOptionLabel(m) {
    var info = GEMINI_MODEL_INFO[m] || {};
    return m + (info.desc ? ' · ' + info.desc : '');
  }
  function groqOptionLabel(m) {
    var info = GROQ_MODEL_INFO[m] || {};
    return m + (info.desc ? ' · ' + info.desc : '');
  }
  function modelHintText(m) {
    var info = GEMINI_MODEL_INFO[m] || {};
    return (info.long || '') + (info.long ? ' ' : '') + '실패(할당량 초과·모델 오류·네트워크) 시 ' + fallbackChainText(m) + ' 순으로 자동 전환합니다.';
  }
  function openKeyModal(notice) {
    var provider = getProvider();
    var gKey = getApiKey(), gModel = getModel();
    var qKey = getGroqKey(), qModel = getGroqModel();
    var html = '<h3>AI 공급자 · API 키 설정</h3>' +
      '<div class="g-prov-tabs">' +
        '<button type="button" class="g-prov-tab ' + (provider === 'gemini' ? 'active' : '') + '" data-prov="gemini">Gemini<small>Google AI Studio</small></button>' +
        '<button type="button" class="g-prov-tab ' + (provider === 'groq' ? 'active' : '') + '" data-prov="groq">Groq<small>무료 대용량 · 초고속</small></button>' +
      '</div>' +
      (notice ? '<div class="g-modal-msg bad">' + esc(notice) + '</div>' : '') +
      '<div class="g-prov-panel" id="gPanelGemini"' + (provider === 'gemini' ? '' : ' style="display:none"') + '>' +
        '<div class="g-modal-msg">Google AI Studio에서 무료 티어 키를 발급받아 입력하세요. 키는 <b>이 브라우저(localStorage)에만</b> 저장되며 이 사이트 외에는 전송되지 않습니다.<br><a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" style="color:var(--accent)">https://aistudio.google.com/apikey</a></div>' +
        '<label class="g-field">Gemini API 키<input type="password" id="gKeyInput" placeholder="AIza..." autocomplete="off" value="' + esc(gKey) + '"></label>' +
        '<label class="g-field">Gemini 모델<select id="gModelSelect">' + GEMINI_MODELS.map(function (m) { return '<option value="' + m + '" ' + (m === gModel ? 'selected' : '') + '>' + esc(modelOptionLabel(m)) + '</option>'; }).join('') + '</select></label>' +
        '<div class="g-modal-msg" id="gModelDesc">' + esc(modelHintText(gModel)) + '</div>' +
      '</div>' +
      '<div class="g-prov-panel" id="gPanelGroq"' + (provider === 'groq' ? '' : ' style="display:none"') + '>' +
        '<div class="g-modal-msg">Groq 콘솔에서 무료 키를 발급받으세요. <b>카드 등록 없이 무료</b>, 하루 100회 이상 넉넉한 한도와 사진 인식(비전)·초고속 응답을 줍니다. 키는 이 브라우저(localStorage)에만 저장됩니다.<br><a href="https://console.groq.com/keys" target="_blank" rel="noopener" style="color:var(--accent)">https://console.groq.com/keys</a></div>' +
        '<label class="g-field">Groq API 키<input type="password" id="gGroqKeyInput" placeholder="gsk_..." autocomplete="off" value="' + esc(qKey) + '"></label>' +
        '<label class="g-field">Groq 모델<select id="gGroqModelSelect">' + GROQ_MODELS.map(function (m) { return '<option value="' + m + '" ' + (m === qModel ? 'selected' : '') + '>' + esc(groqOptionLabel(m)) + '</option>'; }).join('') + '</select></label>' +
        '<div class="g-modal-msg" id="gGroqModelDesc">' + esc(groqModelHintText(qModel)) + '</div>' +
      '</div>' +
      '<div class="g-modal-msg" id="gKeyMsg"></div>' +
      '<div class="g-modal-actions"><button class="g-btn" id="gKeyTest">연결 테스트</button><button class="g-btn" id="gKeyClose">닫기</button><button class="g-btn pri" id="gKeySave">저장</button></div>';
    openModal(html);
    var selectedProv = provider;
    var provTabs = document.querySelectorAll('#gModal .g-prov-tab');
    for (var ti = 0; ti < provTabs.length; ti++) {
      provTabs[ti].onclick = function () {
        selectedProv = this.getAttribute('data-prov');
        for (var k = 0; k < provTabs.length; k++) provTabs[k].classList.toggle('active', provTabs[k] === this);
        $('gPanelGemini').style.display = selectedProv === 'gemini' ? '' : 'none';
        $('gPanelGroq').style.display = selectedProv === 'groq' ? '' : 'none';
        $('gKeyMsg').className = 'g-modal-msg'; $('gKeyMsg').textContent = '';
      };
    }
    $('gModelSelect').onchange = function () { $('gModelDesc').textContent = modelHintText(this.value); };
    $('gGroqModelSelect').onchange = function () { $('gGroqModelDesc').textContent = groqModelHintText(this.value); };
    $('gKeyClose').onclick = closeModal;
    $('gKeySave').onclick = function () {
      var gk = ($('gKeyInput').value || '').trim();
      if (gk) localStorage.setItem(KEY_KEY, gk); else localStorage.removeItem(KEY_KEY);
      resetGeminiSurfaceIfChanged(gk);
      localStorage.setItem(MODEL_KEY, $('gModelSelect').value);
      var qk = ($('gGroqKeyInput').value || '').trim();
      if (qk) localStorage.setItem(GROQ_KEY, qk); else localStorage.removeItem(GROQ_KEY);
      localStorage.setItem(GROQ_MODEL_KEY, $('gGroqModelSelect').value);
      localStorage.setItem(PROVIDER_KEY, selectedProv);
      closeModal(); renderChatTop(); renderChatMessages();
    };
    $('gKeyTest').onclick = function () {
      var msg = $('gKeyMsg');
      var prov = selectedProv;
      var k = prov === 'groq' ? ($('gGroqKeyInput').value || '').trim() : ($('gKeyInput').value || '').trim();
      var m = prov === 'groq' ? $('gGroqModelSelect').value : $('gModelSelect').value;
      var provName = prov === 'groq' ? 'Groq' : 'Gemini';
      if (!k) { msg.className = 'g-modal-msg bad'; msg.textContent = provName + ' API 키를 입력해 주세요.'; return; }
      msg.className = 'g-modal-msg'; msg.textContent = '테스트 중... (' + provName + ' · ' + m + ')';
      var testCall;
      if (prov === 'groq') {
        testCall = callGroq(k, m, '짧게 한국어로 인사만 해줘.', [{ role: 'user', parts: [{ text: '안녕' }] }], m === 'openai/gpt-oss-120b' ? 2048 : 64);
      } else {
        testCall = testGeminiConnection(k, m);
      }
      testCall.then(function (t) {
        var via = prov === 'gemini' && isVertexExpressKey(k) ? ' · ' + ((GEMINI_SURFACES[getGeminiSurface(k)] || {}).label || '') : '';
        msg.className = 'g-modal-msg ok'; msg.textContent = '연결 성공 (' + provName + via + ' · ' + m + '): ' + t.slice(0, 60);
      }).catch(function (err) {
        msg.className = 'g-modal-msg bad'; msg.textContent = errMessage(err);
      });
    };
  }

  /* =========================================================
     Main tabs + boot
  ========================================================= */
  var currentView = 'chat';
  var GVIEWS = { chat: 'gViewChat', learn: 'gViewLearn', qa: 'gViewQa', quiz: 'gViewQuiz', sheets: 'gViewSheets' };
  function showGView(name) {
    currentView = name;
    Object.keys(GVIEWS).forEach(function (k) { var el = $(GVIEWS[k]); if (el) el.classList.toggle('hidden', k !== name); });
    var bs = document.querySelectorAll('#gMainTabs .range-tab');
    for (var i = 0; i < bs.length; i++) bs[i].classList.toggle('active', bs[i].getAttribute('data-gview') === name);
    window.scrollTo(0, 0);
  }

  function boot() {
    migrateGeminiModel();
    // app level tabs
    var tabs = document.querySelectorAll('#appTabs .app-tab');
    for (var i = 0; i < tabs.length; i++) tabs[i].addEventListener('click', function () { switchApp(this.getAttribute('data-app')); });
    var brand = $('goHome');
    if (brand) brand.addEventListener('click', function () { if (currentApp === 'grammar') switchApp('vocab'); });
    var gmain = document.querySelectorAll('#gMainTabs .range-tab');
    for (var j = 0; j < gmain.length; j++) gmain[j].addEventListener('click', function () { showGView(this.getAttribute('data-gview')); });

    // injected responsive rule for drawer toggle
    var st = document.createElement('style');
    st.textContent = '@media (max-width: 820px){ #gProjToggle{ display:inline-block !important; } }';
    document.head.appendChild(st);

    initLearn();
    initQa();
    initQuiz();
    initSheets();
    initChat();
    updateProgressPill();
    showGView('chat');
    switchApp('vocab');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
