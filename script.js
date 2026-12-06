/* ==========================================================================
   한 바 퀴 (HANBAQWI) - 데이터 & 인터랙션 스크립트
   - 카테고리 3종(여행지 100 / 테마 100 / 축제·공연·행사 100)
   - API 키 없이 동작하는 전체 경유지 길찾기 URL + iframe 임베드 지도 연동
   ========================================================================== */

const REGIONS = [
  "전체", "서울", "부산", "제주", "경기", "인천",
  "강원", "대전", "세종", "충남", "충북",
  "대구", "경북", "경남", "울산", "광주", "전남", "전북"
];

const KEYWORD_TAGS = [
  "#가족과함께", "#아이와함께", "#문화", "#축제", "#전시회",
  "#공연/행사", "#맛", "#감성카페", "#야경명소", "#역사탐방",
  "#힐링산책", "#인생샷", "#전통공예", "#로컬시장", "#데이트코스"
];

const IMAGES = {
  hanok: "https://images.unsplash.com/photo-1548115184-bc6544d06a58?auto=format&fit=crop&w=1000&q=80",
  palace: "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1000&q=80",
  busan: "https://images.unsplash.com/photo-1590603740183-980e7f6920eb?auto=format&fit=crop&w=1000&q=80",
  jeju: "https://images.unsplash.com/photo-1579169825453-8d4b4653cc2c?auto=format&fit=crop&w=1000&q=80",
  market: "https://images.unsplash.com/photo-1583224964978-2257b960c3d3?auto=format&fit=crop&w=1000&q=80",
  festival: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80"
};

const FEATURED_COURSES = [
  {
    id: "dest-1",
    category: "destination",
    title: "서울의 시간 여행: 북촌에서 인사동까지",
    subtitle: "한옥의 고즈넉함과 서울의 감성을 잇는 하루",
    region: "서울",
    subInfo: "기점: 북촌한옥마을 · 도보 중심",
    duration: "10:00 ~ 18:30 (약 8시간 30분)",
    target: "친구 여행, 연인 데이트, 외국인 관광객",
    eventDate: "2026-12-05",
    views: 9850,
    createdAt: 300,
    image: IMAGES.hanok,
    tags: ["#문화", "#감성카페", "#전통공예", "#맛", "#데이트코스", "#인생샷"],
    description: "전통 한옥의 아름다움, 감성 카페, 한국적인 기념품, 서울의 대표적인 먹거리를 한 번에 경험할 수 있는 도보 중심 여행 코스입니다.",
    spots: [
      {
        order: 1, time: "10:00", stay: "60~80분", name: "북촌한옥마을",
        category: "관광지", lat: 37.5826, lng: 126.9830,
        desc: "서울의 전통 한옥이 밀집한 대표적인 관광 명소. 골목 사이로 이어지는 기와지붕과 한옥 건축물을 감상하며 여행을 시작합니다.",
        nextMove: "도보 약 10분 (650m)"
      },
      {
        order: 2, time: "11:15", stay: "45분~1시간", name: "카페 어니언 안국",
        category: "카페", lat: 37.5779, lng: 126.9866,
        desc: "한옥을 현대적으로 재해석한 유명 베이커리 카페. 시그니처 판도로와 커피를 즐기며 감성적인 공간을 경험합니다.",
        nextMove: "도보 약 6분 (400m)"
      },
      {
        order: 3, time: "12:30", stay: "약 50분", name: "유소바 안국역점",
        category: "음식점", lat: 37.5762, lng: 126.9852,
        desc: "북촌과 창덕궁 인근에 위치한 소바 전문점. 산책 중 부담스럽지 않게 메밀면 중심의 깔끔한 한 끼를 즐깁니다.",
        nextMove: "도보 약 8분 (550m)"
      },
      {
        order: 4, time: "13:30", stay: "약 60분", name: "인사동 쌈지길",
        category: "관광지", lat: 37.5742, lng: 126.9849,
        desc: "인사동을 대표하는 복합 문화 공간. 나선형으로 이어지는 건물 안에서 공예품, 액세서리, 디자인 소품을 구경합니다.",
        nextMove: "건물 내 이동 (약 1분)"
      },
      {
        order: 5, time: "14:30", stay: "약 30분", name: "쌈지길 도담",
        category: "기념품점", lat: 37.5743, lng: 126.9850,
        desc: "핸드메이드 도자기 컵과 접시 등 실용적인 공예품을 구매할 수 있는 매장입니다.",
        nextMove: "도보 약 4분 (280m)"
      },
      {
        order: 6, time: "15:00", stay: "30~40분", name: "서울공예사",
        category: "기념품점", lat: 37.5728, lng: 126.9861,
        desc: "한국적인 디자인의 기념품과 전통 공예 소품, 책갈피, 전통 문양 생활용품을 둘러봅니다.",
        nextMove: "도보 약 3분 (200m)"
      },
      {
        order: 7, time: "16:00", stay: "약 40분", name: "인사동 전통 찻집",
        category: "카페", lat: 37.5734, lng: 126.9855,
        desc: "쌍화차, 오미자차, 한과 등 한국적인 전통차와 다과를 즐기며 여유로운 시간을 보냅니다.",
        nextMove: "도보 약 5분 (320m)"
      },
      {
        order: 8, time: "17:00", stay: "1시간~1시간 30분", name: "인사동 한식 음식점",
        category: "음식점", lat: 37.5721, lng: 126.9858,
        desc: "불고기, 비빔밥, 한정식 등 한국 전통 음식을 먹으며 하루를 마무리합니다.",
        nextMove: "일정 종료"
      }
    ]
  },
  {
    id: "fest-1",
    category: "festival",
    title: "궁중문화축전과 대학로 공연예술의 하루",
    subtitle: "고궁의 밤과 연극의 열기를 잇는 문화 예술 코스",
    region: "서울",
    subInfo: "기간: 2026.12.05 ~ 2026.12.20",
    duration: "13:00 ~ 21:00",
    target: "문화 애호가, 커플, 가족 나들이",
    eventDate: "2026-12-05",
    views: 9420,
    createdAt: 299,
    image: IMAGES.palace,
    tags: ["#축제", "#공연/행사", "#문화", "#야경명소", "#가족과함께"],
    description: "고궁 야간 개장과 전통 궁중 공연을 관람한 뒤 인근 대학로 소극장 연극과 미식을 함께 즐기는 축제·공연 중심 코스입니다.",
    spots: [
      { order: 1, time: "13:30", stay: "90분", name: "창경궁 궁중문화축전 행사장", category: "관광지", lat: 37.5788, lng: 126.9949, desc: "고궁 전각을 배경으로 펼쳐지는 전통 의례 및 체험 프로그램 관람", nextMove: "도보 약 12분 (850m)" },
      { order: 2, time: "15:30", stay: "60분", name: "혜화동 로터리 감성 카페", category: "카페", lat: 37.5838, lng: 127.0019, desc: "공연 관람 전 휴식을 취하는 대학로 골목 카페", nextMove: "도보 약 5분 (350m)" },
      { order: 3, time: "17:30", stay: "100분", name: "대학로 마로니에 소극장", category: "관광지", lat: 37.5804, lng: 127.0028, desc: "한국 공연예술의 중심지에서 즐기는 라이브 연극 관람", nextMove: "도보 약 4분 (250m)" },
      { order: 4, time: "19:30", stay: "70분", name: "대학로 로컬 맛집 거리", category: "음식점", lat: 37.5821, lng: 127.0012, desc: "공연의 여운을 나누며 즐기는 저녁 식사", nextMove: "일정 종료" }
    ]
  },
  {
    id: "theme-1",
    category: "theme",
    title: "미식·로컬 다이닝: 광장시장에서 을지로 노포까지",
    subtitle: "서울의 살아있는 맛과 레트로 감성을 걷는 미식 테마",
    region: "서울",
    subInfo: "테마: 미식·로컬시장·레트로",
    duration: "11:30 ~ 20:00",
    target: "미식가, 친구 여행, 직장인 투어",
    eventDate: "2026-12-12",
    views: 9110,
    createdAt: 298,
    image: IMAGES.market,
    tags: ["#맛", "#로컬시장", "#문화", "#인생샷", "#데이트코스"],
    description: "전통시장의 활기찬 길거리 음식부터 청계천 산책, 을지로 골목의 감각적인 카페와 노포까지 이어지는 미식 테마 코스입니다.",
    spots: [
      { order: 1, time: "11:30", stay: "80분", name: "광장시장 먹거리 골목", category: "음식점", lat: 37.5700, lng: 126.9996, desc: "빈대떡, 마약김밥, 육회 등 대표 시장 미식 탐방", nextMove: "도보 약 10분 (700m)" },
      { order: 2, time: "13:30", stay: "50분", name: "세운상가 & 을지로 공구거리", category: "관광지", lat: 37.5685, lng: 126.9958, desc: "도심 속 레트로 건축과 옥상 전망 감상", nextMove: "도보 약 5분 (320m)" },
      { order: 3, time: "14:40", stay: "60분", name: "을지로3가 히든 로스터리 카페", category: "카페", lat: 37.5663, lng: 126.9918, desc: "간판 없는 골목 2층의 빈티지 감성 카페", nextMove: "도보 약 6분 (400m)" },
      { order: 4, time: "17:30", stay: "90분", name: "을지로 노포 골목 식당", category: "음식점", lat: 37.5669, lng: 126.9905, desc: "오랜 역사를 지닌 을지로 대표 노포에서 저녁 식사", nextMove: "일정 종료" }
    ]
  },
  {
    id: "fest-2",
    category: "festival",
    title: "부산 해운대 빛축제 & 동백섬 야경 산책",
    subtitle: "겨울 바다를 수놓는 화려한 일루미네이션 축제",
    region: "부산",
    subInfo: "기간: 2026.12.05 ~ 2027.01.31",
    duration: "15:00 ~ 21:00",
    target: "연인 데이트, 가족 여행",
    eventDate: "2026-12-05",
    views: 8890,
    createdAt: 297,
    image: IMAGES.busan,
    tags: ["#축제", "#야경명소", "#가족과함께", "#아이와함께", "#인생샷"],
    description: "해운대 백사장과 구남로 일대를 밝히는 빛축제 조형물을 감상하고 동백섬 누리마루 야경까지 즐기는 부산 겨울 대표 축제 코스입니다.",
    spots: [
      { order: 1, time: "15:00", stay: "70분", name: "동백섬 & 누리마루 APEC하우스", category: "관광지", lat: 35.1520, lng: 129.1528, desc: "해안 산책로를 따라 걷는 바다 전망 명소", nextMove: "도보 약 15분 (1.0km)" },
      { order: 2, time: "16:40", stay: "60분", name: "해리단길 감성 디저트 카페", category: "카페", lat: 35.1642, lng: 129.1585, desc: "옛 철길 인근 아기자기한 카페 거리 휴식", nextMove: "도보 약 10분 (750m)" },
      { order: 3, time: "18:30", stay: "90분", name: "해운대 빛축제 메인 광장", category: "관광지", lat: 35.1587, lng: 129.1604, desc: "파도 미디어아트와 빛 터널 포토존 관람", nextMove: "도보 약 5분 (350m)" },
      { order: 4, time: "20:00", stay: "60분", name: "해운대 전통시장 해물탕", category: "음식점", lat: 35.1613, lng: 129.1619, desc: "따뜻한 부산 해산물 요리로 마무리", nextMove: "일정 종료" }
    ]
  },
  {
    id: "theme-2",
    category: "theme",
    title: "제주 오름 트레킹 & 성산일출봉 힐링 웰니스",
    subtitle: "푸른 초원과 현무암 돌담길을 걷는 자연 힐링 코스",
    region: "제주",
    subInfo: "테마: 힐링·웰니스·자연",
    duration: "09:30 ~ 17:30",
    target: "힐링 여행자, 가족, 트레킹 입문자",
    eventDate: "2026-12-19",
    views: 8740,
    createdAt: 296,
    image: IMAGES.jeju,
    tags: ["#힐링산책", "#가족과함께", "#아이와함께", "#인생샷", "#맛"],
    description: "완만한 능선의 오름 산책과 성산 해안 절경, 제주 로컬 향토음식을 한 번에 즐기는 자연 중심 힐링 코스입니다.",
    spots: [
      { order: 1, time: "09:30", stay: "80분", name: "성산일출봉 해안 둘레길", category: "관광지", lat: 33.4581, lng: 126.9425, desc: "유네스코 세계자연유산의 웅장한 분화구와 해안 경관 감상", nextMove: "차량 약 12분 (6.5km)" },
      { order: 2, time: "11:30", stay: "60분", name: "성산 포구 갈치조림 전문점", category: "음식점", lat: 33.4650, lng: 126.9320, desc: "신선한 제주 은갈치 요리로 즐기는 점심 식사", nextMove: "차량 약 15분 (9.2km)" },
      { order: 3, time: "13:30", stay: "70분", name: "용눈이오름 억새 능선길", category: "관광지", lat: 33.4598, lng: 126.8325, desc: "부드러운 곡선의 오름 능선을 따라 걷는 웰니스 트레킹", nextMove: "차량 약 10분 (5.4km)" },
      { order: 4, time: "15:20", stay: "60분", name: "구좌 당근케이크 오션뷰 카페", category: "카페", lat: 33.5240, lng: 126.8590, desc: "에메랄드빛 바다를 바라보며 즐기는 제주 특산 디저트", nextMove: "일정 종료" }
    ]
  }
];

function buildAllCourses() {
  const all = [...FEATURED_COURSES];
  const sampleTemplates = [
    { region: "경기", lat: 37.2871, lng: 127.0119, title: "수원 화성 성곽길과 행리단길 감성 산책", sub: "역사·야경·카페", img: IMAGES.hanok, tags: ["#역사탐방", "#감성카페", "#데이트코스", "#야경명소"] },
    { region: "강원", lat: 37.7915, lng: 128.9087, title: "강릉 경포호수 & 안목해변 커피거리 투어", sub: "바다·커피·힐링", img: IMAGES.busan, tags: ["#힐링산책", "#감성카페", "#가족과함께", "#맛"] },
    { region: "경북", lat: 35.8347, lng: 129.2190, title: "경주 황리단길 한옥 스테이와 대릉원 야경", sub: "신라역사·전통·인생샷", img: IMAGES.palace, tags: ["#역사탐방", "#문화", "#인생샷", "#데이트코스"] },
    { region: "전북", lat: 35.8147, lng: 127.1526, title: "전주 한옥마을 공예 체험과 남부시장 야시장", sub: "전통문화·미식", img: IMAGES.market, tags: ["#문화", "#전통공예", "#맛", "#로컬시장", "#아이와함께"] },
    { region: "인천", lat: 37.4758, lng: 126.6180, title: "인천 개항장 근대역사거리 & 차이나타운 미식", sub: "근대문화·전시·미식", img: IMAGES.festival, tags: ["#전시회", "#문화", "#맛", "#가족과함께"] },
    { region: "대전", lat: 36.3665, lng: 127.3881, title: "대전 한밭수목원 예술의전당 & 성심당 빵지순례", sub: "공연·전시·베이커리", img: IMAGES.market, tags: ["#공연/행사", "#전시회", "#맛", "#아이와함께"] },
    { region: "전남", lat: 34.9284, lng: 127.4988, title: "순천만 국가정원 생태 습지와 낙안읍성 민속마을", sub: "자연·가족체험", img: IMAGES.jeju, tags: ["#가족과함께", "#아이와함께", "#힐링산책", "#문화"] },
    { region: "경남", lat: 34.8458, lng: 128.4253, title: "통영 동피랑 벽화마을과 중앙활어시장 해산물 코스", sub: "항구감성·미식", img: IMAGES.busan, tags: ["#인생샷", "#맛", "#로컬시장", "#데이트코스"] },
    { region: "충남", lat: 36.4631, lng: 127.1267, title: "공주 공산성 백제문화제 & 제민천 책방 투어", sub: "백제축제·독립서점", img: IMAGES.palace, tags: ["#축제", "#역사탐방", "#문화", "#가족과함께"] },
    { region: "대구", lat: 35.8601, lng: 128.6066, title: "대구 근대골목 김광석다시그리기길 & 서문시장 야시장", sub: "음악·공연·야시장", img: IMAGES.festival, tags: ["#공연/행사", "#맛", "#로컬시장", "#데이트코스"] },
    { region: "울산", lat: 35.5469, lng: 129.2981, title: "울산 태화강 국가정원 십리대숲 & 대왕암 해안길", sub: "대숲산책·바다", img: IMAGES.jeju, tags: ["#힐링산책", "#가족과함께", "#인생샷"] },
    { region: "충북", lat: 36.9734, lng: 128.3489, title: "단양 만천하스카이워크 & 구경시장 마늘 먹거리", sub: "액티비티·로컬시장", img: IMAGES.market, tags: ["#가족과함께", "#아이와함께", "#맛", "#로컬시장"] },
    { region: "광주", lat: 35.1466, lng: 126.9203, title: "국립아시아문화전당 전시 투어 & 양림동 펭귄마을", sub: "현대예술·전시", img: IMAGES.festival, tags: ["#전시회", "#문화", "#감성카페", "#인생샷"] },
    { region: "세종", lat: 36.4981, lng: 127.2711, title: "세종 호수공원 수상무대 공연 & 국립세종수목원", sub: "수목원·야외공연", img: IMAGES.jeju, tags: ["#공연/행사", "#가족과함께", "#아이와함께", "#힐링산책"] }
  ];

  const categories = ["destination", "theme", "festival"];
  const eventDays = ["2026-12-05", "2026-12-06", "2026-12-12", "2026-12-13", "2026-12-19", "2026-12-20", "2026-12-24", "2026-12-25", "2026-12-31"];

  categories.forEach((cat) => {
    let currentCount = all.filter((item) => item.category === cat).length;
    let idx = 0;
    while (currentCount < 100) {
      const tpl = sampleTemplates[idx % sampleTemplates.length];
      const num = currentCount + 1;
      const assignedDate = eventDays[(idx + num) % eventDays.length];
      const catLabel = cat === "destination" ? "핫플레이스 코스" : cat === "theme" ? "테마 큐레이션" : "시즌 축제·공연 코스";
      const subText =
        cat === "festival"
          ? `기간: ${assignedDate} ~ 2026-12-31`
          : cat === "theme"
          ? `테마: ${tpl.sub}`
          : `주요 스팟: ${tpl.region} 대표 명소 4곳`;

      all.push({
        id: `${cat}-${num}`,
        category: cat,
        title: `[${tpl.region}] ${tpl.title} #${num}`,
        subtitle: `${catLabel} · ${tpl.sub}`,
        region: tpl.region,
        subInfo: subText,
        duration: "10:30 ~ 18:00",
        target: "가족, 연인, 친구 여행",
        eventDate: assignedDate,
        views: Math.floor(1500 + ((num * 137) % 7200)),
        createdAt: 295 - num,
        image: tpl.img,
        tags: [...tpl.tags, cat === "festival" ? "#축제" : "#문화"],
        description: `${tpl.region} 지역의 대표 명소와 로컬 미식, 휴식 공간을 균형 있게 연결한 ${catLabel}입니다.`,
        spots: [
          { order: 1, time: "10:30", stay: "70분", name: `${tpl.region} 대표 랜드마크 광장`, category: "관광지", lat: tpl.lat, lng: tpl.lng, desc: "지역을 대표하는 상징적인 문화·관광 명소 탐방", nextMove: "도보 약 10분 (650m)" },
          { order: 2, time: "12:00", stay: "60분", name: `${tpl.region} 로컬 향토 음식점`, category: "음식점", lat: tpl.lat + 0.0025, lng: tpl.lng + 0.002, desc: "현지인들이 추천하는 대표 특선 메뉴 점심 식사", nextMove: "도보 약 8분 (500m)" },
          { order: 3, time: "13:30", stay: "60분", name: `${tpl.region} 감성 로스터리 카페`, category: "카페", lat: tpl.lat + 0.0045, lng: tpl.lng + 0.0038, desc: "지역 특색이 담긴 디저트와 스페셜티 커피 휴식", nextMove: "도보 약 7분 (450m)" },
          { order: 4, time: "15:00", stay: "90분", name: `${tpl.region} 문화예술 거리 & 기념품점`, category: "기념품점", lat: tpl.lat + 0.0065, lng: tpl.lng + 0.0055, desc: "전시·공연 관람 및 수공예 로컬 기념품 쇼핑", nextMove: "일정 종료" }
        ]
      });
      currentCount++;
      idx++;
    }
  });

  return all;
}

const ALL_COURSES = buildAllCourses();

const TRAVEL_NEWS = [
  { source: "한국관광공사", title: "2026 겨울철 가볼 만한 전국 야간 빛축제 15선 발표", date: "2026.12.04", url: "https://korean.visitkorea.or.kr" },
  { source: "문화체육관광부", title: "고궁·왕릉 연말 특별 야간 개장 및 궁중문화 프로그램 운영", date: "2026.12.03", url: "https://www.mcst.go.kr" },
  { source: "서울관광재단", title: "북촌·인사동 도보 해설 투어 동절기 주말 코스 확대", date: "2026.12.02", url: "https://www.visitseoul.net" },
  { source: "부산관광공사", title: "해운대·광안리 겨울 바다 일루미네이션 페스티벌 개막 안내", date: "2026.12.01", url: "https://bto.or.kr" },
  { source: "제주관광공사", title: "겨울 한라산·오름 트레킹 안전 수칙 및 웰니스 명소 추천", date: "2026.11.30", url: "https://ijto.or.kr" },
  { source: "강원관광재단", title: "강릉·속초 겨울 기차여행 패스 및 커피거리 할인 제휴", date: "2026.11.29", url: "https://gwto.or.kr" },
  { source: "경북문화관광공사", title: "경주 황리단길·동궁과 월지 연말 미디어파사드 특별 상영", date: "2026.11.28", url: "https://gtc.co.kr" },
  { source: "전북문화관광재단", title: "전주 한옥마을 전통 공예 체험 주간 및 야시장 운영 일정", date: "2026.11.27", url: "https://www.jbct.or.kr" },
  { source: "인천관광공사", title: "개항장 근대역사문화타운 스탬프 투어 기념품 증정 이벤트", date: "2026.11.26", url: "https://ito.or.kr" },
  { source: "국립중앙박물관", title: "겨울방학 맞이 가족·어린이 특별 기획전시 사전 예약 오픈", date: "2026.11.25", url: "https://www.museum.go.kr" }
];

const MAIN_EVENTS = [
  { courseId: "fest-1", title: "2026 겨울 궁중문화축전 특별 야간 관람", period: "2026.12.05 ~ 2026.12.20", image: IMAGES.palace },
  { courseId: "fest-2", title: "제13회 해운대 빛축제 일루미네이션", period: "2026.12.05 ~ 2027.01.31", image: IMAGES.busan },
  { courseId: "dest-1", title: "북촌 한옥 골목 & 인사동 공예 주간", period: "2026.12.01 ~ 2026.12.31", image: IMAGES.hanok },
  { courseId: "theme-1", title: "광장시장·을지로 겨울 로컬 미식 페스타", period: "2026.12.12 ~ 2026.12.28", image: IMAGES.market },
  { courseId: "theme-2", title: "제주 성산·용눈이오름 겨울 웰니스 워크", period: "2026.12.19 ~ 2027.01.15", image: IMAGES.jeju }
];

const state = {
  seasonIndex: 0,
  newsIndex: 0,
  eventIndex: 0,
  calYear: 2026,
  calMonth: 11,
  activeCategory: "festival",
  selectedRegion: "전체",
  selectedTags: [],
  selectedDate: null,
  sortBy: "latest",
  currentPage: 1,
  itemsPerPage: 5
};

/* ==================== 초기화 ==================== */
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initSeasonSlider();
  renderCalendar();
  initNewsSlider();
  initEventSlider();
  initTagSidebar();
  initListControls();
  initModalControls();
});

/* ==================== 상단 네비게이션 ==================== */
function initNavigation() {
  document.getElementById("logoBtn").addEventListener("click", () => {
    switchToMainView();
  });

  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.category;
      openCategoryList({ category: cat, resetFilters: true });
    });
  });

  document.getElementById("backHomeBtn").addEventListener("click", switchToMainView);
}

function switchToMainView() {
  document.querySelectorAll(".nav-tab").forEach((b) => b.classList.remove("active"));
  document.getElementById("listView").classList.remove("active");
  document.getElementById("mainView").classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openCategoryList({ category, dateFilter = null, resetFilters = false }) {
  state.activeCategory = category;
  state.currentPage = 1;

  if (resetFilters) {
    state.selectedRegion = "전체";
    state.selectedTags = [];
    state.selectedDate = null;
  }
  if (dateFilter) {
    state.selectedDate = dateFilter;
  }

  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === category);
  });

  const titleMap = {
    destination: "여행지",
    theme: "테마",
    festival: "축제/공연/행사"
  };
  document.getElementById("listCategoryTitle").textContent = titleMap[category];

  document.getElementById("mainView").classList.remove("active");
  document.getElementById("listView").classList.add("active");

  syncTagButtonsUI();
  renderCourseList();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==================== 메인 1: 시즌 추천 5개 캐러셀 ==================== */
function initSeasonSlider() {
  const seasonCourses = FEATURED_COURSES.slice(0, 5);
  const contentEl = document.getElementById("seasonContent");
  const dotsEl = document.getElementById("seasonDots");

  function renderSeasonSlide() {
    const item = seasonCourses[state.seasonIndex];
    const spotSummary = item.spots.map((s) => s.name).join(" → ");

    contentEl.innerHTML = `
      <img src="${item.image}" alt="${item.title}" class="season-slide-bg" />
      <div class="season-overlay">
        <h2 class="season-course-title">${item.title}</h2>
        <p class="season-course-route">코스: ${spotSummary}</p>
        <button type="button" class="btn-detail-white" id="seasonDetailBtn">자세히 보기</button>
      </div>
    `;

    document.getElementById("seasonDetailBtn").addEventListener("click", () => {
      openCourseDetailModal(item);
    });

    dotsEl.innerHTML = seasonCourses
      .map((_, i) => `<span class="season-dot ${i === state.seasonIndex ? "active" : ""}" data-idx="${i}"></span>`)
      .join("");

    dotsEl.querySelectorAll(".season-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        state.seasonIndex = Number(dot.dataset.idx);
        renderSeasonSlide();
      });
    });
  }

  document.getElementById("seasonPrev").addEventListener("click", () => {
    state.seasonIndex = (state.seasonIndex - 1 + seasonCourses.length) % seasonCourses.length;
    renderSeasonSlide();
  });

  document.getElementById("seasonNext").addEventListener("click", () => {
    state.seasonIndex = (state.seasonIndex + 1) % seasonCourses.length;
    renderSeasonSlide();
  });

  renderSeasonSlide();
}

/* ==================== 메인 2: 달력 ==================== */
function renderCalendar() {
  const datesContainer = document.getElementById("calendarDates");
  const monthLabel = document.getElementById("calendarMonthLabel");
  const year = state.calYear;
  const month = state.calMonth;

  monthLabel.textContent = `${year}년 ${month + 1}월`;

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  const festivalCourses = ALL_COURSES.filter((c) => c.category === "festival");
  const countByDate = {};
  festivalCourses.forEach((c) => {
    countByDate[c.eventDate] = (countByDate[c.eventDate] || 0) + 1;
  });

  let html = "";
  for (let i = 0; i < firstDay; i++) {
    html += `<div class="cal-cell empty"></div>`;
  }

  for (let d = 1; d <= lastDate; d++) {
    const mm = String(month + 1).padStart(2, "0");
    const dd = String(d).padStart(2, "0");
    const fullDate = `${year}-${mm}-${dd}`;
    const count = countByDate[fullDate] || 0;

    html += `
      <div class="cal-cell" data-date="${fullDate}" title="${fullDate} 행사 ${count}건">
        <span class="cal-date-num">${d}</span>
        ${count > 0 ? `<span class="cal-event-count">${count}건</span>` : ""}
      </div>
    `;
  }

  datesContainer.innerHTML = html;

  datesContainer.querySelectorAll(".cal-cell:not(.empty)").forEach((cell) => {
    cell.addEventListener("click", () => {
      const clickedDate = cell.dataset.date;
      openCategoryList({
        category: "festival",
        dateFilter: clickedDate,
        resetFilters: true
      });
    });
  });

  document.getElementById("prevMonthBtn").onclick = () => {
    state.calMonth--;
    if (state.calMonth < 0) {
      state.calMonth = 11;
      state.calYear--;
    }
    renderCalendar();
  };

  document.getElementById("nextMonthBtn").onclick = () => {
    state.calMonth++;
    if (state.calMonth > 11) {
      state.calMonth = 0;
      state.calYear++;
    }
    renderCalendar();
  };
}

/* ==================== 메인 3: 여행소식 10개 슬라이더 ==================== */
function initNewsSlider() {
  function renderNews() {
    const item = TRAVEL_NEWS[state.newsIndex];
    const card = document.getElementById("newsCard");
    card.href = item.url;
    document.getElementById("newsSource").textContent = item.source;
    document.getElementById("newsTitle").textContent = item.title;
    document.getElementById("newsDate").textContent = item.date;
    document.getElementById("newsIndicator").textContent = `${state.newsIndex + 1} / ${TRAVEL_NEWS.length}`;
  }

  document.getElementById("newsPrev").addEventListener("click", () => {
    state.newsIndex = (state.newsIndex - 1 + TRAVEL_NEWS.length) % TRAVEL_NEWS.length;
    renderNews();
  });

  document.getElementById("newsNext").addEventListener("click", () => {
    state.newsIndex = (state.newsIndex + 1) % TRAVEL_NEWS.length;
    renderNews();
  });

  renderNews();
}

/* ==================== 메인 4: 이벤트 슬라이더 ==================== */
function initEventSlider() {
  const cardEl = document.getElementById("eventCard");
  const indicatorEl = document.getElementById("eventIndicator");

  function renderEvent() {
    const ev = MAIN_EVENTS[state.eventIndex];
    indicatorEl.textContent = `${state.eventIndex + 1} / ${MAIN_EVENTS.length}`;
    cardEl.innerHTML = `
      <img src="${ev.image}" alt="${ev.title}" />
      <div class="event-card-info">
        <div class="event-card-title">${ev.title}</div>
        <div class="event-card-date">일정: ${ev.period}</div>
      </div>
    `;
  }

  cardEl.addEventListener("click", () => {
    const ev = MAIN_EVENTS[state.eventIndex];
    const targetCourse = ALL_COURSES.find((c) => c.id === ev.courseId);
    openCategoryList({
      category: targetCourse ? targetCourse.category : "festival",
      resetFilters: true
    });
    if (targetCourse) {
      openCourseDetailModal(targetCourse);
    }
  });

  document.getElementById("eventPrev").addEventListener("click", () => {
    state.eventIndex = (state.eventIndex - 1 + MAIN_EVENTS.length) % MAIN_EVENTS.length;
    renderEvent();
  });

  document.getElementById("eventNext").addEventListener("click", () => {
    state.eventIndex = (state.eventIndex + 1) % MAIN_EVENTS.length;
    renderEvent();
  });

  renderEvent();
}

/* ==================== 목록 화면: 해시태그 필터 & 정렬 & 페이지네이션 ==================== */
function initTagSidebar() {
  const regionCloud = document.getElementById("regionTagCloud");
  const keywordCloud = document.getElementById("keywordTagCloud");

  regionCloud.innerHTML = REGIONS.map(
    (r) => `<button type="button" class="filter-tag-btn region-tag" data-region="${r}">#${r}</button>`
  ).join("");

  keywordCloud.innerHTML = KEYWORD_TAGS.map(
    (t) => `<button type="button" class="filter-tag-btn kw-tag" data-tag="${t}">${t}</button>`
  ).join("");

  regionCloud.querySelectorAll(".region-tag").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedRegion = btn.dataset.region;
      state.currentPage = 1;
      syncTagButtonsUI();
      renderCourseList();
    });
  });

  keywordCloud.querySelectorAll(".kw-tag").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tag = btn.dataset.tag;
      if (state.selectedTags.includes(tag)) {
        state.selectedTags = state.selectedTags.filter((t) => t !== tag);
      } else {
        state.selectedTags.push(tag);
      }
      state.currentPage = 1;
      syncTagButtonsUI();
      renderCourseList();
    });
  });
}

function syncTagButtonsUI() {
  document.querySelectorAll(".region-tag").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.region === state.selectedRegion);
  });
  document.querySelectorAll(".kw-tag").forEach((btn) => {
    btn.classList.toggle("active", state.selectedTags.includes(btn.dataset.tag));
  });
}

function initListControls() {
  document.querySelectorAll(".sort-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sort-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.sortBy = btn.dataset.sort;
      state.currentPage = 1;
      renderCourseList();
    });
  });
}

function getFilteredCourses() {
  let list = ALL_COURSES.filter((c) => c.category === state.activeCategory);

  if (state.selectedDate) {
    list = list.filter((c) => c.eventDate === state.selectedDate);
  }
  if (state.selectedRegion !== "전체") {
    list = list.filter((c) => c.region === state.selectedRegion);
  }
  if (state.selectedTags.length > 0) {
    list = list.filter((c) => state.selectedTags.every((t) => c.tags.includes(t)));
  }

  if (state.sortBy === "popular") {
    list.sort((a, b) => b.views - a.views);
  } else {
    list.sort((a, b) => b.createdAt - a.createdAt);
  }

  return list;
}

function renderCourseList() {
  const filtered = getFilteredCourses();
  const total = filtered.length;
  document.getElementById("totalCourseCount").textContent = total;

  const badgeEl = document.getElementById("activeFilterBadge");
  if (state.selectedDate) {
    badgeEl.classList.remove("hidden");
    badgeEl.innerHTML = `선택 날짜: ${state.selectedDate} <button type="button" id="clearDateFilterBtn" style="background:none;border:none;color:#fff;cursor:pointer;font-weight:700;">✕</button>`;
    document.getElementById("clearDateFilterBtn").onclick = () => {
      state.selectedDate = null;
      renderCourseList();
    };
  } else {
    badgeEl.classList.add("hidden");
  }

  const totalPages = Math.max(1, Math.ceil(total / state.itemsPerPage));
  if (state.currentPage > totalPages) state.currentPage = totalPages;

  const startIdx = (state.currentPage - 1) * state.itemsPerPage;
  const pageItems = filtered.slice(startIdx, startIdx + state.itemsPerPage);

  const container = document.getElementById("courseListContainer");
  if (pageItems.length === 0) {
    container.innerHTML = `<div class="card-panel" style="text-align:center;padding:40px;">선택하신 조건에 해당하는 여행 코스가 없습니다.</div>`;
  } else {
    container.innerHTML = pageItems
      .map(
        (course) => `
        <article class="course-row-card" data-id="${course.id}">
          <img src="${course.image}" alt="${course.title}" class="course-thumb" />
          <div class="course-info-main">
            <span class="course-region-pill">#${course.region}</span>
            <h3 class="course-row-title">${course.title}</h3>
            <p class="course-row-sub">${course.subInfo}</p>
          </div>
          <div class="course-row-tags">
            ${course.tags.map((tag) => `<span class="mini-tag">${tag}</span>`).join("")}
          </div>
        </article>
      `
      )
      .join("");

    container.querySelectorAll(".course-row-card").forEach((card) => {
      card.addEventListener("click", () => {
        const selected = ALL_COURSES.find((c) => c.id === card.dataset.id);
        if (selected) openCourseDetailModal(selected);
      });
    });
  }

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  const pagEl = document.getElementById("pagination");
  const current = state.currentPage;
  const blockSize = 5;
  const blockStart = Math.floor((current - 1) / blockSize) * blockSize + 1;
  const blockEnd = Math.min(totalPages, blockStart + blockSize - 1);

  let html = "";
  for (let p = blockStart; p <= blockEnd; p++) {
    html += `<button type="button" class="page-btn ${p === current ? "active" : ""}" data-page="${p}">${p}</button>`;
  }

  html += `<button type="button" class="page-btn" data-page="${Math.min(totalPages, current + 1)}" ${current >= totalPages ? "disabled" : ""}>&gt;</button>`;
  html += `<button type="button" class="page-btn" data-page="${totalPages}" ${current >= totalPages ? "disabled" : ""}>&gt;&gt;</button>`;

  pagEl.innerHTML = html;
  pagEl.querySelectorAll(".page-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetPage = Number(btn.dataset.page);
      if (targetPage && targetPage !== state.currentPage) {
        state.currentPage = targetPage;
        renderCourseList();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });
}

/* ==================== 상세 페이지 모달 & 무키(No-API-Key) 경로 연동 ==================== */
function initModalControls() {
  const modal = document.getElementById("detailModal");
  document.getElementById("closeModalBtn").addEventListener("click", () => {
    modal.classList.add("hidden");
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });
}

function buildFullRouteUrl(spots) {
  if (!spots || spots.length === 0) return "https://www.google.com/maps";
  if (spots.length === 1) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(spots[0].name)}`;
  }

  const origin = encodeURIComponent(spots[0].name);
  const destination = encodeURIComponent(spots[spots.length - 1].name);
  const waypoints = spots
    .slice(1, -1)
    .map((s) => encodeURIComponent(s.name))
    .join("|");

  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}${
    waypoints ? `&waypoints=${waypoints}` : ""
  }&travelmode=walking`;
}

function buildEmbedMapUrl(lat, lng, zoom = 15) {
  return `https://www.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed`;
}

function openCourseDetailModal(course) {
  const modal = document.getElementById("detailModal");
  const content = document.getElementById("detailContent");

  const routeNames = course.spots.map((s) => `${s.order}. ${s.name}`).join(" → ");
  const fullRouteUrl = buildFullRouteUrl(course.spots);

  content.innerHTML = `
    <div class="detail-header">
      <div class="detail-subtitle">${course.subtitle}</div>
      <h2 id="detailTitle" class="detail-title">${course.title}</h2>
      <p>${course.description}</p>
    </div>

    <div class="detail-meta-grid">
      <div><strong>여행 지역:</strong> ${course.region}</div>
      <div><strong>추천 대상:</strong> ${course.target}</div>
      <div><strong>추천 소요 시간:</strong> ${course.duration}</div>
      <div><strong>세부 정보:</strong> ${course.subInfo}</div>
    </div>

    <!-- 전체 여행 동선 지도 & 경유지 길찾기 영역 -->
    <div class="map-section">
      <div class="map-header-bar">
        <h3 style="color:var(--primary-green);margin:0;">여행 동선 지도 &amp; 전체 경로</h3>
        <div class="map-action-group">
          <button type="button" class="btn-route-secondary" id="resetRouteZoomBtn">출발지로 돌아가기</button>
          <a href="${fullRouteUrl}" target="_blank" rel="noopener noreferrer" class="btn-route-primary">
            Google Maps 전체 경로 열기 ↗
          </a>
        </div>
      </div>

      <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:10px;">전체 동선: ${routeNames}</p>
      <div id="routeMapContainer" class="map-canvas"></div>

      <div class="spot-nav-buttons" id="spotChipContainer">
        ${course.spots
          .map(
            (s, idx) =>
              `<button type="button" class="spot-chip-btn" data-spot-idx="${idx}">${s.order}. ${s.name}</button>`
          )
          .join("")}
      </div>
    </div>

    <!-- 시간대별 여행 일정 -->
    <h3 style="margin-bottom:12px;color:var(--primary-green);">시간대별 여행 일정</h3>
    <div class="timeline-list" id="timelineList">
      ${course.spots
        .map(
          (s, idx) => `
          <div class="timeline-card" id="timeline-spot-${idx}">
            <div class="timeline-top">
              <span class="timeline-time">${s.time} — ${s.name} (${s.category})</span>
              <span style="font-size:0.84rem;color:var(--text-muted);">체류: ${s.stay} | 다음 이동: ${s.nextMove}</span>
            </div>
            <p style="font-size:0.92rem;">${s.desc}</p>
            <div class="timeline-actions">
              <button type="button" class="action-link-btn focus-map-btn" data-spot-idx="${idx}">지도에서 위치 보기</button>
              <a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.name)}&travelmode=walking"
                 target="_blank" rel="noopener noreferrer" class="action-link-btn">이 장소로 길찾기</a>
            </div>
          </div>
        `
        )
        .join("")}
    </div>

    <!-- 최종 코스 요약 테이블 -->
    <h3 style="margin-bottom:10px;color:var(--primary-green);">최종 코스 요약 테이블</h3>
    <table class="summary-table">
      <thead>
        <tr>
          <th>시간</th>
          <th>장소</th>
          <th>카테고리</th>
          <th>체류 시간</th>
        </tr>
      </thead>
      <tbody>
        ${course.spots
          .map(
            (s) => `
            <tr>
              <td>${s.time}</td>
              <td><strong>${s.name}</strong></td>
              <td>${s.category}</td>
              <td>${s.stay}</td>
            </tr>
          `
          )
          .join("")}
      </tbody>
    </table>
  `;

  modal.classList.remove("hidden");
  renderRouteEmbedMap(course, fullRouteUrl);
}

function renderRouteEmbedMap(course, fullRouteUrl) {
  const mapEl = document.getElementById("routeMapContainer");
  const firstSpot = course.spots[0];

  mapEl.innerHTML = `
    <div class="map-fallback-wrapper">
      <iframe
        id="routeMapIframe"
        class="map-fallback-iframe"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        src="${buildEmbedMapUrl(firstSpot.lat, firstSpot.lng, 15)}"
        title="${course.title} 지도">
      </iframe>
      <div class="map-fallback-banner">
        <span>스팟을 선택하면 해당 위치 지도로 이동합니다. 전체 연결 동선은 길찾기 링크로 열립니다.</span>
        <a href="${fullRouteUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--primary-green);font-weight:700;white-space:nowrap;">
          경유지 전체 경로 보기 →
        </a>
      </div>
    </div>
  `;

  const iframe = document.getElementById("routeMapIframe");

  function focusSpot(idx) {
    document.querySelectorAll(".timeline-card").forEach((c) => c.classList.remove("highlighted"));
    document.querySelectorAll(".spot-chip-btn").forEach((b) => b.classList.remove("active"));

    const targetCard = document.getElementById(`timeline-spot-${idx}`);
    const targetChip = document.querySelector(`.spot-chip-btn[data-spot-idx="${idx}"]`);
    if (targetCard) {
      targetCard.classList.add("highlighted");
      targetCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    if (targetChip) {
      targetChip.classList.add("active");
    }

    const spot = course.spots[idx];
    if (spot && iframe) {
      iframe.src = buildEmbedMapUrl(spot.lat, spot.lng, 16);
    }
  }

  document.querySelectorAll(".spot-chip-btn, .focus-map-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      focusSpot(Number(btn.dataset.spotIdx));
    });
  });

  const resetBtn = document.getElementById("resetRouteZoomBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      document.querySelectorAll(".timeline-card").forEach((c) => c.classList.remove("highlighted"));
      document.querySelectorAll(".spot-chip-btn").forEach((b) => b.classList.remove("active"));
      if (firstSpot && iframe) {
        iframe.src = buildEmbedMapUrl(firstSpot.lat, firstSpot.lng, 15);
      }
    });
  }
}