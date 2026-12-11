import type {
  BookingRecord,
  CheckInOutRecord,
  DiningRequest,
  FacilityGuideItem,
  FeedbackTicket,
  RoomSupportTicket,
  RoomType,
} from "../types";

export const HERO_IMAGE_URL = "/src/assets/images/fulong_resort_hero_1797000687525.jpg";
export const DINING_IMAGE_URL = "/src/assets/images/friendly_dining_lounge_1797000688616.jpg";

export const FACILITY_GUIDES: FacilityGuideItem[] = [
  {
    id: "guide-room",
    category: "room",
    categoryLabel: "無障礙客房",
    title: "無障礙海景客房動線與床邊呼救",
    location: "飯店 2 樓及 3 樓電梯口最近區",
    keySpecs: "入口門寬 95 公分 · 輪椅迴轉半徑 160 公分 · 床面高度 48 公分",
    imageUrl: "/src/assets/images/accessible_ocean_room_1797000687563.jpg",
    imageAlt: "福容大飯店福隆無障礙海景客房寬敞平坦木地板與海景窗",
    summary:
      "全室採零門檻平滑木質地板與防滑地毯，輪椅與助行器可自由迴轉直達陽台與衛浴，降低高齡與行動不便旅客碰撞跌倒風險。",
    usageSteps: [
      "房門採低阻力感應門鎖與寬幅門扇，輪椅單人即可輕鬆推開進入。",
      "床邊兩側皆設有大按鍵照明總開關與緊急通話拉鈴，按壓後 10 秒內由 24 小時值班中心接聽。",
      "門鈴同步連動床頭可視化閃光提示燈，聽障旅客也能清楚辨識房務或送餐人員到訪。",
    ],
    safetyNotes: [
      "可免費預約加裝床邊安全護欄與大字體電視遙控器。",
      "如需電動輪椅充電，書桌下方備有低位（45 公分高）專用插座。",
    ],
  },
  {
    id: "guide-bathroom",
    category: "room",
    categoryLabel: "防積水無障礙衛浴",
    title: "零門檻推入式淋浴與防積水排水設計",
    location: "所有無障礙愛心客房標配",
    keySpecs: "微傾斜石材地面 · 隱藏式線型快速排水溝 · 雙側 L 型不鏽鋼扶手",
    imageUrl: "/src/assets/images/barrier_free_bathroom_1797000687935.jpg",
    imageAlt: "福容大飯店福隆無障礙衛浴零門檻淋浴間、洗澡椅與快速排水溝",
    summary:
      "針對無障礙浴室常見的積水濕滑痛點，全面導入線型快速排水槽與止滑係數石材地磚，並配置壁掛式折疊洗澡椅與恆溫防燙蓮蓬頭。",
    usageSteps: [
      "洗澡椅位於淋浴龍頭左側牆面，輕輕向下扳動即可穩固承重（耐重 150 公斤）。",
      "水龍頭採撥桿式恆溫控制，預設安全溫度 38°C，避免高齡旅客誤觸過熱水溫。",
      "淋浴間與洗手台下方採懸空淨空設計，輪椅可直接向前推入使用鏡面與面盆。",
    ],
    safetyNotes: [
      "浴室馬桶旁及淋浴區皆設有緊急拉鈴，拉繩延伸至距地 15 公分處。",
      "若使用後發現排水變慢或地面積水，請於本系統「客房需求」一鍵通報，15 分鐘內專人到場刮水處理。",
    ],
  },
  {
    id: "guide-hotspring",
    category: "hotspring",
    categoryLabel: "福隆海洋溫泉",
    title: "海洋溫泉無障礙入池規範與湯屋預約",
    location: "飯店 1 樓溫泉中心（電梯無障礙直達）",
    keySpecs: "無障礙入池斜坡 · 雙側安全扶手 · 泉溫 40°C–42°C · 獨立無障礙湯屋",
    imageUrl: "/src/assets/images/ocean_hot_spring_1797000689723.jpg",
    imageAlt: "福隆海洋溫泉設有雙側不鏽鋼扶手與平緩止滑入池斜坡",
    summary:
      "福隆海洋溫泉為稀有「氯化物碳酸氫鈉泉」，溫泉區全線無階梯障礙。針對高齡者與行動不便旅客提供斜坡入池設計與獨立無障礙湯屋選擇。",
    usageSteps: [
      "輪椅可直接推入 1 樓溫泉更衣室，內設寬敞無障礙更衣間與防滑乾燥座椅。",
      "大眾池主池設有平緩止滑斜坡與雙側不鏽鋼扶手；若需完全隱私或家屬異性陪同協助，可免費升級預約「無障礙獨立湯屋」（每日限量，建議訂房時或入住時先預約）。",
      "現場配有溫泉安全員，如需協助移位或同性別服務人員攙扶入池，可隨時舉手或按服務鈴。",
    ],
    safetyNotes: [
      "高齡或心血管慢性病旅客，建議單次浸泡 10 至 15 分鐘即可起身休息並補充溫開水。",
      "起身離池時請先坐於池階休息 1 分鐘，確認無頭暈後再握緊扶手緩慢站起。",
      "飯後 1 小時內、空腹或飲酒後請勿入浴；使用輔具或輪椅者建議由親友陪伴同行。",
    ],
  },
  {
    id: "guide-mobility",
    category: "mobility",
    categoryLabel: "全館動線與輔具",
    title: "大廳坡道、語音電梯與免費輔具借用清單",
    location: "飯店全區公共空間及 1 樓禮賓櫃檯",
    keySpecs: "坡道坡度 1:12 平緩設計 · 電梯點字及語音報層 · 24 小時行李與接駁支援",
    imageAlt: "全館無障礙動線與輔具借用說明圖卡",
    summary:
      "從大門口下車處、大廳報到區、電梯廳到餐廳與海岸步道入口，全館皆採用 1:12 以下平緩坡道與自動感應門，並備齊各類輔具供旅客免費借用。",
    usageSteps: [
      "抵達大門前可透過本系統預約「門口輪椅迎賓＋行李直達房內」，禮賓人員會於指定時間在車道旁等候。",
      "館內所有客用電梯均設有低位操作面板（距地 95 公分）、點字按鍵、清晰語音樓層播報及三面扶手。",
      "免費借用項目：手動輕便輪椅、助行器、四腳拐杖、浴室防滑洗澡椅、加高馬桶坐墊、床邊護欄、震動鬧鐘。",
    ],
    safetyNotes: [
      "前往福隆海水浴場與沙灘區時，館方提供沙灘專用寬輪輪椅免費預約體驗（請提前 2 小時預約）。",
      "台鐵福隆站無障礙復康接駁車每日定時發車，行動不便旅客可預約專車接送。",
    ],
  },
];

export const ROOM_TYPES: RoomType[] = [
  {
    id: "accessible-ocean",
    name: "無障礙海景雙床房（愛心友善首選）",
    subtitle: "零門檻全平動線 · 防積水推入式淋浴 · 近電梯",
    accessibilityTier: "最高等級無障礙認證房型",
    specs: "14 坪 · 兩小床（可併床）· 門寬 95 公分 · 1 至 2 位入住",
    pricePerNight: 6800,
    imageUrl: "/src/assets/images/accessible_ocean_room_1797000687563.jpg",
    imageAlt: "無障礙海景雙床房寬敞空間與面向大海景觀",
    recommendedFor: "輪椅使用者、高齡長輩、需要無障礙衛浴與緊急呼救設備之旅客",
    features: [
      "全室無門檻平坦木地板，輪椅迴轉半徑達 160 公分",
      "微傾斜石材地磚＋線型快速排水溝，徹底防止浴室積水滑倒",
      "壁掛折疊洗澡椅、雙側安全扶手、床頭與浴室雙緊急拉鈴",
      "可視化門鈴閃燈及大字體照明開關，距電梯步行僅 8 公尺",
    ],
  },
  {
    id: "senior-pacific-twin",
    name: "樂齡海景雙人房（平緩空間）",
    subtitle: "低床架好上下床 · 止滑衛浴地磚 · 雙面採光",
    accessibilityTier: "高齡友善設計房型",
    specs: "13 坪 · 兩中床（床高 46 公分）· 乾濕分離止滑浴室",
    pricePerNight: 7400,
    imageUrl: "/src/assets/images/barrier_free_bathroom_1797000687935.jpg",
    imageAlt: "樂齡海景雙人房防滑衛浴與安全扶手配置",
    recommendedFor: "銀髮長輩夫妻、膝蓋較不便或需加裝洗澡椅與床邊護欄之旅客",
    features: [
      "特調 46 公分低床架高度，起身不費力，可加裝安全床護欄",
      "浴室配置防滑墊、淋浴扶手與恆溫防燙花灑",
      "夜間床底自動感應柔光小夜燈，半夜起床上廁所更安全",
      "含田園咖啡廳高齡友善軟質/低鈉早餐 2 客",
    ],
  },
  {
    id: "family-ocean-suite",
    name: "海景和洋家庭房（三代同堂連通）",
    subtitle: "寬敞客廳動線 · 適合長輩與照顧者同住",
    accessibilityTier: "寬敞三代同遊友善房型",
    specs: "18 坪 · 雙大床＋平緩木質休憩區 · 最多 4 位入住",
    pricePerNight: 9600,
    imageUrl: "/src/assets/images/fulong_resort_hero_1797000687525.jpg",
    imageAlt: "海景和洋家庭房寬敞海岸度假視野",
    recommendedFor: "陪伴高齡長輩或身障家人出遊之家庭旅客，兼顧照護與舒適隱私",
    features: [
      "客廳與臥室動線寬敞無雜物，方便推車或助行器通行",
      "可免費加借防滑洗澡椅、加高馬桶座與輪椅停放空間",
      "贈送海洋溫泉大眾池體驗與專人行李直達客房服務",
      "優先安排鄰近電梯之中低樓層，減少移動疲勞",
    ],
  },
];

export const ACCESSIBILITY_AIDS = [
  "輪椅（免費借用）",
  "浴室防滑洗澡椅",
  "加高馬桶坐墊",
  "床邊安全護欄",
  "助行器 / 四腳拐杖",
  "大字體遙控器與震動鬧鐘",
  "無障礙專屬停車位預留",
];

export const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: "bk-sample-1",
    bookingCode: "FL2026-881",
    roomId: "accessible-ocean",
    roomName: "無障礙海景雙床房（愛心友善首選）",
    checkInDate: "2026-12-12",
    checkOutDate: "2026-12-14",
    guests: 2,
    guestName: "林陳秀英 女士（林先生陪同）",
    phone: "0912-345-678",
    checkInStyle: "lobby_seat",
    aidsRequested: ["輪椅（免費借用）", "浴室防滑洗澡椅", "無障礙專屬停車位預留"],
    needsShuttle: true,
    notes: "搭乘台鐵自強號 14:20 抵達福隆站，希望安排低樓層近電梯房間。",
    status: "已確認訂房",
    createdAt: "2026-12-11 09:30",
  },
];

export const INITIAL_CHECKINS: CheckInOutRecord[] = [
  {
    id: "ci-sample-1",
    bookingCode: "FL2026-881",
    guestName: "林陳秀英",
    roomNumber: "203（無障礙海景房）",
    type: "luggage_shuttle",
    arrivalOrPickupTime: "14:20",
    serviceMode: "福隆火車站無障礙接駁＋大門口輪椅與行李接應",
    luggageCount: 2,
    needsWheelchairEscort: true,
    shuttleLocation: "台鐵福隆站無障礙出口",
    notes: "共 2 件大型行李，需 1 台標準輪椅於門口接應。",
    status: "已預約排程",
    createdAt: "2026-12-11 10:15",
  },
];

export const INITIAL_ROOM_SUPPORTS: RoomSupportTicket[] = [
  {
    id: "rs-sample-1",
    roomNumber: "203",
    category: "bathroom_drainage",
    categoryLabel: "浴室積水排除與乾燥檢查",
    priority: "緊急優先（15分鐘內到場）",
    details: "淋浴後希望房務協助刮水乾燥並確認線型排水槽暢通，另多鋪一條止滑腳踏墊。",
    status: "專人前往中",
    assignedTeam: "無障礙房務快速應變組",
    createdAt: "2026-12-11 11:05",
  },
];

export const INITIAL_DINING_REQUESTS: DiningRequest[] = [
  {
    id: "dn-sample-1",
    restaurant: "田園咖啡廳（1 樓無障礙平面直達）",
    dateTime: "2026-12-12 18:00 晚餐",
    guests: 2,
    guestName: "林陳秀英",
    roomNumber: "203",
    dietaryOptions: ["軟質好咀嚼餐點", "低鈉少鹽料理", "全熟溫熱飲食"],
    seatingNeeds: ["輪椅直入無障礙桌位", "服務人員桌邊端送餐點（免起身排隊）"],
    notes: "海鮮請去殼去刺，熱湯請不要太燙。",
    status: "餐廳已備註確認",
    createdAt: "2026-12-11 10:40",
  },
];

export const INITIAL_FEEDBACKS: FeedbackTicket[] = [
  {
    id: "fb-sample-1",
    caseCode: "FB-1042",
    category: "無障礙設施與浴室安全",
    urgency: "緊急問題（15分鐘內主管聯繫）",
    roomNumber: "203",
    guestName: "陳建國",
    contactPhone: "0933-888-210",
    content: "昨晚淋浴時發現靠門側排水略慢有些許積水，希望工程與房務能檢修並補充乾燥毛巾。",
    status: "主管回覆確認",
    hotelReply:
      "非常感謝您的即時反映！工程與房務主管已於 12 分鐘內完成現場排水溝清淤測試與地面乾燥擦拭，並加鋪高止滑地墊，後續住宿期間若有任何不便請隨時按呼叫鈕，我們立即為您處理。",
    createdAt: "2026-12-11 08:50",
  },
];
