/* 독일어 문법 티처 — 데이터 1/4: 섹션 · SECTION 01~02 개념/예문/팁 */
window.G_SECTIONS = [
  { sec: 1, code: 'SECTION 01', title: '기초 · 인사 · 현재시제', desc: '명사의 성, 관사, 인칭대명사, sein/haben, 현재 변화, V2 어순, 의문문·부정' },
  { sec: 2, code: 'SECTION 02', title: '일상 · 격변화 입문', desc: '대격(den/einen), 여격(dem/der/den+n), 전치사 격 지배, 소유관사, 화법조동사' },
  { sec: 3, code: 'SECTION 03', title: '과거 · 명령 · 분리동사', desc: '분리동사와 비분리동사, 명령법, 현재완료(Perfekt), 과거형(Präteritum)' },
  { sec: 4, code: 'SECTION 04', title: '복문 · 형용사 · 재귀', desc: '종속접속사와 동사 후치, 형용사 어미 변화, 재귀동사, 비교급·최상급' },
  { sec: 5, code: 'SECTION 05', title: '중급 문법 1', desc: '관계대명사(전치사+관계대명사), 수동태, 과거완료(Plusquamperfekt)' },
  { sec: 6, code: 'SECTION 06', title: '중급 문법 2', desc: '2격(Genitiv)과 2격 전치사, N-변화 명사, 등위접속사와 접속부사, 대명사 부사, zu 부정사구' },
  { sec: 7, code: 'SECTION 07', title: '고급 문법 1', desc: '접속법 II(würde/hätte/wäre), 접속법 I(간접화법), 분사구문, 명사화' },
  { sec: 8, code: 'SECTION 08', title: '고급 문법 2', desc: '이중접속사, zu 부정사구 심화, 관계대명사 was/wo, 과거 가정법, Futur I' }
];

window.G_TOPICS = window.G_TOPICS || [];
window.G_TOPICS.push(
/* ============ SECTION 01 ============ */
{
  id: 's1-gender', sec: 1,
  title: '명사의 성 — der / die / das',
  sub: '성은 화자가 아니라 명사 자체에 붙어 있다 · 어미로 절반은 맞힌다',
  keywords: ['성', 'Genus', 'der', 'die', 'das', '여성명사', '남성명사', '중성명사', '어미', 'Mädchen'],
  concept: [
    { t: 'p', x: '독일어 명사는 항상 <b>대문자</b>로 쓰고, 남성(der) · 여성(die) · 중성(das) 중 하나의 문법적 성을 가진다. 성은 뜻(남자/여자/사물)이나 <b>화자의 성별</b>과 무관하다. 같은 사람이 말해도 <b>der Apfel</b>(남성), <b>die Pizza</b>(여성), <b>das Brot</b>(중성)이다. 그래서 명사는 <b>관사와 함께</b> 외운다.' },
    { t: 'formula', label: '기본 공식', x: 'der + 남성 · die + 여성 · das + 중성 · 복수는 항상 die' },
    { t: 'h', x: '여성(die) — 어미로 거의 맞힌다' },
    { t: 'ul', items: [
      '<b>-ung</b>: die Wohnung, die Zeitung, die Rechnung, die Erfahrung, die Meinung',
      '<b>-heit / -keit</b>: die Freiheit, die Gesundheit, die Möglichkeit, die Schwierigkeit',
      '<b>-schaft</b>: die Freundschaft, die Landschaft, die Mannschaft',
      '<b>-ion</b>: die Information, die Diskussion, die Situation',
      '<b>-tät / -ik / -ur</b>: die Universität, die Musik, die Natur, die Kultur',
      '<b>-ei / -in</b>: die Bäckerei, die Lehrerin (남성 직업 + -in = 여성)',
      '<b>-a / -e</b>: die Pizza, die Cola, die Kamera, die Firma / die Blume, die Schule, die Straße (대부분 여성)'
    ] },
    { t: 'p', x: '<b>여성 어미의 예외</b>: -a로 끝나도 사람을 가리키는 <b>der Papa, der Opa</b>와 그리스어계 <b>das Sofa, das Thema, das Klima</b>는 여성이 아니다. -e로 끝나도 <b>der Name, der Junge, das Ende</b>는 예외다.' },
    { t: 'h', x: '남성(der) — 사람·도구·시간·날씨·술' },
    { t: 'ul', items: [
      '<b>-er</b>(직업·사람·도구): der Lehrer, der Computer, der Fahrer (단, die Mutter, die Tochter, die Schwester / das Fenster, das Messer, das Zimmer는 중성·여성)',
      '<b>-ling / -ner / -or / -ismus / -ig</b>: der Frühling, der Rentner, der Motor, der Tourismus, der König',
      '<b>자연 남성</b>: der Mann, der Vater, der Bruder, der Sohn',
      '<b>요일 · 월 · 계절</b>: der Montag, der Januar, der Sommer',
      '<b>날씨</b>: der Regen, der Schnee, der Wind / <b>술</b>: der Wein, der Kaffee'
    ] },
    { t: 'h', x: '중성(das) — 지소형·외래어·동사 명사화' },
    { t: 'ul', items: [
      '<b>-chen / -lein</b>(지소형): das Mädchen, das Brötchen, das Fräulein — 사람이라도 항상 중성!',
      '<b>-ment / -um / -o</b>: das Dokument, das Medikament, das Museum, das Zentrum, das Auto, das Foto, das Kino, das Büro',
      '<b>동사원형 명사화</b>: das Essen, das Lesen, das Schwimmen, das Schlafen',
      '<b>Ge-</b>(모음): das Gebäude, das Geschenk, das Getränk / <b>-nis</b>: das Ergebnis, das Zeugnis (예외: die Kenntnis)'
    ] },
    { t: 'note', x: '어미 규칙으로 70~80%는 성을 예측할 수 있지만 der Tisch, das Buch, die Tür처럼 규칙이 없는 명사도 많다. 확실한 규칙 어미는 -ung(여성), -chen(중성), -heit/-keit(여성), -ment(중성)부터.' }
  ],
  examples: [
    { de: 'Der Tisch ist groß.', ko: '그 테이블은 크다.' },
    { de: 'Die Universität ist alt.', ko: '그 대학은 오래되었다.' },
    { de: 'Das Mädchen spielt Fußball.', ko: '그 소녀는 축구를 한다.' },
    { de: 'Die Kinder schlafen schon.', ko: '아이들은 이미 자고 있다.' },
    { de: 'Die Pizza schmeckt gut.', ko: '그 피자는 맛있다.' }
  ],
  tips: [
    { t: '-ung / -heit / -keit / -schaft / -ion / -tät / -ik / -ei / -in', d: '여성 명사 어미는 예외가 거의 없다. 성을 찍어야 하면 이 어미부터 확인한다.' },
    { t: 'Mädchen이 das인 이유', d: '-chen 지소형은 자연 성별을 덮어써서 항상 중성. 대명사도 es다: Das Mädchen ist klein. Es spielt.' },
    { t: '화자 성별과 무관', d: '여자가 말해도 der Apfel, das Brot다. 성은 단어에 붙은 꼬리표라서 관사와 함께 통째로 외운다.' }
  ]
},
{
  id: 's1-articles', sec: 1,
  title: '정관사와 부정관사 (Nominativ)',
  sub: '처음 나오면 ein/eine, 이미 아는 것이면 der/die/das',
  keywords: ['정관사', '부정관사', 'ein', 'eine', 'der', 'die', 'das', '주격', 'Nominativ'],
  concept: [
    { t: 'p', x: '<b>정관사 der/die/das</b>는 특정한 것, 이미 이야기한 것이나 알고 있는 것(~the). <b>부정관사 ein/eine/ein</b>은 처음 나오는 불특정한 것(~a/an)이다. 복수에는 부정관사가 없다.' },
    { t: 'table', head: ['성', '정관사', '부정관사', '예'], rows: [
      ['남성', 'der', 'ein', 'der Mann / ein Mann'],
      ['여성', 'die', 'eine', 'die Frau / eine Frau'],
      ['중성', 'das', 'ein', 'das Kind / ein Kind'],
      ['복수', 'die', '없음', 'die Kinder / Kinder']
    ] },
    { t: 'formula', label: '핵심', x: '특정 → der / die / das · 불특정 → ein / eine / ein · 복수 → die' },
    { t: 'p', x: '이야기 속에 처음 등장한 명사는 <b>부정관사</b>로, 그다음부터는 <b>정관사</b>로 받는다: <b>Das ist ein Tisch. Der Tisch ist neu.</b> (이것은 테이블이다. 그 테이블은 새 것이다.)' },
    { t: 'note', x: '직업·국적·종교는 관사 없이 쓴다: Er ist Lehrer. / Sie ist Koreanerin. 단, 형용사가 붙으면 Ein guter Lehrer. (S4 형용사 어미 참고)' }
  ],
  examples: [
    { de: 'Das ist ein Hund. Der Hund heißt Max.', ko: '이것은 개다. 그 개의 이름은 맥스다.' },
    { de: 'Eine Frau liest ein Buch.', ko: '한 여자가 책 한 권을 읽는다.' },
    { de: 'Das Buch ist gut.', ko: '그 책은 좋다.' },
    { de: 'Die Kinder spielen Fußball.', ko: '아이들은 축구를 논다.' },
    { de: 'Ein Mann und eine Frau kommen.', ko: '한 남자와 한 여자가 온다.' }
  ],
  tips: [
    { t: '처음엔 ein, 다음엔 der/die/das', d: 'Ich habe ein Fahrrad. Das Fahrrad ist neu. — 같은 명사를 두 번째부터는 정관사로 받는다.' },
    { t: 'ein은 남성·중성 주격이 똑같다', d: 'ein Mann(남성), ein Kind(중성). 관사만으로는 성을 구분할 수 없어서 명사와 함께 외워야 한다.' },
    { t: '직업 앞에는 관사 없음', d: 'Er ist Lehrer.(O) / Er ist ein Lehrer.(X, 틀리진 않지만 특정인을 강조할 때만)' }
  ]
},
{
  id: 's1-sein-haben', sec: 1,
  title: '인칭대명사와 sein / haben',
  sub: 'ich, du, er … 그리고 독일어의 두 기둥 동사',
  keywords: ['인칭대명사', 'sein', 'haben', 'bin', 'bist', 'ist', 'hast', 'hat', 'Sie', '존칭'],
  concept: [
    { t: 'p', x: '주어 인칭대명사는 <b>ich(나) · du(너) · er(그) · sie(그녀) · es(그것) · wir(우리) · ihr(너희) · sie(그들) · Sie(당신, 존칭)</b> 9가지다. <b>Sie</b>(존칭)는 항상 대문자이고 동사는 복수형(sie sind)을 쓴다.' },
    { t: 'table', head: ['인칭', 'sein (이다)', 'haben (가지다)'], rows: [
      ['ich', 'bin', 'habe'],
      ['du', 'bist', 'hast'],
      ['er / sie / es', 'ist', 'hat'],
      ['wir', 'sind', 'haben'],
      ['ihr', 'seid', 'habt'],
      ['sie / Sie', 'sind', 'haben']
    ] },
    { t: 'formula', label: '어순', x: '주어(1번) + sein/haben(2번) + …' },
    { t: 'p', x: 'er/sie/es는 사람에게만 쓰는 것이 아니다. 명사의 성에 따라 사물도 받는다: <b>der Tisch → er</b>, <b>die Lampe → sie</b>, <b>das Buch → es</b>.' },
    { t: 'note', x: 'du는 친구·가족·또래·어린이에게, Sie는 처음 보는 사람·윗사람·격식 자리에서 쓴다.' }
  ],
  examples: [
    { de: 'Ich bin Schüler.', ko: '나는 학생이다.' },
    { de: 'Du hast ein Zimmer.', ko: '너는 방이 하나 있다.' },
    { de: 'Er ist Lehrer.', ko: '그는 교사다.' },
    { de: 'Wir sind müde.', ko: '우리는 피곤하다.' },
    { de: 'Ihr seid sehr nett.', ko: '너희는 정말 친절하다.' },
    { de: 'Haben Sie Zeit?', ko: '시간 있으세요?' }
  ],
  tips: [
    { t: 'sie / sie / Sie 구분', d: 'sie(그녀/그들) vs Sie(존칭)는 대문자 하나로 구분하고, 존칭 Sie는 동사도 복수형(sind, haben)을 쓴다.' },
    { t: '사물의 er/sie/es', d: 'Wo ist der Schlüssel? — Er liegt auf dem Tisch. (der Schlüssel → er)' },
    { t: 'sein과 haben은 통째로', d: 'ich bin / du bist / er ist …처럼 현재형을 노래처럼 외워 버리면 어순만 남는다.' }
  ]
},
{
  id: 's1-verbs-present', sec: 1,
  title: '일반동사 현재 변화',
  sub: '어미 -e/-st/-t/-en + du·er에서만 어간이 바뀐다',
  keywords: ['현재시제', '동사변화', '어미', '불규칙', 'sprechen', 'fahren', 'arbeiten', '어간'],
  concept: [
    { t: 'p', x: '독일어 동사는 어간에 인칭 어미를 붙인다. 규칙 동사 <b>machen</b>을 기준으로: <b>ich mach-e, du mach-st, er/sie/es mach-t, wir mach-en, ihr mach-t, sie/Sie mach-en</b>.' },
    { t: 'table', head: ['인칭', 'machen', 'arbeiten', 'fahren (a→ä)', 'sprechen (e→i)'], rows: [
      ['ich', 'mache', 'arbeite', 'fahre', 'spreche'],
      ['du', 'machst', 'arbeitest', 'fährst', 'sprichst'],
      ['er/sie/es', 'macht', 'arbeitet', 'fährt', 'spricht'],
      ['wir', 'machen', 'arbeiten', 'fahren', 'sprechen'],
      ['ihr', 'macht', 'arbeitet', 'fahrt', 'sprecht'],
      ['sie/Sie', 'machen', 'arbeiten', 'fahren', 'sprechen']
    ] },
    { t: 'ul', items: [
      '<b>a → ä</b>: fahren → du fährst, er fährt / schlafen → schläfst, schläft / tragen → trägst, trägt',
      '<b>e → i / ie</b>: sprechen → sprichst, spricht / helfen → hilfst, hilft / treffen → triffst, trifft / essen → isst / geben → gibst, gibt / nehmen → nimmst, nimmt / sehen → siehst, sieht / lesen → liest, liest',
      '<b>어간이 -t/-d로 끝나면</b> du/er/ihr에 -e- 삽입: arbeiten → du arbeitest, er arbeitet / finden → du findest, er findet',
      '<b>어간이 s/ß/z로 끝나면</b> du 어미는 -t만: du heißt, du reist, du sitzt',
      '<b>불규칙 변화는 2·3인칭 단수에서만</b> 일어난다. wir / ihr / sie는 원래 어간 그대로다.'
    ] },
    { t: 'formula', label: '공식', x: '어간 + e / st / t / en / t / en (ich / du / er / wir / ihr / sie)' }
  ],
  examples: [
    { de: 'Ich arbeite in Berlin.', ko: '나는 베를린에서 일한다.' },
    { de: 'Du sprichst sehr gut Deutsch.', ko: '너는 독일어를 아주 잘한다.' },
    { de: 'Er fährt jeden Tag nach Berlin.', ko: '그는 매일 베를린으로 간다.' },
    { de: 'Wir arbeiten zusammen.', ko: '우리는 함께 일한다.' },
    { de: 'Ihr spielt Fußball.', ko: '너희는 축구를 한다.' },
    { de: 'Lisa liest ein Buch.', ko: '리사는 책을 읽는다.' }
  ],
  tips: [
    { t: 'du/er에서만 어간 변화', d: 'sprechen → du sprichst, er spricht / aber wir sprechen, ihr sprecht. 시험에서 가장 자주 낚는 포인트.' },
    { t: 'arbeiten의 -e-', d: '어간이 -t/-d로 끝나면 du arbeitest, er arbeitet처럼 -e-를 넣어야 발음이 자연스럽다.' },
    { t: 'heißt의 -t', d: '어간이 s/ß/z로 끝나면 du 어미 -st에서 s가 사라진다: du heißt, du tanzt, du reist.' }
  ]
},
{
  id: 's1-v2-order', sec: 1,
  title: '기본 어순 — V2 규칙',
  sub: '동사는 무조건 두 번째 자리 · 부사구가 앞에 오면 주어와 도치',
  keywords: ['어순', 'V2', '도치', '동사 두 번째', 'Zeit', 'Heute', 'TeKaMoLo'],
  concept: [
    { t: 'p', x: '독일어 평서문은 <b>동사가 무조건 두 번째 자리(V2)</b>다. 1번 자리에는 주어뿐 아니라 시간·장소·부사구도 올 수 있다. 부사구가 1번 자리를 차지하면 <b>주어는 동사 뒤로</b> 간다(도치).' },
    { t: 'table', head: ['1번 자리', '2번 자리(동사)', '3번 자리 이하', '문장'], rows: [
      ['주어', '동사', '나머지', 'Ich lese am Abend ein Buch.'],
      ['시간', '동사', '주어 + 나머지', 'Am Abend lese ich ein Buch.'],
      ['오늘', '동사', '주어 + 나머지', 'Heute lernen wir Deutsch.'],
      ['장소', '동사', '주어', 'In Berlin wohnt meine Schwester.']
    ] },
    { t: 'p', x: '여러 요소가 나오면 <b>언제(시간) → 어떻게(방법·수단) → 어디에(장소)</b> 순서가 자연스럽다: <b>Wir fahren am Samstag mit dem Zug nach Köln.</b>' },
    { t: 'formula', label: '어순 공식', x: '[1번 자리 하나] + 동사(2번) + 주어 + 시간 → 방법 → 장소' },
    { t: 'note', x: 'X: Heute ich lerne Deutsch. → O: Heute lerne ich Deutsch. (부사구가 앞에 오면 동사-주어 순서)' }
  ],
  examples: [
    { de: 'Ich trinke morgens Kaffee.', ko: '나는 아침에 커피를 마신다.' },
    { de: 'Morgens trinke ich Kaffee.', ko: '아침에 나는 커피를 마신다.' },
    { de: 'Heute lernen wir Deutsch.', ko: '오늘 우리는 독일어를 배운다.' },
    { de: 'In Berlin wohnt meine Schwester.', ko: '베를린에 내 여동생이 산다.' },
    { de: 'Wir fahren am Samstag mit dem Zug nach Köln.', ko: '우리는 토요일에 기차로 쾰른에 간다.' }
  ],
  tips: [
    { t: '도치가 가장 흔한 실수', d: 'Heute ich lerne… (X) 대신 Heute lerne ich… (O). 문두에 뭐가 오든 동사는 2번 자리.' },
    { t: '동사가 둘이면', d: '화법조동사·완료형에서도 정변위 동사만 2번 자리, 원형·과거분사는 문장 끝: Ich kann heute nicht kommen. / Ich habe das Buch gelesen.' },
    { t: '시간-방법-장소', d: 'TeKaMoLo: Temporal(언제) → Kausal(왜) → Modal(어떻게) → Lokal(어디). 순서가 자연스럽다.' }
  ]
},
{
  id: 's1-questions-negation', sec: 1,
  title: '의문문과 nicht / kein 부정',
  sub: '동사 앞으로 = 질문 · nicht은 동사·형용사, kein은 명사 부정',
  keywords: ['의문문', 'W-질문', 'nicht', 'kein', 'keine', '부정', 'doch', 'warum', 'wo', 'was'],
  concept: [
    { t: 'h', x: '1) 예/아니오 의문문 — 동사를 맨 앞으로' },
    { t: 'p', x: '<b>Lernst du Deutsch?</b> / <b>Kommst du aus Korea?</b> 대답은 Ja / Nein / Doch. <b>Doch</b>는 부정 의문문에 "아니, 맞아!"라고 할 때 쓴다: Kommst du nicht? — Doch, ich komme.' },
    { t: 'h', x: '2) W-의문문 — 의문사(1번 자리) + 동사(2번 자리) + 주어' },
    { t: 'table', head: ['의문사', '뜻', '예'], rows: [
      ['wer', '누가(주격)', 'Wer ist das?'],
      ['was', '무엇', 'Was machst du?'],
      ['wo / wohin / woher', '어디에 / 어디로 / 어디서', 'Wo wohnst du?'],
      ['wann / wie / warum', '언제 / 어떻게 / 왜', 'Wann kommt er?'],
      ['wie viel / welche(r,s)', '얼마나 / 어느', 'Wie viel kostet das?']
    ] },
    { t: 'p', x: '영어처럼 do를 넣지 않는다: <b>Wo wohnst du?</b> (X: Wo do you wohnst — 당연히 X) ' },
    { t: 'h', x: '3) nicht vs kein' },
    { t: 'table', head: ['구분', '쓰는 곳', '예'], rows: [
      ['kein / keine / keinen …', '부정관사·무관사 명사를 부정', 'Ich habe kein Geld. / Das ist kein Buch. / Ich habe keine Zeit.'],
      ['nicht', '동사·형용사·부사, 정관사·소유관사가 붙은 명사를 부정', 'Ich verstehe das nicht. / Das ist nicht mein Buch. / Er ist nicht müde.']
    ] },
    { t: 'note', x: 'kein은 명사 바로 앞, nicht은 보통 문장 뒤쪽(부정할 말 앞)에 온다. Ich habe nicht Geld.(X) → Ich habe kein Geld.(O)' },
    { t: 'formula', label: '의문문 공식', x: '예/아니오: 동사 + 주어 + …? · W-질문: W-Wort + 동사 + 주어 + …?' }
  ],
  examples: [
    { de: 'Kommst du aus Korea?', ko: '너는 한국에서 왔니?' },
    { de: 'Wo wohnst du?', ko: '너는 어디에 사니?' },
    { de: 'Was ist das?', ko: '그것은 무엇이니?' },
    { de: 'Ich habe kein Geld.', ko: '나는 돈이 없다.' },
    { de: 'Das ist nicht mein Buch.', ko: '그것은 내 책이 아니다.' },
    { de: 'Er kommt heute nicht.', ko: '그는 오늘 오지 않는다.' }
  ],
  tips: [
    { t: 'nicht vs kein', d: '"~없다"는 kein: Ich habe kein Geld.(O) / Ich habe nicht Geld.(X). 명사 앞이면 kein, 동사·형용사 뒤면 nicht.' },
    { t: 'Doch의 함정', d: '부정 의문문 Kommst du nicht?에 "아니, 갈 거야"는 Doch!다. Ja라고 하면 "응, 안 가"로 들린다.' },
    { t: 'W-의문문에 do 금지', d: 'Wo wohnst du? / Wie heißt du? — 의문사 바로 뒤에 동사가 온다.' }
  ]
},
/* ============ SECTION 02 ============ */
{
  id: 's2-akkusativ', sec: 2,
  title: '대격 (Akkusativ) — den / einen',
  sub: '직접 목적어 "~을/를" · 바뀌는 건 남성 하나뿐',
  keywords: ['대격', 'Akkusativ', 'den', 'einen', 'keinen', '목적어', 'es gibt', '4격'],
  concept: [
    { t: 'p', x: '<b>대격(Akkusativ)</b>은 타동사의 직접 목적어("누구를/무엇을")를 표시한다. 주격과 비교하면 <b>남성만</b> 바뀐다: der → den, ein → einen, kein → keinen, mein → meinen.' },
    { t: 'table', head: ['격', '남성', '여성', '중성', '복수'], rows: [
      ['주격 (1격)', 'der / ein', 'die / eine', 'das / ein', 'die / —'],
      ['대격 (4격)', 'den / einen', 'die / eine', 'das / ein', 'die / —']
    ] },
    { t: 'p', x: '대격을 요구하는 것: 타동사(haben, sehen, kaufen, lesen, essen, trinken, brauchen, suchen, lieben), <b>es gibt + 대격</b>, 시간의 대격(den ganzen Tag), 대격 전치사 für/ohne/um/durch/gegen.' },
    { t: 'formula', label: '핵심', x: '주어(1격) + 동사 + [4격] 목적어 — 남성 목적어만 den / einen / keinen / meinen' },
    { t: 'note', x: '여성·중성·복수는 주격과 대격이 똑같다. 그래서 시험에서는 남성 목적어만 신경 쓰면 된다.' }
  ],
  examples: [
    { de: 'Ich habe einen Hund.', ko: '나는 개 한 마리가 있다.' },
    { de: 'Wir kaufen den Tisch.', ko: '우리는 그 테이블을 산다.' },
    { de: 'Er liest ein Buch.', ko: '그는 책 한 권을 읽는다.' },
    { de: 'Es gibt einen Park in der Stadt.', ko: '도시에 공원이 하나 있다.' },
    { de: 'Ich sehe die Kinder nicht.', ko: '나는 그 아이들을 보지 못한다.' }
  ],
  tips: [
    { t: '남성만 -en', d: 'der Mann → den Mann, ein Mann → einen Mann. 여성 die Frau → die Frau, 중성 das Kind → das Kind는 그대로.' },
    { t: 'es gibt은 무조건 대격', d: 'Es gibt einen Supermarkt.(O) / Es gibt ein Supermarkt.(X)' },
    { t: '시간의 대격', d: 'Ich arbeite den ganzen Tag.(하루 종일) / Ich bleibe eine Woche.(일주일 동안)' }
  ]
},
{
  id: 's2-dativ', sec: 2,
  title: '여격 (Dativ) — dem / der / den + n',
  sub: '간접 목적어 "~에게" + 여격을 요구하는 동사들',
  keywords: ['여격', 'Dativ', 'dem', 'der', 'den', 'n', 'helfen', 'danken', 'gefallen', 'mir', 'dir'],
  concept: [
    { t: 'p', x: '<b>여격(Dativ)</b>은 간접 목적어("~에게")다. 남성·중성은 <b>dem</b>, 여성은 <b>der</b>, 복수는 <b>den + 명사 -n</b>으로 바뀐다.' },
    { t: 'table', head: ['격', '남성', '여성', '중성', '복수'], rows: [
      ['주격', 'der / ein', 'die / eine', 'das / ein', 'die / —'],
      ['대격', 'den / einen', 'die / eine', 'das / ein', 'die / —'],
      ['여격', 'dem / einem', 'der / einer', 'dem / einem', 'den + …n / —']
    ] },
    { t: 'p', x: '<b>여격을 요구하는 동사</b>(목적어를 여격으로!): helfen(돕다), danken(감사하다), gefallen(마음에 들다), gehören(속하다), schmecken(맛이 나다), passen(맞다), antworten(대답하다), glauben(믿다), gratulieren(축하하다), folgen(따르다).' },
    { t: 'table', head: ['인칭', '여격 대명사'], rows: [
      ['ich / du', 'mir / dir'],
      ['er / sie / es', 'ihm / ihr / ihm'],
      ['wir / ihr / sie / Sie', 'uns / euch / ihnen / Ihnen']
    ] },
    { t: 'formula', label: '핵심', x: '여격 = dem / der / dem / den+n · 대명사 mir, dir, ihm, ihr, ihm, uns, euch, ihnen' },
    { t: 'note', x: '복수 여격은 관사 den + 명사에 -n: die Kinder → den Kindern. 이미 -n/-s로 끝나면 그대로: den Eltern, den Autos.' }
  ],
  examples: [
    { de: 'Ich helfe dir.', ko: '나는 너를 돕는다.' },
    { de: 'Das Buch gefällt mir sehr.', ko: '그 책은 내 마음에 아주 든다.' },
    { de: 'Wie geht es dir?', ko: '어떻게 지내니?' },
    { de: 'Ich danke dem Lehrer.', ko: '나는 선생님께 감사한다.' },
    { de: 'Wir helfen den Kindern.', ko: '우리는 아이들을 돕는다.' }
  ],
  tips: [
    { t: '복수 여격의 -n', d: 'mit den Kinder(X) → mit den Kindern(O). 단 den Eltern, den Autos처럼 이미 -n/-s면 추가하지 않는다.' },
    { t: 'helfen은 여격', d: 'Ich helfe dich.(X) → Ich helfe dir.(O). danken, gefallen, schmecken, gehören, passen도 마찬가지.' },
    { t: 'Wie geht es dir?', d: '"어떻게 지내?"라는 관용구도 여격(dir, Ihnen)을 쓴다.' }
  ]
},
{
  id: 's2-prepositions', sec: 2,
  title: '전치사와 격 지배',
  sub: '전치사가 뒤 명사의 격을 정한다 · 양방향은 위치=여격 / 방향=대격',
  keywords: ['전치사', 'Präposition', 'für', 'mit', 'in', 'an', 'auf', 'Wechselpräposition', '양방향', '여격', '대격', '2격'],
  concept: [
    { t: 'p', x: '독일어 전치사는 뒤 명사의 격을 고정해서 지배한다. 무작위가 아니라 <b>묶음</b>으로 외운다.' },
    { t: 'table', head: ['격', '전치사', '예'], rows: [
      ['대격 (Akkusativ)', 'durch, für, gegen, ohne, um, bis, entlang', 'für meinen Vater, ohne mich, um die Ecke'],
      ['여격 (Dativ)', 'aus, bei, mit, nach, seit, von, zu, gegenüber', 'mit dem Bus, bei meiner Tante, nach dem Essen'],
      ['2격 (Genitiv)', 'wegen, trotz, während, dank, statt, innerhalb, außerhalb', 'wegen des Regens, trotz der Kälte'],
      ['양방향 (Wechsel)', 'in, an, auf, über, unter, vor, hinter, neben, zwischen', '위치(wo?) → 여격 / 방향(wohin?) → 대격']
    ] },
    { t: 'p', x: '<b>양방향 전치사</b>는 "가다(동작·방향) → 대격, 있다(위치) → 여격" 하나로 정리한다: <b>Ich gehe in die Schule.</b>(학교에 간다) / <b>Ich bin in der Schule.</b>(학교에 있다).' },
    { t: 'table', head: ['축약형', '원형', '예'], rows: [
      ['im', 'in dem (여격)', 'im Zimmer'],
      ['ins', 'in das (대격)', 'ins Kino'],
      ['am', 'an dem (여격)', 'am Tisch'],
      ['ans', 'an das (대격)', 'ans Fenster'],
      ['zum / zur', 'zu dem / zu der', 'zum Bahnhof / zur Schule'],
      ['beim / vom', 'bei dem / von dem', 'beim Arzt / vom Lehrer']
    ] },
    { t: 'formula', label: '암기', x: '대격: durch·für·gegen·ohne·um (+ bis, entlang) · 여격: aus·bei·mit·nach·seit·von·zu·gegenüber' },
    { t: 'note', x: 'für + 대격, mit + 여격: Ich kaufe ein Geschenk für meinen Vater. / Wir fahren mit dem Zug.' }
  ],
  examples: [
    { de: 'Ich kaufe ein Geschenk für meinen Vater.', ko: '나는 아버지를 위한 선물을 산다.' },
    { de: 'Wir fahren mit dem Zug.', ko: '우리는 기차로 간다.' },
    { de: 'Sie wohnt bei ihrer Tante.', ko: '그녀는 고모 댁에 산다.' },
    { de: 'Ich gehe in die Schule.', ko: '나는 학교에 간다.' },
    { de: 'Ich bin in der Schule.', ko: '나는 학교에 있다.' },
    { de: 'Wegen des Regens bleiben wir zu Hause.', ko: '비 때문에 우리는 집에 머문다.' }
  ],
  tips: [
    { t: '양방향은 동작으로 구분', d: 'Ich gehe in die Schule(대격) / Ich bin in der Schule(여격). "가다=대격, 있다=여격".' },
    { t: 'in의 축약', d: 'in dem = im, in das = ins. 그래서 "학교에 있다"는 in der Schule(여성이라 축약 없음), "방에"는 im Zimmer.' },
    { t: 'zu Hause / nach Hause', d: 'zu Hause(집에, 위치) · nach Hause(집으로, 방향). 관사 없이 굳은 관용 표현.' }
  ]
},
{
  id: 's2-possessives', sec: 2,
  title: '소유관사 — mein / dein / sein / ihr …',
  sub: '어미는 부정관사 ein과 똑같이 변한다',
  keywords: ['소유관사', 'mein', 'dein', 'sein', 'ihr', 'unser', 'euer', 'Ihr', 'Possessivartikel'],
  concept: [
    { t: 'table', head: ['사람', '소유관사', '뜻'], rows: [
      ['ich', 'mein', '나의'],
      ['du', 'dein', '너의'],
      ['er / es', 'sein', '그의 / 그것의'],
      ['sie (그녀)', 'ihr', '그녀의'],
      ['wir', 'unser', '우리의'],
      ['ihr (너희)', 'euer', '너희의'],
      ['sie (그들)', 'ihr', '그들의'],
      ['Sie (존칭)', 'Ihr', '당신의']
    ] },
    { t: 'p', x: '소유관사 어미는 <b>부정관사 ein의 어미</b>와 똑같다: 주격 남성·중성은 어미 없음(mein Vater, mein Kind), 여성·복수는 -e(meine Mutter, meine Eltern), 대격 남성은 -en(meinen Vater), 여격은 -em/-er/-em/-en(meinem, meiner, meinem, meinen).' },
    { t: 'table', head: ['격', '남성', '여성', '중성', '복수'], rows: [
      ['주격', 'mein Vater', 'meine Mutter', 'mein Kind', 'meine Eltern'],
      ['대격', 'meinen Vater', 'meine Mutter', 'mein Kind', 'meine Eltern'],
      ['여격', 'meinem Vater', 'meiner Mutter', 'meinem Kind', 'meinen Eltern']
    ] },
    { t: 'formula', label: '공식', x: '소유 어간(mein-, dein-, sein-, ihr-, unser-, euer-, Ihr-) + 부정관사 어미' },
    { t: 'note', x: 'euer는 어미가 붙으면 e 하나가 빠진다: euer Vater → eure Mutter → euren Vater → eurem Vater.' }
  ],
  examples: [
    { de: 'Mein Vater ist Arzt.', ko: '내 아버지는 의사다.' },
    { de: 'Ich liebe meine Familie.', ko: '나는 내 가족을 사랑한다.' },
    { de: 'Wir besuchen unseren Freund.', ko: '우리는 우리 친구를 방문한다.' },
    { de: 'Er hilft seiner Mutter.', ko: '그는 그의 어머니를 돕는다.' },
    { de: 'Das ist dein Buch.', ko: '그것은 너의 책이다.' },
    { de: 'Eure Idee ist gut.', ko: '너희 아이디어는 좋다.' }
  ],
  tips: [
    { t: 'sein과 ihr의 두 얼굴', d: 'sein = 그의(er)·그것의(es), ihr = 그녀의(sie)·그들의(sie 복수). 문맥으로 구분한다.' },
    { t: 'euer → eure', d: 'euer Vater, eure Mutter, euren Vater, eurem Vater. 어미가 붙는 순간 e가 빠진다.' },
    { t: '존칭 Ihr는 대문자', d: 'Ihr Name(성함), Ihre Adresse(주소). 문장 중간에서도 대문자다.' }
  ]
},
{
  id: 's2-modals', sec: 2,
  title: '화법조동사 — können / müssen / wollen / möchten / dürfen / sollen',
  sub: '조동사는 2번 자리, 본동사 원형은 문장 끝',
  keywords: ['화법조동사', 'Modalverben', 'können', 'müssen', 'wollen', 'möchten', 'dürfen', 'sollen', '원형', '어순'],
  concept: [
    { t: 'p', x: '화법조동사 6개: <b>können</b>(~할 수 있다) · <b>müssen</b>(~해야 한다) · <b>wollen</b>(~하겠다·원하다) · <b>möchten</b>(~하고 싶다·정중) · <b>dürfen</b>(~해도 된다) · <b>sollen</b>(~해야 한다·충고·규칙).' },
    { t: 'table', head: ['인칭', 'können', 'müssen', 'wollen', 'möchten', 'dürfen', 'sollen'], rows: [
      ['ich', 'kann', 'muss', 'will', 'möchte', 'darf', 'soll'],
      ['du', 'kannst', 'musst', 'willst', 'möchtest', 'darfst', 'sollst'],
      ['er/sie/es', 'kann', 'muss', 'will', 'möchte', 'darf', 'soll'],
      ['wir', 'können', 'müssen', 'wollen', 'möchten', 'dürfen', 'sollen'],
      ['ihr', 'könnt', 'müsst', 'wollt', 'möchtet', 'dürft', 'sollt'],
      ['sie/Sie', 'können', 'müssen', 'wollen', 'möchten', 'dürfen', 'sollen']
    ] },
    { t: 'p', x: '<b>어순</b>: 화법조동사는 2번 자리, 본동사는 <b>문장 끝에 원형</b>으로 온다. 의문문은 조동사가 문장 앞으로: <b>Kannst du mir helfen?</b> 종속절에서는 조동사가 맨 끝: <b>…, weil ich heute nicht kommen kann.</b>' },
    { t: 'p', x: '<b>müssen vs sollen</b>: müssen은 스스로 느끼는 의무·필요, sollen은 남의 충고·규칙. <b>nicht müssen</b>(~할 필요 없다)와 <b>nicht dürfen</b>(~하면 안 된다)는 뜻이 정반대다.' },
    { t: 'formula', label: '어순 공식', x: '주어 + 화법조동사(2번 자리) + … + 본동사 원형(문장 끝)' },
    { t: 'note', x: 'Ich muss heute lernen.(O) / Ich muss heute lerne.(X) — 본동사는 어미를 떼고 원형 그대로.' }
  ],
  examples: [
    { de: 'Ich kann schwimmen.', ko: '나는 수영할 수 있다.' },
    { de: 'Wir müssen jetzt gehen.', ko: '우리는 지금 가야 한다.' },
    { de: 'Sie will in Deutschland studieren.', ko: '그녀는 독일에서 공부하고 싶어 한다.' },
    { de: 'Ich möchte einen Tisch reservieren.', ko: '테이블을 예약하고 싶습니다.' },
    { de: 'Darf ich hier rauchen?', ko: '여기서 담배를 피워도 되나요?' },
    { de: 'Du sollst mehr schlafen.', ko: '너는 더 자야 해.' }
  ],
  tips: [
    { t: '본동사는 문장 끝', d: 'Ich kann heute nicht kommen.(O) / Ich kann heute nicht komme.(X)' },
    { t: 'nicht müssen ≠ nicht dürfen', d: 'Du musst nicht kommen.(올 필요 없어) / Du darfst nicht kommen.(오면 안 돼)' },
    { t: 'möchten의 단수', d: 'ich möchte, du möchtest, er möchte — er/sie도 -e로 끝난다.' }
  ]
}
);
