export type SpotKind = "airport" | "museum" | "free" | "meal" | "move";

export interface Spot {
  kind: SpotKind;
  time: string;
  name: string;
  exhibition?: string;
  description?: string;
  options?: string[];
  address?: string;
  imagePath?: string;
  mapsUrl?: string;
  restaurants?: { title: string; items: Restaurant[] }; // 자유식 추천 식당
}

export interface Restaurant {
  name: string;
  location: string;
  description: string;
  tip?: string;
  mapsUrl: string;
}

export interface Day {
  dayNumber: number;
  weekday: string; // "목"
  date: string; // "12월 10일"
  dow: string; // "THU"
  region: string;
  transport: string;
  summary: string[];
  breakfast: string;
  lunch: string;
  dinner: string;
  accommodation: string;
  hotelMapsUrl: string;
  hotelImagePath?: string;
  spots: Spot[];
}

const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const uenoLunch: Spot["restaurants"] = {
  title: "⭐️ 우에노역 근처 점심 식사 추천",
  items: [
    {
      name: "카페 스이렌 (CAFÉ Suiren)",
      location: "국립서양미술관 1층",
      description: "르 코르뷔지에가 설계한 본관 중정을 바라보며 식사하는 유리 온실 레스토랑입니다. 전시 티켓 없이도 입장 가능해 모네 작품 감상의 여운을 즐기며 비프 스튜나 파스타를 먹기 좋습니다.",
      tip: "11시 오픈 직후 방문 추천",
      mapsUrl: maps("CAFÉ すいれん 国立西洋美術館"),
    },
    {
      name: "레스토랑 뮤즈 (RESTAURANT MUSE)",
      location: "도쿄도 미술관 2층",
      description: "전면 유리창으로 공원의 녹음이 펼쳐지는 밝은 공간입니다. 150년 노포 '우에노 세이요켄'이 운영하며, 폭신한 달걀이 올라간 오므라이스와 기획전 콜라보 한정 런치가 인기입니다.",
      mapsUrl: maps("RESTAURANT MUSE 東京都美術館"),
    },
    {
      name: "이치란 아트레 우에노 야마시타구치점",
      location: "JR 우에노역 야마시타구치 옆",
      description: "혼자 미술관을 관람할 때 눈치 보지 않고 빠르게 든든한 한 끼를 해결하기 좋은 1인 좌석 돈코츠 라멘 전문점입니다.",
      tip: "11시 반 이전이나 2시 이후 방문하면 대기를 줄일 수 있어요",
      mapsUrl: maps("一蘭 アトレ上野山下口店"),
    },
    {
      name: "스타벅스 커피 우에노온시공원점",
      location: "우에노 공원 중앙 광장",
      description: "공원 풍경과 어우러지는 목재 건축 콘셉트 스토어입니다. 가벼운 점심 겸 휴식으로 계절 한정 케이크와 샌드위치, 커피를 야외 테라스에서 즐기기 좋습니다.",
      mapsUrl: maps("スターバックス コーヒー 上野恩賜公園店"),
    },
    {
      name: "우에노 세이요켄 본점",
      location: "우에노 공원 시노바즈 연못가",
      description: "1872년 창업해 메이지 시대 문호와 예술가들이 즐겨 찾던 클래식 양식당입니다. 1층 캐주얼 다이닝 '그릴'에서 시그니처 하야시라이스나 비프 스튜를 맛볼 수 있습니다.",
      mapsUrl: maps("上野精養軒 本店"),
    },
    {
      name: "우에노 양식 토야마 (上野洋食 遠山)",
      location: "우에노 공원 입구 '우에노노모리 사쿠라테라스' 2층 (JR 우에노역 시노바즈 출구 앞)",
      description: "프렌치 요리를 익히고 교토 양식 명가에서 경험을 쌓은 셰프가 프렌치 감각을 더한 일본식 양식(요쇼쿠)을 내는 곳입니다. 밥과 잘 어울리는 진한 소스의 함박스테이크가 인기 메뉴입니다.",
      tip: "런치 11:00~15:00 (L.O. 14:00)",
      mapsUrl: maps("上野洋食 遠山 上野の森さくらテラス"),
    },
    {
      name: "니혼바시 스시도코로 니노미야 우에노점 (日本橋 すし処 二ノ宮)",
      location: "UENO3153 빌딩 2층 (JR 우에노역 시노바즈 출구에서 도보 30초)",
      description: "니혼바시에 본점을 둔 스시 전문점의 우에노 지점입니다. 미술관 관람 전후로 우에노역 바로 앞에서 정갈한 스시 런치를 즐기기 좋습니다.",
      tip: "매일 11:00~23:00 영업 · 런치 약 4,000엔",
      mapsUrl: maps("日本橋 すし処 二ノ宮 上野店"),
    },
  ],
};

const NARITA_T1_MAPS = "https://www.google.com/maps/search/?api=1&query=成田国際空港+第1ターミナル";

export const days: Day[] = [
  {
    dayNumber: 1,
    weekday: "목",
    date: "12월 10일",
    dow: "THU",
    region: "나리타 · 우에노 · 롯폰기",
    transport: "📍 12:30 나리타 공항 T1 C1 미팅",
    summary: ["나리타 공항 T1 미팅", "도쿄도 미술관 오르세전", "국립신미술관 루브르전", "폴 보퀴즈"],
    breakfast: "불포함",
    lunch: "불포함",
    dinner: "폴 보퀴즈",
    accommodation: "호텔 메트로폴리탄 이케부쿠로",
    hotelMapsUrl: "https://www.google.com/maps/search/?api=1&query=Hotel+Metropolitan+Tokyo+Ikebukuro",
    hotelImagePath: "/images/metropolitanikebukuro.jpg",
    spots: [
      {
        kind: "airport",
        time: "12:30",
        name: "나리타 공항 제1터미널(T1) C1 미팅",
        description: "📍 12:30 나리타 공항 제1터미널(T1) C1에서 만납니다.\n\n✈️ 항공권은 투어 요금에 포함되어 있지 않습니다. 각자 예약하신 항공편으로 입국 수속을 마치고 12:30까지 T1 C1으로 와 주세요.\n\n🍙 점심은 불포함이니 미팅 전에 기내나 공항에서 드시길 권해요.",
        address: "成田国際空港 第1ターミナル, Chiba",
        imagePath: "/images/narita-t1-meeting-c1.jpeg",
        mapsUrl: NARITA_T1_MAPS,
      },
      {
        kind: "museum",
        time: "14:00",
        name: "도쿄도 미술관",
        exhibition: "오르세 미술관 소장 ― 지금을 사는 기쁨",
        description: "도쿄도 미술관 개관 100주년 기념전으로, '인상파의 전당' 오르세 미술관 소장품 약 110점(회화·조각·공예·사진)이 '지금을 사는 기쁨'을 주제로 모였습니다.\n\n밀레 〈이삭 줍는 사람들〉, 고흐 〈론강의 별이 빛나는 밤〉, 르누아르 〈목욕하는 여인들〉, 고갱 〈아레아레아〉 등 미술사의 명작을 만날 수 있습니다.\n\n🕑 14:00 입장합니다. 인기 전시라 붐빌 수 있으니 대표작부터 먼저 보시길 추천해요.\n\n전시 기간 2026.11.14 ~ 2027.3.28",
        address: "8-36 Uenokoen, Taito City, Tokyo 110-0007",
        imagePath: "/images/tobikan-orsay.jpg",
        mapsUrl: "https://maps.app.goo.gl/eGVQ4mZYER1mi7E6A",
      },
      {
        kind: "move",
        time: "16:00",
        name: "우에노 → 롯폰기 이동",
      },
      {
        kind: "museum",
        time: "16:30",
        name: "국립신미술관",
        exhibition: "루브르 미술관전 ― 르네상스",
        description: "루브르 미술관 소장 르네상스 작품 50여 점을 소개하는 전시입니다.\n\n최대 화제작은 레오나르도 다빈치의 〈여인의 초상〉(일명 '아름다운 페로니에르')입니다. 다빈치 작품이 일본에서 공개되는 것은 1974년 〈모나리자〉 이후 처음이라고 합니다. 보티첼리, 티치아노, 뒤러 등 르네상스 거장들의 작품도 함께 볼 수 있습니다.\n\n🕔 16:30 도착, 17:00 입장합니다.\n\n🍽 관람 후 같은 건물의 폴 보퀴즈에서 저녁식사를 합니다.\n\n전시 기간 2026.9.9 ~ 12.13",
        address: "7 Chome-22-2 Roppongi, Minato City, Tokyo 106-8558",
        imagePath: "/images/nact-louvre.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=7+Chome-22-2+Roppongi,+Minato+City,+Tokyo+106-8558",
      },
      {
        kind: "meal",
        time: "18:30",
        name: "저녁식사 · 폴 보퀴즈",
        imagePath: "/images/paul-bocuse-dinner.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=ブラッスリー+ポール・ボキューズ+ミュゼ",
      },
      {
        kind: "move",
        time: "20:00",
        name: "숙소 도착 · 호텔 메트로폴리탄 이케부쿠로",
      },
    ],
  },
  {
    dayNumber: 2,
    weekday: "금",
    date: "12월 11일",
    dow: "FRI",
    region: "우에노 · 신주쿠 · 하마리큐",
    transport: "🚌 전용차량 이동",
    summary: ["우에노모리 미술관 신시내티전", "쿠사마 야요이 뮤지엄", "솜포 미술관 마르케전", "팀랩 하마리큐"],
    breakfast: "호텔식",
    lunch: "자유식",
    dinner: "무제한 스키야키",
    accommodation: "호텔 메트로폴리탄 이케부쿠로",
    hotelMapsUrl: "https://www.google.com/maps/search/?api=1&query=Hotel+Metropolitan+Tokyo+Ikebukuro",
    hotelImagePath: "/images/metropolitanikebukuro.jpg",
    spots: [
      { kind: "meal", time: "06:30", name: "조식 · 호텔 1층 (06:30부터 이용 가능, 식권 지참)" },
      {
        kind: "move",
        time: "09:30",
        name: "호텔 출발",
      },
      {
        kind: "museum",
        time: "10:00",
        name: "우에노모리 미술관",
        exhibition: "신시내티 미술관전 ― 미국으로 건너간 유럽의 보물",
        description: "미국 신시내티 미술관의 서양 근대미술 84점이 일본에 왔으며, 그중 81점이 일본 첫 공개입니다. 신고전주의부터 입체주의까지 4개 장으로 구성됩니다.\n\n코로, 쿠르베, 마네, 세잔, 모네, 르누아르, 고흐, 고갱, 피카소, 모딜리아니, 샤갈 등의 작품이 나오며, 고흐 최만년의 〈포플러 숲 속의 두 사람〉(1890), 마네 〈경마장의 여인들〉, 르누아르 〈건지섬의 안개〉가 대표작입니다.\n\n전시 기간 2026.10.10 ~ 2027.1.10",
        imagePath: "/images/uenomori-cincinnati.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=上野の森美術館",
      },
      { kind: "meal", time: "12:30", name: "점심 자유식 · 우에노역", restaurants: uenoLunch },
      {
        kind: "museum",
        time: "14:00",
        name: "쿠사마 야요이 뮤지엄",
        exhibition: "「パァーッと光が出て、キラキラッていろんなものが見えてくる。」",
        description: "물방울(도트)과 호박으로 잘 알려진 현대미술가 쿠사마 야요이가 2017년 신주쿠에 세운 미술관입니다. 5층 규모의 하얀 건물에서 주기적으로 바뀌는 기획전으로 회화·조각·설치 작품을 소개합니다.\n\n입장은 날짜·시간 지정 사전 예약제(회당 90분)로 운영됩니다.\n\n전시 기간 2026.10.8 ~ 2027.1.31",
        address: "東京都新宿区弁天町107",
        imagePath: "/images/kusama-museum.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=草間彌生美術館",
      },
      {
        kind: "museum",
        time: "16:00",
        name: "솜포 미술관",
        exhibition: "알베르 마르케전",
        description: "프랑스 근대 화가 알베르 마르케(1875~1947) 탄생 150주년 회고전으로, 일본에서는 35년 만에 열리는 대규모 전시입니다. 고향 보르도 미술관 등에서 온 약 90점이 나옵니다.\n\n센강·남프랑스·알제 등 물가 풍경을 즐겨 그린 '물가의 화가'로, '마르케의 회색'이라 불리는 섬세한 색조가 특징입니다. 평생의 친구 마티스는 그를 '우리의 호쿠사이'라고 불렀습니다.\n\n🌻 솜포 미술관 소장품인 고흐 〈해바라기〉와 세잔 〈사과와 냅킨〉도 함께 관람합니다.\n\n전시 기간 2026.9.22 ~ 12.13",
        address: "1 Chome-26-1 Nishishinjuku, Shinjuku City, Tokyo 160-0023",
        imagePath: "/images/sompo-marquet.jpg",
        mapsUrl: "https://maps.app.goo.gl/o9QZba5NUw8gpxsb8",
      },
      {
        kind: "museum",
        time: "18:00",
        name: "팀랩 하마리큐",
        exhibition: "밤의 하마리큐 정원이 아트 공간으로",
        description: "에도 시대 쇼군 가문의 정원이었던 하마리큐 온시 정원(국가 특별명승·특별사적)이 밤이 되면 팀랩의 야외 아트 공간으로 바뀝니다. 작품들은 사람의 움직임과 바람·비 같은 자연에 반응해 계속 모습이 달라집니다.\n\n👀 주요 작품\n· 〈생생유전 기둥〉 ― 바람·비·습도에 따라 높이와 움직임이 계속 바뀌는 빛의 기둥\n· 〈자립하면서도 호응하는 생명〉 ― 사람이 밀거나 비바람에 쓰러지면 빛과 소리를 내고, 주변 오브젝트와 나무로 퍼져 나가는 알 모양 오브젝트\n· 〈호응하는 나무들〉 ― 사람이 다가가면 빛나고 소리를 내며 옆 나무로 반응을 전하는 나무들\n· 〈빛의 구체 결정〉 ― 보는 사람의 인식 속에서만 존재하는 빛의 구체\n· 〈삼백 년의 소나무〉 ― 1709년경 심어진 것으로 전해지는 흑송\n\n🧥 바닷가 야외 정원이라 밤에는 꽤 춥습니다. 모자·장갑·두꺼운 외투를 챙기세요. 길이 어둡고 고르지 않아 운동화를 권합니다.\n\n📷 사진·영상 촬영 가능 (플래시·삼각대·셀카봉 불가) · 음식물 반입 불가 · 50cm 넘는 큰 가방 반입 불가 · 한 번 나가면 재입장 불가\n\n☔ 비가 와도 진행하지만, 날씨에 따라 일부 작품은 운영하지 않을 수 있습니다.\n\n운영 시간 18:00~21:15 (마지막 입장 20:30)\n전시 기간 2026.11.25 ~ 12.24",
        address: "東京都中央区浜離宮庭園1-1 (浜離宮恩賜庭園)",
        imagePath: "/images/teamlab.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=浜離宮恩賜庭園",
      },
      {
        kind: "move",
        time: "19:00",
        name: "하마리큐 → 이케부쿠로 이동",
        description: "약 1시간 관람 후 바로 출발",
      },
      {
        kind: "meal",
        time: "20:00",
        name: "저녁식사 · 무제한 스키야키 (모모파라다이스)",
        imagePath: "/images/momoparadise-ikebukuro.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=モーモーパラダイス+池袋",
      },
    ],
  },
  {
    dayNumber: 3,
    weekday: "토",
    date: "12월 12일",
    dow: "SAT",
    region: "우에노 · 하코네",
    transport: "🚌 전용차량 이동",
    summary: ["국립서양미술관 터너전", "하코네 이동", "숙소"],
    breakfast: "호텔식",
    lunch: "현지식",
    dinner: "가이세키 요리",
    accommodation: "스스키노하라 이치노유 (하코네)",
    hotelMapsUrl: "https://www.google.com/maps/search/?api=1&query=すすきの原+一の湯",
    hotelImagePath: "/images/susukinohara-ichinoyu.jpg",
    spots: [
      { kind: "meal", time: "06:30", name: "조식 · 호텔 1층 (06:30부터 이용 가능, 식권 지참)" },
      {
        kind: "move",
        time: "09:30",
        name: "호텔 출발",
      },
      {
        kind: "museum",
        time: "10:00",
        name: "국립서양미술관",
        exhibition: "테이트 미술관 터너전 ― 숭고의 회화, 현대미술과의 대화",
        description: "영국 풍경화의 거장 J.M.W. 터너의 작품을 런던 테이트 미술관 소장품으로 소개합니다. 유화와 수채화 등 80점 이상이 출품됩니다.\n\n자연의 압도적인 힘을 그린 '숭고'의 풍경화(대표작 〈그리종 주의 눈사태〉 등)와 함께, 터너에게서 영향을 받은 현대미술 작품을 나란히 놓아 대화하듯 보여줍니다.\n\n👀 꼭 봐야 할 작품\n· 〈그리종 주의 눈사태〉(1810) ― 2장. 알프스 눈사태의 공포를 그린 '숭고'의 대표작. 옆의 엘리아슨 〈녹는 빙하 시리즈 1999/2019〉와 비교해 보세요.\n· 〈바쿠스와 아리아드네〉(1840) ― 3장. 신화를 그린 역사화\n· 〈베네치아 ― 산타 마리아 델라 살루테 성당〉(1844) ― 4장. 빛에 녹아드는 물의 도시\n· 〈포경선 에레버스호 만세! 또 한 마리 잡았다!〉(1846) ― 5장. 말년의 거친 바다\n· 〈부표가 있는 바다 풍경〉(1840년경) ― 6장. 바다와 하늘의 경계가 사라지는 말년의 터너\n· 〈월광, 밀뱅크에서의 습작〉(1797) ― 서장. 20대 초반 터너의 템스강 밤 풍경\n\n🟥 마크 로스코도 있어요\n마지막 7장 '근원적 숭고'에서 말년의 터너 바다 그림(〈거친 바다와 돌고래〉 등) 곁에 로스코 〈무제〉(1969, 종이에 아크릴)와 바넷 뉴먼의 작품이 함께 걸립니다. 형태가 사라지고 색과 빛만 남은 말년의 터너가 왜 추상표현주의의 선구자로 불리는지 직접 비교해 볼 수 있어요.\n\n전시 기간 2026.10.24 ~ 2027.2.21",
        address: "7-7 Uenokoen, Taito City, Tokyo 110-0007",
        imagePath: "/images/nmwa-turner.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=7-7+Uenokoen,+Taito+City,+Tokyo+110-0007",
      },
      { kind: "meal", time: "13:00", name: "점심식사 (현지식)" },
      {
        kind: "move",
        time: "14:00",
        name: "하코네로 이동",
      },
      {
        kind: "move",
        time: "17:00",
        name: "숙소 도착 · 스스키노하라 이치노유",
      },
      { kind: "meal", time: "18:20", name: "저녁식사 · 호텔 가이세키 요리 · 노미호다이(음료 무제한)" },
    ],
  },
  {
    dayNumber: 4,
    weekday: "일",
    date: "12월 13일",
    dow: "SUN",
    region: "하코네 · 나리타",
    transport: "📍 16:30 나리타 공항 도착 · 해산",
    summary: ["폴라 미술관", "폴라 미술관 점심", "나리타 공항"],
    breakfast: "호텔식",
    lunch: "폴라 미술관 레스토랑",
    dinner: "불포함",
    accommodation: "귀국",
    hotelMapsUrl: "",
    spots: [
      { kind: "meal", time: "", name: "조식 (호텔식)" },
      {
        kind: "museum",
        time: "09:00",
        name: "폴라 미술관",
        description: "하코네 센고쿠하라의 숲속에 자리한 미술관으로, 모네·르누아르·고흐·세잔·피카소 등 인상파와 근대 서양회화 컬렉션으로 유명합니다. 숲과 어우러지도록 지어진 유리 건물과 미술관 뒤편 산책로도 함께 즐겨 보세요.",
        address: "神奈川県足柄下郡箱根町仙石原小塚山1285",
        imagePath: "/images/pola-museum.jpg",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=ポーラ美術館",
      },
      { kind: "meal", time: "11:30", name: "점심식사 · 폴라 미술관 레스토랑", imagePath: "/images/pola-museum-lunch.jpeg" },
      {
        kind: "move",
        time: "14:00",
        name: "나리타 공항으로 출발",
      },
      {
        kind: "airport",
        time: "16:30",
        name: "나리타 공항 도착 · 해산",
        description: "나리타 공항에 도착해 투어를 마칩니다. 귀국 항공편은 각자 예약하신 일정에 맞춰 수속해 주세요.\n\n3박 4일의 아트 투어를 마칩니다.",
        address: "成田国際空港, Chiba",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=成田国際空港",
      },
    ],
  },
];

export const getDay = (n: number) => days.find((d) => d.dayNumber === n);
