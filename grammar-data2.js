/* 독일어 문법 티처 — 데이터 2/4: SECTION 03~08 개념/예문/팁 */
window.G_TOPICS = window.G_TOPICS || [];
window.G_TOPICS.push(
/* ===== SECTION 03 ===== */
{
  id: 's3-separable', sec: 3, title: '분리동사와 비분리동사', sub: '전철은 문장 끝으로·비분리 전철은 절대 안 떨어진다',
  keywords: ['분리동사', 'trennbar', 'aufstehen', 'einkaufen', 'anrufen', '비분리', 'verstehen', 'besuchen'],
  concept: [
    { t: 'p', x: '<b>분리동사</b>는 강세 있는 전철(auf-, an-, aus-, ein-, mit-, zu-, ab-, vor-, nach-, weg-)이 평서문에서 떨어져 <b>문장 끝</b>으로 간다. 정변위 동사(어간)는 2번 자리다: <b>Ich stehe um 7 Uhr auf.</b>' },
    { t: 'table', head: ['구조', '예', '문장'], rows: [
      ['평서문', '어간(2번) + … + 전철(끝)', 'Ich kaufe im Supermarkt ein.'],
      ['의문문', '어간 + 주어 + … + 전철', 'Wann stehst du auf?'],
      ['화법조동사', '조동사 + … + 원형 통째로', 'Ich muss früh aufstehen.'],
      ['현재완료', 'haben/sein + … + PP', 'Ich bin früh aufgestanden.'],
      ['zu 부정사', '전철 + zu + 어간', 'aufzustehen, einzukaufen']
    ] },
    { t: 'p', x: '<b>비분리동사</b>는 be-, ge-, er-, ver-, ent-, emp-, zer-로 시작한다. 전철이 절대 떨어지지 않고 과거분사에 ge-도 붙지 않는다: besuchen → besucht, verstehen → verstanden, erzählen → erzählt, bekommen → bekommen.' },
    { t: 'formula', label: '공식', x: '분리동사 = [어간 동사](2번 자리) + … + [전철](문장 끝)' },
    { t: 'note', x: '대표 분리동사: aufstehen(일어나다), einkaufen(장 보다), anrufen(전화하다), fernsehen, mitkommen, aufmachen, zumachen, einsteigen, aussteigen.' }
  ],
  examples: [
    { de: 'Ich stehe jeden Morgen um sieben Uhr auf.', ko: '나는 매일 아침 7시에 일어난다.' },
    { de: 'Kaufst du heute ein?', ko: '너는 오늘 장 보니?' },
    { de: 'Er ruft seine Mutter an.', ko: '그는 어머니에게 전화한다.' },
    { de: 'Wir besuchen unsere Großeltern.', ko: '우리는 조부모님을 방문한다.' },
    { de: 'Ich habe das nicht verstanden.', ko: '나는 그것을 이해하지 못했다.' },
    { de: 'Sie muss früh aufstehen.', ko: '그녀는 일찍 일어나야 한다.' }
  ],
  tips: [
    { t: '조동사가 있으면 안 쪼갠다', d: 'Ich muss um 7 Uhr aufstehen.(O) — 원형 통째로 문장 끝.' },
    { t: '비분리 전철은 ge- 없음', d: 'verstehen → verstanden, besuchen → besucht, studieren → studiert.' },
    { t: 'anrufen의 목적어는 대격', d: 'Ich rufe dich an.(너에게 전화해 X — 사람이 대격이다)' }
  ]
},
{
  id: 's3-imperativ', sec: 3, title: '명령법 — du / ihr / Sie', sub: 'du는 -st를 떼고 a→ä 변화도 사라진다',
  keywords: ['명령법', 'Imperativ', 'du', 'ihr', 'Sie', 'sei', '분리동사'],
  concept: [
    { t: 'table', head: ['인칭', 'machen', 'kommen', 'sprechen', 'arbeiten', 'aufstehen', 'sein'], rows: [
      ['du', 'Mach!', 'Komm!', 'Sprich!', 'Arbeite!', 'Steh auf!', 'Sei!'],
      ['ihr', 'Macht!', 'Kommt!', 'Sprecht!', 'Arbeitet!', 'Steht auf!', 'Seid!'],
      ['Sie', 'Machen Sie!', 'Kommen Sie!', 'Sprechen Sie!', 'Arbeiten Sie!', 'Stehen Sie auf!', 'Seien Sie!']
    ] },
    { t: 'ul', items: [
      '<b>du 명령</b>: 현재 어간에서 -st를 뗀다(보통 -e 없음). 어간이 -t/-d/-n/-m이면 -e: Arbeite!, Warte!, Atme!',
      '<b>e→i/ie 변화는 유지</b>: sprich! lies! nimm! gib! sieh! / <b>a→ä 변화는 사라짐</b>: Fahr! (X: Fähr!), Schlaf!',
      '<b>ihr 명령</b>: 현재형에서 -t만 뗀다: Macht!, Kommt!, Sprecht!',
      '<b>Sie 명령</b>: 원형 + Sie: Kommen Sie! (Sie를 꼭 붙인다)',
      '<b>분리동사</b>: 전철은 문장 끝: Steh auf! Ruf mich an! Mach die Tür zu!'
    ] },
    { t: 'formula', label: '공식', x: 'du: 어간(+e)! · ihr: 어간+t! · Sie: 원형 + Sie! · 분리동사는 전철이 문장 끝' }
  ],
  examples: [
    { de: 'Komm her!', ko: '이리 와!' },
    { de: 'Sprechen Sie langsamer, bitte.', ko: '좀 더 천천히 말씀해 주세요.' },
    { de: 'Macht die Bücher auf!', ko: '책을 펴라!' },
    { de: 'Steh bitte auf!', ko: '일어나 줘!' },
    { de: 'Sei vorsichtig!', ko: '조심해!' },
    { de: 'Räum dein Zimmer auf!', ko: '방을 정리해라!' }
  ],
  tips: [
    { t: 'du 명령에서 a→ä 소멸', d: 'du fährst → Fahr! (O), Fähr! (X). 단 e→i는 유지: du sprichst → Sprich!' },
    { t: '분리동사 명령', d: 'Mach das Fenster zu! / Ruf mich an! — 전철이 문장 끝.' },
    { t: '존칭 명령엔 Sie', d: 'Warten Sie! — Sie를 빼면 ihr 명령처럼 들린다.' }
  ]
},
{
  id: 's3-perfekt', sec: 3, title: '현재완료 (Perfekt)', sub: 'haben/sein + Partizip II · 이동·상태변화는 sein',
  keywords: ['현재완료', 'Perfekt', 'Partizip II', '과거분사', 'haben', 'sein', 'ge-', 'geworden', 'worden'],
  concept: [
    { t: 'p', x: '말할 때 과거를 표현하는 기본 시제: <b>haben/sein(2번 자리) + Partizip II(문장 끝)</b>.' },
    { t: 'table', head: ['종류', '만드는 법', '예'], rows: [
      ['규칙', 'ge- + 어간 + (e)t', 'machen → gemacht, arbeiten → gearbeitet'],
      ['강변화', 'ge- + 어간변형 + en', 'sprechen → gesprochen, fahren → gefahren, sehen → gesehen, gehen → gegangen'],
      ['혼합', 'ge- + 어간변형 + t', 'bringen → gebracht, denken → gedacht, wissen → gewusst'],
      ['분리동사', '전철 + ge- + 어간 + t/en', 'aufstehen → aufgestanden, einkaufen → eingekauft, anrufen → angerufen'],
      ['비분리동사', 'ge- 없음', 'besuchen → besucht, verstehen → verstanden, erzählen → erzählt, bekommen → bekommen'],
      ['-ieren 동사', 'ge- 없음 + t', 'studieren → studiert, telefonieren → telefoniert']
    ] },
    { t: 'p', x: '<b>sein을 쓰는 동사</b>: ① 이동 — gehen, kommen, fahren, fliegen, reisen, laufen, einsteigen, aussteigen, aufstehen ② 상태 변화 — einschlafen, aufwachen, wachsen, werden, sterben ③ bleiben(~머물다), passieren, geschehen, sein(gewesen). 나머지는 대부분 <b>haben</b>.' },
    { t: 'formula', label: '어순 공식', x: '주어 + haben/sein(2번 자리) + … + Partizip II(문장 끝)' },
    { t: 'note', x: '화법조동사는 완료형 대신 보통 Präteritum: Ich konnte nicht kommen.(Ich habe nicht kommen können보다 자연스럽다)' }
  ],
  examples: [
    { de: 'Ich habe gestern einen Film gesehen.', ko: '나는 어제 영화 한 편을 봤다.' },
    { de: 'Wir sind nach Berlin gefahren.', ko: '우리는 베를린으로 갔다.' },
    { de: 'Sie hat ihrer Mutter geholfen.', ko: '그녀는 어머니를 도왔다.' },
    { de: 'Hast du schon gefrühstückt?', ko: '너는 벌써 아침을 먹었니?' },
    { de: 'Er ist um sieben Uhr aufgestanden.', ko: '그는 7시에 일어났다.' },
    { de: 'Ich habe meine Hausaufgaben nicht gemacht.', ko: '나는 숙제를 하지 않았다.' }
  ],
  tips: [
    { t: 'sein은 이동·상태변화', d: 'Ich bin nach Berlin gefahren. / Ich bin zu Hause geblieben. 나머지는 haben: Ich habe gelesen.' },
    { t: 'ge-를 붙이면 안 되는 동사', d: 'be-, ge-, er-, ver-, ent-…와 -ieren: verstanden, besucht, studiert.' },
    { t: 'helfen의 완료', d: 'helfen → hat geholfen (여격 목적어는 그대로): Sie hat ihrer Mutter geholfen.' }
  ]
},
{
  id: 's3-praeteritum', sec: 3, title: '과거형 (Präteritum)', sub: 'war / hatte / 조동사는 통째로 외운다',
  keywords: ['과거형', 'Präteritum', 'war', 'hatte', 'konnte', 'musste', 'wollte', '강변화'],
  concept: [
    { t: 'p', x: '글·이야기에서 쓰는 과거 시제. 회화에서는 sein, haben, 화법조동사만 Präteritum을 쓰고 나머지 동사는 보통 Perfekt를 쓴다.' },
    { t: 'table', head: ['인칭', 'sein', 'haben', 'können', 'müssen', 'wollen', 'dürfen', 'sollen'], rows: [
      ['ich', 'war', 'hatte', 'konnte', 'musste', 'wollte', 'durfte', 'sollte'],
      ['du', 'warst', 'hattest', 'konntest', 'musstest', 'wolltest', 'durftest', 'solltest'],
      ['er/sie/es', 'war', 'hatte', 'konnte', 'musste', 'wollte', 'durfte', 'sollte'],
      ['wir', 'waren', 'hatten', 'konnten', 'mussten', 'wollten', 'durften', 'sollten'],
      ['ihr', 'wart', 'hattet', 'konntet', 'musstet', 'wolltet', 'durftet', 'solltet'],
      ['sie/Sie', 'waren', 'hatten', 'konnten', 'mussten', 'wollten', 'durften', 'sollten']
    ] },
    { t: 'ul', items: [
      '<b>규칙 동사</b>: 어간 + -te: machte, lernte, wohnte → du machtest, er machte, wir machten',
      '<b>강변화 동사</b>: 어간 변화 + -en: gehen → ging, kommen → kam, sehen → sah, sprechen → sprach, trinken → trank, essen → aß, lesen → las, schreiben → schrieb, fahren → fuhr, nehmen → nahm, finden → fand, bleiben → blieb, geben → gab, sitzen → saß, stehen → stand, wissen → wusste'
    ] },
    { t: 'formula', label: '공식', x: '규칙: 어간 + -te · 강변화: 어간변화 + -en · war/hatte/조동사는 통째로' },
    { t: 'note', x: '1인칭과 3인칭 단수는 어미가 없다: ich konnte / er konnte (X: er konnte-te).' }
  ],
  examples: [
    { de: 'Ich war gestern zu Hause.', ko: '나는 어제 집에 있었다.' },
    { de: 'Wir hatten früher einen Hund.', ko: '우리는 예전에 개가 있었다.' },
    { de: 'Er konnte nicht kommen.', ko: '그는 올 수 없었다.' },
    { de: 'Ich musste jeden Tag früh aufstehen.', ko: '나는 매일 일찍 일어나야 했다.' },
    { de: 'Sie wollte nach Deutschland reisen.', ko: '그녀는 독일로 여행하고 싶었다.' },
    { de: 'Früher wohnte ich in Seoul.', ko: '예전에 나는 서울에 살았다.' }
  ],
  tips: [
    { t: 'war / hatte가 훨씬 자연스럽다', d: 'Ich war gestern zu Hause.(O) / Ich bin gestern zu Hause gewesen.(어색하지는 않지만 덜 자연스럽다)' },
    { t: '조동사 단수 어미 없음', d: 'ich konnte, er konnte, er musste, er wollte — 어미 -e/-te를 덧붙이지 않는다.' },
    { t: '회화엔 Perfekt', d: '말할 때는 Ich bin gegangen / Ich habe gesehen을 더 많이 쓴다. ging, sah는 글·이야기에서.' }
  ]
},
/* ===== SECTION 04 ===== */
{
  id: 's4-subordinators', sec: 4, title: '종속접속사 — weil / dass / wenn / obwohl', sub: '종속절은 동사가 맨 끝 · 앞에 오면 주절은 도치',
  keywords: ['종속접속사', 'weil', 'dass', 'wenn', 'obwohl', 'als', 'ob', '동사 후치', 'Verb-End'],
  concept: [
    { t: 'p', x: '종속접속사가 이끄는 종속절은 <b>동사가 맨 끝(Verb-End)</b>에 온다. 종속절이 문장 앞에 오면 주절은 <b>동사 + 주어</b>로 시작한다(도치).' },
    { t: 'table', head: ['접속사', '뜻', '예'], rows: [
      ['weil', '~때문에', 'Ich komme nicht, weil ich krank bin.'],
      ['dass', '~라는 것', 'Ich weiß, dass er in Berlin wohnt.'],
      ['wenn', '~할 때 / 만약 ~라면', 'Wenn ich Zeit habe, gehe ich schwimmen.'],
      ['obwohl', '~에도 불구하고', 'Obwohl es regnet, gehe ich spazieren.'],
      ['ob', '~인지 아닌지', 'Ich weiß nicht, ob er kommt.'],
      ['als', '~했을 때(과거의 한 번)', 'Als ich Kind war, wohnte ich in Seoul.']
    ] },
    { t: 'p', x: '조동사·분리동사·완료형도 절 끝에 몰린다: <b>…, weil ich heute arbeiten muss.</b> / <b>…, weil ich früh aufstehen muss.</b> / <b>…, weil er nicht gekommen ist.</b>' },
    { t: 'formula', label: '어순 공식', x: '종속접속사 + 주어 + … + 동사(끝) · [종속절], 동사 + 주어 + …' },
    { t: 'note', x: 'weil ich krank bin.(O) / weil ich bin krank.(X) · Wenn es regnet, bleiben wir zu Hause.(O) / …, wir bleiben zu Hause.(X)' }
  ],
  examples: [
    { de: 'Ich esse nichts, weil ich keinen Hunger habe.', ko: '나는 배가 고프지 않아서 아무것도 먹지 않는다.' },
    { de: 'Er sagt, dass er morgen kommt.', ko: '그는 내일 온다고 말한다.' },
    { de: 'Wenn es regnet, bleiben wir zu Hause.', ko: '비가 오면 우리는 집에 머문다.' },
    { de: 'Obwohl ich müde bin, lerne ich noch.', ko: '나는 피곤하지만 아직 공부한다.' },
    { de: 'Ich weiß nicht, ob er kommt.', ko: '그는 올지 안 올지 모르겠다.' },
    { de: 'Weil ich krank war, bin ich nicht zur Schule gegangen.', ko: '아파서 학교에 가지 않았다.' }
  ],
  tips: [
    { t: '동사는 무조건 끝', d: 'weil ich krank bin. dass er morgen kommt. — 종속절에서 동사를 두 번째에 두면 바로 틀린다.' },
    { t: '종속절이 앞에 오면 도치', d: 'Wenn es regnet, bleiben wir zu Hause. (주절 동사가 먼저, 주어가 뒤)' },
    { t: 'als vs wenn', d: 'als는 과거의 한 번(Als ich Kind war…), wenn은 반복·현재·미래 조건(Wenn ich Zeit habe…).' }
  ]
},
{
  id: 's4-adjective-endings', sec: 4, title: '형용사 어미 변화', sub: '정관사 뒤 5곳만 -e, 나머지 -en · 부정관사 뒤는 -er/-es/-e',
  keywords: ['형용사', '어미변화', 'Adjektivdeklination', 'gute', 'guten', 'guter', 'gutes', '무관사'],
  concept: [
    { t: 'p', x: '형용사가 명사 앞에서 꾸미면 관사의 성·격·수에 맞춰 어미가 바뀐다. 동사 뒤 서술용(<b>Das Buch ist gut.</b>)은 어미가 없다.' },
    { t: 'h', x: '1) 정관사 뒤 — 주격 남·여·중과 대격 여·중, 딱 5곳만 -e, 나머지 전부 -en' },
    { t: 'table', head: ['격', '남성', '여성', '중성', '복수'], rows: [
      ['주격', 'der gute Mann', 'die gute Frau', 'das gute Kind', 'die guten Eltern'],
      ['대격', 'den guten Mann', 'die gute Frau', 'das gute Kind', 'die guten Eltern'],
      ['여격', 'dem guten Mann', 'der guten Frau', 'dem guten Kind', 'den guten Eltern'],
      ['2격', 'des guten Mannes', 'der guten Frau', 'des guten Kindes', 'der guten Eltern']
    ] },
    { t: 'h', x: '2) 부정관사·소유관사 뒤 — 남성 주격 -er, 중성 주격·대격 -es, 나머지 -en' },
    { t: 'table', head: ['격', '남성', '여성', '중성', '복수(keine)'], rows: [
      ['주격', 'ein guter Mann', 'eine gute Frau', 'ein gutes Kind', 'keine guten Eltern'],
      ['대격', 'einen guten Mann', 'eine gute Frau', 'ein gutes Kind', 'keine guten Eltern'],
      ['여격', 'einem guten Mann', 'einer guten Frau', 'einem guten Kind', 'keinen guten Eltern']
    ] },
    { t: 'h', x: '3) 무관사 — 형용사가 관사 역할을 대신한다' },
    { t: 'table', head: ['격', '남성', '여성', '중성', '복수'], rows: [
      ['주격', 'guter Wein', 'gute Milch', 'gutes Brot', 'gute Äpfel'],
      ['대격', 'guten Wein', 'gute Milch', 'gutes Brot', 'gute Äpfel'],
      ['여격', 'gutem Wein', 'guter Milch', 'gutem Brot', 'guten Äpfeln']
    ] },
    { t: 'formula', label: '암기', x: '정관사 뒤 → 5곳 -e, 나머지 -en · ein 뒤 → 남 주격 -er, 중 주격/대격 -es, 여 -e, 나머지 -en' },
    { t: 'note', x: 'ein guter Mann(O) / ein guten Mann(X) · einen guten Mann(O) · Das Buch ist gut.(O) / …ist gutes.(X)' }
  ],
  examples: [
    { de: 'Der kleine Junge spielt Fußball.', ko: '그 작은 소년은 축구를 한다.' },
    { de: 'Ich habe ein neues Handy.', ko: '나는 새 핸드폰을 가지고 있다.' },
    { de: 'Sie trinkt kalte Milch.', ko: '그녀는 찬 우유를 마신다.' },
    { de: 'Wir wohnen in einer alten Wohnung.', ko: '우리는 오래된 아파트에 산다.' },
    { de: 'Mit guten Freunden ist das Leben schöner.', ko: '좋은 친구들과 함께라면 삶이 더 아름답다.' },
    { de: 'Das ist ein guter Wein.', ko: '이것은 좋은 와인이다.' }
  ],
  tips: [
    { t: '-e 다섯 곳만 외운다', d: '정관사 뒤 -e는 주격 남·여·중 + 대격 여·중. 나머지는 전부 -en이라 90%가 해결된다.' },
    { t: 'ein 뒤 남성 대격', d: 'einen guten Mann — 관사가 einen으로 바뀌면 형용사도 -en.' },
    { t: '서술용은 어미 없음', d: 'Das Buch ist gut. / Der Mann ist groß. — 동사 뒤에는 어미를 붙이지 않는다.' }
  ]
},
{
  id: 's4-reflexive', sec: 4, title: '재귀동사 — sich freuen, sich interessieren …', sub: '3인칭은 sich, 1·2인칭은 mich/dich/mir/dir',
  keywords: ['재귀동사', 'sich', 'mich', 'dich', 'uns', 'euch', 'sich freuen', 'sich interessieren', '재귀대명사'],
  concept: [
    { t: 'p', x: '주어의 행동이 주어 자신에게 돌아오는 동사다. 사전에 <b>sich</b>와 함께 외운다: sich freuen(기쁘다), sich interessieren für(관심 있다), sich beeilen(서두르다), sich erinnern an(기억하다), sich waschen(씻다), sich anziehen(옷을 입다), sich ausruhen(쉬다), sich setzen(앉다), sich treffen(만나다), sich entscheiden(결정하다).' },
    { t: 'table', head: ['인칭', '대격 재귀', '여격 재귀'], rows: [
      ['ich', 'mich', 'mir'],
      ['du', 'dich', 'dir'],
      ['er/sie/es', 'sich', 'sich'],
      ['wir', 'uns', 'uns'],
      ['ihr', 'euch', 'euch'],
      ['sie/Sie', 'sich', 'sich']
    ] },
    { t: 'p', x: '목적어가 따로 있으면 재귀대명사는 <b>여격</b>이 된다: <b>Ich wasche mir die Hände.</b>(나는 손을 씻는다) / <b>Er putzt sich die Zähne.</b>(그는 이를 닦는다) / <b>Ich kaufe mir ein Buch.</b>' },
    { t: 'p', x: '<b>전치사 + 재귀</b>: sich freuen <b>auf</b>(앞으로 있을 일을 기대) / sich freuen <b>über</b>(이미 일어난 일이 기쁨) / sich interessieren <b>für</b> / sich erinnern <b>an</b> / sich kümmern <b>um</b>.' },
    { t: 'formula', label: '공식', x: '주어 + 재귀동사(2번 자리) + 재귀대명사(주어 바로 뒤) · 3인칭은 sich' },
    { t: 'note', x: 'Ich freue mich auf die Ferien. / Ich muss mich beeilen. / …, weil ich mich beeilen muss.' }
  ],
  examples: [
    { de: 'Ich freue mich auf die Ferien.', ko: '나는 방학이 기대된다.' },
    { de: 'Wir interessieren uns für Musik.', ko: '우리는 음악에 관심이 있다.' },
    { de: 'Er muss sich beeilen.', ko: '그는 서둘러야 한다.' },
    { de: 'Ich wasche mir die Hände.', ko: '나는 손을 씻는다.' },
    { de: 'Sie treffen sich jeden Samstag.', ko: '그들은 매주 토요일에 만난다.' },
    { de: 'Ich habe mich gut ausgeruht.', ko: '나는 푹 쉬었다.' }
  ],
  tips: [
    { t: 'auf vs über', d: 'Ich freue mich auf den Urlaub.(기대) / Ich freue mich über das Geschenk.(이미 받아 기쁨)' },
    { t: 'sich와 함께 외운다', d: 'interessieren(X) → sich interessieren für(O). 목적어 자리를 차지해서 전치사까지 한 세트다.' },
    { t: '존칭도 sich', d: 'Interessieren Sie sich für Sport? — Sie(존칭)도 3인칭이라 sich.' }
  ]
},
{
  id: 's4-comparison', sec: 4, title: '비교급과 최상급', sub: '비교급 -er + als · 최상급 am -sten',
  keywords: ['비교급', '최상급', 'Komparativ', 'Superlativ', 'als', 'wie', 'besser', 'lieber', 'größer'],
  concept: [
    { t: 'ul', items: [
      '<b>원급 비교</b>: genauso … wie(~만큼 …한) / nicht so … wie(~만큼 …하지 않은)',
      '<b>비교급</b>: 형용사 + -er + <b>als</b>(~보다): Tom ist größer als Max.',
      '<b>최상급</b>: 서술은 am …sten(am größten), 명사 앞은 정관사 + …ste(der größte Tag).'
    ] },
    { t: 'table', head: ['원급', '비교급', '최상급', '비고'], rows: [
      ['gut', 'besser', 'am besten', '불규칙'],
      ['viel', 'mehr', 'am meisten', '불규칙'],
      ['gern', 'lieber', 'am liebsten', '불규칙'],
      ['hoch', 'höher', 'am höchsten', '불규칙'],
      ['nah', 'näher', 'am nächsten', '불규칙'],
      ['teuer', 'teurer', 'am teuersten', 'e 소거'],
      ['alt', 'älter', 'am ältesten', 'umlaut + -esten'],
      ['groß', 'größer', 'am größten', 'umlaut'],
      ['jung', 'jünger', 'am jüngsten', 'umlaut'],
      ['kalt', 'kälter', 'am kältesten', 'umlaut + -esten'],
      ['schnell', 'schneller', 'am schnellsten', '규칙']
    ] },
    { t: 'formula', label: '공식', x: '비교급: -er + als · 최상급: am -sten / der …ste · 같은 정도: so … wie' },
    { t: 'note', x: '-t/-ß/-z로 끝나면 최상급에 -e-: am ältesten, am kältesten, am heißesten, am kürzesten. -el/-er로 끝나면 비교급 e 소거: dunkler, teurer.' }
  ],
  examples: [
    { de: 'Berlin ist größer als Hamburg.', ko: '베를린은 함부르크보다 크다.' },
    { de: 'Mein Bruder ist älter als ich.', ko: '내 형은 나보다 나이가 많다.' },
    { de: 'Ich trinke lieber Tee als Kaffee.', ko: '나는 커피보다 차를 더 즐겨 마신다.' },
    { de: 'Das ist das schönste Geschenk.', ko: '이것은 가장 멋진 선물이다.' },
    { de: 'Er spricht am besten Deutsch.', ko: '그는 독일어를 가장 잘한다.' },
    { de: 'Im Sommer ist es am heißesten.', ko: '여름에 가장 덥다.' }
  ],
  tips: [
    { t: '비교급 뒤는 als', d: 'Er ist größer wie ich.(X) → Er ist größer als ich.(O). wie는 genauso groß wie처럼 같을 때만.' },
    { t: 'gern → lieber → am liebsten', d: 'Ich esse gern Pizza. / Ich esse lieber Pasta. / Am liebsten esse ich Reis.' },
    { t: 'am …sten vs der …ste', d: '서술: Er ist am größten. / 명사 앞: Er ist der größte Spieler.' }
  ]
},
/* ===== SECTION 05 ===== */
{
  id: 's5-relative', sec: 5, title: '관계대명사 — der / die / das', sub: '성·수는 선행사, 격은 관계절 안의 역할 · 전치사+관계대명사',
  keywords: ['관계대명사', 'Relativpronomen', 'der', 'die', 'das', 'denen', 'dessen', 'deren', '전치사', '관계절'],
  concept: [
    { t: 'p', x: '관계대명사는 앞의 명사(선행사)를 받아 꾸며 주는 종속절을 이끈다. <b>성·수는 선행사를 따르고, 격은 관계절 안에서의 역할</b>에 따른다. 관계절은 종속절이라 동사가 끝에 온다.' },
    { t: 'table', head: ['격', '남성', '여성', '중성', '복수'], rows: [
      ['주격', 'der', 'die', 'das', 'die'],
      ['대격', 'den', 'die', 'das', 'die'],
      ['여격', 'dem', 'der', 'dem', 'denen'],
      ['2격', 'dessen', 'deren', 'dessen', 'deren']
    ] },
    { t: 'ul', items: [
      '<b>주격</b>: Das ist der Mann, <b>der</b> dort wohnt. (남자가 일하는 주체)',
      '<b>대격</b>: Der Mann, <b>den</b> ich sehe, ist mein Lehrer. (내가 보는 대상)',
      '<b>여격</b>: Die Frau, <b>der</b> ich helfe, ist meine Nachbarin. (helfen + 여격)',
      '<b>2격</b>: Das Kind, <b>dessen</b> Mutter Lehrerin ist, wohnt hier. (어머니가 선생님인 아이)',
      '<b>전치사 + 관계대명사</b>: Das ist das Buch, <b>von dem</b> ich dir erzählt habe. / Die Stadt, <b>in der</b> ich wohne, ist klein.'
    ] },
    { t: 'formula', label: '공식', x: '선행사, 관계대명사(성·수=선행사, 격=절 안 역할) + … + 동사(끝).' },
    { t: 'note', x: '전치사가 있으면 격은 전치사가 정한다: von(여격) + dem, in(위치→여격) + der, mit(여격) + dem. 복수 여격은 denen.' }
  ],
  examples: [
    { de: 'Das ist der Mann, der dort arbeitet.', ko: '저기서 일하는 남자가 저 사람이다.' },
    { de: 'Die Frau, die ich gestern gesehen habe, ist meine Tante.', ko: '어제 내가 본 여자는 내 고모다.' },
    { de: 'Das ist das Buch, von dem ich dir erzählt habe.', ko: '이게 내가 너에게 이야기했던 책이야.' },
    { de: 'Die Stadt, in der ich wohne, ist klein.', ko: '내가 사는 도시는 작다.' },
    { de: 'Das Kind, dem ich helfe, wohnt nebenan.', ko: '내가 도와주는 아이는 옆집에 산다.' },
    { de: 'Der Freund, mit dem ich reise, heißt Max.', ko: '내가 함께 여행하는 친구는 맥스다.' }
  ],
  tips: [
    { t: '격은 절 안의 자리', d: 'der Mann, den ich sehe(내가 보는 대상 → 대격) vs der Mann, der mich sieht(보는 주체 → 주격).' },
    { t: '전치사는 관계대명사 앞에', d: 'von dem, in der, mit dem, mit denen. 격은 전치사가 정한다(mit는 항상 여격).' },
    { t: '관계절 동사도 끝', d: '…, der dort arbeitet.(O) / …, der arbeitet dort.(X)' }
  ]
},
{
  id: 's5-passiv', sec: 5, title: '수동태 — werden + Partizip II / sein + Partizip II', sub: '진행 수동(werden) vs 상태 수동(sein)',
  keywords: ['수동태', 'Passiv', 'Vorgangspassiv', 'Zustandspassiv', 'werden', 'worden', 'von', 'durch'],
  concept: [
    { t: 'p', x: '<b>진행 수동(Vorgangspassiv)</b>: werden + Partizip II — "~되고 있다/~되었다". 행동 주체는 <b>von + 여격</b>(사람), 수단·원인은 <b>durch + 대격</b>. <b>상태 수동(Zustandspassiv)</b>: sein + Partizip II — "~되어 있다"(결과 상태).' },
    { t: 'table', head: ['형태', '공식', '예', '뜻'], rows: [
      ['진행 수동 현재', 'werden(현재) + PP', 'Das Haus wird gebaut.', '집이 지어지고 있다'],
      ['진행 수동 과거', 'wurde + PP', 'Das Haus wurde gebaut.', '집이 지어졌다'],
      ['진행 수동 완료', 'ist + PP + worden', 'Das Haus ist gebaut worden.', '집이 지어졌다'],
      ['상태 수동', 'sein + PP', 'Das Haus ist gebaut.', '집이 지어져 있다'],
      ['모달 수동', '모달 + PP + werden', 'Das Haus muss gebaut werden.', '집이 지어져야 한다']
    ] },
    { t: 'p', x: 'werden 현재: ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden / 과거: ich wurde, du wurdest, er wurde, wir wurden, ihr wurdet, sie wurden.' },
    { t: 'formula', label: '공식', x: '진행 수동 = werden + Partizip II · 상태 수동 = sein + Partizip II · 완료 = ist + PP + worden' },
    { t: 'note', x: '완료 수동에서는 geworden이 아니라 <b>worden</b>: Das Haus ist gebaut worden. (X: gebaut geworden)' }
  ],
  examples: [
    { de: 'Die Zeitung wird jeden Tag gelesen.', ko: '신문은 매일 읽힌다.' },
    { de: 'Das Fahrrad wurde von meinem Vater repariert.', ko: '그 자전거는 내 아버지에 의해 수리되었다.' },
    { de: 'Die Tür ist geschlossen.', ko: '문이 닫혀 있다.' },
    { de: 'Das Problem muss sofort gelöst werden.', ko: '그 문제는 즉시 해결되어야 한다.' },
    { de: 'In Deutschland wird viel Bier getrunken.', ko: '독일에서는 맥주가 많이 마셔진다.' },
    { de: 'Das Formular ist noch nicht ausgefüllt.', ko: '그 양식은 아직 작성되어 있지 않다.' }
  ],
  tips: [
    { t: 'werden vs sein', d: 'Das Haus wird gebaut.(지어지고 있다) / Das Haus ist gebaut.(지어져 있다)' },
    { t: 'worden', d: '완료 수동은 PP + worden. Das Haus ist gebaut worden.(O) / gebaut geworden.(X)' },
    { t: 'von 사람, durch 수단', d: 'Das Buch wurde von Goethe geschrieben.(사람) / durch den Sturm zerstört.(원인·수단)' }
  ]
},
{
  id: 's5-plusquamperfekt', sec: 5, title: '과거완료 (Plusquamperfekt)', sub: '과거의 과거 — hatte / war + Partizip II · nachdem과 짝',
  keywords: ['과거완료', 'Plusquamperfekt', 'hatte', 'war', 'nachdem', 'bevor', '과거의 과거'],
  concept: [
    { t: 'p', x: '과거의 특정 시점보다 <b>더 먼저</b> 일어난 일: <b>hatte / war + Partizip II</b>. haben/sein 구분은 Perfekt와 똑같다(이동·상태변화 → war, 나머지 → hatte).' },
    { t: 'table', head: ['인칭', 'haben동사', 'sein동사'], rows: [
      ['ich', 'hatte gemacht', 'war gegangen'],
      ['du', 'hattest gemacht', 'warst gegangen'],
      ['er/sie/es', 'hatte gemacht', 'war gegangen'],
      ['wir', 'hatten gemacht', 'waren gegangen'],
      ['ihr', 'hattet gemacht', 'wart gegangen'],
      ['sie/Sie', 'hatten gemacht', 'waren gegangen']
    ] },
    { t: 'p', x: '<b>nachdem(~한 뒤에)</b>와 자주 짝을 이룬다. 먼저 일어난 절은 Plusquamperfekt, 나중 절은 Präteritum: <b>Nachdem ich gefrühstückt hatte, ging ich zur Schule.</b> / <b>Als wir ankamen, hatte das Spiel schon begonnen.</b>' },
    { t: 'formula', label: '어순 공식', x: '주어 + hatte/war(2번 자리) + … + Partizip II(문장 끝)' },
    { t: 'note', x: '기준 시점이 과거일 때만 Plusquamperfekt. 현재 기준이면 Perfekt.' }
  ],
  examples: [
    { de: 'Nachdem wir gegessen hatten, gingen wir spazieren.', ko: '우리는 식사를 마친 뒤 산책하러 갔다.' },
    { de: 'Er hatte das Buch schon gelesen, bevor der Film kam.', ko: '그 영화가 나오기 전에 그는 이미 그 책을 읽었었다.' },
    { de: 'Als ich aufstand, war meine Familie schon weg.', ko: '내가 일어났을 때 가족은 이미 떠나고 없었다.' },
    { de: 'Nachdem sie in Berlin angekommen war, besuchte sie ihre Freundin.', ko: '그녀는 베를린에 도착한 뒤 친구를 방문했다.' },
    { de: 'Ich war noch nie in Japan gewesen.', ko: '나는 일본에 한 번도 가 본 적이 없었다.' }
  ],
  tips: [
    { t: 'nachdem + 시제 교차', d: '먼저: hatte/war + PP → 나중: Präteritum. 시제가 같으면 어색하다.' },
    { t: 'war vs hatte', d: 'gegangen, gefahren, angekommen, aufgestanden → war / gemacht, gelesen, gegessen → hatte.' },
    { t: '과거의 과거', d: '현재 기준 "이미 먹었다"는 Perfekt, 과거 기준 "이미 먹었었다"는 Plusquamperfekt.' }
  ]
},
/* ===== SECTION 06 ===== */
{
  id: 's6-genitiv', sec: 6, title: '2격 (Genitiv)과 2격 전치사', sub: 'des + -(e)s · der · der · wegen / trotz / während',
  keywords: ['2격', 'Genitiv', '소유격', 'des', 'der', 'wegen', 'trotz', 'während', 'statt', 'dank'],
  concept: [
    { t: 'p', x: '<b>2격(Genitiv)</b>은 소유·귀속("~의"): <b>das Auto meines Vaters</b>(내 아버지의 차). 남성·중성은 des + 명사에 -(e)s, 여성·복수는 der다.' },
    { t: 'table', head: ['성', '정관사 2격', '부정관사 2격', '예'], rows: [
      ['남성', 'des + -(e)s', 'eines + -(e)s', 'des Mannes, des Vaters / eines Freundes'],
      ['여성', 'der', 'einer', 'der Frau, meiner Mutter'],
      ['중성', 'des + -(e)s', 'eines + -(e)s', 'des Kindes, des Autos'],
      ['복수', 'der', 'keiner', 'der Kinder, meiner Eltern']
    ] },
    { t: 'p', x: '<b>2격 전치사</b>: wegen(~때문에), trotz(~에도 불구하고), während(~동안), dank(~덕분에), statt(~대신에), außerhalb(~밖에), innerhalb(~안에), aufgrund(~에 근거하여).' },
    { t: 'ul', items: [
      'wegen des Regens, wegen des schlechten Wetters',
      'trotz der Kälte, trotz des Regens',
      'während der Ferien, während des Unterrichts',
      'dank deiner Hilfe / statt des Autos / außerhalb der Stadt'
    ] },
    { t: 'formula', label: '공식', x: '2격 = des / eines + 남·중 명사 -(e)s · der / einer (여성) · der (복수)' },
    { t: 'note', x: '한 음절 남·중 명사는 -es(des Kindes, des Mannes), 여러 음절은 -s(des Vaters, des Autos). 구어체의 wegen dem Wetter는 표준 2격이 아니다.' }
  ],
  examples: [
    { de: 'Das ist das Auto meines Vaters.', ko: '이것은 내 아버지의 차다.' },
    { de: 'Die Farbe der Wand ist weiß.', ko: '그 벽의 색은 흰색이다.' },
    { de: 'Wegen des Regens bleiben wir zu Hause.', ko: '비 때문에 우리는 집에 머문다.' },
    { de: 'Trotz der Kälte gehen wir spazieren.', ko: '추위에도 불구하고 우리는 산책한다.' },
    { de: 'Während der Ferien fahren wir nach Deutschland.', ko: '방학 동안 우리는 독일로 간다.' },
    { de: 'Die Meinung meiner Eltern ist wichtig.', ko: '내 부모님의 의견은 중요하다.' }
  ],
  tips: [
    { t: '남·중 명사에 -(e)s', d: 'das Auto meines Vater(X) → meines Vaters(O). 2격에서 명사 어미를 빠뜨리지 않는다.' },
    { t: '2격 전치사 묶음', d: 'wegen, trotz, während, statt, dank — 뒤 명사가 2격: wegen des Regens, trotz der Kälte.' },
    { t: '회화에선 von + 여격', d: '글말은 2격(das Auto meines Vaters), 회화는 von + 여격(das Auto von meinem Vater)도 흔하다.' }
  ]
},
{
  id: 's6-ndeklination', sec: 6, title: 'N-변화 명사 (약변화 명사)', sub: '남성 명사, 주격만 빼고 전부 -(e)n',
  keywords: ['N-Deklination', '약변화', 'Student', 'Junge', 'Nachbar', 'Herr', 'Polizist', 'N-변화'],
  concept: [
    { t: 'p', x: '남성 명사 중 일부는 <b>주격(1격)을 제외한 모든 격에서 -en/-n</b>이 붙는다. 대상: ① -e로 끝나는 남성(der Junge, der Kollege, der Name → Namen) ② 사람을 가리키는 -ent, -ant, -ist, -at, -loge, -eur(der Student, der Journalist, der Polizist, der Präsident, der Soldat) ③ der Mensch, der Nachbar, der Herr, der Bauer, der Bayer ④ 일부 동물 der Elefant, der Bär, der Löwe.' },
    { t: 'table', head: ['주격(1격)', '대격(4격)', '여격(3격)', '2격'], rows: [
      ['der Junge', 'den Jungen', 'dem Jungen', 'des Jungen'],
      ['der Student', 'den Studenten', 'dem Studenten', 'des Studenten'],
      ['der Nachbar', 'den Nachbarn', 'dem Nachbarn', 'des Nachbarn'],
      ['der Herr', 'den Herrn', 'dem Herrn', 'des Herrn']
    ] },
    { t: 'formula', label: '공식', x: '남성 명사 · 주격 외에는 + (e)n: der Student → den / dem / des Studenten' },
    { t: 'note', x: '여성·중성에는 없다. 특별히 das Herz는 dem Herzen, des Herzens로 변한다.' }
  ],
  examples: [
    { de: 'Ich sehe den Studenten.', ko: '나는 그 대학생을 본다.' },
    { de: 'Ich helfe dem Nachbarn.', ko: '나는 이웃을 돕는다.' },
    { de: 'Das ist das Fahrrad des Jungen.', ko: '이것은 그 소년의 자전거다.' },
    { de: 'Das Geschenk ist für den Kollegen.', ko: '선물은 그 동료를 위한 것이다.' },
    { de: 'Die Polizisten kontrollieren die Autos.', ko: '경찰관들이 차를 검사한다.' },
    { de: 'Ich spreche mit Herrn Müller.', ko: '나는 뮐러 씨와 이야기한다.' }
  ],
  tips: [
    { t: 'den Studenten = 단수 대격', d: '복수는 die Studenten. 관사(den/die)와 문맥으로 구분한다.' },
    { t: '사람 남성의 어미를 본다', d: '-e, -ent, -ant, -ist, -at, -loge는 N-변화 후보: den Kollegen, den Präsidenten.' },
    { t: 'der Herr는 특별', d: 'des Herrn, den Herrn / 호칭·이름 앞에서도 Herrn: Herrn Müller.' }
  ]
},
{
  id: 's6-konjunktionen', sec: 6, title: '등위접속사와 접속부사', sub: 'und/aber/denn은 어순 그대로 · deshalb/trotzdem은 도치',
  keywords: ['접속사', '등위접속사', 'deshalb', 'trotzdem', 'denn', 'weil', 'sondern', 'aber', '접속부사'],
  concept: [
    { t: 'p', x: '<b>등위접속사(0번 자리)</b>는 뒤 절의 어순을 바꾸지 않는다: und(그리고), aber(그러나), oder(또는), denn(~왜냐하면), sondern(~가 아니라). <b>접속부사(1번 자리)</b>는 문장 첫 자리를 차지해서 동사가 2번 자리로 오고 주어와 도치된다: deshalb/deswegen(그래서), trotzdem(그럼에도), dann(그다음), außerdem(게다가), sonst(그렇지 않으면).' },
    { t: 'table', head: ['구분', '자리', '어순', '예'], rows: [
      ['und, aber, oder, denn, sondern', '0번(접속사)', '어순 그대로', 'Ich bin müde, aber ich lerne noch.'],
      ['deshalb, trotzdem, dann, außerdem', '1번(부사)', '동사 + 주어(도치)', 'Es regnet, deshalb bleiben wir zu Hause.']
    ] },
    { t: 'ul', items: [
      '<b>denn vs weil</b>: denn ich bin müde(어순 그대로) ↔ weil ich müde bin(동사 끝)',
      '<b>sondern</b>은 앞에 부정(nicht/kein)이 있을 때 "그게 아니라": Ich trinke keinen Kaffee, sondern Tee.',
      '<b>deshalb bleiben wir</b>(O) ↔ deshalb wir bleiben(X)'
    ] },
    { t: 'formula', label: '공식', x: '등위접속사 + 주어 + 동사 · 접속부사 + 동사 + 주어' },
    { t: 'note', x: 'weil(~때문에, 동사 끝) / denn(~왜냐하면, 어순 그대로) — 뜻은 같고 어순이 반대다.' }
  ],
  examples: [
    { de: 'Ich habe Zeit, aber ich habe keine Lust.', ko: '나는 시간은 있지만 의욕이 없다.' },
    { de: 'Er ist krank, deshalb bleibt er zu Hause.', ko: '그는 아프다. 그래서 그는 집에 머문다.' },
    { de: 'Das Wetter war schlecht, trotzdem sind wir spazieren gegangen.', ko: '날씨가 나빴지만, 그래도 우리는 산책하러 갔다.' },
    { de: 'Ich trinke keinen Kaffee, sondern Tee.', ko: '나는 커피가 아니라 차를 마신다.' },
    { de: 'Zuerst esse ich zu Mittag, dann mache ich Hausaufgaben.', ko: '먼저 점심을 먹고, 그다음에 숙제를 한다.' },
    { de: 'Er spricht drei Sprachen. Außerdem spielt er gut Klavier.', ko: '그는 세 개 언어를 한다. 게다가 피아노도 잘 친다.' }
  ],
  tips: [
    { t: 'denn vs weil', d: 'denn ich bin müde(O) / weil ich müde bin(O) — 같은 "왜냐하면"인데 denn은 어순 그대로, weil은 동사 끝.' },
    { t: 'deshalb 뒤 도치', d: 'deshalb bleiben wir(O) / deshalb wir bleiben(X). trotzdem, dann, außerdem도 같다.' },
    { t: 'sondern은 부정 뒤에', d: 'Ich trinke keinen Kaffee, sondern Tee. 긍정 뒤에는 aber: Ich trinke Kaffee, aber keinen Alkohol.' }
  ]
},
{
  id: 's6-da-wo', sec: 6, title: '대명사 부사 — dafür / wofür / damit / womit', sub: '사물은 da(r)+전치사 · 질문은 wo(r)+전치사 · 사람은 전치사+인칭대명사',
  keywords: ['대명사부사', 'darauf', 'dafür', 'damit', 'worauf', 'wofür', 'womit', 'Präpositionaladverb', 'da(r)', 'wo(r)'],
  concept: [
    { t: 'p', x: '전치사 + <b>사물</b>을 가리킬 때는 인칭대명사가 아니라 <b>da(r) + 전치사</b>를 쓴다: für + das → <b>dafür</b>(그것을 위해), mit + dem → <b>damit</b>(그것으로), auf + das → <b>darauf</b>(그것에), von dem → davon, an das → daran. 질문·관계는 <b>wo(r) + 전치사</b>: wofür, womit, worauf, wovon, woran.' },
    { t: 'table', head: ['사물 지시', '사람 지시', '질문(사물)', '질문(사람)'], rows: [
      ['dafür (그것을 위해)', 'für ihn', 'wofür', 'für wen'],
      ['damit (그것으로)', 'mit ihm', 'womit', 'mit wem'],
      ['darauf (그것에)', 'auf ihn', 'worauf', 'auf wen'],
      ['davon (그것로부터)', 'von ihm', 'wovon', 'von wem']
    ] },
    { t: 'ul', items: [
      '전치사가 <b>모음</b>으로 시작하면 r을 끼운다: da + an → daran, wo + auf → worauf, da + über → darüber, wo + über → worüber',
      '전치사가 <b>자음</b>으로 시작하면 그냥 붙인다: da + mit → damit, wo + mit → womit, da + für → dafür, wo + für → wofür',
      '사람: Ich warte auf meinen Freund. — Auf wen wartest du? / 사물: Ich warte auf den Bus. — Worauf wartest du?'
    ] },
    { t: 'formula', label: '공식', x: '사물 → da(r) + 전치사 · 사물 질문 → wo(r) + 전치사 · 사람 → 전치사 + 인칭대명사(wen/wem)' },
    { t: 'note', x: 'Ich interessiere mich für Fußball. → Ich interessiere mich dafür. / Wofür interessierst du dich?' }
  ],
  examples: [
    { de: 'Ich interessiere mich für Fußball. Ich interessiere mich dafür.', ko: '나는 축구에 관심이 있다. 나는 그것에 관심이 있다.' },
    { de: 'Worauf wartest du?', ko: '너는 무엇을 기다리는 중이니?' },
    { de: 'Auf wen wartest du?', ko: '너는 누구를 기다리는 중이니?' },
    { de: 'Hier ist ein Stuhl. Setz dich darauf!', ko: '여기 의자가 있어. 그 위에 앉아!' },
    { de: 'Wir sprechen gerade darüber.', ko: '우리는 지금 그것에 대해 이야기하고 있다.' },
    { de: 'Womit fährst du zur Schule?', ko: '너는 무엇을 타고 학교에 가니?' }
  ],
  tips: [
    { t: '사람은 wen/wem', d: 'Auf wen wartest du?(사람) / Worauf wartest du?(사물). 사람 질문에 worauf를 쓰면 틀린다.' },
    { t: 'r은 모음 앞에만', d: 'darauf, daran, worüber(O) / damit, womit, dafür, wofür(r 없음).' },
    { t: 'dass와 구분', d: 'dass는 접속사(~라는 것), da(r)+전치사는 대명사 대체(dafür, daran).' }
  ]
},
{
  id: 's6-zu-infinitiv', sec: 6, title: 'zu 부정사구 기초', sub: '동사 원형 + zu · 분리동사는 전철과 어간 사이에 zu',
  keywords: ['zu 부정사', 'Infinitiv', 'zu', 'aufzustehen', 'versuchen', 'vergessen', 'Lust haben'],
  concept: [
    { t: 'p', x: '동사 원형에 <b>zu</b>를 붙여 부정사구를 만든다: <b>Ich versuche, Deutsch zu lernen.</b> / <b>Es ist wichtig, jeden Tag Deutsch zu sprechen.</b>' },
    { t: 'table', head: ['동사 유형', 'zu 위치', '예'], rows: [
      ['단순 동사', 'zu + 원형', 'zu lernen, zu kommen'],
      ['분리동사', '전철 + zu + 어간', 'aufzustehen, einzukaufen, anzurufen, zuzumachen'],
      ['비분리동사', 'zu + 원형', 'zu verstehen, zu besuchen, zu erzählen']
    ] },
    { t: 'p', x: '<b>자주 쓰는 틀</b>: versuchen(~하려고 노력하다), anfangen(~하기 시작하다), vergessen(~하는 걸 잊다), planen, Lust haben(~하고 싶은 마음이 있다), wichtig sein, schön sein, hoffen.' },
    { t: 'formula', label: '공식', x: '주절 + , + (전철) + zu + 동사원형(문장 끝)' },
    { t: 'note', x: '화법조동사 뒤 원형에는 zu를 붙이지 않는다: Ich muss lernen.(O) / Ich muss zu lernen.(X)' }
  ],
  examples: [
    { de: 'Ich versuche, pünktlich zu sein.', ko: '나는 시간을 지키려고 노력한다.' },
    { de: 'Ich habe vergessen, die Tür zuzumachen.', ko: '나는 문을 닫는 걸 잊었다.' },
    { de: 'Es ist wichtig, jeden Tag Deutsch zu sprechen.', ko: '매일 독일어를 말하는 것은 중요하다.' },
    { de: 'Sie fängt an, Englisch zu lernen.', ko: '그녀는 영어를 배우기 시작한다.' },
    { de: 'Ich habe keine Lust, heute auszugehen.', ko: '나는 오늘 나갈 기분이 아니다.' }
  ],
  tips: [
    { t: '분리동사에 zu', d: 'aufstehen → aufzustehen, einkaufen → einzukaufen, anrufen → anzurufen.' },
    { t: '쉼표를 찍는다', d: 'Ich versuche, früher aufzustehen. — zu 부정사구 앞에 보통 쉼표.' },
    { t: '조동사 뒤엔 zu 없음', d: 'Ich muss lernen.(O) / Ich will kommen.(O)' }
  ]
},
/* ===== SECTION 07 ===== */
{
  id: 's7-konjunktiv2', sec: 7, title: '접속법 II — würde / hätte / wäre', sub: '사실이 아닌 가정 · 공손한 부탁 · 조언',
  keywords: ['접속법', 'Konjunktiv II', 'würde', 'hätte', 'wäre', 'könnte', '가정법', '공손'],
  concept: [
    { t: 'p', x: '<b>접속법 II</b>는 사실이 아닌 상상·가정, 공손한 요청, 조언에 쓴다. 대부분 <b>würde + 원형</b>, 자주 쓰는 형태(sein, haben, 화법조동사)는 직접 형태를 쓴다.' },
    { t: 'table', head: ['동사', 'Konjunktiv II 변화 (ich, du, er, wir, ihr, sie)'], rows: [
      ['sein', 'wäre, wärst, wäre, wären, wärt, wären'],
      ['haben', 'hätte, hättest, hätte, hätten, hättet, hätten'],
      ['werden', 'würde, würdest, würde, würden, würdet, würden'],
      ['können', 'könnte, könntest, könnte, könnten, könntet, könnten'],
      ['müssen', 'müsste, müsstest, müsste, müssten, müsstet, müssten'],
      ['dürfen', 'dürfte, dürftest, dürfte, dürften, dürftet, dürften'],
      ['sollen', 'sollte, solltest, sollte, sollten, solltet, sollten'],
      ['mögen', 'möchte, möchtest, möchte, möchten, möchtet, möchten']
    ] },
    { t: 'ul', items: [
      '<b>가정</b>: Wenn ich reich wäre, würde ich ein Haus kaufen.(부자라면 집을 살 텐데)',
      '<b>공손한 부탁</b>: Könnten Sie mir helfen? / Ich hätte eine Frage. / Wäre es möglich, …?',
      '<b>조언</b>: An deiner Stelle würde ich mehr schlafen.(네 입장이라면 더 잘 텐데)',
      '<b>würde + haben/sein는 피한다</b>: Wenn ich Zeit hätte(O) / Wenn ich Zeit würde haben(X)'
    ] },
    { t: 'formula', label: '공식', x: 'würde + Infinitiv · sein→wäre · haben→hätte · 모달→könnte, müsste, dürfte, sollte' },
    { t: 'note', x: '과거 사실의 반대는 S8 과거 가정법(hätte/wäre + Partizip II)에서 배운다.' }
  ],
  examples: [
    { de: 'Wenn ich Zeit hätte, würde ich dir helfen.', ko: '만약 내게 시간이 있다면 너를 도와줄 텐데.' },
    { de: 'Ich wäre jetzt gern am Strand.', ko: '나는 지금 해변에 있으면 좋겠다.' },
    { de: 'Könnten Sie langsamer sprechen?', ko: '더 천천히 말씀해 주실 수 있나요?' },
    { de: 'Ich hätte eine Frage.', ko: '질문이 하나 있는데요.' },
    { de: 'An deiner Stelle würde ich mehr schlafen.', ko: '네 입장이라면 나는 더 잘 텐데.' },
    { de: 'Wenn wir in Berlin wären, könnten wir das Spiel sehen.', ko: '우리가 베를린에 있다면 그 경기를 볼 수 있을 텐데.' }
  ],
  tips: [
    { t: 'hätte / wäre가 자연스럽다', d: 'Wenn ich Zeit hätte(O). würde haben(X)은 어색하다.' },
    { t: '공손할수록 접속법 II', d: 'Kannst du…?(친근) → Könntest du…?(공손) → Könnten Sie…?(존칭 공손)' },
    { t: '현재 사실의 반대', d: 'Wenn ich ein Vogel wäre, würde ich fliegen. — 실현 불가능한 상상.' }
  ]
},
{
  id: 's7-konjunktiv1', sec: 7, title: '접속법 I — 간접화법', sub: '남의 말을 인용할 때 · 3인칭 단수 sei / habe / könne',
  keywords: ['접속법', 'Konjunktiv I', '간접화법', 'sei', 'habe', 'werde', ' könne', 'müsse', '인용'],
  concept: [
    { t: 'p', x: '<b>접속법 I</b>은 남의 말을 직접 인용하지 않고 <b>간접화법</b>으로 전할 때 쓴다(주로 보도·문어·격식체). 어미: <b>-e, -est, -e, -en, -et, -en</b>. 3인칭 단수가 가장 중요하다.' },
    { t: 'table', head: ['인칭', 'Konjunktiv I (예)'], rows: [
      ['er/sie/es', 'komme, habe, sei, werde, könne, müsse, dürfe, solle, wolle'],
      ['ich', 'komme, habe, sei, werde'],
      ['wir/sie', 'kommen, haben, seien, werden'],
      ['완료 간접화법', 'er sei gekommen, er habe gearbeitet']
    ] },
    { t: 'p', x: '현재형과 모양이 같아지면(예: sie haben) <b>Konjunktiv II로 피한다</b>: Sie sagen, sie <b>hätten</b> keine Zeit. / Sie sagen, sie <b>kämen</b> später(또는 würden kommen).' },
    { t: 'ul', items: [
      'Er sagt, er <b>habe</b> keine Zeit. — 그는 시간이 없다고 말한다.',
      'Sie erzählt, sie <b>sei</b> in Berlin gewesen. — 그녀는 베를린에 다녀왔다고 이야기한다.',
      'Der Lehrer sagt, wir <b>sollen</b> mehr lesen. — 선생님은 우리가 책을 더 읽어야 한다고 말씀하신다.',
      'Die Zeitung meldet, der Präsident <b>werde</b> nach Berlin kommen.'
    ] },
    { t: 'formula', label: '공식', x: '말하다동사 + , + 주어 + 동사(Konjunktiv I) + … · 3인칭 단수 = 어간 + -e' },
    { t: 'note', x: '일상 대화에서는 dass절 + 직설법이 더 흔하다: Er sagt, dass er keine Zeit hat.' }
  ],
  examples: [
    { de: 'Er sagt, er habe keine Zeit.', ko: '그는 시간이 없다고 말한다.' },
    { de: 'Sie erzählt, sie sei in Berlin gewesen.', ko: '그녀는 베를린에 다녀왔다고 이야기한다.' },
    { de: 'Der Lehrer sagt, wir sollen mehr lesen.', ko: '선생님은 우리가 책을 더 읽어야 한다고 말씀하신다.' },
    { de: 'Sie sagt, sie komme morgen.', ko: '그녀는 내일 온다고 말한다.' },
    { de: 'Er behauptet, das Problem sei gelöst.', ko: '그는 그 문제가 해결되었다고 주장한다.' }
  ],
  tips: [
    { t: 'sei / habe / könne / müsse', d: '간접화법에서 가장 자주 보는 3인칭 단수 네 형태부터 익히면 대부분 읽힌다.' },
    { t: '현재형과 겹치면 II로', d: 'Sie sagen, sie hätten Zeit.(O) — sie haben은 직설법과 같아서 어색하다.' },
    { t: '회화에선 dass절', d: 'Er sagt, dass er keine Zeit hat. — 회화에서 더 자연스럽다.' }
  ]
},
{
  id: 's7-partizipial', sec: 7, title: '분사구문 — Partizip I / Partizip II', sub: 'Partizip I = 능동·진행(원형+d) · Partizip II = 수동·완료',
  keywords: ['분사', '분사구문', 'Partizip I', 'Partizip II', 'schlafend', 'lachend', 'gekocht', 'Partizipial'],
  concept: [
    { t: 'table', head: ['형태', '만드는 법', '뜻·기능', '예'], rows: [
      ['Partizip I', '원형 + d', '능동·진행 "~하면서 / ~하고 있는"', 'lachend(웃으면서), das schlafende Kind(자고 있는 아이)'],
      ['Partizip II', '과거분사', '수동·완료 "~된 / ~해진"', 'das gekochte Ei(삶은 달걀), geschrieben(쓰인)']
    ] },
    { t: 'p', x: '분사가 명사를 꾸미면 형용사 어미 규칙을 따른다: <b>das schlafende Kind</b> / <b>ein schlafendes Kind</b> / <b>mit dem schlafenden Kind</b> / <b>die schlafenden Kinder</b>.' },
    { t: 'p', x: '<b>부사적 분사구문</b>: 분사(구)가 문장 전체를 꾸민다. <b>Lachend kam sie ins Zimmer.</b>(웃으면서 그녀는 방에 들어왔다) / <b>Gut vorbereitet bestand er die Prüfung.</b>(잘 준비되어서 그는 시험에 합격했다) / <b>Von seinen Freunden unterstützt, konnte er das Projekt beenden.</b>' },
    { t: 'formula', label: '공식', x: 'Partizip I = 원형 + d(능동·진행) · Partizip II = ge-…-(e)t/en(수동·완료)' },
    { t: 'note', x: '부사적 분사구문은 주어가 같아야 한다. 주어가 다르면 틀리다.' }
  ],
  examples: [
    { de: 'Das schlafende Kind liegt im Bett.', ko: '자고 있는 아이가 침대에 누워 있다.' },
    { de: 'Die gekochten Eier sind noch warm.', ko: '삶은 달걀들은 아직 따뜻하다.' },
    { de: 'Lachend kam sie ins Zimmer.', ko: '웃으면서 그녀는 방에 들어왔다.' },
    { de: 'Gut vorbereitet bestand er die Prüfung.', ko: '잘 준비되어서 그는 시험에 합격했다.' },
    { de: 'Die steigenden Preise machen uns Sorgen.', ko: '오르는 물가가 우리를 걱정스럽게 한다.' },
    { de: 'Das ist ein spannendes Buch.', ko: '이것은 흥미진진한 책이다.' }
  ],
  tips: [
    { t: 'I는 능동, II는 수동', d: 'das schlafende Kind(아이가 잠) vs das gekochte Ei(달걀이 삶아짐).' },
    { t: '명사 꾸미면 어미 변화', d: 'das schlafende Kind / mit dem schlafenden Kind / die schlafenden Kinder.' },
    { t: '주어 일치', d: 'Lachend kam sie ins Zimmer. — 웃는 사람과 들어온 사람이 같은 sie여야 한다.' }
  ]
},
{
  id: 's7-nominalisierung', sec: 7, title: '명사화 — Nominalisierung', sub: '동사·형용사를 명사로 · 원형은 das, -ung은 die, -heit/-keit는 die',
  keywords: ['명사화', 'Nominalisierung', 'das Lesen', 'die Wohnung', 'die Gesundheit', 'die Schwierigkeit', 'beim Essen'],
  concept: [
    { t: 'table', head: ['원형', '명사', '성', '뜻'], rows: [
      ['lesen', 'das Lesen', '중성', '읽기/독서'],
      ['essen', 'das Essen', '중성', '음식/식사'],
      ['wohnen', 'die Wohnung', '여성', '집/거주'],
      ['helfen', 'die Hilfe', '여성', '도움'],
      ['besuchen', 'der Besuch', '남성', '방문'],
      ['schlafen', 'der Schlaf', '남성', '잠'],
      ['gesund', 'die Gesundheit', '여성', '건강'],
      ['schwierig', 'die Schwierigkeit', '여성', '어려움'],
      ['frei', 'die Freiheit', '여성', '자유'],
      ['kalt', 'die Kälte', '여성', '추위']
    ] },
    { t: 'ul', items: [
      '<b>동사 원형 명사화</b>: das Essen, das Lesen, das Schwimmen, das Schlafen — 전부 중성(das)',
      '<b>-ung</b>: 동사 + -ung → 항상 여성(die): die Wohnung, die Rechnung, die Erfahrung, die Meinung, die Hoffnung',
      '<b>-heit / -keit</b>: 형용사 → 여성: die Freiheit, die Gesundheit, die Möglichkeit, die Schwierigkeit',
      '<b>전치사 + 명사화</b>: beim Essen(식사할 때), nach dem Essen(식사 후), vor dem Schlafen(자기 전), zum Lernen'
    ] },
    { t: 'formula', label: '공식', x: '동사 원형 → das …(중성) · 동사 + -ung → die …(여성) · 형용사 + -heit/-keit → die …(여성)' },
    { t: 'note', x: '글말·격식체에서 자주 쓴다. 회화에서는 zu 부정사나 동사문이 더 자연스럽다: Nach dem Essen ↔ Nachdem wir gegessen haben.' }
  ],
  examples: [
    { de: 'Das Lesen macht mir Spaß.', ko: '독서는 나를 즐겁게 한다.' },
    { de: 'Die Wohnung ist sehr hell.', ko: '그 아파트는 아주 밝다.' },
    { de: 'Gesundheit ist wichtiger als Geld.', ko: '건강은 돈보다 더 중요하다.' },
    { de: 'Nach dem Essen gehen wir spazieren.', ko: '식사 후에 우리는 산책하러 간다.' },
    { de: 'Die erste Schwierigkeit war die Sprache.', ko: '첫 번째 어려움은 언어였다.' },
    { de: 'Beim Lesen höre ich gern Musik.', ko: '독서할 때 나는 음악 듣기를 좋아한다.' }
  ],
  tips: [
    { t: '명사화 동사는 대문자 + 중성', d: 'das Essen, das Schwimmen. 전치사와 붙으면 beim Essen, zum Schwimmen, nach dem Lesen.' },
    { t: '-ung은 예외 없이 여성', d: 'die Rechnung, die Wohnung, die Erfahrung, die Ausbildung.' },
    { t: '격식체에서', d: 'Nach dem Essen(격식) ↔ Nachdem wir gegessen haben(회화).' }
  ]
},
/* ===== SECTION 08 ===== */
{
  id: 's8-double-conj', sec: 8, title: '이중접속사 — sowohl…als auch, weder…noch, je…desto', sub: '짝을 이루는 접속 표현 · je절은 동사 끝, desto절은 동사 2번',
  keywords: ['이중접속사', 'sowohl', 'als auch', 'weder', 'noch', 'entweder', 'oder', 'je', 'desto', 'sondern auch', 'zwar'],
  concept: [
    { t: 'table', head: ['짝', '뜻', '예'], rows: [
      ['sowohl A als auch B', 'A뿐만 아니라 B도', 'Sowohl er als auch sie kommen.'],
      ['weder A noch B', 'A도 B도 아니다', 'Ich habe weder Zeit noch Geld.'],
      ['entweder A oder B', 'A이거나 B', 'Entweder du kommst oder du bleibst.'],
      ['nicht nur A, sondern auch B', 'A뿐 아니라 B도', 'Sie ist nicht nur klug, sondern auch fleißig.'],
      ['je … desto …', '~할수록 더 ~', 'Je mehr ich lese, desto besser wird mein Deutsch.'],
      ['zwar … aber …', '물론 ~지만', 'Er ist zwar jung, aber erfahren.']
    ] },
    { t: 'p', x: '<b>je … desto</b>의 어순이 핵심이다. <b>je</b>절은 종속절이라 동사가 끝: <b>Je mehr ich lerne,</b> / <b>desto</b>절은 동사가 2번 자리: <b>desto besser verstehe ich.</b>' },
    { t: 'ul', items: [
      'weder … noch는 부정 소사가 둘이라 동사 부정을 따로 넣지 않는다: Ich habe weder Zeit noch Geld.(nicht 추가 X)',
      'sondern auch는 앞이 긍정·부정 모두 가능: Er spricht nicht nur Deutsch, sondern auch Englisch.',
      'entweder … oder: Entweder wir fahren mit dem Zug oder wir nehmen das Auto.'
    ] },
    { t: 'formula', label: '공식', x: 'je + [동사 끝 종속절], desto + [동사 2번 자리 주절]' },
    { t: 'note', x: 'Je mehr ich lerne, desto besser werde ich.(O) / desto besser ich werde.(X)' }
  ],
  examples: [
    { de: 'Sowohl mein Vater als auch meine Mutter arbeiten.', ko: '아버지뿐만 아니라 어머니도 일하신다.' },
    { de: 'Ich trinke weder Kaffee noch Alkohol.', ko: '나는 커피도 술도 마시지 않는다.' },
    { de: 'Entweder wir fahren mit dem Zug oder wir nehmen das Auto.', ko: '기차로 가거나 차를 탄다.' },
    { de: 'Er ist nicht nur klug, sondern auch freundlich.', ko: '그는 똑똑할 뿐만 아니라 친절하다.' },
    { de: 'Je mehr ich übe, desto besser wird mein Deutsch.', ko: '연습하면 할수록 내 독일어는 더 좋아진다.' },
    { de: 'Sie ist zwar müde, aber sie kommt noch mit.', ko: '그녀는 피곤하지만 그래도 함께 온다.' }
  ],
  tips: [
    { t: 'je절 동사 끝, desto절 도치', d: 'Je mehr ich lerne, desto besser verstehe ich.(O)' },
    { t: 'weder…noch에 nicht 금지', d: 'Ich habe weder Zeit noch Geld.(O) — nicht를 또 넣지 않는다.' },
    { t: 'sondern의 두 쓰임', d: '부정 정정: nicht müde, sondern hungrig / 이중접속: nicht nur klug, sondern auch freundlich.' }
  ]
},
{
  id: 's8-zu-infinitive', sec: 8, title: 'zu 부정사구 심화 — um…zu / ohne…zu / anstatt…zu', sub: '목적 · ~하지 않고 · ~하는 대신 · 주어가 다르면 damit/ohne dass',
  keywords: ['um zu', 'ohne zu', 'anstatt zu', 'damit', 'ohne dass', '주어 일치', '부정사구'],
  concept: [
    { t: 'table', head: ['표현', '뜻', '예'], rows: [
      ['um … zu + 원형', '~하기 위해(목적)', 'Ich lerne Deutsch, um in Deutschland zu studieren.'],
      ['ohne … zu + 원형', '~하지 않고(않으면서)', 'Er ging, ohne ein Wort zu sagen.'],
      ['anstatt / statt … zu + 원형', '~하는 대신에', 'Anstatt fernzusehen, liest sie ein Buch.']
    ] },
    { t: 'p', x: '세 표현 모두 <b>주절과 부정사구의 주어가 같아야</b> 한다. 주어가 다르면 <b>damit</b>(목적), <b>ohne dass</b>, <b>anstatt dass</b> + 종속절(동사 끝)을 쓴다: <b>Ich lerne Deutsch, damit meine Mutter stolz ist.</b>' },
    { t: 'ul', items: [
      '분리동사는 전철 + zu: anzufangen, aufzustehen, fernzusehen',
      'ohne dass: Er kommt zu spät, ohne dass es jemand merkt.',
      'um … zu와 damit 구분: 주어 같으면 um … zu, 다르면 damit'
    ] },
    { t: 'formula', label: '공식', x: 'um / ohne / anstatt + … + zu + 원형(문장 끝) · 주어 다르면 damit / ohne dass' },
    { t: 'note', x: 'Anstatt fernzusehen, liest sie.(O) / Anstatt sie sieht fern.(X)' }
  ],
  examples: [
    { de: 'Ich lerne Deutsch, um in Deutschland zu studieren.', ko: '나는 독일에서 공부하기 위해 독일어를 배운다.' },
    { de: 'Er ging nach Hause, ohne ein Wort zu sagen.', ko: '그는 한 마디도 하지 않고 집에 갔다.' },
    { de: 'Anstatt fernzusehen, liest sie ein Buch.', ko: '그녀는 텔레비전을 보는 대신 책을 읽는다.' },
    { de: 'Wir fahren mit dem Fahrrad, um die Umwelt zu schützen.', ko: '우리는 환경을 보호하기 위해 자전거를 탄다.' },
    { de: 'Ich habe das gemacht, ohne dich zu fragen.', ko: '나는 너에게 묻지 않고 그것을 했다.' },
    { de: 'Sie steht früh auf, um Sport zu machen.', ko: '그녀는 운동을 하기 위해 일찍 일어난다.' }
  ],
  tips: [
    { t: '주어가 다르면 damit', d: 'Ich lerne Deutsch, damit meine Eltern stolz sind.(O) / um meine Eltern stolz sind.(X)' },
    { t: 'ohne dass', d: 'Er kommt zu spät, ohne dass es jemand merkt. — 주어가 다를 때.' },
    { t: '원형은 문장 끝', d: 'Anstatt fernzusehen, liest sie ein Buch. — fernzusehen은 한 단어.' }
  ]
},
{
  id: 's8-relative-advanced', sec: 8, title: '관계대명사 심화 — was / wo / wohin / wo(r)+전치사', sub: 'alles·nichts → was · 장소 → wo · 사물+전치사 → worüber',
  keywords: ['관계대명사', 'was', 'wo', 'wohin', 'woher', 'worüber', 'womit', 'alles', 'nichts'],
  concept: [
    { t: 'table', head: ['선행사', '관계대명사', '예'], rows: [
      ['alles, nichts, etwas, vieles, das', 'was', 'Das ist alles, was ich weiß.'],
      ['최상급 (das Beste)', 'was', 'Das ist das Beste, was mir passiert ist.'],
      ['장소(도시·국가·집)', 'wo (방향 wohin, 출처 woher)', 'Die Stadt, wo ich wohne, ist klein.'],
      ['사물 + 전치사', 'wo(r) + 전치사', 'Das Thema, worüber wir sprechen, ist wichtig.'],
      ['사람 + 전치사', '전치사 + 관계대명사', 'Der Freund, mit dem ich reise, heißt Max.']
    ] },
    { t: 'p', x: '<b>was</b>는 선행사가 "것"(alles, nichts, etwas, das)이나 최상급일 때만 쓴다. 사람·구체 명사 뒤에는 der/die/das: <b>Der Mann, der …</b>(O) / Der Mann, was …(X).' },
    { t: 'p', x: '<b>wo</b>는 장소, <b>wohin</b>은 방향, <b>woher</b>는 출처: die Stadt, <b>wo</b> ich wohne / das Land, <b>wohin</b> ich reisen möchte / die Stadt, <b>woher</b> ich komme.' },
    { t: 'formula', label: '공식', x: 'alles/nichts/etwas + was · 장소 + wo · 사물+전치사 → wo(r)+전치사 · 사람+전치사 → 전치사 + 관계대명사' },
    { t: 'note', x: '사물: das Werkzeug, womit er arbeitet. 사람: der Kollege, mit dem ich arbeite.' }
  ],
  examples: [
    { de: 'Das ist alles, was ich weiß.', ko: '이것이 내가 아는 전부다.' },
    { de: 'Die Stadt, wo ich wohne, ist nicht groß.', ko: '내가 사는 도시는 크지 않다.' },
    { de: 'Das Thema, worüber wir sprechen, ist wichtig.', ko: '우리가 이야기하는 주제는 중요하다.' },
    { de: 'Der Freund, mit dem ich reise, heißt Max.', ko: '내가 함께 여행하는 친구는 맥스다.' },
    { de: 'Das ist das Beste, was mir passiert ist.', ko: '이것은 내게 일어난 최고의 일이다.' },
    { de: 'Das Land, wohin ich reisen möchte, ist Neuseeland.', ko: '내가 여행하고 싶은 나라는 뉴질랜드다.' }
  ],
  tips: [
    { t: 'was의 선행사', d: 'alles, nichts, etwas, das, 최상급만. 사람 뒤에는 der/die.' },
    { t: 'wo / wohin / woher', d: '위치 wo, 방향 wohin, 출처 woher.' },
    { t: '사물 womit vs 사람 mit dem', d: 'das Werkzeug, womit er arbeitet / der Kollege, mit dem ich arbeite.' }
  ]
},
{
  id: 's8-konjunktiv2-vergangenheit', sec: 8, title: '과거 가정법 (Konjunktiv II der Vergangenheit)', sub: 'hätte / wäre + Partizip II — 과거 사실의 반대·후회',
  keywords: ['과거 가정법', 'Konjunktiv II', 'hätte', 'wäre', 'Partizip II', '후회', 'hätte können'],
  concept: [
    { t: 'p', x: '과거 사실의 반대·후회: <b>hätte / wäre + Partizip II</b>. haben동사는 hätte, sein동사(이동·상태변화)는 wäre — Perfekt의 haben/sein 구분 그대로다.' },
    { t: 'table', head: ['유형', '형태', '예'], rows: [
      ['haben동사', 'hätte + PP', 'Ich hätte mehr gelernt.'],
      ['sein동사', 'wäre + PP', 'Ich wäre früher gekommen.'],
      ['모달', 'hätte + PP + 원형', 'Ich hätte das machen müssen.'],
      ['가정+귀결', 'Wenn … hätte …, wäre …', 'Wenn ich Zeit gehabt hätte, wäre ich mitgekommen.']
    ] },
    { t: 'ul', items: [
      'Wenn ich das gewusst hätte, wäre ich nicht gekommen. — 그걸 알았더라면 오지 않았을 텐데.',
      'Du hättest mir helfen können. — 너는 나를 도울 수 있었을 텐데.',
      'Es wäre besser gewesen, mit dem Zug zu fahren. — 기차로 갔으면 더 좋았을 텐데.',
      'Wir wären gern nach Berlin gefahren. — 베를린에 갔으면 좋았을 텐데.'
    ] },
    { t: 'formula', label: '공식', x: 'hätte / wäre + Partizip II (+ 모달 원형) · 현재 결과면 würde + 원형' },
    { t: 'note', x: '현재 가정 = würde + 원형 / 과거 가정 = hätte·wäre + Partizip II. 섞어 쓰지 않는다.' }
  ],
  examples: [
    { de: 'Gestern hätte ich mehr schlafen sollen.', ko: '어제 더 잤어야 했는데.' },
    { de: 'Wenn ich das gewusst hätte, wäre ich nicht gekommen.', ko: '그걸 알았더라면 나는 오지 않았을 텐데.' },
    { de: 'Ich hätte dir früher helfen können.', ko: '나는 너를 더 일찍 도울 수 있었을 텐데.' },
    { de: 'Es wäre besser gewesen, mit dem Zug zu fahren.', ko: '기차로 갔으면 더 좋았을 텐데.' },
    { de: 'Wir wären gern nach Berlin gefahren.', ko: '우리는 베를린에 갔으면 좋았을 텐데.' },
    { de: 'Du hättest mir Bescheid sagen können.', ko: '너는 나에게 알려 줄 수 있었을 텐데.' }
  ],
  tips: [
    { t: 'hätte vs wäre', d: 'haben동사는 hätte, 이동·상태변화는 wäre: Ich wäre früher gekommen. / Ich hätte mehr gelernt.' },
    { t: '모달은 원형을 끝에', d: 'Ich hätte das machen müssen.(O) / Ich hätte das gemusst.(X)' },
    { t: '과거 가정법은 II', d: 'Wenn ich Zeit gehabt hätte, wäre ich gekommen. — 현재 가정과 구분.' }
  ]
},
{
  id: 's8-futur', sec: 8, title: '미래와 추측 — Futur I (werden + Infinitiv)', sub: '일상 미래는 현재시제 + 시간 부사가 더 흔하다',
  keywords: ['미래', 'Futur I', 'werden', 'Infinitiv', '추측', '예측', '약속', 'werde', 'wird'],
  concept: [
    { t: 'p', x: '<b>Futur I</b>: <b>werden + Infinitiv</b> — 미래의 일, 예측·확신, 약속을 강조한다. werden 현재: ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden.' },
    { t: 'table', head: ['용법', '공식', '예'], rows: [
      ['미래', 'werden + Infinitiv', 'Ich werde morgen nach Berlin fahren.'],
      ['예측·확신', 'werden + Infinitiv', 'Es wird bald regnen.'],
      ['추측(현재)', 'werden + Infinitiv/sein', 'Er wird jetzt zu Hause sein.'],
      ['약속', 'werden + Infinitiv', 'Wir werden dir helfen.'],
      ['일상 미래', '현재시제 + 시간 표현', 'Morgen fahre ich nach Berlin.']
    ] },
    { t: 'p', x: '<b>werden + 원형</b>은 추측("~일 것이다/~한가 보다")에도 쓴다: <b>Er wird krank sein.</b>(그는 아픈가 보다). 한편 werden은 "~이 되다"라는 본동사로도 쓴다: <b>Es wird kalt.</b>(날씨가 추워진다) / <b>Er wird Arzt.</b>(그는 의사가 된다).' },
    { t: 'formula', label: '어순 공식', x: '주어 + werden(2번 자리) + … + Infinitiv(문장 끝)' },
    { t: 'note', x: '회화에서는 현재시제 + 시간 부사(Morgen komme ich.)가 훨씬 흔하다.' }
  ],
  examples: [
    { de: 'Ich werde morgen nach Berlin fahren.', ko: '나는 내일 베를린으로 갈 것이다.' },
    { de: 'Es wird bald regnen.', ko: '곧 비가 올 것이다.' },
    { de: 'Er wird jetzt zu Hause sein.', ko: '그는 지금 집에 있는 것 같다.' },
    { de: 'Nächstes Jahr werde ich nach Deutschland reisen.', ko: '내년에 나는 독일로 여행할 것이다.' },
    { de: 'Wir werden dir helfen.', ko: '우리가 너를 도와줄게.' },
    { de: 'Morgen fahre ich nach Berlin.', ko: '내일 나는 베를린에 간다.' }
  ],
  tips: [
    { t: '일상은 현재시제로', d: 'Morgen komme ich.(O, 자연스러움) — Futur I는 확신·예측·약속을 강조할 때.' },
    { t: '추측의 werden', d: 'Er wird krank sein.(아픈가 보다) / Sie wird zu Hause sein.(집에 있겠지)' },
    { t: 'werden 본동사', d: 'Es wird kalt.(추워진다) / Er wird Lehrer.(선생님이 된다) — 이건 미래 시제가 아니다.' }
  ]
}
);
