// 2026 歲末釜山四日海岸旅誌 — K-Editorial × Blueline Ticket × 인생네컷 資料層
window.BUSAN_DATA = {
  meta: {
    issue: "ISSUE 2026.12 · WINTER EDITION",
    coords: "35.1587°N, 129.1604°E · PUS",
    krEyebrow: "부산 겨울바다 여행 매거진",
    titleEn: "BUSAN COAST",
    titleZh: "釜山・冬日海岸誌",
    subtitle: "歲末跨年四日旅冊",
    dateRange: "2026.12.28 MON — 12.31 THU · 4D3N",
    startDate: "2026-12-28",
    endDate: "2026-12-31",
    pdfUrl: "./busan-2026-winter-mobile.pdf"
  },

  overviewPins: [
    { id: "pin-airport", day: 1, x: 21, y: 22, code: "D1·D4", label: "金海機場" },
    { id: "pin-jeonpo", day: 2, x: 47, y: 31, code: "D2 NOON", label: "西面・田浦" },
    { id: "pin-haeundae", day: 1, x: 75, y: 25, code: "D1·D4", label: "海雲台・海理團" },
    { id: "pin-gamcheon", day: 3, x: 21, y: 57, code: "D3 AM", label: "甘川・松島" },
    { id: "pin-gwangalli", day: 2, x: 56, y: 56, code: "D2 PM", label: "廣安大橋" },
    { id: "pin-cheongsapo", day: 2, x: 83, y: 50, code: "D2 AM", label: "青沙浦膠囊" },
    { id: "pin-yeongdo", day: 3, x: 36, y: 82, code: "D3 PM", label: "影島・南浦" }
  ],

  // 韓國「人生四格 (인생네컷 Life4Cuts)」拍立得紀念收集冊（取代日式御朱印）
  life4cuts: [
    {
      id: "cut-haeundae",
      frameNo: "01",
      day: 1,
      dateTag: "2026.12.28",
      title: "海雲台白沙灣",
      kr: "해운대해수욕장",
      en: "HAEUNDAE BEACH",
      img: "./assets/spots/haeundae-xthesky.jpg",
      gradient: "linear-gradient(135deg, #2B7A9B 0%, #E6A96B 100%)",
      motif: "wave"
    },
    {
      id: "cut-xthesky",
      frameNo: "02",
      day: 1,
      dateTag: "2026.12.28",
      title: "釜山 X the SKY 100F",
      kr: "부산 엑스더스카이",
      en: "LCT 100F SKYLINE",
      img: "./assets/hero-busan.jpg",
      gradient: "linear-gradient(135deg, #163E63 0%, #4E89AE 100%)",
      motif: "tower"
    },
    {
      id: "cut-lightfest",
      frameNo: "03",
      day: 1,
      dateTag: "2026.12.28",
      title: "海雲台冬季燈光節",
      kr: "해운대 빛축제",
      en: "WINTER LIGHT WAVE",
      img: "./assets/spots/haeundae-lightfest.jpg",
      gradient: "linear-gradient(135deg, #10253F 0%, #D49A45 100%)",
      motif: "sparkle"
    },
    {
      id: "cut-skycapsule",
      frameNo: "04",
      day: 2,
      dateTag: "2026.12.29",
      title: "青沙浦天空膠囊列車",
      kr: "해운대 스카이캡슐",
      en: "BLUELINE SKY CAPSULE",
      img: "./assets/spots/sky-capsule.jpg",
      gradient: "linear-gradient(135deg, #E05646 0%, #2D6E5E 100%)",
      motif: "capsule"
    },
    {
      id: "cut-jeonpo",
      frameNo: "05",
      day: 2,
      dateTag: "2026.12.29",
      title: "田浦咖啡與選物街",
      kr: "전포카페거리",
      en: "JEONPO SELECT STREET",
      img: "./assets/spots/jeonpo-cafe.jpg",
      gradient: "linear-gradient(135deg, #6E4F3A 0%, #C79B76 100%)",
      motif: "coffee"
    },
    {
      id: "cut-gwangan",
      frameNo: "06",
      day: 2,
      dateTag: "2026.12.29",
      title: "廣安大橋魔幻暮色",
      kr: "광안리 · 광안대교",
      en: "DIAMOND BRIDGE",
      img: "./assets/spots/gwangalli-bridge.jpg",
      gradient: "linear-gradient(135deg, #1C3860 0%, #C97B84 100%)",
      motif: "bridge"
    },
    {
      id: "cut-gamcheon",
      frameNo: "07",
      day: 3,
      dateTag: "2026.12.30",
      title: "甘川洞彩繪山城",
      kr: "감천문화마을",
      en: "GAMCHEON HILLSIDE",
      img: "./assets/spots/gamcheon-village.jpg",
      gradient: "linear-gradient(135deg, #D86B56 0%, #58A4B0 100%)",
      motif: "village"
    },
    {
      id: "cut-huinnyeoul",
      frameNo: "08",
      day: 3,
      dateTag: "2026.12.30",
      title: "松島纜車・白淺灘海岸",
      kr: "송도 · 흰여울문화마을",
      en: "YEONGDO CLIFF & SEA",
      img: "./assets/spots/songdo-huinnyeoul.jpg",
      gradient: "linear-gradient(135deg, #1D658C 0%, #7CC2D6 100%)",
      motif: "cablecar"
    }
  ],

  travelSummary: [
    {
      id: "sum-flight-out",
      day: "12/28 (MON) 08:25 → 11:30",
      category: "OUTBOUND FLIGHT",
      title: "星宇航空 JX900（桃園 TPE T1 → 釜山金海 PUS T1）",
      detail: "飛行時間約 2 小時 05 分（韓國時區 UTC+9，比台灣快 1 小時）"
    },
    {
      id: "sum-flight-back",
      day: "12/31 (THU) 18:55 → 20:40",
      category: "INBOUND FLIGHT",
      title: "星宇航空 JX903（釜山金海 PUS T1 → 桃園 TPE T1）",
      detail: "由海雲台站搭地鐵 2 號線至沙上站轉金海輕軌（約 65–70 分鐘），建議起飛前 2.5 小時抵達辦理退稅與報到"
    },
    {
      id: "sum-hotel",
      day: "12/28 – 12/31（3 NIGHTS）",
      category: "BASE HOTEL · HAEUNDAE",
      title: "JB Plus Hotel (해운대 JB플러스호텔)",
      detail: "地鐵 2 號線海雲台站 5 號出口（設有電梯）步行約 4 分鐘，龜南路核心地段三晚連泊",
      codes: [
        { label: "韓文地址", value: "부산광역시 해운대구 구남로12번길 22" }
      ],
      naverQuery: "해운대 JB플러스호텔",
      googleQuery: "JB Plus Hotel Haeundae Busan"
    },
    {
      id: "sum-capsule",
      day: "12/29 (TUE) 08:30~09:00",
      category: "BLUELINE PARK",
      title: "天空膠囊列車（青沙浦 → 尾浦）",
      detail: "已預約 12/29 早場 08:30~09:00 海岸單軌班次，建議提前 15 分鐘抵達青沙浦站二樓",
      naverQuery: "해운대블루라인파크 청사포정거장",
      googleQuery: "Haeundae Blueline Park Cheongsapo Station",
      taxiDestId: "dest-cheongsapo",
      links: [
        { label: "搭乘攻略介紹 ↗", url: "https://bobbytravel.tw/sky-capsule/" }
      ]
    }
  ],

  preTripChecklist: [
    { id: "chk-passport", text: "護照正本（效期 6 個月以上）＆ 航班住宿資訊離線備份" },
    { id: "chk-earrival", text: "韓國電子入境卡（e-Arrival Card）於出發前 3 日內線上填寫（或機上填紙本）" },
    { id: "chk-taxi", text: "手機安裝並綁定信用卡：Uber（直接叫 Uber Taxi）＆ Kakao T 雙備援" },
    { id: "chk-map", text: "下載 Naver Map App（韓國步行與公車地鐵導航最準確）" },
    { id: "chk-sim", text: "韓國 eSIM / 漫遊開通確認 ＆ 隨身行動電源（須手提上機不可託運）" },
    { id: "chk-card", text: "海外高回饋信用卡、WOWPASS / T-money 交通卡 ＆ 適量韓元現金（市場買糖餅用）" },
    { id: "chk-plug", text: "韓國兩腳圓孔轉接頭（4.8mm 規格，電壓 220V）" },
    { id: "chk-coat", text: "防風保暖長大衣／羽絨外套、圍巾、手套與護唇膏（冬季海風體感溫差大）" }
  ],

  phraseCategories: [
    {
      id: "taxi",
      label: "🚕 計程車司機手牌",
      intro: "針對行程預計搭乘計程車的 5 段路線整理，左右滑動即可遞給司機看或一鍵複製韓文地址",
      destinations: [
        {
          id: "dest-cheongsapo",
          stepTag: "DAY 02 · 海雲台 ➔ 青沙浦膠囊",
          short: "① 青沙浦膠囊列車",
          krTitle: "해운대 블루라인파크 청사포정거장",
          krSub: "스카이캡슐 탑승장 (청사포)",
          address: "부산광역시 해운대구 청사포로 116",
          zhHint: "D2 (12/29) 早晨 08:00–08:05 由海雲台飯店搭計程車約 10 分鐘直達青沙浦乘車處（銜接 08:30~09:00 班次）"
        },
        {
          id: "dest-gamcheon",
          stepTag: "DAY 03 · 土城站 ➔ 甘川洞",
          short: "② 甘川洞文化村",
          krTitle: "감천문화마을 입구 (관광안내소)",
          krSub: "감정초등학교 앞 하차",
          address: "부산광역시 사하구 감내2로 203",
          zhHint: "D3 搭地鐵至 1 號線「土城站」出站後，轉搭計程車約 5 分鐘上山至山頂旅遊諮詢中心（順坡往下逛最省力）"
        },
        {
          id: "dest-songdo",
          stepTag: "DAY 03 · 甘川洞 ➔ 松島纜車",
          short: "③ 松島海上纜車",
          krTitle: "송도해상케이블카 (송도베이스테이션)",
          krSub: "송도해수욕장 동쪽 승강장",
          address: "부산광역시 서구 송도해변로 171",
          zhHint: "D3 由甘川洞搭計程車約 10 分鐘直達松島海上纜車（松島灣站）乘車處"
        },
        {
          id: "dest-burgeryo",
          stepTag: "DAY 03 · 松島 ➔ 影島 Burger Yo",
          short: "④ Burger Yo (白淺灘)",
          krTitle: "버거요 부산본점 (흰여울문화마을)",
          krSub: "영도구 절영로 해안산책로 입구",
          address: "부산광역시 영도구 절영로 222",
          zhHint: "D3 由松島纜車站搭計程車跨南港大橋約 8 分鐘直達影島 Burger Yo（餐後步行 2 分鐘即入白淺灘文化村）"
        },
        {
          id: "dest-nampo",
          stepTag: "DAY 03 · 影島 ➔ 南浦雪濃湯",
          short: "⑤ 南浦雪濃湯",
          krTitle: "남포설렁탕 (남포동)",
          krSub: "중구 구덕로 · 남포역·광복로 인근",
          address: "부산광역시 중구 구덕로34번길 5",
          zhHint: "D3 傍晚由影島 Cafe Age 搭計程車跨影島大橋約 10–12 分鐘直達南浦雪濃湯"
        }
      ],
      politeExtras: [
        { kr: "트렁크 좀 열어주시겠어요?", pron: "Teu-reong-keu jom yeo-reo-ju-si-ges-seo-yo?", zh: "請幫我打開後車廂好嗎？" },
        { kr: "카드로 결제할게요.", pron: "Ka-deu-ro gyeol-je-hal-ge-yo.", zh: "我要用信用卡付款。" },
        { kr: "영수증 부탁드립니다.", pron: "Yeong-su-jeung bu-tak-deu-rim-ni-da.", zh: "請給我收據，謝謝。" }
      ]
    },
    {
      id: "dining",
      label: "🍲 湯飯・炸雞點餐",
      intro: "豬肉湯飯、海鮮刀削麵、雪濃湯與鱈魚湯實用韓文手牌",
      phrases: [
        { kr: "이거 하나 주세요.", pron: "I-geo ha-na ju-se-yo.", zh: "請給我一份這個。（指著菜單）" },
        { kr: "안 맵게 해주세요.", pron: "An maep-ge hae-ju-se-yo.", zh: "請幫我做不辣的。" },
        { kr: "다대기(양념장)는 따로 주세요.", pron: "Da-dae-gi-neun tta-ro ju-se-yo.", zh: "辣醬請另外放（湯飯想喝原味白湯時必備）。" },
        { kr: "깍두기 조금 더 주세요.", pron: "Kkak-du-gi jo-geum deo ju-se-yo.", zh: "請再給我一點蘿蔔泡菜。" },
        { kr: "포장 가능한가요?", pron: "Po-jang ga-neung-han-ga-yo?", zh: "請問可以外帶嗎？（買炸雞／鹽麵包實用）" }
      ]
    },
    {
      id: "taxfree",
      label: "🛍 選物・即時退稅",
      intro: "樂天超市與選物店結帳、免稅與購物袋確認",
      phrases: [
        { kr: "텍스 리펀드(면세) 되나요?", pron: "Tek-seu ri-peon-deu doe-na-yo?", zh: "請問可以辦理退稅（Tax Refund）嗎？" },
        { kr: "즉시 환급 되나요? 여권 여기 있어요.", pron: "Jeuk-si hwan-geup doe-na-yo? Yeo-gwon yeo-gi is-seo-yo.", zh: "可以即時退稅嗎？這是我的護照。" },
        { kr: "봉투 하나 주세요.", pron: "Bong-tu ha-na ju-se-yo.", zh: "請給我一個購物袋。" },
        { kr: "선물용으로 포장해 주세요.", pron: "Seon-mul-yong-eu-ro po-jang-hae ju-se-yo.", zh: "請幫我做送禮包裝（買奶油餅乾實用）。" }
      ]
    },
    {
      id: "cafe",
      label: "☕ 咖啡廳・早午餐",
      intro: "田浦咖啡街、影島海景咖啡廳與 EGG DROP 點餐",
      phrases: [
        { kr: "매장에서 먹고 갈게요.", pron: "Mae-jang-e-seo meok-go gal-ge-yo.", zh: "我們要在店內內用。" },
        { kr: "따뜻한 아메리카노 / 라떼 주세요.", pron: "Tta-tteut-han A-me-ri-ka-no / Ra-tte ju-se-yo.", zh: "請給我熱美式／熱拿鐵。" },
        { kr: "창가 자리 앉아도 되나요?", pron: "Chang-ga ja-ri an-ja-do doe-na-yo?", zh: "請問可以坐靠窗海景位嗎？" },
        { kr: "화장실 비밀번호가 뭔가요?", pron: "Hwa-jang-sil bi-mil-beon-ho-ga mwon-ga-yo?", zh: "請問洗手間密碼是多少？" }
      ]
    }
  ],

  days: [
    {
      day: 1,
      numeral: "01",
      date: "12.28",
      dateFull: "12/28 (一)",
      weekday: "MON",
      isoDate: "2026-12-28",
      krArea: "해운대",
      enArea: "HAEUNDAE SKYLINE",
      area: "海雲台",
      shortTitle: "海雲台・摩天燈海",
      title: "初抵釜山・海雲台摩天海景與冬季燈光節",
      summary: "早班星宇航空飛抵釜山金海機場，搭輕軌轉地鐵入住海雲台龜南路連泊飯店，一路串聯松阪豬頸肉湯飯、海雲台白沙灣、百樓高空觀景台、市場現煎糖餅與沙灘燈光節。",
      highlights: ["JX900 早班機", "水邊最高豬肉湯飯", "釜山 X the SKY", "海雲台燈光節", "60鷄炸雞"],
      sceneType: "haeundae-skyline",
      horizonLabel: "PUS AIRPORT ── GUNAM-RO ── HAEUNDAE BEACH ── LCT 100F",
      weather: {
        location: "海雲台 · 해운대",
        lat: 35.1587,
        lon: 129.1604,
        fallbackDesc: "冬陽晴朗",
        fallbackMin: 2,
        fallbackMax: 9,
        fallbackRain: 10,
        windNote: "海灣午後風勢增強 · 體感約 -1~5°C",
        outfit: "防風保暖大衣＋發熱衣＋圍巾（X the SKY 室內暖氣足，洋蔥式穿法最舒適；夜間賞燈光節請備手套）"
      },
      horizonStops: [
        { idx: 1, targetId: "d1-flight-out", label: "星宇 JX900", sub: "08:25 TPE" },
        { idx: 2, targetId: "d1-hotel", label: "JB Plus", sub: "龜南路連泊" },
        { idx: 3, targetId: "d1-gukbap", label: "豬肉湯飯", sub: "松阪豬頸肉" },
        { idx: 4, targetId: "d1-beach", label: "海雲台沙灘", sub: "白沙海鷗" },
        { idx: 5, targetId: "d1-xthesky", label: "X the SKY", sub: "100F 觀景" },
        { idx: 6, targetId: "d1-market", label: "市場糖餅", sub: "黑糖起司" },
        { idx: 7, targetId: "d1-lightfest", label: "燈光節", sub: "沙灘光海" },
        { idx: 8, targetId: "d1-chicken", label: "60鷄炸雞", sub: "CCC 炸雞" }
      ],
      items: [
        {
          id: "d1-pickup",
          time: "05:30",
          phase: "dawn",
          period: "DAWN",
          cat: "transit",
          catLabel: "TRANSIT · 接送",
          badge: "專車已預約",
          badgeTone: "ocean",
          title: "桃園機場專車接送",
          subtitle: "清晨出發前往桃園國際機場第一航廈",
          transit: { mode: "shuttle", tag: "🚐 預約專車", route: "專車接送直達桃園機場第一航廈" },
          desc: "搭乘預約專車直達桃園國際機場第一航廈，準備辦理星宇航空早班機報到與行李託運。"
        },
        {
          id: "d1-flight-out",
          cardStyle: "ticket",
          ticketMeta: {
            type: "BOARDING PASS · STARLUX AIRWAYS",
            fromCode: "TPE",
            fromName: "桃園 T1 · 08:25",
            toCode: "PUS",
            toName: "釜山金海 T1 · 11:30",
            flightNo: "JX900",
            serial: "SLX-1228-JX900"
          },
          time: "08:25",
          phase: "morning",
          period: "MORNING",
          cat: "flight",
          catLabel: "FLIGHT · 航班",
          badge: "2H 05M",
          badgeTone: "coral",
          title: "星宇航空 JX900",
          subtitle: "桃園機場第一航廈 (TPE T1) → 11:30 釜山金海機場 (PUS T1)",
          desc: "搭乘星宇航空早班機飛往釜山（飛行時間約 2 小時 05 分，韓國時區比台灣快 1 小時）。"
        },
        {
          id: "d1-airport-pus",
          time: "11:30",
          phase: "midday",
          period: "ARRIVAL",
          cat: "transit",
          catLabel: "LIGHT RAIL & METRO · 輕軌地鐵",
          badge: "沙上站轉 2 號線",
          badgeTone: "ocean",
          title: "釜山金海機場第一航廈 (PUS)",
          subtitle: "김해국제공항 → 공항역（金海輕軌）→ 사상역（轉地鐵 2 號線）→ 해운대역",
          transit: { mode: "lightrail", tag: "🚇 輕軌＋地鐵", route: "釜山金海輕軌：機場 → 沙上 ➔ 地鐵 2 號線：沙上 → 海雲台（5 號出口）" },
          desc: "抵達金海國際機場辦理入境與領取行李。由國際線 1 樓 3 號門出站過斑馬線步行約 3 分鐘至金海輕軌「機場站（공항역）」，搭 3 站至「沙上站（사상역）」，循站內連通道轉乘地鐵 2 號線（往長山／장산方向）直達「海雲台站」，全程約 65–70 分鐘。",
          tip: "全程刷 T-money 或 WOWPASS 卡於沙上站出站轉乘享轉乘優惠；抵達海雲台站推薦搭「5 號出口側電梯」上地面，免扛行李且與 JB Plus Hotel 同側，步行約 4 分鐘即達！",
          naverQuery: "김해국제공항 국제선",
          googleQuery: "Gimhae International Airport International Terminal"
        },
        {
          id: "d1-hotel",
          time: "13:00",
          phase: "midday",
          period: "CHECK-IN",
          cat: "hotel",
          catLabel: "STAY · 連泊飯店",
          badge: "3 NIGHTS",
          badgeTone: "ocean",
          title: "JB Plus Hotel",
          subtitle: "해운대 JB플러스호텔 · 寄放行李與入住確認",
          transit: { mode: "lightrail", tag: "🚇 輕軌＋地鐵", route: "釜山金海輕軌：機場–沙上 ➔ 地鐵 2 號線：沙上–海雲台（5 號出口步行約 4 分鐘）" },
          desc: "位於海雲台站 5 號出口（設有地面直通電梯）步行約 4 分鐘的龜南路靜巷核心地段，全程三晚連泊免搬行李，步行即可抵達豬肉湯飯、傳統市場與海雲台白沙灘。",
          codes: [
            { label: "韓文地址", value: "부산광역시 해운대구 구남로12번길 22" }
          ],
          naverQuery: "해운대 JB플러스호텔",
          googleQuery: "JB Plus Hotel Haeundae Busan"
        },
        {
          id: "d1-gukbap",
          time: "LUNCH",
          phase: "midday",
          period: "MIDDAY",
          cat: "food",
          catLabel: "DINING · 釜山湯飯",
          badge: "24H 名店",
          badgeTone: "gold",
          title: "水邊最高豬肉湯飯 海雲台店",
          subtitle: "수변최고돼지국밥 해운대점 · 招牌松阪豬頸肉湯飯",
          transit: { mode: "walk", tag: "🚶 步行", route: "由 JB Plus Hotel 沿龜南路步行約 2 分鐘" },
          desc: "釜山在地人也排隊的指標湯飯名店，距離飯店步行僅 2 分鐘！濃醇乳白豚骨高湯不腥不膩，初抵冬日釜山的第一碗熱湯暖心又暖胃。",
          tip: "必點人氣 No.1「豬頸肉湯飯 (항정국밥)」，滿滿脆彈松阪豬肉；若不吃辣可請店員將辣醬另外放，依喜好加入蝦醬與韭菜提鮮。",
          naverQuery: "수변최고돼지국밥 해운대점",
          googleQuery: "Subyeon Choego Dwaeji Gukbap Haeundae",
          phraseTab: "dining",
          links: [
            { label: "食記攻略 ↗", url: "https://bobbytravel.tw/subyeon-dwaeji-gukbap/" }
          ]
        },
        {
          id: "d1-beach",
          cardStyle: "poster",
          posterTag: "COASTAL FEATURE 01 · 해운대해수욕장",
          time: "15:00",
          phase: "sunset",
          period: "COAST",
          cat: "sight",
          catLabel: "BEACH · 海岸地標",
          title: "海雲台海水浴場",
          subtitle: "해운대해수욕장 · 冬陽白沙灣與摩天天際線",
          transit: { mode: "walk", tag: "🚶 步行", route: "由豬肉湯飯沿龜南路直行約 5 分鐘即達沙灘廣場" },
          art: {
            src: "./assets/spots/haeundae-xthesky.jpg",
            caption: "海雲台新月白沙灣、冬季燈光節光廊與 LCT 釜山 X the SKY 摩天大樓夕照"
          },
          desc: "綿延 1.5 公里的遼闊新月形細白沙灘，冬季海水格外澄澈湛藍。沿著海岸步道向東漫步，迎著冬日斜陽仰望摩天大樓群與成群海鷗。",
          cutId: "cut-haeundae",
          naverQuery: "해운대해수욕장",
          googleQuery: "Haeundae Beach Busan",
          links: [
            { label: "景點介紹 ↗", url: "https://bobbytravel.tw/haeundae/" }
          ]
        },
        {
          id: "d1-xthesky",
          cardStyle: "ticket",
          ticketMeta: {
            type: "OBSERVATORY PASS · LCT LANDMARK TOWER",
            fromCode: "1F",
            fromName: "海雲台 LCT 入口",
            toCode: "100F",
            toName: "411.6m 高空透明空橋",
            flightNo: "X-SKY",
            serial: "LCT-98-100F"
          },
          time: "16:30",
          phase: "sunset",
          period: "SUNSET",
          cat: "sight",
          catLabel: "SKYLINE · 百樓觀景",
          badge: "100F 海景",
          badgeTone: "ocean",
          title: "釜山 X the SKY",
          subtitle: "부산 엑스더스카이 · LCT 摩天大樓 98–100F 觀景台",
          transit: { mode: "walk", tag: "🚶 海岸漫步", route: "沿海雲台沙灘海岸步道向東步行約 10–12 分鐘至 LCT" },
          desc: "登上高達 411.6 公尺的韓國第二高摩天建築！從 100 樓透明玻璃空橋「Shocking Bridge」俯瞰整座海雲台沙灘弧線、廣安大橋與東海地平線，99 樓並設有全球最高星巴克。",
          tip: "冬季日落約在 17:15–17:20 左右，推薦 16:30 登塔，一次收藏金黃夕陽染紅海灣與華燈初上的璀璨夜景。",
          cutId: "cut-xthesky",
          naverQuery: "부산 엑스더스카이",
          googleQuery: "BUSAN X the SKY",
          links: [
            { label: "登塔攻略 ↗", url: "https://tsnio.com/busan-x-the-sky/" }
          ]
        },
        {
          id: "d1-market",
          time: "18:00",
          phase: "night",
          period: "EVENING",
          cat: "food",
          catLabel: "STREET FOOD · 市場點心",
          badge: "建議備現金",
          badgeTone: "gold",
          title: "海雲台傳統市場 ＆ 名品糖餅",
          subtitle: "해운대전통시장 · 해운대명품호떡 現煎爆漿堅果起司糖餅",
          transit: { mode: "walk", tag: "🚶 步行", route: "由 LCT 沿沙灘步道往回步行約 10 分鐘至傳統市場" },
          desc: "充滿煙火氣息的海邊傳統市場，必買排隊點心「名品糖餅」，金黃酥脆餅皮裹滿黑糖肉桂、葵花籽堅果或牽絲莫札瑞拉起司，是冬夜散步的最佳暖手甜點。",
          tip: "糖餅剛起鍋內餡黑糖漿非常燙口，請小口慢咬；傳統市場攤販建議準備千韓元紙鈔。",
          naverQuery: "해운대명품호떡",
          googleQuery: "Haeundae Traditional Market Famous Hotteok",
          links: [
            { label: "傳統市場介紹 ↗", url: "https://twobunnytravel.tw/haeundae-traditional-market/" },
            { label: "名品糖餅食記 ↗", url: "https://bobbytravel.tw/haeundae-hotteok/", primary: true }
          ]
        },
        {
          id: "d1-lightfest",
          time: "19:00",
          phase: "night",
          period: "NIGHT",
          cat: "sight",
          catLabel: "FESTIVAL · 冬季慶典",
          badge: "冬季限定",
          badgeTone: "gold",
          title: "海雲台燈光節",
          subtitle: "해운대 빛축제 · 龜南路至白沙灘的璀璨光之海浪",
          transit: { mode: "walk", tag: "🚶 步行", route: "傳統市場出入口即銜接龜南路與沙灘燈光節展區" },
          desc: "釜山歲末最具代表性的冬季光雕盛典！從海雲台廣場沿龜南路一路延伸至白沙灘岸邊，數萬盞燈飾在夜色中化作星河與發光海浪。",
          cutId: "cut-lightfest",
          naverQuery: "해운대 빛축제",
          googleQuery: "Haeundae Light Festival",
          links: [
            { label: "官方活動資訊 ↗", url: "https://www.visitbusan.net/index.do?menuCd=DOM_000000602008001000&uc_seq=3069&lang_cd=cnb" }
          ]
        },
        {
          id: "d1-chicken",
          time: "DINNER",
          phase: "night",
          period: "NIGHT",
          cat: "food",
          catLabel: "DINING · 韓式炸雞",
          title: "60鷄炸雞 海雲台店",
          subtitle: "60계치킨 부산해운대점 · 每日新油現炸酥脆韓式炸雞",
          transit: { mode: "walk", tag: "🚶 步行", route: "由龜南路燈光節步行約 3 分鐘（餐後步行約 3 分鐘回飯店）" },
          desc: "堅持「一桶新油每天只炸 60 隻雞」的人氣炸雞名店，位於龜南路旁巷弄，內用配冰涼飲品或外帶回飯店享用都超滿足！",
          tip: "必點田柾國同款爆紅「CCC 炸雞 (크크크치킨)」，外衣撒滿脆粒蒜香十足，也可搭配微辣甘甜的秘製醬油辣椒口味（고추치킨）。",
          naverQuery: "60계치킨 부산해운대점",
          googleQuery: "60 Chicken Haeundae Busan",
          phraseTab: "dining",
          links: [
            { label: "食記介紹 ↗", url: "https://bobbytravel.tw/60chicken/" }
          ]
        }
      ]
    },

    {
      day: 2,
      numeral: "02",
      date: "12.29",
      dateFull: "12/29 (二)",
      weekday: "TUE",
      isoDate: "2026-12-29",
      krArea: "청사포 · 전포 · 광안리",
      enArea: "SKY CAPSULE, JEONPO & GWANGAN",
      area: "膠囊・田浦・廣安",
      shortTitle: "膠囊・田浦・廣安大橋",
      title: "晨光天空膠囊列車・田浦文創選物與廣安大橋暮色",
      summary: "把握晴朗早晨從青沙浦搭乘復古彩色天空膠囊列車沿高架海岸駛向尾浦，品嚐剛出爐自然島鹽麵包；隨後搭地鐵前往田浦咖啡街逛獨立文創與法式鹹薄餅早午餐，午後轉往廣安里逛店貓選物店，在跨海大橋第一排海景享用海鮮刀削麵。",
      highlights: ["08:30 天空膠囊列車", "自然島鹽麵包", "田浦 Object & AVIVERE", "Your Type 早午餐", "廣安大橋夕照", "Nasari 海鮮刀削麵"],
      sceneType: "gwangan-bridge",
      horizonLabel: "CHEONGSAPO CAPSULE ── MIPO ── JEONPO ── GWANGAN BRIDGE",
      weather: {
        location: "青沙浦・田浦・廣安里 · 광안리",
        lat: 35.1532,
        lon: 129.1186,
        fallbackDesc: "晴時多雲",
        fallbackMin: 1,
        fallbackMax: 8,
        fallbackRain: 10,
        windNote: "早晨膠囊車廂遮風通透 · 傍晚廣安里海風清冽（體感約 -1~4°C）",
        outfit: "質感大衣＋保暖針織毛衣（晨間陽光通透極適合在膠囊車廂拍照，傍晚廣安里海邊圍上圍巾）"
      },
      horizonStops: [
        { idx: 1, targetId: "d2-capsule", label: "天空膠囊列車", sub: "08:30 青沙浦" },
        { idx: 2, targetId: "d2-saltbread", label: "自然島鹽麵包", sub: "09:00 首爐" },
        { idx: 3, targetId: "d2-jeonpo", label: "田浦咖啡街", sub: "Object·AVIVERE" },
        { idx: 4, targetId: "d2-yourtype", label: "Your Type", sub: "法式鹹薄餅" },
        { idx: 5, targetId: "d2-cosymosy", label: "Cosy Mosy", sub: "店貓選物" },
        { idx: 6, targetId: "d2-gwangalli", label: "廣安里海灘", sub: "廣安大橋暮色" },
        { idx: 7, targetId: "d2-nasari", label: "Nasari食堂", sub: "海鮮刀削麵" }
      ],
      items: [
        {
          id: "d2-capsule",
          cardStyle: "poster-ticket",
          posterTag: "SIGNATURE RIDE · 해운대 블루라인파크",
          ticketMeta: {
            type: "BLUELINE PARK · SKY CAPSULE TICKET",
            fromCode: "청사포",
            fromName: "青沙浦站 CHEONGSAPO",
            toCode: "미포",
            toName: "尾浦站 MIPO · 30 MIN",
            flightNo: "08:30",
            serial: "BLP-1229-0830-0900"
          },
          time: "08:30",
          phase: "morning",
          period: "08:30–09:00",
          cat: "sight",
          catLabel: "SKY CAPSULE · 膠囊列車",
          badge: "已預約 08:30~09:00",
          badgeTone: "coral",
          title: "天空膠囊列車（青沙浦 → 尾浦）",
          subtitle: "해운대 블루라인파크 스카이캡슐 · 청사포 → 미포",
          transit: { mode: "taxi", tag: "🚕 計程車前往乘車處", route: "08:00 由海雲台飯店搭計程車直達青沙浦站（約 10 分鐘）" },
          art: {
            src: "./assets/spots/sky-capsule.jpg",
            caption: "青沙浦紅白雙子燈塔與行駛於高架海岸軌道的復古彩色天空膠囊列車"
          },
          desc: "釜山最具代表性的海岸夢幻體驗！搭乘獨立包廂的復古四色天空膠囊列車，沿著離地 7–10 公尺的高架海岸單軌，從青沙浦紅白雙子燈塔緩緩駛向海雲台尾浦（全程約 30 分鐘）。早晨東向晨光灑落海面，且「青沙浦→尾浦」方向正好位於靠海第一排外側軌道，海景視野完全無遮擋！",
          tip: "預約時段為 12/29 08:30~09:00，建議 08:00–08:05 從飯店搭 Uber / Kakao T 出發（車程約 10 分鐘即達青沙浦乘車處），提前 15 分鐘抵達二樓驗票口候車。",
          cutId: "cut-skycapsule",
          naverQuery: "해운대블루라인파크 청사포정거장",
          googleQuery: "Haeundae Blueline Park Cheongsapo Station",
          taxiDestId: "dest-cheongsapo",
          links: [
            { label: "搭乘攻略介紹 ↗", url: "https://bobbytravel.tw/sky-capsule/" }
          ]
        },
        {
          id: "d2-saltbread",
          time: "09:05",
          phase: "morning",
          period: "MORNING",
          cat: "food",
          catLabel: "BAKERY · 出爐鹽可頌",
          badge: "無現金刷卡店",
          badgeTone: "gold",
          title: "自然島鹽麵包",
          subtitle: "자연도소금빵 in 해운대 · 尾浦站出站即達現烤海鹽奶油捲",
          transit: { mode: "capsule", tag: "🚃 膠囊列車下車步行", route: "天空膠囊列車抵尾浦站後，下樓步行約 1 分鐘即達" },
          desc: "膠囊列車約 09:00 抵達尾浦站，走下樓梯步行 1 分鐘就聞到撲鼻奶油香！嚴選法國頂級發酵奶油與天然海鹽烘烤，底部金黃酥脆、內裡柔軟拉絲。",
          tip: "首爐 09:00 新鮮出爐時間完美銜接膠囊列車下車！統一以「一袋 4 顆」販售，自助點餐機僅收信用卡或 WOWPASS（不收現金）；買完可沿海雲台沙灘／龜南路散步至海雲台站搭地鐵前往田浦。",
          naverQuery: "자연도소금빵in해운대",
          googleQuery: "Jayeondo Salt Bread in Haeundae",
          links: [
            { label: "食記介紹 ↗", url: "https://lizzzstyle.tw/saltbread-in-seaside/" }
          ]
        },
        {
          id: "d2-jeonpo",
          time: "11:00",
          phase: "morning",
          period: "MIDDAY",
          cat: "shop",
          catLabel: "SELECT STREET · 文創選品",
          badge: "設計街區",
          badgeTone: "coral",
          title: "田浦咖啡街 ＆ 文創選物巡禮",
          subtitle: "전포카페거리 · Object 西面店 ＆ AVIVERE Company select shop",
          transit: { mode: "metro", tag: "🚇 地鐵 2 號線", route: "海雲台 → 田浦（6 號或 8 號出口出站即達，車程約 25 分鐘）" },
          desc: "由昔日五金工具街蛻變而成的釜山最潮設計街區！重點順遊韓國獨立插畫文創旗艦店「Object 西面店（오브젝트 서면점）」與田浦站 8 號出口旁的質感香氛服飾選品店「AVIVERE Company select shop（아비베르컴퍼니）」。",
          tip: "由尾浦步行約 14 分鐘至地鐵「海雲台站」搭 2 號線至「田浦站」6 號或 8 號出口；多數選物店於 11:00–12:00 開門營業，剛好銜接逛街與早午餐。",
          cutId: "cut-jeonpo",
          naverQuery: "전포카페거리",
          googleQuery: "Jeonpo Cafe Street Busan",
          links: [
            { label: "田浦逛街攻略 ↗", url: "https://lizzzstyle.tw/seomyeon-jeonpo/" }
          ]
        },
        {
          id: "d2-yourtype",
          time: "LUNCH",
          phase: "midday",
          period: "MIDDAY",
          cat: "food",
          catLabel: "BRUNCH · 早午餐",
          title: "Your Type Jeonpo",
          subtitle: "유어타입 전포점 · 歐風木質早午餐與法式鹹薄餅",
          transit: { mode: "walk", tag: "🚶 步行", route: "於田浦咖啡街選物商圈內步行約 3–5 分鐘" },
          desc: "田浦洞超高人氣的溫暖木質調早午餐咖啡廳，採光明亮極具歐式生活感，是逛完田浦選物店後歇腳享用餐點的完美空間。",
          tip: "招牌必點「培根法式蕎麥鹹薄餅 (베이컨 갈레트 / Bacon Galette)」與季節水果法式吐司。",
          naverQuery: "유어타입 전포점",
          googleQuery: "Your Type Jeonpo Busan",
          phraseTab: "cafe"
        },
        {
          id: "d2-cosymosy",
          time: "15:30",
          phase: "midday",
          period: "AFTERNOON",
          cat: "shop",
          catLabel: "SELECT · 雜貨選品",
          badge: "店貓駐店",
          badgeTone: "gold",
          title: "Cosy Mosy",
          subtitle: "코지모지 · 廣安里療癒系生活雜貨選物店",
          transit: { mode: "metro", tag: "🚇 地鐵 2 號線", route: "田浦 → 廣安（3 號或 5 號出口步行約 10 分鐘）" },
          desc: "搭地鐵 2 號線至廣安站（3 號或 5 號出口步行約 10 分鐘），在走向廣安里沙灘途中順遊這間位於二樓的可愛選物小店，滿滿韓國文創小物還有親人店貓坐鎮！",
          naverQuery: "코지모지",
          googleQuery: "COSYMOSY Gwangalli Busan",
          links: [
            { label: "IG 實景貼文 ↗", url: "https://www.instagram.com/p/DMzh5MlpxVE/" }
          ]
        },
        {
          id: "d2-gwangalli",
          cardStyle: "poster",
          posterTag: "COASTAL FEATURE 02 · 광안리 · 광안대교",
          time: "16:50",
          phase: "sunset",
          period: "SUNSET",
          cat: "sight",
          catLabel: "BRIDGE VIEW · 跨海大橋",
          badge: "粉紫暮色絕景",
          badgeTone: "ocean",
          title: "廣安里海水浴場",
          subtitle: "광안리해수욕장 · 廣安大橋魔幻時刻與夜色天際線",
          transit: { mode: "walk", tag: "🚶 步行", route: "由 Cosy Mosy 往海邊方向步行約 5 分鐘即達沙灘" },
          art: {
            src: "./assets/spots/gwangalli-bridge.jpg",
            caption: "廣安里細白沙灘與橫跨海灣的雙層吊橋「廣安大橋 (Diamond Bridge)」暮色光影"
          },
          desc: "釜山最具都會浪漫氣息的海灣！全長 7.42 公里的雙層跨海吊橋「廣安大橋」橫越海面正中央，黃昏時分天空由橙金轉為粉紫靛藍，橋身燈光亮起倒映海面美得令人屏息。",
          cutId: "cut-gwangan",
          naverQuery: "광안리해수욕장",
          googleQuery: "Gwangalli Beach Busan",
          links: [
            { label: "景點介紹 ↗", url: "https://lizzzstyle.tw/%E5%BB%A3%E5%AE%89%E9%87%8C%E6%B5%B7%E6%B0%B4%E6%B5%B4%E5%A0%B4/" }
          ]
        },
        {
          id: "d2-nasari",
          time: "DINNER",
          phase: "night",
          period: "NIGHT",
          cat: "food",
          catLabel: "OCEAN DINING · 海景晚餐",
          badge: "大橋第一排",
          badgeTone: "ocean",
          title: "Nasari食堂 나사리식당",
          subtitle: "나사리식당 광안점 · 澎湃海鮮刀削麵與廣安大橋夜景",
          transit: { mode: "walk", tag: "🚶 步行", route: "沿廣安里海濱路步行約 2 分鐘（海景三樓）" },
          desc: "位於廣安里海景三樓的超人氣韓式海景餐廳，整排玻璃窗正對發光的廣安大橋！熱氣蒸騰的鮮甜貝類海鮮刀削麵配上金黃酥脆海鮮韭菜煎餅，視覺味覺雙重享受。",
          tip: "若遇用餐尖峰候位，可先在門口 CatchTable 平板登記候位，到號前在樓下沙灘散步拍夜景剛剛好。",
          naverQuery: "나사리식당 광안점",
          googleQuery: "Nasari Sikdang Gwangalli",
          phraseTab: "dining",
          links: [
            { label: "食記介紹 ↗", url: "https://mamahuhu.blog/overseas/nasari-sigdang/" }
          ]
        },
        {
          id: "d2-return-hotel",
          time: "RETURN",
          phase: "night",
          period: "NIGHT",
          cat: "transit",
          catLabel: "METRO · 返回旅館",
          badge: "2 號線直達",
          badgeTone: "ocean",
          title: "返回 JB Plus Hotel",
          subtitle: "광안역 → 해운대역 · 搭乘地鐵返回海雲台連泊飯店",
          transit: { mode: "metro", tag: "🚇 地鐵 2 號線", route: "廣安 → 海雲台（約 12 分鐘，5 號出口步行約 4 分鐘回飯店）" },
          desc: "欣賞完廣安大橋璀璨夜景後，步行至「廣安站」搭乘地鐵 2 號線（往長山方向）直達「海雲台站」返回旅館休息。"
        }
      ]
    },

    {
      day: 3,
      numeral: "03",
      date: "12.30",
      dateFull: "12/30 (三)",
      weekday: "WED",
      isoDate: "2026-12-30",
      krArea: "감천 · 송도 · 영도",
      enArea: "SONGDO CABLE & YEONGDO CLIFF",
      area: "甘川・松島・影島",
      shortTitle: "山海纜車・白淺灘",
      title: "彩繪山城與松島海上纜車・影島白淺灘懸崖海岸",
      summary: "跨區暢遊西釜山與影島山海絕景：走訪甘川洞粉彩階梯山城、搭乘松島海上纜車飛越海灣，午後於影島白淺灘品嚐海景漢堡與挑高落地窗咖啡，夜晚以南浦老字號雪濃湯與樂天超市收尾。",
      highlights: ["甘川洞文化村", "松島海上纜車", "Burger Yo", "白淺灘文化村", "Cafe Age", "南浦雪濃湯 & 樂天超市"],
      sceneType: "songdo-cablecar",
      horizonLabel: "GAMCHEON HILL ── SONGDO AIR CRUISE ── YEONGDO CLIFF ── NAMPO",
      weather: {
        location: "松島・影島 · 영도",
        lat: 35.0784,
        lon: 129.0449,
        fallbackDesc: "冬陽晴朗",
        fallbackMin: 2,
        fallbackMax: 9,
        fallbackRain: 10,
        windNote: "影島懸崖海岸風勢較大 · 體感約 -1~5°C",
        outfit: "防滑好走的球鞋＋防風大衣＋帽子（甘川洞與白淺灘階梯步道多，選雙舒適好走的鞋最關鍵）"
      },
      horizonStops: [
        { idx: 1, targetId: "d3-eggdrop", label: "EGG DROP", sub: "早晨出發" },
        { idx: 2, targetId: "d3-gamcheon", label: "甘川洞", sub: "彩繪山城" },
        { idx: 3, targetId: "d3-songdo", label: "松島纜車", sub: "86m 跨海" },
        { idx: 4, targetId: "d3-burgeryo", label: "Burger Yo", sub: "海景漢堡" },
        { idx: 5, targetId: "d3-huinnyeoul", label: "白淺灘", sub: "絕影海岸" },
        { idx: 6, targetId: "d3-cafeage", label: "Cafe Age", sub: "落地窗夕陽" },
        { idx: 7, targetId: "d3-seolleongtang", label: "南浦雪濃湯", sub: "牛骨濃湯" },
        { idx: 8, targetId: "d3-lottemart", label: "樂天超市", sub: "即時退稅" }
      ],
      items: [
        {
          id: "d3-eggdrop",
          time: "08:45",
          phase: "morning",
          period: "MORNING",
          cat: "food",
          catLabel: "BREAKFAST · 早晨吐司",
          title: "EGG DROP 海雲台店",
          subtitle: "에그드랍 해운대점 · 奶油布里歐厚蛋吐司",
          transit: { mode: "walk", tag: "🚶 步行", route: "由 JB Plus Hotel 步行約 3 分鐘（海雲台站 7 號出口旁）" },
          desc: "位於海雲台站 7 號出口旁 Felix Hotel 一樓，金黃香煎奶油布里歐吐司夾入滑嫩歐姆炒蛋、培根起司與特製甜鹹醬汁，搭配熱拿鐵補充能量後搭地鐵出發西釜山。",
          tip: "自助點餐機可切換中文介面，支援信用卡與 WOWPASS；今日跨大區（海雲台 ⇄ 西釜山／南浦）搭地鐵 2 號線轉 1 號線，西釜山與影島各站間（土城站 → 甘川洞 → 松島纜車 → 影島 Burger Yo → 南浦雪濃湯）搭配計程車點對點接駁最省力！",
          naverQuery: "에그드랍 해운대점",
          googleQuery: "EGG DROP Haeundae",
          phraseTab: "cafe",
          links: [
            { label: "食記介紹 ↗", url: "https://twobunnytravel.tw/egg-drop-busan/" }
          ]
        },
        {
          id: "d3-gamcheon",
          time: "10:00",
          phase: "morning",
          period: "MORNING",
          cat: "sight",
          catLabel: "CULTURE · 山城聚落",
          title: "甘川洞文化村",
          subtitle: "감천문화마을 · 粉彩階梯山城與小王子眺望台",
          transit: { mode: "metro-taxi", tag: "🚇 地鐵 2→1 號線＋🚕 計程車", route: "地鐵 2 號線：海雲台–西面 ➔ 地鐵 1 號線：西面–土城（出站轉計程車上山）" },
          desc: "沿山坡層層築起的薄荷綠、粉橘與天藍色小屋如積木般錯落排列，漫步穿梭壁畫巷弄、與小王子及沙漠狐狸並肩遠眺釜山港與大海。",
          tip: "由土城站（6 號出口側）轉搭計程車約 5 分鐘上山，請指定在山頂「甘川文化村旅遊諮詢中心 (감천문화마을 관광안내소)」下車，一路順著微下坡逛最輕鬆。",
          cutId: "cut-gamcheon",
          naverQuery: "감천문화마을",
          googleQuery: "Gamcheon Culture Village Busan",
          taxiDestId: "dest-gamcheon",
          links: [
            { label: "景點介紹 ↗", url: "https://bobbytravel.tw/gamcheon-culture-village/" }
          ]
        },
        {
          id: "d3-songdo",
          cardStyle: "ticket",
          ticketMeta: {
            type: "BUSAN AIR CRUISE · MARINE CABLE CAR",
            fromCode: "BAY",
            fromName: "松島灣站 승강장",
            toCode: "PARK",
            toName: "岩南公園站 · 1.62km",
            flightNo: "86M",
            serial: "AIR-CRUISE-SONGDO"
          },
          time: "11:40",
          phase: "midday",
          period: "MIDDAY",
          cat: "sight",
          catLabel: "CABLE CAR · 海上纜車",
          badge: "86m 跨海高空",
          badgeTone: "ocean",
          title: "松島海上纜車",
          subtitle: "송도해상케이블카 · 飛越松島湛藍海灣與岩南海岸",
          transit: { mode: "taxi", tag: "🚕 計程車", route: "由甘川洞搭 Uber / Kakao T 直達松島灣站（車程約 10 分鐘）" },
          desc: "由松島灣站橫跨大海至岩南公園站（全長 1.62 公里），高空俯瞰松島海水浴場、海上天空步道與壯闊礁岩海岸線，冬日晴空下海色湛藍耀眼。",
          tip: "喜愛拍照推薦選透明地板的「水晶車廂 (Crystal Cruise)」，來回搭乘回到松島灣站後即可叫車跨橋前往影島午餐。",
          naverQuery: "송도해상케이블카",
          googleQuery: "Songdo Marine Cable Car Busan",
          taxiDestId: "dest-songdo",
          links: [
            { label: "纜車攻略 ↗", url: "https://tsnio.com/songdo-sea-cable-car/" }
          ]
        },
        {
          id: "d3-burgeryo",
          time: "LUNCH",
          phase: "midday",
          period: "MIDDAY",
          cat: "food",
          catLabel: "OCEAN BURGER · 海景午餐",
          badge: "無敵海景窗位",
          badgeTone: "coral",
          title: "Burger Yo",
          subtitle: "버거요 · 影島白淺灘海岸人氣海鮮手作漢堡",
          transit: { mode: "taxi", tag: "🚕 計程車", route: "由松島纜車站搭計程車跨南港大橋至影島 Burger Yo（約 8 分鐘）" },
          desc: "跨過南港大橋抵達影島白淺灘海岸入口，坐在面海窗邊品嚐釜山獨有的創意手作海鮮漢堡（招牌干貝排漢堡、松葉蟹漢堡與多汁牛肉堡）。",
          naverQuery: "버거요 영도",
          googleQuery: "Burger Yo Yeongdo Busan",
          taxiDestId: "dest-burgeryo",
          links: [
            { label: "食記介紹 ↗", url: "https://tw.trip.com/moments/detail/busan-432-146808727/" }
          ]
        },
        {
          id: "d3-huinnyeoul",
          cardStyle: "poster",
          posterTag: "COASTAL FEATURE 03 · 영도 흰여울문화마을",
          time: "14:30",
          phase: "midday",
          period: "COAST",
          cat: "sight",
          catLabel: "CLIFF WALK · 懸崖海濱",
          title: "白淺灘文化村",
          subtitle: "흰여울문화마을 · 懸崖純白海濱步道與絕影海岸",
          transit: { mode: "walk", tag: "🚶 步行", route: "由 Burger Yo 步行約 2 分鐘即入白淺灘懸崖海濱步道" },
          art: {
            src: "./assets/spots/songdo-huinnyeoul.jpg",
            caption: "影島白淺灘懸崖純白聚落、海岸石階散步路與遠方松島跨海纜車海景"
          },
          desc: "依傍影島陡峭海岸懸崖而建的藍白聚落，電影《辯護人》取景地。沿著上方海景小徑或下方彩虹階梯「絕影海岸散步路」漫步，眼前盡是波光粼粼的外海與遠洋船隻。",
          cutId: "cut-huinnyeoul",
          naverQuery: "흰여울문화마을",
          googleQuery: "Huinnyeoul Culture Village Busan",
          links: [
            { label: "景點介紹 ↗", url: "https://tsnio.com/huinnyeoul-culture-village/" }
          ]
        },
        {
          id: "d3-cafeage",
          time: "16:30",
          phase: "sunset",
          period: "SUNSET",
          cat: "food",
          catLabel: "OCEAN CAFE · 夕陽咖啡",
          badge: "巨幅落地窗",
          badgeTone: "ocean",
          title: "Cafe Age",
          subtitle: "카페 아게 · 影島挑高階梯式極簡海景咖啡廳",
          transit: { mode: "walk", tag: "🚶 海岸散步", route: "沿白淺灘／絕影海岸散步路向南漫步約 15 分鐘" },
          desc: "擁有整面挑高三層樓巨幅落地玻璃窗的影島指標海景咖啡廳（原 Thrill on the Mug），階梯式劇院座位讓每一排都能無遮蔽飽覽冬季金色夕陽沉入海平面的魔幻瞬間。",
          naverQuery: "카페 아게 영도",
          googleQuery: "Cafe Age Yeongdo Busan",
          phraseTab: "cafe",
          links: [
            { label: "咖啡廳介紹 ↗", url: "https://journey.tw/cafe-age-busan/" }
          ]
        },
        {
          id: "d3-seolleongtang",
          time: "DINNER",
          phase: "night",
          period: "NIGHT",
          cat: "food",
          catLabel: "DINING · 老字號湯品",
          title: "南浦雪濃湯",
          subtitle: "남포설렁탕 · 南浦洞老字號濃郁牛骨雪濃湯",
          transit: { mode: "taxi", tag: "🚕 計程車", route: "由影島 Cafe Age 搭計程車跨影島大橋至南浦雪濃湯（約 10–12 分鐘）" },
          desc: "搭車跨過影島大橋回到南浦洞商圈，品嚐傳承數十年的濃醇牛骨雪濃湯。乳白高湯溫潤甘醇，內含軟嫩牛肉片與麵線，在冬夜裡喝上一碗通體舒暢。",
          tip: "雪濃湯上桌時為無鹽原湯，請先嚐一口原味，再依個人喜好加入桌上的粗海鹽、黑胡椒、蔥花與爽脆蘿蔔泡菜湯汁調味！",
          naverQuery: "남포설렁탕",
          googleQuery: "Nampo Seolleongtang Busan",
          taxiDestId: "dest-nampo",
          phraseTab: "dining",
          links: [
            { label: "食記介紹 ↗", url: "https://bobbytravel.tw/nampo-seolleongtang/" }
          ]
        },
        {
          id: "d3-lottemart",
          time: "20:00",
          phase: "night",
          period: "NIGHT",
          cat: "shop",
          catLabel: "MART · 超市採買",
          badge: "護照即時退稅",
          badgeTone: "gold",
          title: "樂天超市 光復店",
          subtitle: "롯데마트 광복점 · 韓國零食伴手禮一站買齊",
          transit: { mode: "walk", tag: "🚶 步行", route: "由南浦雪濃湯沿光復路商圈步行約 8–10 分鐘" },
          desc: "與地鐵南浦站直通的大型超市，從韓國海苔、HBAF 杏仁果、ZERO 無糖軟糖、聯名餅乾到韓系保養品應有盡有，回程前一晚一次補齊伴手禮！",
          tip: "請隨身攜帶「護照正本」，單筆滿 ₩15,000 即可在超市退稅專用收銀台直接以免稅價結帳（Immediate Tax Refund）；12/30 為週三正常營業至 23:00。",
          naverQuery: "롯데마트 광복점",
          googleQuery: "Lotte Mart Gwangbok Store",
          phraseTab: "taxfree",
          links: [
            { label: "採買攻略 ↗", url: "https://bobbytravel.tw/lotte-mart-busan/" }
          ]
        },
        {
          id: "d3-return-hotel",
          time: "RETURN",
          phase: "night",
          period: "NIGHT",
          cat: "transit",
          catLabel: "METRO · 返回旅館",
          badge: "西面站轉乘",
          badgeTone: "ocean",
          title: "返回 JB Plus Hotel",
          subtitle: "남포역 → 서면역（轉 2 號線）→ 해운대역",
          transit: { mode: "metro", tag: "🚇 地鐵 1→2 號線", route: "地鐵 1 號線：南浦–西面 ➔ 地鐵 2 號線：西面–海雲台（5 號出口電梯）" },
          desc: "樂天超市光復店B1連通道即可直通地鐵 1 號線「南浦站」，搭至「西面站」站內轉乘 2 號線返回海雲台連泊飯店。"
        }
      ]
    },

    {
      day: 4,
      numeral: "04",
      date: "12.31",
      dateFull: "12/31 (四)",
      weekday: "THU",
      isoDate: "2026-12-31",
      krArea: "해운대 · 해리단길",
      enArea: "HAERIDAN-GIL & HOMEWARD",
      area: "海理團・賦歸",
      shortTitle: "海理團路・賦歸",
      title: "海雲台悠閒早晨・三麗鷗與海理團路選品・鮮甜鱈魚湯賦歸",
      summary: "2026 最後一日悠閒享用奶油布里歐厚蛋吐司，退房寄放行李後順遊龜南路三麗鷗粉紅獨棟地標，再漫步海理團路挑選原創設計選物與手作奶油夾心餅乾，午餐於舒暢鱈魚湯海雲台店暖胃收尾，晚間搭星宇航空返台跨年。",
      highlights: ["EGG DROP 早餐", "三麗鷗俱樂部", "海理團路選物", "舒暢鱈魚湯海雲台店", "JX903 返台"],
      sceneType: "sky-capsule",
      horizonLabel: "GUNAM-RO SANRIO ── HAERIDAN-GIL ── COD SOUP ── PUS AIRPORT",
      weather: {
        location: "海雲台・海理團路 · 해리단길",
        lat: 35.1634,
        lon: 129.1589,
        fallbackDesc: "陰天偶雨",
        fallbackMin: 4,
        fallbackMax: 10,
        fallbackRain: 45,
        windNote: "預報多雲陰天偶有微雨 · 三麗鷗、海理團路室內選物與熱湯行程從容不受影響",
        outfit: "防潑水保暖外套＋隨身摺疊傘＋舒適內搭（全數站點皆在海雲台站周邊步行圈內，地鐵轉輕軌直達機場免淋雨）"
      },
      horizonStops: [
        { idx: 1, targetId: "d4-eggdrop", label: "EGG DROP", sub: "厚蛋吐司" },
        { idx: 2, targetId: "d4-checkout", label: "退房寄行李", sub: "JB Plus" },
        { idx: 3, targetId: "d4-sanrio", label: "三麗鷗", sub: "粉紅獨棟" },
        { idx: 4, targetId: "d4-luft", label: "LUFT MANSION", sub: "海理團路" },
        { idx: 5, targetId: "d4-badasand", label: "BADA SAND", sub: "奶油夾心餅" },
        { idx: 6, targetId: "d4-codsoup", label: "舒暢鱈魚湯", sub: "海雲台店" },
        { idx: 7, targetId: "d4-flight-back", label: "星宇 JX903", sub: "18:55 PUS" }
      ],
      items: [
        {
          id: "d4-eggdrop",
          time: "09:00",
          phase: "morning",
          period: "MORNING",
          cat: "food",
          catLabel: "BREAKFAST · 早晨吐司",
          title: "EGG DROP 海雲台店",
          subtitle: "에그드랍 해운대점 · 歲末早晨暖心奶油布里歐厚蛋吐司",
          transit: { mode: "walk", tag: "🚶 步行", route: "由 JB Plus Hotel 步行約 3 分鐘（海雲台站 7 號出口旁）" },
          desc: "歲末最後一天睡飽後，步行至飯店附近的 EGG DROP 嘗試不同口味（如蒜香培根起司或酪梨火腿），配上一杯熱拿鐵悠閒開啟早晨。",
          naverQuery: "에그드랍 해운대점",
          googleQuery: "EGG DROP Haeundae",
          phraseTab: "cafe",
          links: [
            { label: "食記介紹 ↗", url: "https://twobunnytravel.tw/egg-drop-busan/" }
          ]
        },
        {
          id: "d4-checkout",
          time: "10:00",
          phase: "morning",
          period: "CHECK-OUT",
          cat: "hotel",
          catLabel: "HOTEL · 退房寄行李",
          title: "JB Plus Hotel 退房",
          subtitle: "整理行李辦理退房 · 櫃檯暫存大型行李",
          transit: { mode: "walk", tag: "🚶 步行", route: "用完早餐步行約 3 分鐘返回飯店整理行李" },
          desc: "返回 JB Plus Hotel 整理戰利品、確認護照與退稅單據收妥，辦理退房並將行李箱暫存飯店櫃檯，輕裝展開海雲台選物巡禮。",
          naverQuery: "해운대 JB플러스호텔",
          googleQuery: "JB Plus Hotel Haeundae Busan"
        },
        {
          id: "d4-sanrio",
          time: "10:30",
          phase: "morning",
          period: "MORNING",
          cat: "shop",
          catLabel: "SELECT · 主題選物",
          title: "海雲台三麗鷗粉絲俱樂部",
          subtitle: "산리오러버스클럽 해운대 · 龜南路粉紅獨棟地標",
          transit: { mode: "walk", tag: "🚶 步行", route: "由 JB Plus Hotel 步行至龜南路約 2 分鐘即達" },
          desc: "整棟粉紅色外觀的夢幻三麗鷗主題空間！1 樓為官方限定周邊選物與點餐區，2–3 樓佈滿人魚漢頓、Hello Kitty、大耳狗、庫洛米與美樂蒂等超人氣角色打卡場景。",
          naverQuery: "산리오러버스클럽 해운대",
          googleQuery: "Sanrio Lovers Club Haeundae",
          links: [
            { label: "IG 實景貼文 ↗", url: "https://www.instagram.com/p/Dc4qlfbH6W3/" }
          ]
        },
        {
          id: "d4-luft",
          time: "11:30",
          phase: "midday",
          period: "MIDDAY",
          cat: "shop",
          catLabel: "SELECT · 海理團路",
          title: "LUFT MANSION",
          subtitle: "루프트맨션 해운대점 · 海理團路釜山原創極簡選物品牌",
          transit: { mode: "walk", tag: "🚶 步行", route: "由龜南路穿越海雲台站後方舊鐵道步入海理團路（約 7 分鐘）" },
          desc: "穿越舊海雲台車站鐵道步入文青氣息濃厚的「海理團路 (해리단길)」，造訪二樓木質純白空間的釜山原創選物店，挑選極簡設計帆布袋、老帽、牛奶玻璃杯與居家香氛。",
          naverQuery: "루프트맨션 해운대",
          googleQuery: "LUFT MANSION Haeundae",
          links: [
            { label: "海理團路攻略 ↗", url: "https://lizzzstyle.tw/haeridangil/" },
            { label: "IG 實景貼文 ↗", url: "https://www.instagram.com/p/DK6uvRvPf1F/", primary: true }
          ]
        },
        {
          id: "d4-badasand",
          time: "12:15",
          phase: "midday",
          period: "MIDDAY",
          cat: "shop",
          catLabel: "SOUVENIR · 海理團路伴手禮",
          badge: "人氣奶油夾心",
          badgeTone: "coral",
          title: "BUSAN BADA SAND",
          subtitle: "부산바다샌드 · 釜山海鷗焦糖蜂蜜奶油夾心餅乾",
          transit: { mode: "walk", tag: "🚶 步行", route: "於海理團路內步行約 1 分鐘即達" },
          desc: "從 LUFT MANSION 步行 1 分鐘即達！純白韓屋庭院店面販售釜山最具代表性的精緻伴手禮，香酥餅乾夾入釜山機張蜂場蜂蜜熬製的流心焦糖與香濃法國奶油。",
          tip: "常溫可保存約 10 天、冷藏風味更佳，可直接手提或裝箱作為跨年伴手禮；滿 ₩15,000 支援退稅。",
          naverQuery: "부산바다샌드",
          googleQuery: "BUSAN BADA SAND Haeundae",
          phraseTab: "taxfree",
          links: [
            { label: "伴手禮介紹 ↗", url: "https://bobbytravel.tw/busan-bada-sand/" }
          ]
        },
        {
          id: "d4-codsoup",
          time: "LUNCH",
          phase: "midday",
          period: "AFTERNOON",
          cat: "food",
          catLabel: "DINING · 海雲台名物",
          title: "舒暢鱈魚湯 海雲台店",
          subtitle: "속씨원한대구탕 해운대점 · 清甜暖胃鮮鱈魚湯（近海雲台站 7 號出口）",
          transit: { mode: "walk", tag: "🚶 步行", route: "由海理團路穿過海雲台站往南步行約 8 分鐘（해운대로570번길 11 2F）" },
          desc: "釜山老饕一致推崇的鱈魚湯代表名店海雲台分店！位於海雲台站與龜南路西側巷內二樓，碗中盛滿大塊厚實、潔白細嫩的鱈魚肉，清澈蘿蔔豆芽湯頭鮮甜回甘，還可加點滑嫩魚卵蛋捲，為釜山美食之旅畫下清爽滿足的句點。",
          tip: "海雲台店距離 JB Plus Hotel 步行僅約 4–5 分鐘！用完午餐散步回飯店領取寄存行李，即可由海雲台站（5 號出口電梯下樓）搭地鐵 2 號線至「沙上站」轉金海輕軌直達機場（全程約 65–70 分鐘，不受跨年傍晚車潮影響）。",
          codes: [
            { label: "海雲台店地址", value: "부산광역시 해운대구 해운대로570번길 11 2층" }
          ],
          naverQuery: "속씨원한대구탕 해운대점",
          googleQuery: "부산광역시 해운대구 해운대로570번길 11 속씨원한대구탕",
          phraseTab: "dining",
          links: [
            { label: "食記介紹 ↗", url: "https://bobbytravel.tw/soksiwonhan/" }
          ]
        },
        {
          id: "d4-flight-back",
          cardStyle: "ticket",
          ticketMeta: {
            type: "BOARDING PASS · STARLUX AIRWAYS",
            fromCode: "PUS",
            fromName: "釜山金海 T1 · 18:55",
            toCode: "TPE",
            toName: "桃園 T1 · 20:40",
            flightNo: "JX903",
            serial: "SLX-1231-JX903"
          },
          time: "18:55",
          phase: "night",
          period: "EVENING",
          cat: "flight",
          catLabel: "FLIGHT · 返台航班",
          badge: "2H 45M",
          badgeTone: "coral",
          title: "星宇航空 JX903",
          subtitle: "釜山金海機場第一航廈 (PUS T1) → 20:40 桃園機場 (TPE T1)",
          transit: { mode: "lightrail", tag: "🚇 地鐵＋輕軌", route: "地鐵 2 號線：海雲台–沙上 ➔ 釜山金海輕軌：沙上–機場（約 65–70 分鐘）" },
          desc: "搭乘金海輕軌抵達「機場站（공항역）」步行約 3 分鐘進入國際線航廈，辦理退稅刷單（若有紙本退稅單，先至 2 樓出境大廳海關機台掃描護照與單據，出境後領取退稅金）與星宇航空報到託運，滿載釜山冬日海風記憶返台。",
          naverQuery: "김해국제공항 국제선",
          googleQuery: "Gimhae International Airport International Terminal"
        },
        {
          id: "d4-pickup-back",
          time: "20:40",
          phase: "night",
          period: "HOMEWARD",
          cat: "transit",
          catLabel: "TRANSIT · 返家接送",
          badge: "專車已預約",
          badgeTone: "ocean",
          title: "抵達桃園機場第一航廈 ＆ 返程接送",
          subtitle: "預約專車接送平安返家跨年",
          transit: { mode: "shuttle", tag: "🚐 預約專車", route: "桃園機場第一航廈領取行李後搭專車返家" },
          desc: "台灣時間 20:40 抵達桃園國際機場第一航廈，領取託運行李後搭乘預約專車返家，趕在跨年倒數前溫暖到家！"
        }
      ]
    }
  ]
};
