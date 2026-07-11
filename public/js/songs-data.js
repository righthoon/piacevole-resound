// ============================================================
// 곡 데이터 — 이 파일만 수정하면 사이트 내용이 바뀝니다.
//
//   part      : 1부/2부 구분 (1 또는 2)
//   no        : 부 안에서의 연주 순서
//   composer  : 작곡가 (표기 그대로 노출)
//   titleKo   : 곡 제목 (한국어)
//   titleEn   : 곡 제목 (원어/영어) — 없으면 "" 로
//   story     : 곡 이야기. 문단을 나누려면 \n\n 사용
//   youtubeId : 유튜브 주소에서 v= 뒤의 11자리
//               예) youtube.com/watch?v=ABCDEFGHIJK → "ABCDEFGHIJK"
//   videoCredit : 플레이어 아래에 표시되는 영상 출처
// ============================================================

const SONGS = [
  {
    part: 1,
    no: 1,
    composer: "J. Offenbach (arr. C. Binder)",
    titleKo: "희가극 '지옥의 오르페우스' 서곡",
    titleEn: "Overture to the Comic Opera “Orphée aux Enfers”",
    story:
      "그리스 신화의 오르페우스 이야기를 유쾌하게 뒤집은 오펜바흐의 희가극, 그 문을 여는 서곡입니다. 재미있게도 오늘 연주되는 이 서곡은 오펜바흐 자신이 아니라, 1860년 빈 공연을 위해 지휘자 카를 빈더가 극 중 선율들을 엮어 만든 것입니다.\n\n우아한 첼로의 노래와 화려한 바이올린 독주를 지나 곡의 마지막에 다다르면, 누구나 아는 그 선율 — 프렌치 캉캉 — 이 폭발하듯 쏟아집니다. 3년 만에 다시 무대에 서는 피아체볼레의 설렘을 담아, 오늘 밤의 첫 곡으로 준비했습니다.",
    youtubeId: "knT1d5IMVgo",
    videoCredit: "Evergreen Symphony Orchestra / Gernot Schmalfuss"
  },
  {
    part: 1,
    no: 2,
    composer: "H. Berlioz",
    titleKo: "극적 이야기 '파우스트의 겁벌' 중 헝가리 행진곡, H 111",
    titleEn: "Marche Hongroise from “La Damnation de Faust”, H 111",
    story:
      "베를리오즈가 헝가리의 오랜 애국 선율 '라코치 행진곡'을 관현악으로 화려하게 옷 입힌 곡입니다. 1846년 부다페스트 연주에서 청중이 열광하자, 베를리오즈는 이 곡을 자신의 대작 '파우스트의 겁벌'에 넣기 위해 파우스트의 첫 장면 무대를 아예 헝가리 평원으로 옮겨버렸다는 일화가 전해집니다.\n\n멀리서 다가오는 군대처럼 시작해 점점 커지는 금관과 타악기의 열기가 압권입니다. 4분 남짓한 짧은 곡이지만, 오케스트라의 화력을 온전히 느낄 수 있습니다.",
    youtubeId: "7okulqWTP2Q",
    videoCredit: "London Symphony Orchestra / Sir Simon Rattle"
  },
  {
    part: 1,
    no: 3,
    composer: "E. Grieg",
    titleKo: "'페르 귄트 모음곡 1번', Op.46 중 제1곡 아침의 기분",
    titleEn: "I. Morning Mood from “Peer Gynt Suite No.1”, Op.46",
    story:
      "입센의 희곡 '페르 귄트'를 위해 그리그가 쓴 극음악 중 가장 사랑받는 곡입니다. 플루트와 오보에가 주고받는 맑은 선율 위로 해가 떠오르듯 오케스트라가 서서히 밝아지는, 음악으로 그린 일출입니다.\n\n북유럽의 아침을 떠올리게 하지만, 사실 극 중에서는 주인공이 모로코 사막에서 맞는 아침의 장면이라는 점이 재미있습니다. 어디의 아침이든 좋습니다 — 잠시 눈을 감고, 각자의 가장 평화로운 아침을 떠올려 보세요.",
    youtubeId: "bbuhxx9MhuU",
    videoCredit: "Danish National Symphony Orchestra"
  },
  {
    part: 1,
    no: 4,
    composer: "N. Rimsky-Korsakov",
    titleKo: "교향 모음곡 '세헤라자데', Op.35 중 제1곡 바다와 신드바드의 배",
    titleEn: "I. The Sea and Sinbad's Ship from “Scheherazade”, Op.35",
    story:
      "'천일야화'에서 왕에게 천 일 밤 동안 이야기를 들려주며 목숨을 이어간 세헤라자데 — 림스키코르사코프는 그 이야기꾼의 목소리를 바이올린 독주에 담았습니다. 곡 첫머리, 금관이 그리는 위압적인 술탄의 주제에 이어 홀로 노래하는 바이올린이 바로 세헤라자데입니다.\n\n그녀의 이야기가 시작되면 오케스트라는 넘실거리는 파도가 되어 신드바드의 배를 먼바다로 실어 나릅니다. 1부의 마지막, 피아체볼레와 함께 떠나는 항해입니다.",
    youtubeId: "_5REOSSRalc",
    videoCredit: "Yale Symphony Orchestra"
  },
  {
    part: 2,
    no: 1,
    composer: "K. Jenkins",
    titleKo: "팔라디오: 현악 오케스트라를 위한 합주 협주곡",
    titleEn: "Palladio: Concerto Grosso for String Orchestra",
    story:
      "르네상스 건축가 안드레아 팔라디오의 건축에서 영감을 받은 곡입니다. 수학적 비례와 조화 위에 세워진 그의 건축처럼, 단순한 리듬 위에 현악기들이 벽돌을 쌓듯 긴장감을 쌓아 올립니다.\n\n1악장의 선율은 다이아몬드 광고 음악으로 쓰이며 전 세계에 알려졌습니다. 어디선가 분명 들어본, 그러나 제목은 몰랐던 그 곡 — 오늘 현악기만으로 이루어진 피아체볼레의 사운드로 만나보세요.",
    youtubeId: "f6pOLBqthd4",
    videoCredit: "HALIDONMUSIC"
  },
  {
    part: 2,
    no: 2,
    composer: "히사이시 조 (久石譲)",
    titleKo: "'이웃집 토토로' OST",
    titleEn: "My Neighbor Totoro OST",
    story:
      "1988년 미야자키 하야오 감독의 애니메이션 '이웃집 토토로'를 위해 히사이시 조가 쓴 음악입니다. 씩씩하게 걷는 듯한 '산책'부터 마음이 몽글해지는 메인 테마까지, 영화 속 여름날의 시골 풍경이 그대로 음악이 되었습니다.\n\n토토로와 함께 어린 시절을 보낸 관객도, 아이 손을 잡고 온 관객도 함께 웃을 수 있는 시간이 되길 바랍니다.",
    youtubeId: "qqbTeX66T1A",
    videoCredit: "Hong Kong Baptist University Symphony Orchestra"
  },
  {
    part: 2,
    no: 3,
    composer: "L. Schifrin",
    titleKo: "'미션 임파서블' OST",
    titleEn: "Mission: Impossible Theme",
    story:
      "타들어 가는 도화선처럼 긴박한 이 테마는 1966년 TV 시리즈를 위해 랄로 시프린이 작곡한 이래, 60년 가까이 '미션 임파서블' 시리즈 전체를 관통하고 있습니다.\n\n비밀은 독특한 5/4 박자에 있습니다. 4박도 3박도 아닌, 어딘가 쫓기는 듯 절뚝이는 이 리듬이 곡 특유의 긴장감을 만들어 냅니다. 오케스트라가 연주하는 첩보 영화의 짜릿함을 즐겨보세요.",
    youtubeId: "oyAHBsSnelU",
    videoCredit: "Royal Liverpool Philharmonic Orchestra / Classic FM"
  },
  {
    part: 2,
    no: 4,
    composer: "J. Sibelius",
    titleKo: "핀란디아, Op.26",
    titleEn: "Finlandia, Op.26",
    story:
      "러시아의 검열과 억압 아래 있던 1899년의 핀란드에서, 시벨리우스는 조국의 목소리를 이 곡에 담았습니다. 어둡고 무거운 금관으로 시작해 투쟁을 지나, 마침내 폭풍이 걷히고 떠오르는 찬가의 선율은 훗날 '핀란디아 찬가'로 불리며 핀란드인들의 마음의 국가가 되었습니다.\n\n침묵을 넘어 다시 울려 퍼지는 음악 — 3년 만에 무대로 돌아온 피아체볼레가 'RE:SOUND'의 마지막 곡으로 이 곡을 고른 이유입니다.",
    youtubeId: "7E4XvhwI8Qw",
    videoCredit: "Turku Philharmonic Orchestra"
  }
];
