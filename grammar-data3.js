/* 독일어 문법 티처 — 데이터 3/4: 문법 퀴즈 · 치트시트 · 티처 Q&A */
window.G_QUIZ = [
  {
    id: 'q001',
    sec: 1,
    topic: 's1-gender',
    type: 'blank',
    prompt: '___ Universität ist alt.',
    hint: '정관사 · Universität',
    answers: ['Die'],
    explain: '-tät로 끝나는 Universität는 여성 명사 → 정관사 die. (문장 첫 글자라 Die)'
  },
  {
    id: 'q002',
    sec: 1,
    topic: 's1-gender',
    type: 'blank',
    prompt: 'Das ist ___ Mädchen.',
    hint: '부정관사 · Mädchen',
    answers: ['ein'],
    explain: '-chen 지소형은 사람이라도 항상 중성(das) → 부정관사 ein.'
  },
  {
    id: 'q003',
    sec: 1,
    topic: 's1-articles',
    type: 'choice',
    prompt: '빈칸에 알맞은 것: Das ist ___ Buch. ___ Buch ist neu.',
    options: ['ein / Das', 'ein / Ein', 'der / Das', 'eine / Die'],
    answer: 0,
    explain: 'Buch는 중성 → 처음엔 부정관사 ein, 이미 언급한 뒤에는 정관사 das.'
  },
  {
    id: 'q004',
    sec: 1,
    topic: 's1-sein-haben',
    type: 'choice',
    prompt: 'Ich ___ Schüler.',
    options: ['bin', 'bist', 'ist', 'sind'],
    answer: 0,
    explain: 'sein의 1인칭 단수는 ich bin.'
  },
  {
    id: 'q005',
    sec: 1,
    topic: 's1-sein-haben',
    type: 'blank',
    prompt: 'Du ___ ein neues Handy.',
    hint: 'haben · du',
    answers: ['hast'],
    explain: 'haben: ich habe, du hast, er hat.'
  },
  {
    id: 'q006',
    sec: 1,
    topic: 's1-verbs-present',
    type: 'blank',
    prompt: 'Er ___ jeden Tag nach Berlin.',
    hint: 'fahren · er',
    answers: ['fährt'],
    explain: 'fahren은 a→ä 불규칙: du fährst, er fährt (wir fahren).'
  },
  {
    id: 'q007',
    sec: 1,
    topic: 's1-verbs-present',
    type: 'blank',
    prompt: 'Du ___ sehr gut Deutsch.',
    hint: 'sprechen · du',
    answers: ['sprichst'],
    explain: 'sprechen은 e→i: du sprichst, er spricht.'
  },
  {
    id: 'q008',
    sec: 1,
    topic: 's1-verbs-present',
    type: 'blank',
    prompt: 'Die Kinder ___ Fußball.',
    hint: 'spielen · 복수',
    answers: ['spielen'],
    explain: '복수 주어에는 -en: die Kinder spielen.'
  },
  {
    id: 'q009',
    sec: 1,
    topic: 's1-v2-order',
    type: 'order',
    prompt: '오늘 우리는 독일어를 배운다.',
    tokens: ['Heute', 'lernen', 'wir', 'Deutsch.'],
    explain: 'Heute가 1번 자리를 차지하면 동사 lernen이 2번, 주어 wir는 그 뒤로(도치).'
  },
  {
    id: 'q010',
    sec: 1,
    topic: 's1-v2-order',
    type: 'order',
    prompt: '나는 아침에 커피를 마신다.',
    tokens: ['Ich', 'trinke', 'morgens', 'Kaffee.'],
    explain: '평서문은 동사가 두 번째 자리: Ich(1) trinke(2) morgens Kaffee.'
  },
  {
    id: 'q011',
    sec: 1,
    topic: 's1-questions-negation',
    type: 'choice',
    prompt: '부정 의문문 Kommst du nicht?에 "아니, 갈 거야"라고 대답할 때',
    options: ['Doch.', 'Ja.', 'Nein.', 'Nicht.'],
    answer: 0,
    explain: '부정 의문문을 긍정으로 뒤집을 때는 Doch. (Ja는 "응, 안 가"가 된다)'
  },
  {
    id: 'q012',
    sec: 1,
    topic: 's1-questions-negation',
    type: 'blank',
    prompt: 'Ich habe ___ Zeit.',
    hint: 'Zeit는 여성 · 명사 부정',
    answers: ['keine'],
    explain: '명사 부정은 kein: Zeit는 여성 → keine Zeit. (nicht Zeit X)'
  },
  {
    id: 'q013',
    sec: 1,
    topic: 's1-questions-negation',
    type: 'blank',
    prompt: 'Das ist ___ mein Buch.',
    hint: '소유관사가 붙은 명사 부정',
    answers: ['nicht'],
    explain: 'mein Buch처럼 관사·소유관사가 붙은 명사는 nicht로 부정: nicht mein Buch.'
  },
  {
    id: 'q014',
    sec: 1,
    topic: 's1-questions-negation',
    type: 'order',
    prompt: '너는 왜 독일어를 배우니?',
    tokens: ['Warum', 'lernst', 'du', 'Deutsch?'],
    explain: 'W-의문문: 의문사(1번 자리) + 동사(2번 자리) + 주어.'
  },
  {
    id: 'q015',
    sec: 2,
    topic: 's2-akkusativ',
    type: 'blank',
    prompt: 'Ich habe ___ Hund.',
    hint: 'Hund는 남성 · 대격',
    answers: ['einen'],
    explain: 'haben + 대격, 남성 Hund → ein이 einen으로 바뀐다.'
  },
  {
    id: 'q016',
    sec: 2,
    topic: 's2-akkusativ',
    type: 'blank',
    prompt: 'Wir kaufen ___ Tisch.',
    hint: 'Tisch는 남성 · 대격 정관사',
    answers: ['den'],
    explain: '남성 대격 정관사는 den (der → den).'
  },
  {
    id: 'q017',
    sec: 2,
    topic: 's2-akkusativ',
    type: 'choice',
    prompt: 'Es gibt ___ Park in der Stadt.',
    options: ['einen', 'ein', 'einem', 'eines'],
    answer: 0,
    explain: 'es gibt는 항상 대격을 요구한다. Park는 남성 → einen.'
  },
  {
    id: 'q018',
    sec: 2,
    topic: 's2-dativ',
    type: 'blank',
    prompt: 'Ich helfe ___ Kind.',
    hint: 'Kind는 중성 · helfen + 여격',
    answers: ['dem'],
    explain: 'helfen은 여격을 요구한다. Kind(중성) 여격 → dem.'
  },
  {
    id: 'q019',
    sec: 2,
    topic: 's2-dativ',
    type: 'blank',
    prompt: 'Wir helfen ___ Kindern.',
    hint: '복수 여격 관사',
    answers: ['den'],
    explain: '복수 여격은 관사 den + 명사 -n: den Kindern.'
  },
  {
    id: 'q020',
    sec: 2,
    topic: 's2-dativ',
    type: 'choice',
    prompt: 'Wie geht es ___?',
    options: ['dir', 'dich', 'du', 'dein'],
    answer: 0,
    explain: 'es geht + 여격: Wie geht es dir? (어떻게 지내?)'
  },
  {
    id: 'q021',
    sec: 2,
    topic: 's2-prepositions',
    type: 'blank',
    prompt: 'Ich kaufe ein Geschenk ___ meinen Vater.',
    hint: '~을 위해',
    answers: ['für'],
    explain: 'für + 대격: für meinen Vater.'
  },
  {
    id: 'q022',
    sec: 2,
    topic: 's2-prepositions',
    type: 'blank',
    prompt: 'Wir fahren ___ dem Zug.',
    hint: '~로(수단)',
    answers: ['mit'],
    explain: 'mit은 항상 여격: mit dem Zug.'
  },
  {
    id: 'q023',
    sec: 2,
    topic: 's2-prepositions',
    type: 'choice',
    prompt: 'Ich bin ___ Schule. (위치: 학교에 있다)',
    options: ['in der', 'in die', 'in dem', 'in den'],
    answer: 0,
    explain: '위치는 여격. Schule는 여성 → in der Schule.'
  },
  {
    id: 'q024',
    sec: 2,
    topic: 's2-possessives',
    type: 'blank',
    prompt: 'Das ist ___ Buch.',
    hint: 'mein · 중성 주격',
    answers: ['mein'],
    explain: '중성 주격은 어미 없음: mein Buch.'
  },
  {
    id: 'q025',
    sec: 2,
    topic: 's2-possessives',
    type: 'blank',
    prompt: 'Er hilft ___ Mutter.',
    hint: 'sein · 여성 여격',
    answers: ['seiner'],
    explain: '여격 여성은 -er: seiner Mutter.'
  },
  {
    id: 'q026',
    sec: 2,
    topic: 's2-possessives',
    type: 'choice',
    prompt: '___ Mutter ist Ärztin. (너희의 어머니)',
    options: ['Eure', 'Euer', 'Euren', 'Eurem'],
    answer: 0,
    explain: 'euer는 어미가 붙으면 e가 빠진다: eure Mutter.'
  },
  {
    id: 'q027',
    sec: 2,
    topic: 's2-modals',
    type: 'blank',
    prompt: 'Ich ___ nach Hause gehen.',
    hint: 'müssen · ich',
    answers: ['muss'],
    explain: 'müssen: ich muss, du musst. 본동사 gehen은 문장 끝에 원형.'
  },
  {
    id: 'q028',
    sec: 2,
    topic: 's2-modals',
    type: 'blank',
    prompt: 'Du ___ mehr schlafen.',
    hint: 'sollen · du',
    answers: ['sollst'],
    explain: 'sollen: du sollst. 충고 "~해야 해".'
  },
  {
    id: 'q029',
    sec: 2,
    topic: 's2-modals',
    type: 'order',
    prompt: '나는 오늘 올 수 없다.',
    tokens: ['Ich', 'kann', 'heute', 'nicht', 'kommen.'],
    explain: '화법조동사 kann이 2번 자리, 원형 kommen이 문장 끝, nicht는 그 앞.'
  },
  {
    id: 'q030',
    sec: 2,
    topic: 's2-modals',
    type: 'order',
    prompt: '여기서 담배를 피워도 되나요?',
    tokens: ['Darf', 'ich', 'hier', 'rauchen?'],
    explain: 'dürfen 의문문: 조동사가 문장 앞, 본동사 rauchen은 끝.'
  },
  {
    id: 'q031',
    sec: 2,
    topic: 's2-modals',
    type: 'choice',
    prompt: 'nicht müssen의 뜻은?',
    options: ['~할 필요가 없다', '~하면 안 된다', '~해야 한다', '~하고 싶다'],
    answer: 0,
    explain: 'nicht müssen = ~할 필요 없다 / nicht dürfen = ~하면 안 된다.'
  },
  {
    id: 'q032',
    sec: 2,
    topic: 's2-prepositions',
    type: 'order',
    prompt: '우리는 기차로 베를린에 간다.',
    tokens: ['Wir', 'fahren', 'mit', 'dem', 'Zug', 'nach', 'Berlin.'],
    explain: 'mit + 여격 dem Zug, nach + Berlin. 어순: 주어+동사+수단+장소.'
  },
  {
    id: 'q033',
    sec: 3,
    topic: 's3-separable',
    type: 'blank',
    prompt: 'Ich stehe jeden Morgen um sieben Uhr ___.',
    hint: 'aufstehen · 분리 전철',
    answers: ['auf'],
    explain: '분리동사 aufstehen: 어간 stehe가 2번 자리, 전철 auf는 문장 끝.'
  },
  {
    id: 'q034',
    sec: 3,
    topic: 's3-separable',
    type: 'blank',
    prompt: 'Er ruft seine Mutter ___.',
    hint: 'anrufen · 분리 전철',
    answers: ['an'],
    explain: 'anrufen: Er ruft seine Mutter an.'
  },
  {
    id: 'q035',
    sec: 3,
    topic: 's3-separable',
    type: 'choice',
    prompt: 'Ich muss früh ___.',
    options: ['aufstehen', 'auf zu stehen', 'stehen auf', 'aufgestanden'],
    answer: 0,
    explain: '화법조동사 뒤에는 분리동사도 원형 통째로 문장 끝.'
  },
  {
    id: 'q036',
    sec: 3,
    topic: 's3-separable',
    type: 'blank',
    prompt: 'Ich habe das nicht ___.',
    hint: 'verstehen · Partizip II',
    answers: ['verstanden'],
    explain: '비분리동사 verstehen의 과거분사는 ge- 없이 verstanden.'
  },
  {
    id: 'q037',
    sec: 3,
    topic: 's3-separable',
    type: 'order',
    prompt: '그는 어머니에게 전화한다.',
    tokens: ['Er', 'ruft', 'seine', 'Mutter', 'an.'],
    explain: 'anrufen: ruft가 2번 자리, 전철 an은 문장 끝.'
  },
  {
    id: 'q038',
    sec: 3,
    topic: 's3-imperativ',
    type: 'blank',
    prompt: '___ her!',
    hint: 'kommen · du 명령',
    answers: ['Komm'],
    explain: 'du 명령은 -st를 뗀다: kommen → Komm!'
  },
  {
    id: 'q039',
    sec: 3,
    topic: 's3-imperativ',
    type: 'blank',
    prompt: '___ Sie langsamer!',
    hint: 'sprechen · Sie 명령',
    answers: ['Sprechen'],
    explain: 'Sie 명령은 원형 + Sie: Sprechen Sie!'
  },
  {
    id: 'q040',
    sec: 3,
    topic: 's3-imperativ',
    type: 'choice',
    prompt: 'du 명령형으로 바른 것은?',
    options: ['Fahr vorsichtig!', 'Fähr vorsichtig!', 'Fährst vorsichtig!', 'Fahren vorsichtig!'],
    answer: 0,
    explain: 'du 명령에서는 a→ä 변화가 사라진다: Fahr! (Fähr! X)'
  },
  {
    id: 'q041',
    sec: 3,
    topic: 's3-imperativ',
    type: 'blank',
    prompt: '___ die Tür zu!',
    hint: 'zumachen · du 명령',
    answers: ['Mach'],
    explain: '분리동사 명령: Mach … zu! (전철은 문장 끝)'
  },
  {
    id: 'q042',
    sec: 3,
    topic: 's3-perfekt',
    type: 'blank',
    prompt: 'Ich ___ gestern einen Film gesehen.',
    hint: 'haben · ich',
    answers: ['habe'],
    explain: 'Perfekt: haben 2번 자리 + Partizip II 끝 → Ich habe … gesehen.'
  },
  {
    id: 'q043',
    sec: 3,
    topic: 's3-perfekt',
    type: 'blank',
    prompt: 'Wir ___ nach Berlin gefahren.',
    hint: 'sein · wir',
    answers: ['sind'],
    explain: 'fahren은 이동 동사라 sein을 쓴다: Wir sind gefahren.'
  },
  {
    id: 'q044',
    sec: 3,
    topic: 's3-perfekt',
    type: 'blank',
    prompt: 'Er hat um sieben Uhr ___.',
    hint: 'aufstehen · Partizip II',
    answers: ['aufgestanden'],
    explain: '분리동사 aufstehen → aufgestanden.'
  },
  {
    id: 'q045',
    sec: 3,
    topic: 's3-perfekt',
    type: 'choice',
    prompt: 'Ich habe Medizin ___.',
    options: ['studiert', 'gestudiert', 'studieren', 'gestudieren'],
    answer: 0,
    explain: '-ieren 동사는 ge-를 붙이지 않는다: studiert.'
  },
  {
    id: 'q046',
    sec: 3,
    topic: 's3-praeteritum',
    type: 'blank',
    prompt: 'Ich ___ gestern zu Hause.',
    hint: 'sein · Präteritum',
    answers: ['war'],
    explain: 'sein의 과거 1인칭은 war.'
  },
  {
    id: 'q047',
    sec: 3,
    topic: 's3-praeteritum',
    type: 'blank',
    prompt: 'Wir ___ früher einen Hund.',
    hint: 'haben · Präteritum',
    answers: ['hatten'],
    explain: 'haben의 과거 wir hatten.'
  },
  {
    id: 'q048',
    sec: 3,
    topic: 's3-praeteritum',
    type: 'blank',
    prompt: 'Er ___ nicht kommen.',
    hint: 'können · Präteritum',
    answers: ['konnte'],
    explain: 'können의 과거 3인칭 단수 konnte.'
  },
  {
    id: 'q049',
    sec: 3,
    topic: 's3-perfekt',
    type: 'order',
    prompt: '나는 어제 영화를 봤다.',
    tokens: ['Ich', 'habe', 'gestern', 'einen', 'Film', 'gesehen.'],
    explain: 'Perfekt: habe 2번 자리 + … + Partizip II gesehen 끝.'
  },
  {
    id: 'q050',
    sec: 4,
    topic: 's4-subordinators',
    type: 'blank',
    prompt: 'Ich komme nicht, ___ ich krank bin.',
    hint: '~때문에',
    answers: ['weil'],
    explain: '이유의 종속접속사 weil + 동사 끝(bin).'
  },
  {
    id: 'q051',
    sec: 4,
    topic: 's4-subordinators',
    type: 'order',
    prompt: '우리는 비가 와서 집에 머문다.',
    tokens: ['Wir', 'bleiben', 'zu', 'Hause,', 'weil', 'es', 'regnet.'],
    explain: '주절 + , weil + 주어 es + 동사 regnet(끝).'
  },
  {
    id: 'q052',
    sec: 4,
    topic: 's4-subordinators',
    type: 'choice',
    prompt: '바른 문장은?',
    options: [
      'Ich weiß, dass er morgen kommt.',
      'Ich weiß, dass er kommt morgen.',
      'Ich weiß, dass morgen er kommt.',
      'Ich weiß, dass kommt er morgen.'
    ],
    answer: 0,
    explain: 'dass 종속절은 동사가 끝: … dass er morgen kommt.'
  },
  {
    id: 'q053',
    sec: 4,
    topic: 's4-subordinators',
    type: 'blank',
    prompt: '___ es regnet, gehen wir spazieren.',
    hint: '~에도 불구하고',
    answers: ['Obwohl'],
    explain: 'obwohl(~에도 불구하고) + 종속절, 뒤 주절은 동사+주어.'
  },
  {
    id: 'q054',
    sec: 4,
    topic: 's4-adjective-endings',
    type: 'blank',
    prompt: 'Der ___ Junge spielt Fußball.',
    hint: 'klein · 정관사 주격 남성',
    answers: ['kleine'],
    explain: '정관사 뒤 주격 남성은 -e: der kleine Junge.'
  },
  {
    id: 'q055',
    sec: 4,
    topic: 's4-adjective-endings',
    type: 'blank',
    prompt: 'Ich habe ein ___ Handy.',
    hint: 'neu · 중성 대격',
    answers: ['neues'],
    explain: '부정관사 뒤 중성 주격·대격은 -es: ein neues Handy.'
  },
  {
    id: 'q056',
    sec: 4,
    topic: 's4-adjective-endings',
    type: 'choice',
    prompt: 'Das ist ___ Wein.',
    options: ['ein guter', 'ein gutes', 'ein gute', 'ein guten'],
    answer: 0,
    explain: '남성 주격 부정관사 뒤 -er: ein guter Wein.'
  },
  {
    id: 'q057',
    sec: 4,
    topic: 's4-adjective-endings',
    type: 'blank',
    prompt: 'Wir wohnen in einer ___ Wohnung.',
    hint: 'alt · 여성 여격',
    answers: ['alten'],
    explain: '부정관사 여격 여성 einer alten Wohnung.'
  },
  {
    id: 'q058',
    sec: 4,
    topic: 's4-reflexive',
    type: 'blank',
    prompt: 'Ich freue ___ auf die Ferien.',
    hint: '재귀대명사 · ich',
    answers: ['mich'],
    explain: '1인칭 재귀대명사 mich: Ich freue mich auf …'
  },
  {
    id: 'q059',
    sec: 4,
    topic: 's4-reflexive',
    type: 'blank',
    prompt: 'Wir interessieren ___ für Musik.',
    hint: '재귀대명사 · wir',
    answers: ['uns'],
    explain: 'wir 재귀대명사 uns.'
  },
  {
    id: 'q060',
    sec: 4,
    topic: 's4-reflexive',
    type: 'choice',
    prompt: 'Er muss ___ beeilen.',
    options: ['sich', 'ihm', 'ihn', 'ihm selbst'],
    answer: 0,
    explain: '3인칭 재귀대명사는 sich: Er muss sich beeilen.'
  },
  {
    id: 'q061',
    sec: 4,
    topic: 's4-reflexive',
    type: 'order',
    prompt: '나는 손을 씻는다.',
    tokens: ['Ich', 'wasche', 'mir', 'die', 'Hände.'],
    explain: '목적어가 따로 있으면 여격 재귀 mir: Ich wasche mir die Hände.'
  },
  {
    id: 'q062',
    sec: 4,
    topic: 's4-comparison',
    type: 'blank',
    prompt: 'Berlin ist größer ___ Hamburg.',
    hint: '비교 대상',
    answers: ['als'],
    explain: '비교급 뒤에는 als: größer als Hamburg.'
  },
  {
    id: 'q063',
    sec: 4,
    topic: 's4-comparison',
    type: 'blank',
    prompt: 'Sie ist genauso groß ___ ich.',
    hint: '같은 정도',
    answers: ['wie'],
    explain: 'genauso … wie (같은 정도). 비교급과만 als.'
  },
  {
    id: 'q064',
    sec: 4,
    topic: 's4-comparison',
    type: 'choice',
    prompt: 'gern의 비교급·최상급으로 맞는 것',
    options: ['lieber / am liebsten', 'gerner / am gernsten', 'mehr gern / am meisten gern', 'lieber / am liebersten'],
    answer: 0,
    explain: 'gern → lieber → am liebsten (불규칙).'
  },
  {
    id: 'q065',
    sec: 4,
    topic: 's4-comparison',
    type: 'blank',
    prompt: 'Das ist das ___ Geschenk.',
    hint: 'schön · 최상급(정관사 앞)',
    answers: ['schönste'],
    explain: '최상급 명사 앞: das schönste Geschenk.'
  },
  {
    id: 'q066',
    sec: 5,
    topic: 's5-relative',
    type: 'blank',
    prompt: 'Das ist der Mann, ___ dort arbeitet.',
    hint: '관계대명사 · 주격 남성',
    answers: ['der'],
    explain: '선행사 der Mann(남성), 관계절 안 주격 → der.'
  },
  {
    id: 'q067',
    sec: 5,
    topic: 's5-relative',
    type: 'blank',
    prompt: 'Die Frau, ___ ich gestern gesehen habe, ist meine Tante.',
    hint: '관계대명사 · 대격 여성',
    answers: ['die'],
    explain: '선행사 die Frau(여성), 내가 본 대상(대격) → die(여성 대격).'
  },
  {
    id: 'q068',
    sec: 5,
    topic: 's5-relative',
    type: 'blank',
    prompt: 'Das Kind, ___ ich helfe, wohnt nebenan.',
    hint: '관계대명사 · helfen + 여격',
    answers: ['dem'],
    explain: 'helfen은 여격, 선행사 das Kind(중성) → dem.'
  },
  {
    id: 'q069',
    sec: 5,
    topic: 's5-relative',
    type: 'choice',
    prompt: '바른 문장은?',
    options: [
      'Die Stadt, in der ich wohne, ist klein.',
      'Die Stadt, in die ich wohne, ist klein.',
      'Die Stadt, in dem ich wohne, ist klein.',
      'Die Stadt, in den ich wohne, ist klein.'
    ],
    answer: 0,
    explain: 'wohnen은 위치 → in + 여격, Stadt는 여성 → in der.'
  },
  {
    id: 'q070',
    sec: 5,
    topic: 's5-relative',
    type: 'order',
    prompt: '이게 내가 너에게 이야기했던 책이야.',
    tokens: ['Das', 'ist', 'das', 'Buch,', 'von', 'dem', 'ich', 'dir', 'erzählt', 'habe.'],
    explain: '전치사 von + 여격 관계대명사 dem, 관계절 동사는 끝(erzählt habe).'
  },
  {
    id: 'q071',
    sec: 5,
    topic: 's5-passiv',
    type: 'blank',
    prompt: 'Das Haus ___ gebaut.',
    hint: 'werden · 현재 3인칭 단수',
    answers: ['wird'],
    explain: '진행 수동 현재: werden + PP → Das Haus wird gebaut.'
  },
  {
    id: 'q072',
    sec: 5,
    topic: 's5-passiv',
    type: 'blank',
    prompt: 'Das Haus ist gebaut ___.',
    hint: '완료 수동의 werden',
    answers: ['worden'],
    explain: '완료 수동은 PP + worden (geworden X).'
  },
  {
    id: 'q073',
    sec: 5,
    topic: 's5-passiv',
    type: 'choice',
    prompt: '상태 수동(Zustandspassiv)으로 맞는 것',
    options: [
      'Die Tür ist geschlossen.',
      'Die Tür wird geschlossen.',
      'Die Tür ist geschlossen worden.',
      'Die Tür wurde schließen.'
    ],
    answer: 0,
    explain: '상태 수동 = sein + Partizip II: 문이 닫혀 있다.'
  },
  {
    id: 'q074',
    sec: 5,
    topic: 's5-passiv',
    type: 'blank',
    prompt: 'Das Problem muss sofort ___ werden.',
    hint: 'lösen · Partizip II',
    answers: ['gelöst'],
    explain: '모달 수동: 모달 + PP + werden → muss … gelöst werden.'
  },
  {
    id: 'q075',
    sec: 5,
    topic: 's5-passiv',
    type: 'order',
    prompt: '그 자전거는 내 아버지에 의해 수리되었다.',
    tokens: ['Das', 'Fahrrad', 'wurde', 'von', 'meinem', 'Vater', 'repariert.'],
    explain: '진행 수동 과거: wurde + PP(repariert), 행동 주체 von + 여격.'
  },
  {
    id: 'q076',
    sec: 5,
    topic: 's5-plusquamperfekt',
    type: 'blank',
    prompt: 'Nachdem wir gegessen ___, gingen wir spazieren.',
    hint: 'haben · Plusquamperfekt',
    answers: ['hatten'],
    explain: 'nachdem절이 먼저 일어난 일 → Plusquamperfekt hatten gegessen.'
  },
  {
    id: 'q077',
    sec: 5,
    topic: 's5-plusquamperfekt',
    type: 'blank',
    prompt: 'Er ___ das Buch schon gelesen, bevor der Film kam.',
    hint: 'haben · Plusquamperfekt',
    answers: ['hatte'],
    explain: '과거보다 먼저 읽었음 → hatte gelesen.'
  },
  {
    id: 'q078',
    sec: 5,
    topic: 's5-plusquamperfekt',
    type: 'blank',
    prompt: 'Nachdem sie in Berlin angekommen ___, besuchte sie ihre Freundin.',
    hint: 'sein · Plusquamperfekt',
    answers: ['war'],
    explain: 'ankommen은 이동 동사 → war angekommen.'
  },
  {
    id: 'q079',
    sec: 6,
    topic: 's6-genitiv',
    type: 'blank',
    prompt: 'Das ist das Auto ___ Vaters.',
    hint: 'mein · 2격 남성',
    answers: ['meines'],
    explain: '2격 남성: meines Vaters (명사에도 -s).'
  },
  {
    id: 'q080',
    sec: 6,
    topic: 's6-genitiv',
    type: 'blank',
    prompt: 'Die Farbe ___ Wand ist weiß.',
    hint: '2격 여성 정관사',
    answers: ['der'],
    explain: '여성 2격 정관사는 der: die Farbe der Wand.'
  },
  {
    id: 'q081',
    sec: 6,
    topic: 's6-genitiv',
    type: 'blank',
    prompt: '___ des Regens bleiben wir zu Hause.',
    hint: '~때문에',
    answers: ['Wegen'],
    explain: 'wegen + 2격: wegen des Regens.'
  },
  {
    id: 'q082',
    sec: 6,
    topic: 's6-genitiv',
    type: 'choice',
    prompt: '2격을 올바르게 쓴 것은?',
    options: ['trotz der Kälte', 'trotz die Kälte', 'trotz dem Kälte', 'trotz der Kälten'],
    answer: 0,
    explain: 'trotz + 2격, Kälte는 여성 → trotz der Kälte.'
  },
  {
    id: 'q083',
    sec: 6,
    topic: 's6-genitiv',
    type: 'blank',
    prompt: 'Während ___ Ferien fahren wir nach Deutschland.',
    hint: '2격 복수 정관사',
    answers: ['der'],
    explain: '복수 2격 정관사는 der: während der Ferien.'
  },
  {
    id: 'q084',
    sec: 6,
    topic: 's6-ndeklination',
    type: 'blank',
    prompt: 'Ich sehe ___ Studenten.',
    hint: 'Student · 대격',
    answers: ['den'],
    explain: 'N-변화: der Student → den Studenten.'
  },
  {
    id: 'q085',
    sec: 6,
    topic: 's6-ndeklination',
    type: 'blank',
    prompt: 'Ich helfe ___ Nachbarn.',
    hint: 'Nachbar · 여격',
    answers: ['dem'],
    explain: 'N-변화: der Nachbar → dem Nachbarn.'
  },
  {
    id: 'q086',
    sec: 6,
    topic: 's6-ndeklination',
    type: 'blank',
    prompt: 'Das ist das Fahrrad ___ Jungen.',
    hint: 'Junge · 2격',
    answers: ['des'],
    explain: 'der Junge → des Jungen.'
  },
  {
    id: 'q087',
    sec: 6,
    topic: 's6-ndeklination',
    type: 'choice',
    prompt: 'N-변화 명사가 아닌 것은?',
    options: ['der Tisch', 'der Student', 'der Junge', 'der Nachbar'],
    answer: 0,
    explain: 'der Tisch는 규칙 남성 명사(den Tisch). 나머지는 N-변화.'
  },
  {
    id: 'q088',
    sec: 6,
    topic: 's6-konjunktionen',
    type: 'blank',
    prompt: 'Ich trinke keinen Kaffee, ___ Tee.',
    hint: '~가 아니라',
    answers: ['sondern'],
    explain: '앞에 부정이 있을 때 "그게 아니라"는 sondern.'
  },
  {
    id: 'q089',
    sec: 6,
    topic: 's6-konjunktionen',
    type: 'order',
    prompt: '그는 아프다. 그래서 그는 집에 머문다.',
    tokens: ['Er', 'ist', 'krank,', 'deshalb', 'bleibt', 'er', 'zu', 'Hause.'],
    explain: 'deshalb는 부사라 1번 자리를 차지 → 동사 bleibt + 주어 er(도치).'
  },
  {
    id: 'q090',
    sec: 6,
    topic: 's6-konjunktionen',
    type: 'choice',
    prompt: '바른 문장은?',
    options: [
      'Es regnet, deshalb bleiben wir zu Hause.',
      'Es regnet, deshalb wir bleiben zu Hause.',
      'Es regnet, denn bleiben wir zu Hause.',
      'Es regnet, trotzdem wir bleiben zu Hause.'
    ],
    answer: 0,
    explain: 'deshalb·trotzdem 뒤에는 동사+주어 도치. denn은 어순 그대로라 denn wir bleiben도 맞지만 보기에 없다.'
  },
  {
    id: 'q091',
    sec: 6,
    topic: 's6-da-wo',
    type: 'blank',
    prompt: 'Ich interessiere mich für Fußball. Ich interessiere mich ___.',
    hint: 'für + 사물',
    answers: ['dafür'],
    explain: '사물 지시는 da + für = dafür.'
  },
  {
    id: 'q092',
    sec: 6,
    topic: 's6-da-wo',
    type: 'blank',
    prompt: '___ wartest du? (무엇을 기다리니?)',
    hint: 'auf + 사물 의문',
    answers: ['Worauf'],
    explain: 'wo + (r) + auf = worauf. 사물 질문.'
  },
  {
    id: 'q093',
    sec: 6,
    topic: 's6-da-wo',
    type: 'choice',
    prompt: '"너는 누구를 기다리니?"로 맞는 것은?',
    options: ['Auf wen wartest du?', 'Worauf wartest du?', 'Wen wartest du?', 'Für wen wartest du?'],
    answer: 0,
    explain: '사람 질문은 전치사 + wen: Auf wen wartest du?'
  },
  {
    id: 'q094',
    sec: 6,
    topic: 's6-zu-infinitiv',
    type: 'blank',
    prompt: 'Ich versuche, pünktlich ___ sein.',
    hint: 'zu 부정사',
    answers: ['zu'],
    explain: 'zu + 원형: pünktlich zu sein.'
  },
  {
    id: 'q095',
    sec: 6,
    topic: 's6-zu-infinitiv',
    type: 'blank',
    prompt: 'Ich habe vergessen, die Tür ___.',
    hint: 'zumachen · zu 부정사',
    answers: ['zuzumachen'],
    explain: '분리동사 zumachen → zu + zumachen = zuzumachen (전철 zu + zu + machen).'
  },
  {
    id: 'q096',
    sec: 6,
    topic: 's6-zu-infinitiv',
    type: 'choice',
    prompt: '분리동사 aufstehen의 zu 부정사로 맞는 것은?',
    options: ['aufzustehen', 'zu aufstehen', 'aufstehen zu', 'auf zu stehen'],
    answer: 0,
    explain: '분리동사는 전철과 어간 사이에 zu: aufzustehen.'
  },
  {
    id: 'q097',
    sec: 7,
    topic: 's7-konjunktiv2',
    type: 'blank',
    prompt: 'Wenn ich Zeit ___, würde ich dir helfen.',
    hint: 'haben · Konjunktiv II',
    answers: ['hätte'],
    explain: '가정법 현재: haben → hätte.'
  },
  {
    id: 'q098',
    sec: 7,
    topic: 's7-konjunktiv2',
    type: 'blank',
    prompt: 'Ich ___ jetzt gern am Strand.',
    hint: 'sein · Konjunktiv II',
    answers: ['wäre'],
    explain: 'sein의 접속법 II는 wäre.'
  },
  {
    id: 'q099',
    sec: 7,
    topic: 's7-konjunktiv2',
    type: 'blank',
    prompt: '___ Sie langsamer sprechen?',
    hint: 'können · 공손한 질문',
    answers: ['Könnten'],
    explain: '공손한 부탁은 Könnten Sie …? (können → könnte).'
  },
  {
    id: 'q100',
    sec: 7,
    topic: 's7-konjunktiv2',
    type: 'choice',
    prompt: '바른 문장은?',
    options: [
      'Wenn ich Zeit hätte, würde ich mehr lesen.',
      'Wenn ich Zeit würde haben, würde ich mehr lesen.',
      'Wenn ich Zeit hätte, würde ich mehr lese.',
      'Wenn ich Zeit hätte, ich würde mehr lesen.'
    ],
    answer: 0,
    explain: 'würde + 원형(lesen), 주절은 도치: würde ich.'
  },
  {
    id: 'q101',
    sec: 7,
    topic: 's7-konjunktiv2',
    type: 'order',
    prompt: '만약 우리가 베를린에 있다면, 그 경기를 볼 수 있을 텐데.',
    tokens: ['Wenn', 'wir', 'in', 'Berlin', 'wären,', 'könnten', 'wir', 'das', 'Spiel', 'sehen.'],
    explain: 'Wenn절 동사 끝(wären), 주절은 동사+주어 도치(könnten wir).'
  },
  {
    id: 'q102',
    sec: 7,
    topic: 's7-konjunktiv1',
    type: 'blank',
    prompt: 'Er sagt, er ___ keine Zeit.',
    hint: 'haben · Konjunktiv I',
    answers: ['habe'],
    explain: '간접화법 3인칭 단수: er habe.'
  },
  {
    id: 'q103',
    sec: 7,
    topic: 's7-konjunktiv1',
    type: 'blank',
    prompt: 'Sie erzählt, sie ___ in Berlin gewesen.',
    hint: 'sein · Konjunktiv I',
    answers: ['sei'],
    explain: '간접화법 sein 3인칭 단수는 sei.'
  },
  {
    id: 'q104',
    sec: 7,
    topic: 's7-konjunktiv1',
    type: 'choice',
    prompt: 'Konjunktiv I 3인칭 단수 형태가 아닌 것은?',
    options: ['ist', 'sei', 'habe', 'komme'],
    answer: 0,
    explain: 'ist는 직설법. 간접화법은 sei, habe, komme를 쓴다.'
  },
  {
    id: 'q105',
    sec: 7,
    topic: 's7-partizipial',
    type: 'blank',
    prompt: 'Das ___ Kind liegt im Bett.',
    hint: 'schlafen · Partizip I + 어미',
    answers: ['schlafende'],
    explain: 'Partizip I schlafend는 능동·진행("자고 있는"). 정관사 뒤 -e: das schlafende Kind.'
  },
  {
    id: 'q106',
    sec: 7,
    topic: 's7-partizipial',
    type: 'choice',
    prompt: '"삶은 달걀"을 뜻하는 표현은?',
    options: ['das gekochte Ei', 'das kochende Ei', 'das kochen Ei', 'das gekocht Ei'],
    answer: 0,
    explain: 'Partizip II(수동·완료) gekocht + 어미 -e: das gekochte Ei. kochende는 끓고 있는.'
  },
  {
    id: 'q107',
    sec: 7,
    topic: 's7-partizipial',
    type: 'blank',
    prompt: 'Die ___ Eier sind noch warm.',
    hint: 'kochen · Partizip II 복수',
    answers: ['gekochten'],
    explain: '복수 정관사 뒤 -en: die gekochten Eier.'
  },
  {
    id: 'q108',
    sec: 7,
    topic: 's7-nominalisierung',
    type: 'blank',
    prompt: 'Das ___ macht mir Spaß.',
    hint: 'lesen · 명사화',
    answers: ['Lesen'],
    explain: '동사 명사화는 대문자 + 중성: das Lesen.'
  },
  {
    id: 'q109',
    sec: 7,
    topic: 's7-nominalisierung',
    type: 'choice',
    prompt: '-ung으로 끝나는 명사의 성은?',
    options: ['항상 여성(die)', '항상 남성(der)', '항상 중성(das)', '단어마다 다르다'],
    answer: 0,
    explain: '-ung 명사는 예외 없이 여성: die Wohnung, die Rechnung.'
  },
  {
    id: 'q110',
    sec: 7,
    topic: 's7-nominalisierung',
    type: 'blank',
    prompt: '___ dem Essen gehen wir spazieren.',
    hint: '~후에(2격)',
    answers: ['Nach'],
    explain: 'nach + 여격: nach dem Essen(식사 후).'
  },
  {
    id: 'q111',
    sec: 8,
    topic: 's8-double-conj',
    type: 'blank',
    prompt: 'Ich trinke weder Kaffee ___ Alkohol.',
    hint: 'weder … ?',
    answers: ['noch'],
    explain: 'weder … noch (~도 …도 아니다).'
  },
  {
    id: 'q112',
    sec: 8,
    topic: 's8-double-conj',
    type: 'blank',
    prompt: 'Je mehr ich übe, ___ besser wird mein Deutsch.',
    hint: '~할수록 더',
    answers: ['desto'],
    explain: 'je … desto (~할수록 더).'
  },
  {
    id: 'q113',
    sec: 8,
    topic: 's8-double-conj',
    type: 'choice',
    prompt: '바른 문장은?',
    options: [
      'Je mehr ich lerne, desto besser verstehe ich.',
      'Je mehr ich lerne, desto besser ich verstehe.',
      'Je mehr lerne ich, desto besser verstehe ich.',
      'Je mehr ich lerne, desto ich verstehe besser.'
    ],
    answer: 0,
    explain: 'je절은 동사 끝, desto절은 동사 2번 자리(도치).'
  },
  {
    id: 'q114',
    sec: 8,
    topic: 's8-double-conj',
    type: 'blank',
    prompt: 'Er ist nicht nur klug, ___ auch freundlich.',
    hint: 'nicht nur … ? … auch',
    answers: ['sondern'],
    explain: 'nicht nur … sondern auch …'
  },
  {
    id: 'q115',
    sec: 8,
    topic: 's8-double-conj',
    type: 'order',
    prompt: '연습하면 할수록 내 독일어는 더 좋아진다.',
    tokens: ['Je', 'mehr', 'ich', 'übe,', 'desto', 'besser', 'wird', 'mein', 'Deutsch.'],
    explain: 'je절(동사 übe 끝) + desto절(동사 wird + 주어 mein Deutsch).'
  },
  {
    id: 'q116',
    sec: 8,
    topic: 's8-zu-infinitive',
    type: 'blank',
    prompt: 'Ich lerne Deutsch, ___ in Deutschland zu studieren.',
    hint: '~하기 위해',
    answers: ['um'],
    explain: 'um … zu + 원형(목적).'
  },
  {
    id: 'q117',
    sec: 8,
    topic: 's8-zu-infinitive',
    type: 'blank',
    prompt: 'Er ging nach Hause, ___ ein Wort zu sagen.',
    hint: '~하지 않고',
    answers: ['ohne'],
    explain: 'ohne … zu + 원형(~하지 않고).'
  },
  {
    id: 'q118',
    sec: 8,
    topic: 's8-zu-infinitive',
    type: 'blank',
    prompt: '___ fernzusehen, liest sie ein Buch.',
    hint: '~하는 대신',
    answers: ['Anstatt'],
    explain: 'anstatt … zu + 원형(~하는 대신): Anstatt fernzusehen, …'
  },
  {
    id: 'q119',
    sec: 8,
    topic: 's8-zu-infinitive',
    type: 'choice',
    prompt: '주어가 다를 때 목적을 표현하는 바른 문장은?',
    options: [
      'Ich lerne Deutsch, damit meine Mutter stolz ist.',
      'Ich lerne Deutsch, um meine Mutter stolz ist.',
      'Ich lerne Deutsch, um meine Mutter stolz zu sein.',
      'Ich lerne Deutsch, ohne meine Mutter stolz ist.'
    ],
    answer: 0,
    explain: '주어가 다르면 damit + 종속절(동사 끝): damit meine Mutter stolz ist.'
  },
  {
    id: 'q120',
    sec: 8,
    topic: 's8-relative-advanced',
    type: 'blank',
    prompt: 'Das ist alles, ___ ich weiß.',
    hint: '관계대명사 · alles 뒤',
    answers: ['was'],
    explain: 'alles, nichts, etwas 뒤에는 was.'
  },
  {
    id: 'q121',
    sec: 8,
    topic: 's8-relative-advanced',
    type: 'blank',
    prompt: 'Die Stadt, ___ ich wohne, ist nicht groß.',
    hint: '장소 관계대명사',
    answers: ['wo'],
    explain: '장소 선행사 뒤 관계대명사 wo.'
  },
  {
    id: 'q122',
    sec: 8,
    topic: 's8-relative-advanced',
    type: 'blank',
    prompt: 'Das Thema, ___ wir sprechen, ist wichtig.',
    hint: '사물 + über',
    answers: ['worüber'],
    explain: '사물 + über → wo + r + über = worüber.'
  },
  {
    id: 'q123',
    sec: 8,
    topic: 's8-relative-advanced',
    type: 'choice',
    prompt: '사람 + 전치사 관계대명사로 맞는 것은?',
    options: [
      'Der Freund, mit dem ich reise, heißt Max.',
      'Der Freund, womit ich reise, heißt Max.',
      'Der Freund, mit was ich reise, heißt Max.',
      'Der Freund, mit den ich reise, heißt Max.'
    ],
    answer: 0,
    explain: '사람에는 전치사 + 관계대명사: mit dem (여격 남성).'
  },
  {
    id: 'q124',
    sec: 8,
    topic: 's8-konjunktiv2-vergangenheit',
    type: 'blank',
    prompt: 'Wenn ich das gewusst ___, wäre ich nicht gekommen.',
    hint: 'haben · 과거 가정법',
    answers: ['hätte'],
    explain: '과거 가정법: hätte + Partizip II(gewusst).'
  },
  {
    id: 'q125',
    sec: 8,
    topic: 's8-konjunktiv2-vergangenheit',
    type: 'blank',
    prompt: 'Du ___ mir helfen können.',
    hint: 'haben · du · 과거 가정법',
    answers: ['hättest'],
    explain: 'du hättest … helfen können.'
  },
  {
    id: 'q126',
    sec: 8,
    topic: 's8-konjunktiv2-vergangenheit',
    type: 'choice',
    prompt: '과거 가정법으로 맞는 것은?',
    options: [
      'Ich wäre früher gekommen.',
      'Ich hätte früher gekommen.',
      'Ich würde früher gekommen.',
      'Ich war früher gekommen.'
    ],
    answer: 0,
    explain: 'kommen은 이동 동사라 sein → wäre gekommen. Ich war früher gekommen은 Plusquamperfekt(직설법).'
  },
  {
    id: 'q127',
    sec: 8,
    topic: 's8-futur',
    type: 'blank',
    prompt: 'Ich ___ morgen nach Berlin fahren.',
    hint: 'werden · ich',
    answers: ['werde'],
    explain: 'Futur I: werden + Infinitiv → Ich werde … fahren.'
  },
  {
    id: 'q128',
    sec: 8,
    topic: 's8-futur',
    type: 'blank',
    prompt: 'Es ___ bald regnen.',
    hint: 'werden · 3인칭 단수',
    answers: ['wird'],
    explain: 'werden 3인칭 단수 wird + 원형 regnen.'
  },
  {
    id: 'q129',
    sec: 8,
    topic: 's8-futur',
    type: 'choice',
    prompt: '일상 회화에서 미래를 가장 자연스럽게 표현한 것은?',
    options: [
      'Morgen fahre ich nach Berlin.',
      'Morgen ich fahre nach Berlin.',
      'Morgen werde ich nach Berlin gefahren.',
      'Morgen fahren ich nach Berlin.'
    ],
    answer: 0,
    explain: '일상 미래는 현재시제 + 시간 부사가 가장 흔하다. 동사는 2번 자리(도치).'
  }
];

window.G_SHEETS = [
  {
    id: 'definite',
    cat: '관사·대명사',
    title: 'the(정관사) 자리별 모양 (der / die / das)',
    head: ['자리', '남성', '여성', '중성', '복수'],
    rows: [
      ['누가 (주격)', 'der', 'die', 'das', 'die'],
      ['무엇을 (대격)', 'den', 'die', 'das', 'die'],
      ['~에게 (여격)', 'dem', 'der', 'dem', 'den + …n'],
      ['~의 (2격)', 'des + …(e)s', 'der', 'des + …(e)s', 'der']
    ],
    note: '복수 "~에게"는 관사 den + 명사에 -n: die Kinder → den Kindern (den Eltern, den Autos는 그대로).'
  },
  {
    id: 'indefinite',
    cat: '관사·대명사',
    title: 'a(ein) · kein 자리별 모양',
    head: ['자리', '남성', '여성', '중성', '복수'],
    rows: [
      ['누가', 'ein · kein', 'eine · keine', 'ein · kein', '— · keine'],
      ['무엇을', 'einen · keinen', 'eine · keine', 'ein · kein', '— · keine'],
      ['~에게', 'einem · keinem', 'einer · keiner', 'einem · keinem', '— · keinen + …n'],
      ['~의', 'eines · keines', 'einer · keiner', 'eines · keines', '— · keiner']
    ],
    note: '소유관사(mein, dein, sein, ihr, unser, euer, Ihr)도 같은 끝을 써요. euer는 끝 앞에서 e가 빠져요: eure, euren.'
  },
  {
    id: 'pronouns',
    cat: '관사·대명사',
    title: '인칭대명사 자리별 모양',
    head: ['인칭', '누가 (주격)', '무엇을 (대격)', '~에게 (여격)', '~의 (2격)'],
    rows: [
      ['ich', 'ich', 'mich', 'mir', 'meiner'],
      ['du', 'du', 'dich', 'dir', 'deiner'],
      ['er', 'er', 'ihn', 'ihm', 'seiner'],
      ['sie(그녀)', 'sie', 'sie', 'ihr', 'ihrer'],
      ['es', 'es', 'es', 'ihm', 'seiner'],
      ['wir', 'wir', 'uns', 'uns', 'unser'],
      ['ihr', 'ihr', 'euch', 'euch', 'euer'],
      ['sie / Sie', 'sie / Sie', 'sie / Sie', 'ihnen / Ihnen', 'ihrer / Ihrer']
    ],
    note: '"~의" 인칭대명사는 드물게 써요. 재귀대명사: mich, dich, sich, uns, euch, sich (~에게: mir, dir, sich, uns, euch, sich).'
  },
  {
    id: 'possessive',
    cat: '관사·대명사',
    title: '소유관사 자리별 모양 (mein-)',
    head: ['자리', '남성', '여성', '중성', '복수'],
    rows: [
      ['누가', 'mein Vater', 'meine Mutter', 'mein Kind', 'meine Eltern'],
      ['무엇을', 'meinen Vater', 'meine Mutter', 'mein Kind', 'meine Eltern'],
      ['~에게', 'meinem Vater', 'meiner Mutter', 'meinem Kind', 'meinen Eltern'],
      ['~의', 'meines Vaters', 'meiner Mutter', 'meines Kindes', 'meiner Eltern']
    ],
    note: '어간: mein-, dein-, sein-, ihr-, unser-, euer-(eure-), Ihr-. sein=그의/그것의, ihr=그녀의/그들의, Ihr=당신의.'
  },
  {
    id: 'irregular-verbs',
    cat: '동사',
    title: '자주 쓰는 불규칙 동사 3단 변화',
    head: ['동사', '지금 3인칭', '과거', '과거분사', '뜻'],
    rows: [
      ['sein', 'ist', 'war', 'gewesen', '~이다'],
      ['haben', 'hat', 'hatte', 'gehabt', '가지다'],
      ['werden', 'wird', 'wurde', 'geworden', '~이 되다'],
      ['gehen', 'geht', 'ging', 'gegangen', '가다'],
      ['kommen', 'kommt', 'kam', 'gekommen', '오다'],
      ['fahren', 'fährt', 'fuhr', 'gefahren', '타고 가다'],
      ['fliegen', 'fliegt', 'flog', 'geflogen', '날아가다'],
      ['sprechen', 'spricht', 'sprach', 'gesprochen', '말하다'],
      ['lesen', 'liest', 'las', 'gelesen', '읽다'],
      ['schreiben', 'schreibt', 'schrieb', 'geschrieben', '쓰다'],
      ['nehmen', 'nimmt', 'nahm', 'genommen', '잡다, 가지다'],
      ['essen', 'isst', 'aß', 'gegessen', '먹다'],
      ['trinken', 'trinkt', 'trank', 'getrunken', '마시다'],
      ['sehen', 'sieht', 'sah', 'gesehen', '보다'],
      ['geben', 'gibt', 'gab', 'gegeben', '주다'],
      ['finden', 'findet', 'fand', 'gefunden', '찾다, 생각하다'],
      ['bleiben', 'bleibt', 'blieb', 'geblieben', '머물다'],
      ['schlafen', 'schläft', 'schlief', 'geschlafen', '자다'],
      ['helfen', 'hilft', 'half', 'geholfen', '돕다'],
      ['treffen', 'trifft', 'traf', 'getroffen', '만나다'],
      ['laufen', 'läuft', 'lief', 'gelaufen', '달리다, 걷다'],
      ['rufen', 'ruft', 'rief', 'gerufen', '부르다'],
      ['stehen', 'steht', 'stand', 'gestanden', '서다'],
      ['sitzen', 'sitzt', 'saß', 'gesessen', '앉아 있다'],
      ['liegen', 'liegt', 'lag', 'gelegen', '누워 있다'],
      ['wissen', 'weiß', 'wusste', 'gewusst', '알다'],
      ['denken', 'denkt', 'dachte', 'gedacht', '생각하다'],
      ['bringen', 'bringt', 'brachte', 'gebracht', '가져오다'],
      ['verstehen', 'versteht', 'verstand', 'verstanden', '이해하다'],
      ['vergessen', 'vergisst', 'vergaß', 'vergessen', '잊다'],
      ['verlieren', 'verliert', 'verlor', 'verloren', '잃다'],
      ['beginnen', 'beginnt', 'begann', 'begonnen', '시작하다'],
      ['anrufen', 'ruft an', 'rief an', 'angerufen', '전화하다'],
      ['aufstehen', 'steht auf', 'stand auf', 'aufgestanden', '일어나다']
    ],
    note: '떨어지는 동사는 과거분사에 앞부분+ge: aufgestanden, angerufen. 안 떨어지는 동사(be-, ge-, er-, ver-, ent-…)와 -ieren 동사는 ge- 없음: verstanden, studiert.'
  },
  {
    id: 'modal-verbs',
    cat: '동사',
    title: '느낌·의지 도우미 동사 현재 · 과거',
    head: [
      '인칭',
      'können (~할 수 있다)',
      'müssen (~해야 한다)',
      'wollen (~하겠다)',
      'dürfen (~해도 된다)',
      'sollen (~하는 게 좋다)',
      'mögen / möchten (~좋아하다 / ~하고 싶다)'
    ],
    rows: [
      ['ich', 'kann', 'muss', 'will', 'darf', 'soll', 'mag / möchte'],
      ['du', 'kannst', 'musst', 'willst', 'darfst', 'sollst', 'magst / möchtest'],
      ['er/sie/es', 'kann', 'muss', 'will', 'darf', 'soll', 'mag / möchte'],
      ['wir', 'können', 'müssen', 'wollen', 'dürfen', 'sollen', 'mögen / möchten'],
      ['ihr', 'könnt', 'müsst', 'wollt', 'dürft', 'sollt', 'mögt / möchtet'],
      ['sie/Sie', 'können', 'müssen', 'wollen', 'dürfen', 'sollen', 'mögen / möchten']
    ],
    note: '어순: 도우미 동사 2번 자리 + 진짜 동사 원형 문장 끝. 과거: konnte, musste, wollte, durfte, sollte, mochte.'
  },
  {
    id: 'sein-haben-werden',
    cat: '동사',
    title: 'sein · haben · werden 현재와 과거',
    head: ['인칭', 'sein 지금 (~이다)', 'haben 지금 (가지다)', 'werden 지금 (~이 되다)', 'sein 과거', 'haben 과거', 'werden 과거'],
    rows: [
      ['ich', 'bin', 'habe', 'werde', 'war', 'hatte', 'wurde'],
      ['du', 'bist', 'hast', 'wirst', 'warst', 'hattest', 'wurdest'],
      ['er/sie/es', 'ist', 'hat', 'wird', 'war', 'hatte', 'wurde'],
      ['wir', 'sind', 'haben', 'werden', 'waren', 'hatten', 'wurden'],
      ['ihr', 'seid', 'habt', 'werdet', 'wart', 'hattet', 'wurdet'],
      ['sie/Sie', 'sind', 'haben', 'werden', 'waren', 'hatten', 'wurden']
    ],
    note: '수동태 완료: ist + 과거분사 + worden (geworden 아님).'
  },
  {
    id: 'konjunktiv2',
    cat: '동사',
    title: '사실 아닌 상상·공손한 말 핵심 모양 (접속법 II)',
    head: ['동사', '접속법 II (ich, du, er, wir, ihr, sie)'],
    rows: [
      ['sein', 'wäre, wärst, wäre, wären, wärt, wären'],
      ['haben', 'hätte, hättest, hätte, hätten, hättet, hätten'],
      ['werden', 'würde, würdest, würde, würden, würdet, würden'],
      ['können', 'könnte, könntest, könnte, könnten, könntet, könnten'],
      ['müssen', 'müsste, müsstest, müsste, müssten, müsstet, müssten'],
      ['dürfen', 'dürfte, dürftest, dürfte, dürften, dürftet, dürften'],
      ['sollen', 'sollte, solltest, sollte, sollten, solltet, sollten'],
      ['mögen', 'möchte, möchtest, möchte, möchten, möchtet, möchten'],
      ['일반동사', 'würde + 원형 (Ich würde gehen.)'],
      ['과거 가정법', 'hätte / wäre + 과거분사 (Ich wäre gekommen.)']
    ],
    note: '상상·공손·조언: Wenn ich Zeit hätte, würde ich … / Könnten Sie …?'
  },
  {
    id: 'adj-definite',
    cat: '형용사',
    title: '꾸밈말 꼬리 — the(정관사) 뒤',
    head: ['자리', '남성', '여성', '중성', '복수'],
    rows: [
      ['누가', 'der gute Mann', 'die gute Frau', 'das gute Kind', 'die guten Eltern'],
      ['무엇을', 'den guten Mann', 'die gute Frau', 'das gute Kind', 'die guten Eltern'],
      ['~에게', 'dem guten Mann', 'der guten Frau', 'dem guten Kind', 'den guten Eltern'],
      ['~의', 'des guten Mannes', 'der guten Frau', 'des guten Kindes', 'der guten Eltern']
    ],
    note: '-e는 "누가" 남·여·중 + "무엇을" 여·중, 딱 5곳. 나머지 전부 -en.'
  },
  {
    id: 'adj-indefinite',
    cat: '형용사',
    title: '꾸밈말 꼬리 — a(ein)·소유관사 뒤',
    head: ['자리', '남성', '여성', '중성', '복수(keine)'],
    rows: [
      ['누가', 'ein guter Mann', 'eine gute Frau', 'ein gutes Kind', 'keine guten Eltern'],
      ['무엇을', 'einen guten Mann', 'eine gute Frau', 'ein gutes Kind', 'keine guten Eltern'],
      ['~에게', 'einem guten Mann', 'einer guten Frau', 'einem guten Kind', 'keinen guten Eltern']
    ],
    note: '남성 "누가" -er, 중성 "누가/무엇을" -es, 여성 -e, 나머지 -en.'
  },
  {
    id: 'adj-zero',
    cat: '형용사',
    title: '꾸밈말 꼬리 — 관사 없을 때',
    head: ['자리', '남성', '여성', '중성', '복수'],
    rows: [
      ['누가', 'guter Wein', 'gute Milch', 'gutes Brot', 'gute Äpfel'],
      ['무엇을', 'guten Wein', 'gute Milch', 'gutes Brot', 'gute Äpfel'],
      ['~에게', 'gutem Wein', 'guter Milch', 'gutem Brot', 'guten Äpfeln']
    ],
    note: '관사 없이 명사가 나오면 형용사가 관사 끝을 대신해요. "~하다"로 서술할 때는 꼬리 없음: Das Buch ist gut.'
  },
  {
    id: 'prepositions',
    cat: '전치사',
    title: '전치사가 정하는 자리 한눈에',
    head: ['자리', '전치사', '예'],
    rows: [
      ['무엇을 (대격)', 'durch, für, gegen, ohne, um, bis, entlang', 'für meinen Vater, ohne mich, um die Ecke'],
      ['~에게 (여격)', 'aus, bei, mit, nach, seit, von, zu, gegenüber', 'mit dem Bus, bei meiner Tante, nach dem Essen'],
      [
        '~의 (2격)',
        'wegen, trotz, während, dank, statt, innerhalb, außerhalb',
        'wegen des Regens, trotz der Kälte, während der Ferien'
      ],
      [
        '양방향 (Wechsel)',
        'in, an, auf, über, unter, vor, hinter, neben, zwischen',
        '있다(어디에? 위치) → ~에게 / 가다(어디로? 방향) → 무엇을'
      ]
    ],
    note: '양방향 예: Ich gehe in die Schule.(무엇을) / Ich bin in der Schule.(~에게). 줄임말: im, ins, am, ans, zum, zur, beim, vom.'
  },
  {
    id: 'wechsel',
    cat: '전치사',
    title: '양방향 전치사 — 있다(위치) vs 가다(방향)',
    head: ['전치사', '위치 (어디에? → ~에게)', '방향 (어디로? → 무엇을)'],
    rows: [
      ['in', 'im Zimmer (in dem) — 방 안에', 'ins Zimmer (in das) — 방 안으로'],
      ['an', 'am Tisch — 테이블 곁에', 'ans Fenster — 창가로'],
      ['auf', 'auf dem Tisch — 테이블 위에', 'auf den Tisch — 테이블 위로'],
      ['über', 'über dem Tisch — 테이블 위 공중에', 'über die Straße — 길을 건너'],
      ['unter', 'unter dem Bett — 침대 아래에', 'unter das Bett — 침대 아래로'],
      ['vor', 'vor dem Haus — 집 앞에', 'vor das Haus — 집 앞으로'],
      ['hinter', 'hinter dem Haus — 집 뒤에', 'hinter das Haus — 집 뒤로'],
      ['neben', 'neben dem Haus — 집 옆에', 'neben das Haus — 집 옆으로'],
      ['zwischen', 'zwischen den Häusern — 집들 사이에', 'zwischen die Häuser — 집들 사이로']
    ],
    note: '움직임·방향 = 무엇을, 위치·정지 = ~에게.'
  },
  {
    id: 'word-order',
    cat: '문장 틀',
    title: '문장 어순 공식 한눈에',
    head: ['문장 종류', '공식', '예'],
    rows: [
      ['평서문', '[1번 자리] + 동사(2번) + 주어 + …', 'Heute lerne ich Deutsch.'],
      ['예/아니오 질문', '동사 + 주어 + …?', 'Lernst du Deutsch?'],
      ['W-질문', '의문사 + 동사 + 주어 + …?', 'Wo wohnst du?'],
      ['종속절 (weil/dass/wenn)', '접속사 + 주어 + … + 동사(끝)', '…, weil ich krank bin.'],
      ['도우미 동사와', '주어 + 도우미 동사(2번) + … + 원형(끝)', 'Ich muss heute lernen.'],
      ['현재완료', '주어 + haben/sein(2번) + … + 과거분사(끝)', 'Ich bin früh aufgestanden.'],
      ['수동태', '주어 + werden(2번) + … + 과거분사(끝)', 'Das Haus wird gebaut.'],
      ['zu + 동사원형', '…, (앞부분) + zu + 원형(끝)', 'Ich lerne, um zu bestehen.'],
      ['je … desto', 'je + [동사 끝], desto + [동사 2번]', 'Je mehr ich lerne, desto besser verstehe ich.']
    ],
    note: '동사는 항상 2번 자리, 나머지 동사 부분(앞부분·원형·과거분사)은 문장 끝.'
  }
];

window.G_QA = [
  {
    id: 'qa01',
    cat: '명사의 성',
    q: 'die Pizza에서 왜 die를 쓰나요? 화자가 여자라서?',
    a: '<b>아니에요. 말하는 사람이 남자인지 여자인지는 아무 상관 없어요.</b> 독일어 명사는 단어마다 <b>자기 성(der/die/das)</b>이 따로 정해져 있어요. 같은 사람이 말해도 명사마다 관사가 달라요.<br><br><b>der Apfel</b>(사과 · 남성) · <b>die Pizza</b>(피자 · 여성) · <b>das Brot</b>(빵 · 중성)<br><br>누가 말하든 <b>die Pizza, der Apfel, das Brot</b>로 똑같아요. 성은 단어에 붙은 꼬리표라서 <b>관사와 함께 통째로</b> 외워요.',
    keywords: ['Pizza', 'die Pizza', '화자', '성별', '여성명사', '왜 die']
  },
  {
    id: 'qa02',
    cat: '명사의 성',
    q: '왜 Pizza가 여성명사(die)인가요? 규칙이 있나요?',
    a: '<b>-a</b>로 끝나는 외국어 명사는 여성인 경우가 많아요: <b>die Pizza, die Cola, die Kamera, die Firma, die Aula, die Villa</b>.<br><br>예외도 같이 외워요: 사람을 가리키는 <b>der Opa, der Papa</b>, 그리고 <b>das Sofa, das Thema, das Klima</b>.<br><br>정리하면 <b>-a는 여성 쪽이 많지만 100%는 아니에요</b>. 확실한 규칙(-ung, -heit, -keit, -ion → 여성)을 먼저 믿고, -a는 참고만 해요.',
    keywords: ['Pizza', '여성명사', '-a', '어미', '규칙', 'Kamera', 'Firma']
  },
  {
    id: 'qa03',
    cat: '명사의 성',
    q: '여성명사 어미 규칙을 알려줘',
    a: '여성(die)은 <b>끝 글자(어미)만 보면 거의 맞혀요</b>.<br><br>• <b>-ung</b>: die Wohnung(집), die Zeitung(신문), die Rechnung(계산서), die Erfahrung(경험)<br>• <b>-heit / -keit</b>: die Freiheit(자유), die Gesundheit(건강), die Möglichkeit(가능성), die Schwierigkeit(어려움)<br>• <b>-schaft</b>: die Freundschaft(우정), die Landschaft(풍경)<br>• <b>-ion</b>: die Information(정보), die Diskussion(토론)<br>• <b>-tät / -ik / -ur</b>: die Universität(대학), die Musik(음악), die Natur(자연), die Kultur(문화)<br>• <b>-ei / -in</b>: die Bäckerei(빵집), die Lehrerin(여선생님)<br>• <b>-a / -e</b>(대부분): die Pizza, die Kamera, die Blume(꽃), die Schule(학교)<br><br>예외: <b>der Name, der Junge, das Ende</b>(-e), <b>der Opa, das Sofa</b>(-a).',
    keywords: ['여성명사', '-ung', '-heit', '-keit', '-ion', '-schaft', '-tät', '-ik', '-ei', '-in']
  },
  {
    id: 'qa04',
    cat: '명사의 성',
    q: '남성명사(der) 규칙과 예외를 알려줘',
    a: '남성(der)은 <b>남자·도구·시간·날씨·술</b>에서 많이 나와요.<br><br>• <b>-er</b>(직업·사람·도구): der Lehrer(선생님), der Computer, der Fahrer(운전자)<br>• <b>-ling / -ner / -or / -ismus / -ig</b>: der Frühling(봄), der Rentner(은퇴자), der Motor(엔진), der Tourismus(관광), der König(왕)<br>• <b>남자 사람</b>: der Mann(남자), der Vater(아빠), der Bruder(형제)<br>• <b>요일·월·계절</b>: der Montag(월요일), der Januar(1월), der Sommer(여름)<br>• <b>날씨</b>: der Regen(비), der Schnee(눈), der Wind(바람) / <b>술</b>: der Wein(와인), der Kaffee(커피)<br><br>예외: <b>die Mutter, die Tochter, die Schwester</b>(가족 여성), <b>das Fenster, das Messer, das Zimmer</b>(-er지만 중성).',
    keywords: ['남성명사', 'der', '-er', '-ling', '요일', '월', '계절', '날씨', '술', '예외']
  },
  {
    id: 'qa05',
    cat: '명사의 성',
    q: '중성명사(das) 규칙을 알려줘',
    a: '중성(das)은 <b>작은 것(-chen)·외래어·동사를 명사로 만든 말</b>에서 많이 나와요.<br><br>• <b>-chen / -lein</b>(작은 ~): das Mädchen(소녀), das Brötchen(빵), das Fräulein<br>• <b>-ment / -um / -o</b>: das Dokument, das Medikament(약), das Museum, das Zentrum / das Auto, das Foto, das Kino, das Büro<br>• <b>동사원형을 명사로</b>: das Essen(음식), das Lesen(읽기), das Schwimmen(수영)<br>• <b>Ge-</b>: das Gebäude(건물), das Geschenk(선물), das Getränk(음료)<br>• <b>-nis</b>: das Ergebnis(결과), das Zeugnis(성적표) — 예외: die Kenntnis<br><br>작은 것을 뜻하는 <b>-chen</b>은 사람에게 붙어도 항상 중성이에요: das Mädchen.',
    keywords: ['중성명사', 'das', '-chen', '-lein', '-ment', '-um', '-o', 'Ge-', '동사명사화', '-nis']
  },
  {
    id: 'qa06',
    cat: '명사의 성',
    q: 'Mädchen은 소녀인데 왜 das인가요?',
    a: '<b>-chen</b>은 "작은 ~"이라는 뜻을 붙이는 끝인데, 독일어에서는 이게 붙으면 <b>실제 성별보다 중성(das) 규칙이 이겨요</b>.<br><br>die Frau → <b>das Fräulein</b>, die Magd → <b>das Mädchen</b>, das Brot → <b>das Brötchen</b>.<br><br>그래서 다시 가리킬 때도 <b>es</b>를 써요: <b>Das Mädchen ist klein. Es spielt Fußball.</b>',
    keywords: ['Mädchen', 'das', '-chen', '지소형', '중성', 'Fräulein', 'es']
  },
  {
    id: 'qa07',
    cat: '관사·격',
    q: 'ein과 einen 차이가 뭐야?',
    a: '<b>ein</b>은 남성 "누가" 자리와 중성 "누가·무엇을" 자리, <b>einen</b>은 <b>남성 "무엇을" 자리</b>예요. 다시 말해 "무엇을" 자리에 남성 명사가 오면 ein이 einen으로 바뀌어요.<br><br>• Das ist <b>ein</b> Hund.(누가 — 개다)<br>• Ich habe <b>einen</b> Hund.(무엇을 — 개를 키운다)<br>• Das ist <b>ein</b> Buch. / Ich habe <b>ein</b> Buch.(중성은 안 바뀜)<br><br>여성은 둘 다 eine예요: Ich habe <b>eine</b> Katze.',
    keywords: ['ein', 'einen', '차이', '대격', '남성', '목적어']
  },
  {
    id: 'qa08',
    cat: '관사·격',
    q: 'der, den, dem은 언제 각각 쓰나요?',
    a: '남성 명사 하나를 기준으로 <b>누가 der → 무엇을 den → ~에게 dem → ~의 des</b>로 바뀌어요.<br><br>• <b>der</b> Mann kommt.(누가 — 남자가 온다)<br>• Ich sehe <b>den</b> Mann.(무엇을 — 남자를 본다)<br>• Ich helfe <b>dem</b> Mann.(~에게 — 남자를 돕는다)<br>• Das Auto <b>des</b> Mannes.(~의 — 남자의 차)<br><br>단, <b>der/dem</b>은 여성·복수에서도 다른 역할로 나오니 표로 함께 외워요.',
    keywords: ['der', 'den', 'dem', '남성', '주격', '대격', '여격', '2격', 'des']
  },
  {
    id: 'qa09',
    cat: '관사·격',
    q: '여성 명사는 격이 바뀌어도 die 그대로인가요?',
    a: '"누가"와 "무엇을" 자리에서는 <b>die</b> 그대로지만, "~에게"와 "~의" 자리에서는 <b>der</b>로 바뀌어요.<br><br>• <b>die</b> Frau kommt.(누가)<br>• Ich sehe <b>die</b> Frau.(무엇을 — 그대로)<br>• Ich helfe <b>der</b> Frau.(~에게)<br>• Das Auto <b>der</b> Frau.(~의)<br><br>여성은 <b>"무엇을" 자리가 안 바뀐다</b>는 점이 남성과 가장 큰 차이예요.',
    keywords: ['여성', 'die', 'der', '여격', '2격', '대격', '변화']
  },
  {
    id: 'qa10',
    cat: '관사·격',
    q: '복수에는 성이 없나요? 복수 여격에 -n을 왜 붙여요?',
    a: '복수에서는 남·여·중성 구분이 없어지고 <b>the는 항상 die</b>예요: die Männer, die Frauen, die Kinder.<br><br>그런데 <b>복수 "~에게" 자리</b>에서는 관사가 <b>den</b>이 되고 명사 끝에도 <b>-n</b>이 붙어요: die Kinder → <b>den Kindern</b>, die Freunde → <b>den Freunden</b>.<br><br>이미 -n이나 -s로 끝나는 복수는 더 붙이지 않아요: <b>den Eltern, den Autos</b>.',
    keywords: ['복수', 'die', '여격', '-n', 'Kindern', 'Eltern', 'den']
  },
  {
    id: 'qa11',
    cat: '관사·격',
    q: 'kein과 nicht 차이는 뭐야?',
    a: '<b>kein</b>은 <b>명사</b>를 "하나도 아님"으로 부정하고(a/무관사 명사), <b>nicht</b>은 <b>동사·형용사·부사</b>와 the·내 것(정관사·소유관사)이 붙은 명사를 부정해요.<br><br>• Ich habe <b>kein</b> Geld. / Ich habe <b>keine</b> Zeit.(명사 부정)<br>• Das ist <b>kein</b> Buch.(ein Buch의 부정)<br>• Ich verstehe das <b>nicht</b>.(동사 부정)<br>• Er ist <b>nicht</b> müde.(형용사)<br>• Das ist <b>nicht</b> mein Buch.(소유관사 명사)<br><br>한국어 "~없다"는 <b>kein</b>으로: Ich habe kein Geld.(nicht Geld X)',
    keywords: ['kein', 'nicht', '부정', '명사', '동사', '형용사']
  },
  {
    id: 'qa12',
    cat: '대명사',
    q: 'ihr와 Ihr, 그리고 sie와 Sie는 어떻게 달라?',
    a: '<b>대문자 하나</b>가 존칭을 가릅니다.<br><br>• <b>sie</b>(소문자): 그녀 / 그들 → Ich sehe sie.(그녀를 본다) / Sie kommen.(그들이 온다)<br>• <b>Sie</b>(대문자): 존칭 "당신" → Wie heißen Sie? / Kommen Sie morgen?<br>• <b>ihr</b>(소문자): ① 너희 → Ihr seid nett. ② 그녀에게(~에게 자리) → Ich helfe ihr. ③ 그녀의·그들의(소유) → ihr Haus<br>• <b>Ihr</b>(대문자): 당신의 → Ihr Name, Ihre Adresse<br><br>존칭 Sie/Ihr는 문장 중간에서도 항상 대문자이고 동사는 복수 모양을 써요.',
    keywords: ['ihr', 'Ihr', 'sie', 'Sie', '존칭', '대문자', '그녀의', '그들의', '너희']
  },
  {
    id: 'qa13',
    cat: '대명사',
    q: 'er / sie / es를 사물에 써도 되나요?',
    a: '돼요. 독일어에서는 <b>명사의 성에 맞춰 사물도 er/sie/es로 받아요</b>.<br><br>• der Tisch → <b>er</b>: Wo ist der Tisch? — Er steht im Zimmer.<br>• die Lampe → <b>sie</b>: Die Lampe ist kaputt. Sie funktioniert nicht.<br>• das Buch → <b>es</b>: Das Buch ist gut. Es ist spannend.<br><br>그래서 명사의 성을 알면 대명사도 저절로 정해져요.',
    keywords: ['er', 'sie', 'es', '사물', '대명사', '성', 'Tisch', 'Lampe', 'Buch']
  },
  {
    id: 'qa14',
    cat: '동사',
    q: '동사 어미 -e / -st / -t / -en이 헷갈려요',
    a: '"누가 하는지"에 따라 동사 끝이 딱 여섯 가지로 바뀌어요.<br><br>• ich → <b>-e</b> (mach-e)<br>• du → <b>-st</b> (mach-st)<br>• er/sie/es → <b>-t</b> (mach-t)<br>• wir → <b>-en</b> (mach-en)<br>• ihr → <b>-t</b> (mach-t)<br>• sie/Sie → <b>-en</b> (mach-en)<br><br>어간이 -t/-d로 끝나면 du/er/ihr에 -e-를 하나 넣어요: arbeit-e-st, arbeit-e-t.',
    keywords: ['동사', '어미', '-e', '-st', '-t', '-en', '현재', 'machen', '인칭']
  },
  {
    id: 'qa15',
    cat: '동사',
    q: 'fahren은 왜 du fährst, wir fahren인가요?',
    a: '독일어에서 어간 모양이 바뀌는 동사(a→ä, e→i/ie)는 <b>2인칭 단수(du)와 3인칭 단수(er/sie/es)에서만</b> 바뀌어요.<br><br>• fahren → du <b>fährst</b>, er <b>fährt</b> / 그런데 wir <b>fahren</b>, ihr <b>fahrt</b><br>• sprechen → du <b>sprichst</b>, er <b>spricht</b> / 그런데 wir <b>sprechen</b>, ihr <b>sprecht</b><br>• schlafen → du <b>schläfst</b>, er <b>schläft</b><br><br>wir / ihr / sie는 원래 어간 그대로라서 헷갈리면 원형을 떠올리면 돼요.',
    keywords: ['fahren', 'fährt', 'fährst', '불규칙', '어간', 'a→ä', 'e→i', 'sprechen']
  },
  {
    id: 'qa16',
    cat: '동사',
    q: '분리동사는 왜 문장 끝에 전철이 남나요?',
    a: '독일어 평서문은 <b>동사가 2번 자리</b>에 와야 해요. 그런데 떨어지는 동사의 앞부분(auf-, an- …)은 따로 떨어져 나오는 부분이라 2번 자리에 못 들어가고 <b>문장 끝</b>으로 밀려요. 이렇게 동사가 앞뒤로 짝을 이루는 틀을 문장 괄호(Satzklammer)라고 해요.<br><br>• Ich <b>stehe</b> um 7 Uhr <b>auf</b>.<br>• Wann <b>stehst</b> du <b>auf</b>?<br>• Ich muss um 7 Uhr <b>aufstehen</b>.(도우미 동사가 있으면 원형 통째로 끝)<br>• Ich bin um 7 Uhr <b>aufgestanden</b>.(완료도 끝)<br><br>그래서 "앞부분은 끝으로" 하나만 기억하면 돼요.',
    keywords: ['분리동사', '전철', '문장 끝', 'Satzklammer', 'aufstehen', 'anrufen', '문장 괄호']
  },
  {
    id: 'qa17',
    cat: '동사',
    q: '현재완료(Perfekt)에서 haben과 sein은 언제 쓰나요?',
    a: '<b>sein</b>은 ① 이동(gehen, kommen, fahren, fliegen, einsteigen, aussteigen) ② 상태 변화(aufstehen, einschlafen, aufwachen, wachsen, werden, sterben) ③ bleiben, passieren, geschehen, sein(gewesen)에 써요.<br><br>나머지는 대부분 <b>haben</b>: lesen, essen, machen, sehen, schreiben…<br><br>• Ich <b>bin</b> nach Berlin gefahren. / Ich <b>bin</b> zu Hause geblieben.<br>• Ich <b>habe</b> ein Buch gelesen. / Ich <b>habe</b> gegessen.<br><br>한국어로는 둘 다 "~했다"라 뜻으로 구분하기 어려워요. <b>동사 목록으로 외우는 게</b> 제일 빨라요.',
    keywords: ['Perfekt', 'haben', 'sein', '완료', '이동', '상태변화', 'geblieben', 'gewesen']
  },
  {
    id: 'qa18',
    cat: '동사',
    q: '화법조동사와 본동사는 어디에 놓나요?',
    a: '<b>느낌·의지 도우미 동사(화법조동사)는 2번 자리, 진짜 동사는 문장 끝에 원형</b>으로 놓아요.<br><br>• Ich <b>kann</b> heute nicht <b>kommen</b>.<br>• <b>Kannst</b> du mir <b>helfen</b>?<br>• Ich <b>muss</b> morgen früh <b>aufstehen</b>.(떨어지는 동사도 원형 통째로)<br>• …, weil ich heute nicht <b>kommen kann</b>.(종속절에서는 도우미 동사가 맨 끝)<br><br>진짜 동사에 끝을 붙이면 틀려요: Ich muss heute lerne.(X)',
    keywords: ['화법조동사', '조동사', '어순', '원형', '문장 끝', 'müssen', 'können', '종속절']
  },
  {
    id: 'qa19',
    cat: '동사',
    q: '명령문에서 du 명령과 Sie 명령은 어떻게 달라?',
    a: '• <b>du 명령(친구에게)</b>: 현재 어간에서 -st를 떼고 -e는 보통 생략: Komm! Fahr! Sprich! / a→ä 변화는 사라짐(Fahr! O, Fähr! X), e→i는 유지(Sprich!)<br>• <b>ihr 명령(여러 친구에게)</b>: 현재형에서 -t만 떼요: Kommt! Macht!<br>• <b>Sie 명령(존칭)</b>: 원형 + Sie: Kommen Sie! Machen Sie!<br>• <b>떨어지는 동사</b>: 앞부분은 문장 끝: Steh auf! Ruf mich an! Mach die Tür zu!<br>• sein은 특별하게 <b>Sei!</b> / <b>Seid!</b> / <b>Seien Sie!</b>',
    keywords: ['명령법', 'Imperativ', 'du', 'ihr', 'Sie', 'Komm', 'Fahr', '분리동사']
  },
  {
    id: 'qa20',
    cat: '어순',
    q: '왜 Heute lerne ich Deutsch인가요? 영어랑 순서가 반대예요',
    a: '독일어 평서문은 <b>동사가 무조건 2번 자리</b>예요. Heute가 1번 자리를 차지하면 동사가 2번 자리로 오고 주어 ich는 그 뒤로 밀려요(도치).<br><br>• <b>Heute lerne ich Deutsch.</b>(O)<br>• <b>Ich lerne heute Deutsch.</b>(O — 주어가 앞에 오면 영어와 같은 순서)<br>• Heute ich lerne Deutsch.(X)<br><br>영어는 주어가 항상 동사 앞이지만, 독일어는 <b>1번 자리에 아무거나 하나</b>만 오면 되고 그다음에 동사-주어 순으로 와요.',
    keywords: ['어순', 'V2', '도치', 'Heute', '영어', '동사 두 번째']
  },
  {
    id: 'qa21',
    cat: '어순',
    q: '부정어 nicht는 문장 어디에 오나요?',
    a: '<b>nicht</b>은 보통 <b>문장 뒤쪽</b>에 오지만, 특정한 말을 부정할 때는 <b>그 말 바로 앞</b>에 와요.<br><br>• Ich verstehe das <b>nicht</b>.(동사 부정 — 끝)<br>• Er kommt heute <b>nicht</b>.(끝)<br>• Ich habe <b>nicht</b> geschlafen.(과거분사 앞)<br>• <b>Nicht</b> ich, sondern er.(특정한 말 앞 — 내가 아니라)<br>• Das Buch ist <b>nicht</b> gut.(형용사 앞)<br><br>명사를 부정할 때는 nicht 대신 <b>kein</b>을 써요.',
    keywords: ['nicht', '위치', '어순', '부정', '문장 끝', 'sondern']
  },
  {
    id: 'qa22',
    cat: '어순',
    q: 'weil 뒤에서 동사가 왜 맨 끝에 오나요?',
    a: 'weil, dass, wenn, obwohl, ob 같은 <b>종속접속사</b>가 이끄는 뒷문장은 <b>동사가 맨 끝</b>에 와요.<br><br>• Ich komme nicht, <b>weil ich krank bin</b>.(O)<br>• weil ich bin krank.(X)<br>• 종속절이 앞에 오면 앞문장은 동사+주어: <b>Weil ich krank bin, komme ich nicht.</b><br><br>뜻이 같은 <b>denn</b>은 어순을 바꾸지 않아요: Denn ich bin krank.<br>정리: <b>weil = 동사 끝 / denn = 어순 그대로</b>.',
    keywords: ['weil', '종속접속사', '동사 끝', 'Verb-End', 'dass', 'wenn', 'obwohl', 'denn']
  },
  {
    id: 'qa23',
    cat: '어순',
    q: '화법조동사·분리동사·완료형이 함께 나올 때 어순을 모르겠어요',
    a: '<b>동사가 앞뒤로 짝을 이루는 틀(문장 괄호, Satzklammer)</b> 하나로 정리해요: 왼쪽 = 2번 자리의 동사, 오른쪽 = 나머지 동사 부분(앞부분·원형·과거분사)이 <b>문장 끝</b>.<br><br>• Ich <b>habe</b> gestern nicht arbeiten <b>können</b>.<br>• Ich <b>muss</b> morgen früh <b>aufstehen</b>.<br>• Ich <b>bin</b> um sieben Uhr <b>aufgestanden</b>.<br>• …, weil ich früh <b>aufstehen muss</b>.(종속절은 동사들이 끝으로)<br><br>가운데(3번 자리부터)에는 부사·목적어가 와요.',
    keywords: ['어순', '화법조동사', '분리동사', '완료', '문장 괄호', 'Satzklammer', '끝']
  },
  {
    id: 'qa24',
    cat: '전치사',
    q: '전치사 격을 외우는 빠른 규칙이 있나요?',
    a: '네, <b>묶음</b>으로 외우면 빨라요.<br><br>• <b>무엇을(대격) 5+2</b>: <b>durch, für, gegen, ohne, um</b> (+ bis, entlang) — "두·퓌·게·오·움"<br>• <b>~에게(여격) 8</b>: <b>aus, bei, mit, nach, seit, von, zu, gegenüber</b> — "아·베·미·나·자·인·포·게"<br>• <b>~의(2격)</b>: wegen, trotz, während, dank, statt<br>• <b>양방향 9</b>: in, an, auf, über, unter, vor, hinter, neben, zwischen<br><br>~에게 8개만 먼저 외우고, 무엇을 5개, 나머지는 양방향으로 묶으면 전치사가 거의 정리돼요.',
    keywords: ['전치사', '격', '대격', '여격', 'für', 'mit', 'aus', 'bei', 'nach', 'seit', 'von', 'zu', 'gegenüber', '암기']
  },
  {
    id: 'qa25',
    cat: '전치사',
    q: 'in과 an, auf는 언제 대격이고 언제 여격인가요?',
    a: '<b>양방향 전치사</b>는 <b>있다(어디에? 위치) → ~에게</b>, <b>가다(어디로? 방향) → 무엇을</b>이에요.<br><br>• Ich <b>bin</b> in <b>der</b> Schule.(학교에 있다 — 위치 → ~에게)<br>• Ich <b>gehe</b> in <b>die</b> Schule.(학교에 간다 — 방향 → 무엇을)<br>• Das Bild hängt <b>an der</b> Wand.(벽에 걸려 있다 — ~에게)<br>• Ich hänge das Bild <b>an die</b> Wand.(벽으로 건다 — 무엇을)<br>• Das Buch liegt <b>auf dem</b> Tisch. / Ich lege es <b>auf den</b> Tisch.<br><br>"가다·놓다 = 무엇을, 있다·걸려 있다 = ~에게".',
    keywords: ['in', 'an', 'auf', '양방향', 'Wechselpräposition', '대격', '여격', '위치', '방향', 'wo', 'wohin']
  },
  {
    id: 'qa26',
    cat: '전치사',
    q: 'für와 nach는 왜 격이 다른가요?',
    a: '전치사마다 <b>뒤에 오는 명사의 자리(격)가 미리 정해져 있기 때문</b>이에요.<br><br>• <b>für</b>는 무엇을(대격): für mein<b>en</b> Vater, für <b>die</b> Schule, für <b>ein</b> Kind<br>• <b>nach</b>는 ~에게(여격): nach <b>dem</b> Essen, nach <b>der</b> Schule, nach <b>einem</b> Jahr<br><br>둘 다 한국어로는 "~을 위해 / ~로"처럼 비슷해 보이지만, 전치사 자체가 자리를 고정해요. 그래서 전치사는 <b>격과 함께 한 덩어리</b>로 외워요.',
    keywords: ['für', 'nach', '대격', '여격', '격 지배', '전치사']
  },
  {
    id: 'qa27',
    cat: '시제',
    q: 'war/hatte와 bin gewesen/habe gehabt는 언제 쓰나요?',
    a: '둘 다 과거지만 <b>sein·haben은 말할 때도 과거형(war, hatte)을 훨씬 많이 써요</b>.<br><br>• Ich <b>war</b> gestern zu Hause.(자연스러움)<br>• Wir <b>hatten</b> früher einen Hund.(자연스러움)<br>• Ich bin gestern zu Hause gewesen. / Wir haben früher einen Hund gehabt.(문법은 맞지만 덜 자연스러워요)<br><br>war/hatte가 짧고 익숙하기 때문이에요. 다른 동사는 말할 때 현재완료를 써요: Ich <b>habe</b> ein Buch <b>gelesen</b>.',
    keywords: ['war', 'hatte', 'gewesen', 'gehabt', 'Präteritum', 'Perfekt', 'sein', 'haben']
  },
  {
    id: 'qa28',
    cat: '시제',
    q: 'Perfekt에서 분리동사와 비분리동사의 과거분사는 어떻게 달라?',
    a: '• <b>떨어지는 동사</b>: 앞부분 + ge- + 어간 + t/en → <b>aufgestanden, eingekauft, angerufen, zugemacht</b><br>• <b>안 떨어지는 동사</b>(be-, ge-, er-, ver-, ent-, emp-, zer-): ge- 없음 → <b>besucht, verstanden, erzählt, bekommen, entschieden</b><br>• <b>-ieren 동사</b>: ge- 없음 + t → <b>studiert, telefoniert, probiert</b><br><br>예: Ich <b>bin</b> früh <b>aufgestanden</b>.(O) / Ich habe das nicht <b>verstanden</b>.(O) / Ich habe Medizin <b>studiert</b>.(O)',
    keywords: ['Perfekt', 'Partizip II', '분리동사', '비분리동사', 'ge-', 'aufgestanden', 'verstanden', 'studiert']
  },
  {
    id: 'qa29',
    cat: '문장',
    q: 'müssen과 sollen, nicht müssen과 nicht dürfen 차이가 뭐야?',
    a: '• <b>müssen</b>: 스스로 느끼는 필요·의무 — "~해야 한다": Ich muss lernen.<br>• <b>sollen</b>: 남의 권유·규칙 — "~하는 게 좋겠다/해야 한다": Du sollst mehr schlafen.<br>• <b>nicht müssen</b>: ~할 필요 없다: Du musst nicht kommen.(안 와도 돼)<br>• <b>nicht dürfen</b>: ~하면 안 된다(금지): Du darfst hier nicht rauchen.(여기선 피우면 안 돼)<br><br>특히 <b>nicht müssen(필요 없음) ≠ nicht dürfen(금지)</b>는 시험 단골이에요.',
    keywords: ['müssen', 'sollen', 'dürfen', 'nicht müssen', 'nicht dürfen', '의무', '충고', '금지']
  },
  {
    id: 'qa30',
    cat: '문장',
    q: 'wenn과 als는 뭐가 달라?',
    a: '• <b>als</b>: <b>과거에 한 번 일어난 일</b>("~했을 때"): <b>Als ich Kind war</b>, wohnte ich in Seoul. / Als ich nach Hause kam, war niemand da.<br>• <b>wenn</b>: <b>지금·미래의 조건</b>("~하면") 또는 <b>반복</b>("~할 때마다"): <b>Wenn ich Zeit habe</b>, gehe ich schwimmen. / <b>Immer wenn</b> es regnet, bleibe ich zu Hause.<br><br>둘 다 종속접속사라서 뒤 문장 동사는 끝에 와요.',
    keywords: ['wenn', 'als', '종속접속사', '과거', '반복', '조건', '~할 때']
  },
  {
    id: 'qa31',
    cat: '문장',
    q: 'dass와 das는 어떻게 구분하나요?',
    a: '• <b>dass</b>(s 두 개): 접속사 "~라는 것" — 뒤 문장 동사가 끝: Ich weiß, <b>dass</b> er morgen kommt.<br>• <b>das</b>(s 하나): ① 중성 the: <b>das</b> Kind, <b>das</b> Buch ② 중성 관계대명사: Das Buch, <b>das</b> ich lese, ist gut. ③ 지시대명사 "그것": <b>Das</b> ist schön.<br><br>구분법: 뒤에 <b>동사가 끝으로 몰려 있는 접속사</b>면 dass, <b>명사 앞이나 문장을 받는 자리</b>면 das.',
    keywords: ['dass', 'das', '구분', '접속사', '관계대명사', '정관사', '철자']
  },
  {
    id: 'qa32',
    cat: '문장',
    q: 'um…zu와 damit은 언제 구분하나요?',
    a: '<b>두 문장의 주어가 같으면 um … zu + 원형</b>, <b>다르면 damit + 종속절</b>을 써요.<br><br>• 주어 같음: Ich lerne Deutsch, <b>um</b> in Deutschland <b>zu</b> studieren.(내가 공부한다)<br>• 주어 다름: Ich lerne Deutsch, <b>damit</b> meine Mutter stolz <b>ist</b>.(어머니가 자랑스러워하신다)<br><br>주어가 다른데 um … zu를 쓰면 틀려요: um meine Mutter stolz ist.(X)<br>같은 원리로 <b>ohne … zu</b>(주어 같음) ↔ <b>ohne dass</b>(주어 다름)도 구분해요.',
    keywords: ['um zu', 'damit', '주어', '목적', '부정사구', 'ohne dass']
  },
  {
    id: 'qa33',
    cat: '문장',
    q: '형용사 어미는 왜 -e, -en으로 바뀌나요?',
    a: '형용사는 관사가 가진 성·자리 정보를 대신 채워 주려고 끝(어미)이 바뀌어요. 규칙은 두 줄이면 끝나요.<br><br>• <b>the(정관사) 뒤</b>: "누가" 남·여·중 + "무엇을" 여·중, 딱 5곳만 <b>-e</b>, 나머지 전부 <b>-en</b>: <b>das gute Buch</b>, <b>den guten Mann</b>, <b>mit dem guten Freund</b>, <b>die guten Kinder</b><br>• <b>a(ein)·내 것(소유관사) 뒤</b>: 남성 "누가" <b>-er</b>(ein guter Mann), 중성 "누가/무엇을" <b>-es</b>(ein gutes Kind), 여성 <b>-e</b>(eine gute Frau), 나머지 <b>-en</b>(einen guten Mann)<br>• <b>관사가 없으면</b> 형용사가 정관사 끝을 대신해요: <b>guter</b> Wein, <b>gutes</b> Brot, <b>gute</b> Milch<br><br>"~하다"로 서술할 때(Das Buch ist gut.)는 어미가 없어요.',
    keywords: ['형용사', '어미', '-e', '-en', '-er', '-es', '정관사', '부정관사', '어미 변화']
  },
  {
    id: 'qa34',
    cat: '문장',
    q: '관계대명사 der/die/das와 정관사는 어떻게 다른가요?',
    a: '생김새는 거의 같지만 역할이 달라요. <b>관계대명사</b>는 앞 명사를 뒤에서 설명해 주는 연결고리로, <b>성·수는 앞 명사를 따르고, 자리(누가/무엇을/~에게/~의)는 뒤 문장 안에서의 역할</b>이 정해요.<br><br>• Das ist <b>der</b> Mann, <b>der</b> dort wohnt.(앞 명사 남성, 뒤 문장에서 누가 → der)<br>• Der Mann, <b>den</b> ich sehe, ist mein Lehrer.(내가 보는 대상 → 무엇을 den)<br>• Die Frau, <b>der</b> ich helfe, ist nett.(helfen + ~에게 → der)<br>• Das Kind, <b>dem</b> ich helfe, wohnt hier.(중성 ~에게 → dem)<br><br>복수 "~에게"는 <b>denen</b>, "~의"는 <b>dessen / deren</b>이에요.',
    keywords: ['관계대명사', '정관사', 'der', 'die', 'das', '선행사', '격', 'Relativpronomen']
  },
  {
    id: 'qa35',
    cat: '동사',
    q: 'sich 재귀동사는 왜 사전에 항상 sich와 함께 나와요?',
    a: '주어가 한 행동이 다시 주어 자신에게 돌아오는 동사라서, "나 자신"을 받는 말이 문장에 꼭 들어가야 완성이 돼요. 그래서 사전에 <b>sich</b>를 붙여 한 덩어리로 실어요.<br><br>• Ich freue <b>mich</b>. / Du freust <b>dich</b>. / Er freut <b>sich</b>.<br>• Wir interessieren <b>uns</b> für Musik. / Interessieren Sie <b>sich</b> für Sport?<br>• 다른 목적어가 따로 있으면 ~에게 자리: Ich wasche <b>mir</b> die Hände. / Er putzt <b>sich</b> die Zähne.<br><br>3인칭은 남·여·복수 모두 <b>sich</b>로 같아요.',
    keywords: ['재귀동사', 'sich', 'mich', 'dir', 'mir', 'sich freuen', 'sich interessieren', '여격']
  },
  {
    id: 'qa36',
    cat: '기타',
    q: 'ä, ö, ü와 ß는 아이폰에서 어떻게 입력하나요?',
    a: '• <b>아이폰·아이패드 독일어 키보드</b>: 설정 → 일반 → 키보드 → 키보드 추가 → 독일어. 키보드 전환 버튼(지구본)으로 바꾸면 ä/ö/ü/ß가 바로 보여요.<br>• 다른 방법: 일부 키를 길게 눌러 변형 문자를 고르거나, <b>ae / oe / ue / ss</b>로 대체 입력해도 독일어로 읽혀요(Straße → Strasse, über → ueber).<br>• 대문자: Ä, Ö, Ü, ẞ(또는 SS).<br>• 시험 작문에서는 <b>ä, ö, ü, ß</b>를 정확히 쓰는 것이 원칙이에요.',
    keywords: ['움라우트', 'ä', 'ö', 'ü', 'ß', '키보드', '아이폰', '입력', 'ae', 'oe', 'ue']
  }
];
