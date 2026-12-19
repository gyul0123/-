/* 독일어 문법 티처 — 데이터 1/4: 섹션 · SECTION 01~02 개념/예문/팁 */
window.G_SECTIONS = [
  {
    sec: 1,
    code: 'SECTION 01',
    title: '기초 · 인사 · 지금 하는 일',
    desc: '명사의 성(der/die/das), the/a 관사, sein·haben, 현재 동사 변화, 동사는 두 번째 자리, 질문·부정'
  },
  {
    sec: 2,
    code: 'SECTION 02',
    title: '일상 · 무엇을 / 누구에게',
    desc: '을·를(대격), ~에게(여격), 전치사가 자리를 정하기, 내 것·네 것(소유관사), 느낌·의지 도우미 동사(화법조동사)'
  },
  {
    sec: 3,
    code: 'SECTION 03',
    title: '과거 · 명령 · 떨어지는 동사',
    desc: '앞부분이 문장 끝으로 떨어지는 동사(분리동사), 명령문, 현재완료(Perfekt), 과거형(Präteritum)'
  },
  {
    sec: 4,
    code: 'SECTION 04',
    title: '길게 잇는 문장 · 꾸밈말 · 내 몸으로 돌아오는 동사',
    desc: '종속접속사와 동사 끝으로, 꾸밈말 꼬리 붙이기(형용사 어미), 내 몸으로 돌아오는 동사(재귀동사), 비교급·최상급'
  },
  {
    sec: 5,
    code: 'SECTION 05',
    title: '중급 문법 1',
    desc: '앞 명사를 설명해 주는 연결고리(관계대명사), ~되어지다(수동태), 과거보다 더 전에(과거완료)'
  },
  {
    sec: 6,
    code: 'SECTION 06',
    title: '중급 문법 2',
    desc: '~의(2격)와 2격 전치사, 남성 명사 -n 변화, 접속사와 접속부사, 그것/무엇에 대해(dafür/wofür), zu+동사원형'
  },
  {
    sec: 7,
    code: 'SECTION 07',
    title: '고급 문법 1',
    desc: '사실 아닌 상상·공손한 말(접속법 II), 남의 말 전하기(접속법 I), 분사로 문장 꾸미기, 동사를 명사로(명사화)'
  },
  {
    sec: 8,
    code: 'SECTION 08',
    title: '고급 문법 2',
    desc: '짝으로 쓰는 접속사, um…zu / ohne…zu, was·wo로 잇기, 과거 가정법, 미래·추측(Futur I)'
  }
];

window.G_TOPICS = window.G_TOPICS || [];
window.G_TOPICS.push(
/* ===== SECTION 01 ===== */
{
  id: 's1-gender',
  sec: 1,
  title: '명사의 성 — der / die / das',
  sub: '성은 사람이 아니라 단어에 붙어 있는 꼬리표 · 어미를 보면 절반은 맞힌다',
  keywords: ['성', 'Genus', 'der', 'die', 'das', '여성명사', '남성명사', '중성명사', '어미', 'Mädchen'],
  concept: [
    {
      t: 'p',
      x: '독일어 명사는 항상 <b>첫 글자를 대문자</b>로 써요. 그리고 명사마다 <b>der(남성) · die(여성) · das(중성)</b> 중 하나가 정해져 있어요. 이건 실제 성별과 상관없어요. 같은 사람이 말해도 <b>der Apfel</b>(사과), <b>die Pizza</b>(피자), <b>das Brot</b>(빵)이에요. 그래서 단어를 외울 때 <b>관사(der/die/das)를 같이</b> 외워요.'
    },
    {
      t: 'formula',
      label: '기본 공식',
      x: '기본 공식 · der(남성) + die(여성) + das(중성) · 복수는 항상 die'
    },
    {
      t: 'h',
      x: '여성(die) — 끝 글자(어미)만 보면 거의 맞힌다'
    },
    {
      t: 'ul',
      items: [
        '<b>-ung</b>: die Wohnung(집), die Zeitung(신문), die Rechnung(계산서), die Erfahrung(경험), die Meinung(의견)',
        '<b>-heit / -keit</b>: die Freiheit(자유), die Gesundheit(건강), die Möglichkeit(가능성), die Schwierigkeit(어려움)',
        '<b>-schaft</b>: die Freundschaft(우정), die Landschaft(풍경), die Mannschaft(팀)',
        '<b>-ion</b>: die Information(정보), die Diskussion(토론), die Situation(상황)',
        '<b>-tät / -ik / -ur</b>: die Universität(대학), die Musik(음악), die Natur(자연), die Kultur(문화)',
        '<b>-ei / -in</b>: die Bäckerei(빵집), die Lehrerin(여선생님 — 남자 직업에 -in을 붙이면 여자)',
        '<b>-a / -e</b>: die Pizza, die Cola, die Kamera, die Firma / die Blume(꽃), die Schule(학교), die Straße(길) — 대부분 여성'
      ]
    },
    {
      t: 'p',
      x: '<b>여성 어미의 예외</b>도 있어요. -a로 끝나도 사람을 가리키는 <b>der Papa, der Opa</b>와 <b>das Sofa, das Thema, das Klima</b>는 여성이 아니에요. -e로 끝나도 <b>der Name(이름), der Junge(소년), das Ende(끝)</b>는 예외예요.'
    },
    {
      t: 'h',
      x: '남성(der) — 남자·도구·시간·날씨·술에 많다'
    },
    {
      t: 'ul',
      items: [
        '<b>-er</b>(직업·사람·도구): der Lehrer(선생님), der Computer, der Fahrer(운전자) — 단, die Mutter, die Tochter, die Schwester / das Fenster(창문), das Messer(칼), das Zimmer(방)는 예외',
        '<b>-ling / -ner / -or / -ismus / -ig</b>: der Frühling(봄), der Rentner(은퇴자), der Motor(엔진), der Tourismus(관광), der König(왕)',
        '<b>남자 사람</b>: der Mann(남자), der Vater(아빠), der Bruder(형제), der Sohn(아들)',
        '<b>요일 · 월 · 계절</b>: der Montag(월요일), der Januar(1월), der Sommer(여름)',
        '<b>날씨</b>: der Regen(비), der Schnee(눈), der Wind(바람) / <b>술</b>: der Wein(와인), der Kaffee(커피)'
      ]
    },
    {
      t: 'h',
      x: '중성(das) — 작은 것(-chen)·외래어·동사를 명사로'
    },
    {
      t: 'ul',
      items: [
        '<b>-chen / -lein</b>(작은 ~): das Mädchen(소녀), das Brötchen(빵), das Fräulein — 사람이어도 항상 중성!',
        '<b>-ment / -um / -o</b>: das Dokument, das Medikament(약), das Museum, das Zentrum / das Auto, das Foto, das Kino, das Büro',
        '<b>동사원형을 명사로</b>: das Essen(먹기/음식), das Lesen(읽기), das Schwimmen(수영), das Schlafen(잠)',
        '<b>Ge-</b>: das Gebäude(건물), das Geschenk(선물), das Getränk(음료) / <b>-nis</b>: das Ergebnis(결과), das Zeugnis(성적표) — 예외: die Kenntnis'
      ]
    },
    {
      t: 'note',
      x: '어미로 70~80%는 성을 짐작할 수 있지만 der Tisch, das Buch, die Tür처럼 규칙이 없는 명사도 많아요. 확실한 -ung(여성), -chen(중성), -heit/-keit(여성), -ment(중성)부터 잡아 두면 좋아요.'
    }
  ],
  examples: [
    {
      de: 'Der Tisch ist groß.',
      ko: '그 테이블은 크다.'
    },
    {
      de: 'Die Universität ist alt.',
      ko: '그 대학은 오래되었다.'
    },
    {
      de: 'Das Mädchen spielt Fußball.',
      ko: '그 소녀는 축구를 한다.'
    },
    {
      de: 'Die Kinder schlafen schon.',
      ko: '아이들은 이미 자고 있다.'
    },
    {
      de: 'Die Pizza schmeckt gut.',
      ko: '그 피자는 맛있다.'
    }
  ],
  tips: [
    {
      t: '-ung / -heit / -keit / -schaft / -ion / -tät / -ik / -ei / -in',
      d: '여성 명사 어미는 예외가 거의 없어요. 성을 찍어야 하면 이 끝 글자부터 확인하세요.'
    },
    {
      t: 'Mädchen이 das인 이유',
      d: '-chen(작은~)이 붙으면 실제 성별보다 중성 규칙이 이겨요. 대명사도 es: Das Mädchen ist klein. Es spielt.'
    },
    {
      t: '말하는 사람 성별과 무관',
      d: '여자가 말해도 der Apfel, das Brot예요. 성은 단어에 붙은 꼬리표라서 관사와 통째로 외워요.'
    }
  ]
},
{
  id: 's1-articles',
  sec: 1,
  title: '딱 그거(the) / 아무거나 하나(a) — 관사 (누가 자리)',
  sub: '처음 나오는 건 ein/eine(a), 이미 아는 것이나 딱 정한 건 der/die/das(the)',
  keywords: ['정관사', '부정관사', 'ein', 'eine', 'der', 'die', 'das', '주격', 'Nominativ'],
  concept: [
    {
      t: 'p',
      x: '<b>der/die/das</b>는 "딱 그거"(영어 the), <b>ein/eine/ein</b>은 "아무거나 하나"(영어 a/an)라는 느낌이에요. 명사의 성(남성·여성·중성)에 따라 모양이 달라져요. 복수에는 "아무거나 하나" 관사가 없어요.'
    },
    {
      t: 'table',
      head: ['성', '딱 그거(the)', '아무거나 하나(a)', '예'],
      rows: [
        ['남성', 'der', 'ein', 'der Mann / ein Mann'],
        ['여성', 'die', 'eine', 'die Frau / eine Frau'],
        ['중성', 'das', 'ein', 'das Kind / ein Kind'],
        ['복수', 'die', '없음', 'die Kinder / Kinder']
      ]
    },
    {
      t: 'formula',
      label: '핵심',
      x: '핵심 · 딱 그거 → der / die / das · 아무거나 하나 → ein / eine / ein · 복수 → die'
    },
    {
      t: 'p',
      x: '이야기에서 처음 나온 명사는 <b>ein</b>으로 쓰고, 두 번째부터는 <b>der/die/das</b>로 받아요: <b>Das ist ein Tisch. Der Tisch ist neu.</b>(이건 테이블이에요. 그 테이블은 새 거예요.) "이미 아는 것 = the"라고 생각하면 돼요.'
    },
    {
      t: 'note',
      x: '직업·국적·종교는 관사 없이 써요: Er ist Lehrer.(그는 선생님이에요) / Sie ist Koreanerin.(그녀는 한국인이에요) 단, 형용사가 붙으면 Ein guter Lehrer.(좋은 선생님)'
    }
  ],
  examples: [
    {
      de: 'Das ist ein Hund. Der Hund heißt Max.',
      ko: '이것은 개다. 그 개의 이름은 맥스다.'
    },
    {
      de: 'Eine Frau liest ein Buch.',
      ko: '한 여자가 책 한 권을 읽는다.'
    },
    {
      de: 'Das Buch ist gut.',
      ko: '그 책은 좋다.'
    },
    {
      de: 'Die Kinder spielen Fußball.',
      ko: '아이들은 축구를 논다.'
    },
    {
      de: 'Ein Mann und eine Frau kommen.',
      ko: '한 남자와 한 여자가 온다.'
    }
  ],
  tips: [
    {
      t: '처음엔 ein, 다음엔 der/die/das',
      d: 'Ich habe ein Fahrrad. Das Fahrrad ist neu. — 같은 물건을 두 번째부터는 "그거(the)"로 받아요.'
    },
    {
      t: 'ein은 남성·중성 "누가" 자리가 똑같다',
      d: 'ein Mann(남성), ein Kind(중성). ein만 보고는 성을 못 알아내니 명사와 같이 외워요.'
    },
    {
      t: '직업 앞에는 관사 없음',
      d: 'Er ist Lehrer.(O) / Er ist ein Lehrer.는 특정한 선생님 한 명을 콕 집을 때만 써요.'
    }
  ]
},
{
  id: 's1-sein-haben',
  sec: 1,
  title: '나는·너는·그는 … sein(~이다) / haben(가지다)',
  sub: '독일어 문장의 두 기둥 동사 · 인칭대명사 9개와 함께 통째로 외우기',
  keywords: ['인칭대명사', 'sein', 'haben', 'bin', 'bist', 'ist', 'hast', 'hat', 'Sie', '존칭'],
  concept: [
    {
      t: 'p',
      x: '주어로 쓰는 말은 <b>ich(나) · du(너) · er(그) · sie(그녀) · es(그것) · wir(우리) · ihr(너희) · sie(그들) · Sie(당신, 존칭)</b> 9개예요. <b>Sie</b>(존칭)는 항상 대문자로 쓰고, 동사도 복수 모양(sie sind)을 써요.'
    },
    {
      t: 'table',
      head: ['인칭', 'sein (이다)', 'haben (가지다)'],
      rows: [
        ['ich', 'bin', 'habe'],
        ['du', 'bist', 'hast'],
        ['er / sie / es', 'ist', 'hat'],
        ['wir', 'sind', 'haben'],
        ['ihr', 'seid', 'habt'],
        ['sie / Sie', 'sind', 'haben']
      ]
    },
    {
      t: 'formula',
      label: '어순',
      x: '어순 · 주어(1번 자리) + sein/haben(2번 자리) + 나머지'
    },
    {
      t: 'p',
      x: 'er/sie/es는 사람한테만 쓰는 게 아니에요. 명사의 성에 따라 사물도 받아요: <b>der Tisch → er</b>, <b>die Lampe → sie</b>, <b>das Buch → es</b>.'
    },
    {
      t: 'note',
      x: 'du는 친구·가족·또래·어린이에게, Sie는 처음 보는 사람·윗사람·격식 자리에서 써요.'
    }
  ],
  examples: [
    {
      de: 'Ich bin Schüler.',
      ko: '나는 학생이다.'
    },
    {
      de: 'Du hast ein Zimmer.',
      ko: '너는 방이 하나 있다.'
    },
    {
      de: 'Er ist Lehrer.',
      ko: '그는 교사다.'
    },
    {
      de: 'Wir sind müde.',
      ko: '우리는 피곤하다.'
    },
    {
      de: 'Ihr seid sehr nett.',
      ko: '너희는 정말 친절하다.'
    },
    {
      de: 'Haben Sie Zeit?',
      ko: '시간 있으세요?'
    }
  ],
  tips: [
    {
      t: 'sie / sie / Sie 구분',
      d: 'sie(그녀·그들)와 Sie(당신 존칭)는 대문자 하나로 구분해요. 존칭 Sie는 동사도 복수 모양(sind, haben)이에요.'
    },
    {
      t: '사물도 er/sie/es',
      d: 'Wo ist der Schlüssel? — Er liegt auf dem Tisch.(열쇠는 남성 명사라 er)'
    },
    {
      t: 'sein·haben은 노래처럼',
      d: 'ich bin / du bist / er ist … 하고 현재형을 통째로 외우면 그다음은 어순만 남아요.'
    }
  ]
},
{
  id: 's1-verbs-present',
  sec: 1,
  title: '지금 하는 일 동사 — "누가"에 맞춰 끝 바꾸기',
  sub: '동사 끝에 -e / -st / -t / -en을 붙인다 · 모양이 바뀌는 건 du·er에서만',
  keywords: ['현재시제', '동사변화', '어미', '불규칙', 'sprechen', 'fahren', 'arbeiten', '어간'],
  concept: [
    {
      t: 'p',
      x: '독일어 동사는 "누가 하는지"에 맞춰 끝을 바꿔요. 규칙 동사 <b>machen</b>을 보면: <b>ich mach-e, du mach-st, er/sie/es mach-t, wir mach-en, ihr mach-t, sie/Sie mach-en</b>.'
    },
    {
      t: 'table',
      head: ['인칭', 'machen (하다)', 'arbeiten (일하다)', 'fahren (타고 가다)', 'sprechen (말하다)'],
      rows: [
        ['ich', 'mache', 'arbeite', 'fahre', 'spreche'],
        ['du', 'machst', 'arbeitest', 'fährst', 'sprichst'],
        ['er/sie/es', 'macht', 'arbeitet', 'fährt', 'spricht'],
        ['wir', 'machen', 'arbeiten', 'fahren', 'sprechen'],
        ['ihr', 'macht', 'arbeitet', 'fahrt', 'sprecht'],
        ['sie/Sie', 'machen', 'arbeiten', 'fahren', 'sprechen']
      ]
    },
    {
      t: 'ul',
      items: [
        '<b>a → ä</b>: fahren → du fährst, er fährt / schlafen(자다) → schläfst, schläft / tragen(입다·들다) → trägst, trägt',
        '<b>e → i / ie</b>: sprechen → sprichst, spricht / helfen(돕다) → hilfst, hilft / treffen(만나다) → triffst, trifft / essen → isst / geben(주다) → gibst, gibt / nehmen(잡다) → nimmst, nimmt / sehen(보다) → siehst, sieht / lesen(읽다) → liest',
        '<b>어간이 -t/-d로 끝나면</b> du/er/ihr에 -e-를 넣어요: arbeiten → du arbeitest, er arbeitet / finden(찾다) → du findest, er findet',
        '<b>어간이 s/ß/z로 끝나면</b> du 끝은 -t만: du heißt, du reist, du sitzt',
        '<b>모양이 바뀌는 건 2·3인칭 단수(du·er/sie/es)에서만</b> 일어나요. wir / ihr / sie는 원래 어간 그대로예요.'
      ]
    },
    {
      t: 'formula',
      label: '공식',
      x: '공식 · 어간 + e / st / t / en / t / en (ich / du / er / wir / ihr / sie)'
    }
  ],
  examples: [
    {
      de: 'Ich arbeite in Berlin.',
      ko: '나는 베를린에서 일한다.'
    },
    {
      de: 'Du sprichst sehr gut Deutsch.',
      ko: '너는 독일어를 아주 잘한다.'
    },
    {
      de: 'Er fährt jeden Tag nach Berlin.',
      ko: '그는 매일 베를린으로 간다.'
    },
    {
      de: 'Wir arbeiten zusammen.',
      ko: '우리는 함께 일한다.'
    },
    {
      de: 'Ihr spielt Fußball.',
      ko: '너희는 축구를 한다.'
    },
    {
      de: 'Lisa liest ein Buch.',
      ko: '리사는 책을 읽는다.'
    }
  ],
  tips: [
    {
      t: 'du·er에서만 어간이 바뀐다',
      d: 'sprechen → du sprichst, er spricht / 그런데 wir sprechen, ihr sprecht. 시험에서 제일 자주 낚이는 곳이에요.'
    },
    {
      t: 'arbeiten의 -e-',
      d: '어간이 -t/-d로 끝나면 du arbeitest, er arbeitet처럼 -e-를 넣어야 발음이 편해요.'
    },
    {
      t: 'heißt의 -t',
      d: '어간이 s/ß/z로 끝나면 du의 -st에서 s가 빠져요: du heißt, du tanzt, du reist.'
    }
  ]
},
{
  id: 's1-v2-order',
  sec: 1,
  title: '문장에서 동사는 무조건 두 번째 자리',
  sub: '1번 자리에 뭐가 오든 동사는 2번 · 앞에 시간·장소가 오면 주어와 자리를 바꾼다',
  keywords: ['어순', 'V2', '도치', '동사 두 번째', 'Zeit', 'Heute', 'TeKaMoLo'],
  concept: [
    {
      t: 'p',
      x: '독일어 평서문은 <b>동사가 무조건 두 번째 자리</b>예요. 1번 자리에는 주어뿐 아니라 시간·장소·Heute(오늘) 같은 말도 올 수 있어요. 그런 말이 1번 자리를 차지하면 <b>주어는 동사 뒤로</b> 밀려요(도치).'
    },
    {
      t: 'table',
      head: ['1번 자리', '2번 자리(동사)', '3번 자리부터', '문장'],
      rows: [
        ['주어', '동사', '나머지', 'Ich lese am Abend ein Buch.'],
        ['시간', '동사', '주어 + 나머지', 'Am Abend lese ich ein Buch.'],
        ['오늘', '동사', '주어 + 나머지', 'Heute lernen wir Deutsch.'],
        ['장소', '동사', '주어', 'In Berlin wohnt meine Schwester.']
      ]
    },
    {
      t: 'p',
      x: '여러 가지가 나오면 <b>언제(시간) → 어떻게(방법) → 어디에(장소)</b> 순서가 자연스러워요: <b>Wir fahren am Samstag mit dem Zug nach Köln.</b>(우리는 토요일에 기차로 쾰른에 가요.)'
    },
    {
      t: 'formula',
      label: '어순 공식',
      x: '공식 · [1번 자리 하나] + 동사(2번) + 주어 + 시간 → 방법 → 장소'
    },
    {
      t: 'note',
      x: '틀린 예: Heute ich lerne Deutsch.(X) → 맞는 예: Heute lerne ich Deutsch.(O) — 앞에 말이 오면 동사가 먼저!'
    }
  ],
  examples: [
    {
      de: 'Ich trinke morgens Kaffee.',
      ko: '나는 아침에 커피를 마신다.'
    },
    {
      de: 'Morgens trinke ich Kaffee.',
      ko: '아침에 나는 커피를 마신다.'
    },
    {
      de: 'Heute lernen wir Deutsch.',
      ko: '오늘 우리는 독일어를 배운다.'
    },
    {
      de: 'In Berlin wohnt meine Schwester.',
      ko: '베를린에 내 여동생이 산다.'
    },
    {
      de: 'Wir fahren am Samstag mit dem Zug nach Köln.',
      ko: '우리는 토요일에 기차로 쾰른에 간다.'
    }
  ],
  tips: [
    {
      t: '도치가 제일 흔한 실수',
      d: 'Heute ich lerne…(X) / Heute lerne ich…(O). 문장 앞에 뭐가 오든 동사는 2번 자리예요.'
    },
    {
      t: '동사가 두 개면',
      d: '도우미 동사·완료형에서도 2번 자리엔 앞 동사만, 다른 동사(원형·과거분사)는 문장 끝: Ich kann heute nicht kommen. / Ich habe das Buch gelesen.'
    },
    {
      t: '시간-방법-장소',
      d: 'TeKaMoLo: 언제(Temporal) → 왜(Kausal) → 어떻게(Modal) → 어디(Lokal) 순서가 자연스러워요.'
    }
  ]
},
{
  id: 's1-questions-negation',
  sec: 1,
  title: '질문 만들기와 "아니" 말하기 — nicht / kein',
  sub: '동사를 앞으로 보내면 질문 · 아닌 건 nicht(동사·형용사), 아닌 명사는 kein',
  keywords: ['의문문', 'W-질문', 'nicht', 'kein', 'keine', '부정', 'doch', 'warum', 'wo', 'was'],
  concept: [
    {
      t: 'h',
      x: '1) 예/아니오 질문 — 동사를 맨 앞으로'
    },
    {
      t: 'p',
      x: '<b>Lernst du Deutsch?</b>(독일어 배워?) / <b>Kommst du aus Korea?</b>(한국에서 왔어?)처럼 동사를 맨 앞에 두면 질문이 돼요. 대답은 Ja(응) / Nein(아니) / Doch. <b>Doch</b>는 "안 ~?" 하고 물었을 때 "아니, 맞아!"라고 할 때 써요: Kommst du nicht?(안 와?) — Doch, ich komme.(아니, 갈 거야.)'
    },
    {
      t: 'h',
      x: '2) W-질문 — 질문할 말(1번) + 동사(2번) + 주어'
    },
    {
      t: 'table',
      head: ['의문사', '뜻', '예'],
      rows: [
        ['wer', '누가', 'Wer ist das?'],
        ['was', '무엇', 'Was machst du?'],
        ['wo / wohin / woher', '어디에 / 어디로 / 어디서', 'Wo wohnst du?'],
        ['wann / wie / warum', '언제 / 어떻게 / 왜', 'Wann kommt er?'],
        ['wie viel / welche(r,s)', '얼마나 / 어느', 'Wie viel kostet das?']
      ]
    },
    {
      t: 'p',
      x: '영어처럼 do를 넣지 않아요: <b>Wo wohnst du?</b>(어디 살아?)'
    },
    {
      t: 'h',
      x: '3) nicht vs kein — "무엇을 아니라고 하는지" 보기'
    },
    {
      t: 'table',
      head: ['구분', '쓰는 곳', '예'],
      rows: [
        [
          'kein / keine / keinen …',
          '"하나도 아님" — 그냥 명사 앞',
          'Ich habe kein Geld. / Das ist kein Buch. / Ich habe keine Zeit.'
        ],
        [
          'nicht',
          '동사·형용사·부사, 또는 the/내 것(the·소유)이 붙은 명사',
          'Ich verstehe das nicht. / Das ist nicht mein Buch. / Er ist nicht müde.'
        ]
      ]
    },
    {
      t: 'note',
      x: 'kein은 명사 바로 앞에, nicht은 보통 문장 뒤쪽(부정할 말 앞)에 와요. Ich habe nicht Geld.(X) → Ich habe kein Geld.(O)'
    },
    {
      t: 'formula',
      label: '의문문 공식',
      x: '질문 공식 · 예/아니오: 동사 + 주어 …? · W-질문: 의문사 + 동사 + 주어 …?'
    }
  ],
  examples: [
    {
      de: 'Kommst du aus Korea?',
      ko: '너는 한국에서 왔니?'
    },
    {
      de: 'Wo wohnst du?',
      ko: '너는 어디에 사니?'
    },
    {
      de: 'Was ist das?',
      ko: '그것은 무엇이니?'
    },
    {
      de: 'Ich habe kein Geld.',
      ko: '나는 돈이 없다.'
    },
    {
      de: 'Das ist nicht mein Buch.',
      ko: '그것은 내 책이 아니다.'
    },
    {
      de: 'Er kommt heute nicht.',
      ko: '그는 오늘 오지 않는다.'
    }
  ],
  tips: [
    {
      t: 'nicht vs kein',
      d: '"~없다"는 kein: Ich habe kein Geld.(O) / Ich habe nicht Geld.(X). 명사 앞이면 kein, 동사·형용사 뒤면 nicht예요.'
    },
    {
      t: 'Doch의 함정',
      d: 'Kommst du nicht?에 "아니, 갈 거야"는 Doch!예요. Ja라고 하면 "응, 안 가"로 들려요.'
    },
    {
      t: 'W-질문에 do 금지',
      d: 'Wo wohnst du? / Wie heißt du? — 의문사 바로 뒤에 동사가 와요.'
    }
  ]
},
/* ===== SECTION 02 ===== */
{
  id: 's2-akkusativ',
  sec: 2,
  title: '을·를 (무엇을) — 바뀌는 건 남성 하나뿐',
  sub: '하는 사람 다음에 오는 "무엇을" 자리 · der→den, ein→einen만 기억',
  keywords: ['대격', 'Akkusativ', 'den', 'einen', 'keinen', '목적어', 'es gibt', '4격'],
  concept: [
    {
      t: 'p',
      x: '"누가(주어)" 다음에 "무엇을·누구를"이 오면 그 자리를 <b>을·를 자리(대격)</b>라고 해요. "누가" 자리와 비교하면 <b>남성만</b> 바뀌어요: der → den, ein → einen, kein → keinen, mein → meinen.'
    },
    {
      t: 'table',
      head: ['자리', '남성', '여성', '중성', '복수'],
      rows: [
        ['누가 (주격)', 'der / ein', 'die / eine', 'das / ein', 'die / —'],
        ['무엇을 (대격)', 'den / einen', 'die / eine', 'das / ein', 'die / —']
      ]
    },
    {
      t: 'p',
      x: '"무엇을"을 달고 오는 말들: haben(가지다), sehen(보다), kaufen(사다), lesen(읽다), essen(먹다), trinken(마시다), brauchen(필요하다), suchen(찾다), lieben(사랑하다), <b>es gibt(~가 있다)</b>, 시간의 을·를(den ganzen Tag 하루 종일), 전치사 für/ohne/um/durch/gegen.'
    },
    {
      t: 'formula',
      label: '핵심',
      x: '핵심 · 주어(누가) + 동사 + [무엇을] 목적어 — 남성 목적어만 den / einen / keinen / meinen'
    },
    {
      t: 'note',
      x: '여성·중성·복수는 "누가" 자리와 "무엇을" 자리가 똑같아요. 그래서 바뀌는 남성 목적어만 신경 쓰면 돼요.'
    }
  ],
  examples: [
    {
      de: 'Ich habe einen Hund.',
      ko: '나는 개 한 마리가 있다.'
    },
    {
      de: 'Wir kaufen den Tisch.',
      ko: '우리는 그 테이블을 산다.'
    },
    {
      de: 'Er liest ein Buch.',
      ko: '그는 책 한 권을 읽는다.'
    },
    {
      de: 'Es gibt einen Park in der Stadt.',
      ko: '도시에 공원이 하나 있다.'
    },
    {
      de: 'Ich sehe die Kinder nicht.',
      ko: '나는 그 아이들을 보지 못한다.'
    }
  ],
  tips: [
    {
      t: '남성만 -en',
      d: 'der Mann → den Mann, ein Mann → einen Mann. 여성 die Frau → die Frau, 중성 das Kind → das Kind는 그대로예요.'
    },
    {
      t: 'es gibt은 무조건 "무엇을" 자리',
      d: 'Es gibt einen Supermarkt.(O) / Es gibt ein Supermarkt.(X)'
    },
    {
      t: '시간도 "무엇을" 자리',
      d: 'Ich arbeite den ganzen Tag.(하루 종일) / Ich bleibe eine Woche.(일주일 동안)'
    }
  ]
},
{
  id: 's2-dativ',
  sec: 2,
  title: '~에게 (받는 사람) — dem / der / den+n',
  sub: '"누구에게" 자리 · dem·der·den 하나와, 이 자리를 쓰는 동사 묶음',
  keywords: ['여격', 'Dativ', 'dem', 'der', 'den', 'n', 'helfen', 'danken', 'gefallen', 'mir', 'dir'],
  concept: [
    {
      t: 'p',
      x: '"누구에게"(받는 사람) 자리를 <b>~에게 자리(여격)</b>라고 해요. 남성·중성은 <b>dem</b>, 여성은 <b>der</b>, 복수는 <b>den + 명사 끝에 n</b>이 붙어요.'
    },
    {
      t: 'table',
      head: ['자리', '남성', '여성', '중성', '복수'],
      rows: [
        ['누가', 'der / ein', 'die / eine', 'das / ein', 'die / —'],
        ['무엇을', 'den / einen', 'die / eine', 'das / ein', 'die / —'],
        ['~에게', 'dem / einem', 'der / einer', 'dem / einem', 'den + …n']
      ]
    },
    {
      t: 'p',
      x: '<b>"~에게"를 요구하는 동사</b>가 있어요. 목적어를 을·를이 아니라 ~에게로 받아요: helfen(돕다), danken(감사하다), gefallen(마음에 들다), gehören(속하다), schmecken(맛이 나다), passen(맞다), antworten(대답하다), glauben(믿다), gratulieren(축하하다), folgen(따르다).'
    },
    {
      t: 'table',
      head: ['인칭', '"~에게" 대명사'],
      rows: [
        ['ich / du', 'mir / dir'],
        ['er / sie / es', 'ihm / ihr / ihm'],
        ['wir / ihr / sie / Sie', 'uns / euch / ihnen / Ihnen']
      ]
    },
    {
      t: 'formula',
      label: '핵심',
      x: '핵심 · ~에게 = dem / der / dem / den+n · 대명사 mir, dir, ihm, ihr, ihm, uns, euch, ihnen'
    },
    {
      t: 'note',
      x: '복수 ~에게는 관사 den + 명사에 -n: die Kinder → den Kindern. 이미 -n/-s로 끝나면 그대로예요: den Eltern, den Autos.'
    }
  ],
  examples: [
    {
      de: 'Ich helfe dir.',
      ko: '나는 너를 돕는다.'
    },
    {
      de: 'Das Buch gefällt mir sehr.',
      ko: '그 책은 내 마음에 아주 든다.'
    },
    {
      de: 'Wie geht es dir?',
      ko: '어떻게 지내니?'
    },
    {
      de: 'Ich danke dem Lehrer.',
      ko: '나는 선생님께 감사한다.'
    },
    {
      de: 'Wir helfen den Kindern.',
      ko: '우리는 아이들을 돕는다.'
    }
  ],
  tips: [
    {
      t: '복수 ~에게의 -n',
      d: 'mit den Kinder(X) → mit den Kindern(O). 단 den Eltern, den Autos처럼 이미 -n/-s면 더 붙이지 않아요.'
    },
    {
      t: 'helfen은 "~에게"',
      d: 'Ich helfe dich.(X) → Ich helfe dir.(O). danken, gefallen, schmecken, gehören, passen도 똑같아요.'
    },
    {
      t: 'Wie geht es dir?',
      d: '"어떻게 지내?"라는 인사도 ~에게(dir, Ihnen)를 써요.'
    }
  ]
},
{
  id: 's2-prepositions',
  sec: 2,
  title: '전치사가 뒤 명사의 자리를 정한다',
  sub: '전치사마다 붙는 자리가 정해져 있다 · 가다=무엇을, 있다=~에게 (양방향)',
  keywords: ['전치사', 'Präposition', 'für', 'mit', 'in', 'an', 'auf', 'Wechselpräposition', '양방향', '여격', '대격', '2격'],
  concept: [
    {
      t: 'p',
      x: '독일어 전치사는 뒤에 오는 명사의 자리(격)를 정해 줘요. 하나씩 외우지 말고 <b>묶음</b>으로 외우면 편해요.'
    },
    {
      t: 'table',
      head: ['자리', '전치사', '예'],
      rows: [
        ['무엇을 (대격)', 'durch, für, gegen, ohne, um, bis, entlang', 'für meinen Vater, ohne mich, um die Ecke'],
        ['~에게 (여격)', 'aus, bei, mit, nach, seit, von, zu, gegenüber', 'mit dem Bus, bei meiner Tante, nach dem Essen'],
        ['~의 (2격)', 'wegen, trotz, während, dank, statt, innerhalb, außerhalb', 'wegen des Regens, trotz der Kälte'],
        ['양방향 (Wechsel)', 'in, an, auf, über, unter, vor, hinter, neben, zwischen', '있다(위치) → ~에게 / 가다(방향) → 무엇을']
      ]
    },
    {
      t: 'p',
      x: '<b>양방향 전치사</b>는 한 문장으로 정리해요: "가다(움직임) → 무엇을(대격), 있다(위치) → ~에게(여격)". <b>Ich gehe in die Schule.</b>(학교에 가다) / <b>Ich bin in der Schule.</b>(학교에 있다).'
    },
    {
      t: 'table',
      head: ['줄임말', '원래', '예'],
      rows: [
        ['im', 'in dem (~에게)', 'im Zimmer'],
        ['ins', 'in das (무엇을)', 'ins Kino'],
        ['am', 'an dem (~에게)', 'am Tisch'],
        ['ans', 'an das (무엇을)', 'ans Fenster'],
        ['zum / zur', 'zu dem / zu der', 'zum Bahnhof / zur Schule'],
        ['beim / vom', 'bei dem / von dem', 'beim Arzt / vom Lehrer']
      ]
    },
    {
      t: 'formula',
      label: '암기',
      x: '암기 · 무엇을: durch·für·gegen·ohne·um (+ bis, entlang) · ~에게: aus·bei·mit·nach·seit·von·zu·gegenüber'
    },
    {
      t: 'note',
      x: 'für는 무엇을(대격), mit는 ~에게(여격): Ich kaufe ein Geschenk für meinen Vater. / Wir fahren mit dem Zug.'
    }
  ],
  examples: [
    {
      de: 'Ich kaufe ein Geschenk für meinen Vater.',
      ko: '나는 아버지를 위한 선물을 산다.'
    },
    {
      de: 'Wir fahren mit dem Zug.',
      ko: '우리는 기차로 간다.'
    },
    {
      de: 'Sie wohnt bei ihrer Tante.',
      ko: '그녀는 고모 댁에 산다.'
    },
    {
      de: 'Ich gehe in die Schule.',
      ko: '나는 학교에 간다.'
    },
    {
      de: 'Ich bin in der Schule.',
      ko: '나는 학교에 있다.'
    },
    {
      de: 'Wegen des Regens bleiben wir zu Hause.',
      ko: '비 때문에 우리는 집에 머문다.'
    }
  ],
  tips: [
    {
      t: '양방향은 "가다/있다"로 구분',
      d: 'Ich gehe in die Schule(무엇을) / Ich bin in der Schule(~에게). "가다=무엇을, 있다=~에게".'
    },
    {
      t: 'in 줄임말',
      d: 'in dem = im, in das = ins. 그래서 "학교에 있다"는 in der Schule(여성이라 줄임 없음), "방에"는 im Zimmer.'
    },
    {
      t: 'zu Hause / nach Hause',
      d: 'zu Hause(집에, 있는 곳) · nach Hause(집으로, 가는 곳). 관사 없이 굳은 표현이에요.'
    }
  ]
},
{
  id: 's2-possessives',
  sec: 2,
  title: '내 것·네 것·그의 것 — 소유관사 mein / dein / sein …',
  sub: '누구 것인지만 바꾸고, 끝은 ein과 똑같이 바꾼다',
  keywords: ['소유관사', 'mein', 'dein', 'sein', 'ihr', 'unser', 'euer', 'Ihr', 'Possessivartikel'],
  concept: [
    {
      t: 'table',
      head: ['사람', '소유관사', '뜻'],
      rows: [
        ['ich', 'mein', '나의'],
        ['du', 'dein', '너의'],
        ['er / es', 'sein', '그의 / 그것의'],
        ['sie (그녀)', 'ihr', '그녀의'],
        ['wir', 'unser', '우리의'],
        ['ihr (너희)', 'euer', '너희의'],
        ['sie (그들)', 'ihr', '그들의'],
        ['Sie (존칭)', 'Ihr', '당신의']
      ]
    },
    {
      t: 'p',
      x: '소유관사 끝은 <b>ein의 끝</b>과 똑같아요. "누가" 자리 남성·중성은 끝이 없고(mein Vater, mein Kind), 여성·복수는 -e(meine Mutter, meine Eltern), "무엇을" 남성은 -en(meinen Vater), "~에게"는 -em/-er/-em/-en(meinem, meiner, meinem, meinen).'
    },
    {
      t: 'table',
      head: ['자리', '남성', '여성', '중성', '복수'],
      rows: [
        ['누가', 'mein Vater', 'meine Mutter', 'mein Kind', 'meine Eltern'],
        ['무엇을', 'meinen Vater', 'meine Mutter', 'mein Kind', 'meine Eltern'],
        ['~에게', 'meinem Vater', 'meiner Mutter', 'meinem Kind', 'meinen Eltern']
      ]
    },
    {
      t: 'formula',
      label: '공식',
      x: '공식 · 소유 어간(mein-, dein-, sein-, ihr-, unser-, euer-, Ihr-) + ein의 끝'
    },
    {
      t: 'note',
      x: 'euer는 끝이 붙으면 e 하나가 빠져요: euer Vater → eure Mutter → euren Vater → eurem Vater.'
    }
  ],
  examples: [
    {
      de: 'Mein Vater ist Arzt.',
      ko: '내 아버지는 의사다.'
    },
    {
      de: 'Ich liebe meine Familie.',
      ko: '나는 내 가족을 사랑한다.'
    },
    {
      de: 'Wir besuchen unseren Freund.',
      ko: '우리는 우리 친구를 방문한다.'
    },
    {
      de: 'Er hilft seiner Mutter.',
      ko: '그는 그의 어머니를 돕는다.'
    },
    {
      de: 'Das ist dein Buch.',
      ko: '그것은 너의 책이다.'
    },
    {
      de: 'Eure Idee ist gut.',
      ko: '너희 아이디어는 좋다.'
    }
  ],
  tips: [
    {
      t: 'sein과 ihr의 두 얼굴',
      d: 'sein = 그의(er)·그것의(es), ihr = 그녀의(sie)·그들의(sie 복수). 문맥으로 구분해요.'
    },
    {
      t: 'euer → eure',
      d: 'euer Vater, eure Mutter, euren Vater, eurem Vater. 끝이 붙는 순간 e가 빠져요.'
    },
    {
      t: '존칭 Ihr는 대문자',
      d: 'Ihr Name(성함), Ihre Adresse(주소). 문장 중간에서도 대문자예요.'
    }
  ]
},
{
  id: 's2-modals',
  sec: 2,
  title: '느낌·의지 도우미 동사 — 할 수 있다 / 하고 싶다 / 해야 한다',
  sub: '도우미 동사는 2번 자리, 진짜 동사 원형은 문장 끝 · 6개만 외우면 끝',
  keywords: ['화법조동사', 'Modalverben', 'können', 'müssen', 'wollen', 'möchten', 'dürfen', 'sollen', '원형', '어순'],
  concept: [
    {
      t: 'p',
      x: '<b>können</b>(~할 수 있다) · <b>müssen</b>(~해야 한다) · <b>wollen</b>(~하겠다·원하다) · <b>möchten</b>(~하고 싶다·정중) · <b>dürfen</b>(~해도 된다) · <b>sollen</b>(~하는 게 좋겠다·권유·규칙) — 이 6개를 <b>느낌·의지 도우미 동사(화법조동사)</b>라고 해요.'
    },
    {
      t: 'table',
      head: ['인칭', 'können', 'müssen', 'wollen', 'möchten', 'dürfen', 'sollen'],
      rows: [
        ['ich', 'kann', 'muss', 'will', 'möchte', 'darf', 'soll'],
        ['du', 'kannst', 'musst', 'willst', 'möchtest', 'darfst', 'sollst'],
        ['er/sie/es', 'kann', 'muss', 'will', 'möchte', 'darf', 'soll'],
        ['wir', 'können', 'müssen', 'wollen', 'möchten', 'dürfen', 'sollen'],
        ['ihr', 'könnt', 'müsst', 'wollt', 'möchtet', 'dürft', 'sollt'],
        ['sie/Sie', 'können', 'müssen', 'wollen', 'möchten', 'dürfen', 'sollen']
      ]
    },
    {
      t: 'p',
      x: '<b>어순</b>: 도우미 동사는 2번 자리, 진짜 동사는 <b>문장 끝에 원형</b> 그대로 와요. 질문은 도우미 동사가 맨 앞: <b>Kannst du mir helfen?</b> 종속절에서는 도우미 동사가 맨 끝: <b>…, weil ich heute nicht kommen kann.</b>'
    },
    {
      t: 'p',
      x: '<b>müssen vs sollen</b>: müssen은 스스로 느끼는 필요·의무, sollen은 남의 권유·규칙이에요. <b>nicht müssen</b>(~할 필요 없다)와 <b>nicht dürfen</b>(~하면 안 된다)는 뜻이 정반대예요.'
    },
    {
      t: 'formula',
      label: '어순 공식',
      x: '어순 공식 · 주어 + 도우미 동사(2번 자리) + … + 진짜 동사 원형(문장 끝)'
    },
    {
      t: 'note',
      x: 'Ich muss heute lernen.(O) / Ich muss heute lerne.(X) — 진짜 동사는 끝을 떼고 원형 그대로 써요.'
    }
  ],
  examples: [
    {
      de: 'Ich kann schwimmen.',
      ko: '나는 수영할 수 있다.'
    },
    {
      de: 'Wir müssen jetzt gehen.',
      ko: '우리는 지금 가야 한다.'
    },
    {
      de: 'Sie will in Deutschland studieren.',
      ko: '그녀는 독일에서 공부하고 싶어 한다.'
    },
    {
      de: 'Ich möchte einen Tisch reservieren.',
      ko: '테이블을 예약하고 싶습니다.'
    },
    {
      de: 'Darf ich hier rauchen?',
      ko: '여기서 담배를 피워도 되나요?'
    },
    {
      de: 'Du sollst mehr schlafen.',
      ko: '너는 더 자야 해.'
    }
  ],
  tips: [
    {
      t: '진짜 동사는 문장 끝',
      d: 'Ich kann heute nicht kommen.(O) / Ich kann heute nicht komme.(X)'
    },
    {
      t: 'nicht müssen ≠ nicht dürfen',
      d: 'Du musst nicht kommen.(안 와도 돼) / Du darfst nicht kommen.(오면 안 돼)'
    },
    {
      t: 'möchten의 단수',
      d: 'ich möchte, du möchtest, er möchte — er/sie도 -e로 끝나요.'
    }
  ]
}
);
