import { useState, type FormEvent } from "react";
import {
  Droplets,
  Sparkles,
  Luggage,
  Accessibility,
  Utensils,
  Check,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { DINING_IMAGE_URL } from "../data/hotelData";
import type {
  DiningRequest,
  RoomSupportCategory,
  RoomSupportTicket,
} from "../types";
import { SafeImage } from "./SafeImage";

interface RoomSupportAndDiningSectionProps {
  roomTickets: RoomSupportTicket[];
  onCreateRoomTicket: (ticket: RoomSupportTicket) => void;
  onAdvanceRoomTicket: (id: string) => void;
  diningRequests: DiningRequest[];
  onCreateDiningRequest: (req: DiningRequest) => void;
}

const SUPPORT_ACTIONS: Array<{
  id: RoomSupportCategory;
  title: string;
  desc: string;
  team: string;
  defaultPriority: RoomSupportTicket["priority"];
  icon: typeof Droplets;
}> = [
  {
    id: "bathroom_drainage",
    title: "浴室積水排除與止滑處理",
    desc: "房務 15 分鐘內到場刮水乾燥、疏通排水槽並加鋪防滑墊",
    team: "無障礙房務快速應變組",
    defaultPriority: "緊急優先（15分鐘內到場）",
    icon: Droplets,
  },
  {
    id: "extra_cleaning",
    title: "加強客房清潔與消毒",
    desc: "針對地面、床單、扶手與衛浴設備立即重新清潔除菌",
    team: "客房品質督導小組",
    defaultPriority: "緊急優先（15分鐘內到場）",
    icon: Sparkles,
  },
  {
    id: "luggage_mobility",
    title: "行李搬運與館內輪椅移動",
    desc: "專人至房門口協助提領行李或推扶輪椅前往餐廳／溫泉區",
    team: "大廳禮賓移動協助組",
    defaultPriority: "一般服務（30分鐘內到場）",
    icon: Luggage,
  },
  {
    id: "aid_rental",
    title: "免費輔具與安全設備送房",
    desc: "送達洗澡椅、加高馬桶墊、床邊護欄、助行器或大字遙控器",
    team: "無障礙輔具整備組",
    defaultPriority: "一般服務（30分鐘內到場）",
    icon: Accessibility,
  },
];

const DIETARY_OPTIONS = [
  "軟質好咀嚼餐點",
  "食材細切／去骨去刺",
  "低鈉少鹽清淡料理",
  "減糖／長輩健康配方",
  "全熟溫熱飲食",
];

const SEATING_OPTIONS = [
  "輪椅直入無障礙桌位（寬距 130cm）",
  "服務人員桌邊端送餐點（免起身排隊取餐）",
  "鄰近餐廳入口與無障礙洗手間座位",
  "大字體圖文菜單與專人解說",
];

export function RoomSupportAndDiningSection({
  roomTickets,
  onCreateRoomTicket,
  onAdvanceRoomTicket,
  diningRequests,
  onCreateDiningRequest,
}: RoomSupportAndDiningSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<RoomSupportCategory>("bathroom_drainage");
  const [roomNumber, setRoomNumber] = useState<string>("203");
  const [supportDetails, setSupportDetails] = useState<string>("");
  const [supportSavedMsg, setSupportSavedMsg] = useState<string>("");

  const [restaurant, setRestaurant] = useState<string>(
    "田園咖啡廳（1 樓無障礙平面直達）"
  );
  const [dateTime, setDateTime] = useState<string>("2026-12-12 18:00 晚餐");
  const [diningGuests, setDiningGuests] = useState<number>(2);
  const [diningGuestName, setDiningGuestName] = useState<string>("");
  const [diningRoomNumber, setDiningRoomNumber] = useState<string>("203");
  const [dietarySelected, setDietarySelected] = useState<string[]>([
    "軟質好咀嚼餐點",
    "低鈉少鹽清淡料理",
  ]);
  const [seatingSelected, setSeatingSelected] = useState<string[]>([
    "輪椅直入無障礙桌位（寬距 130cm）",
    "服務人員桌邊端送餐點（免起身排隊取餐）",
  ]);
  const [diningNotes, setDiningNotes] = useState<string>("");
  const [diningSavedMsg, setDiningSavedMsg] = useState<string>("");

  const activeSupportMeta =
    SUPPORT_ACTIONS.find((a) => a.id === selectedCategory) || SUPPORT_ACTIONS[0];

  const handleRoomSupportSubmit = (e: FormEvent) => {
    e.preventDefault();
    const now = new Date().toLocaleString("zh-TW", {
      hour12: false,
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });

    const ticket: RoomSupportTicket = {
      id: `rs-${Date.now()}`,
      roomNumber: roomNumber.trim() || "未填房號",
      category: activeSupportMeta.id,
      categoryLabel: activeSupportMeta.title,
      priority: activeSupportMeta.defaultPriority,
      details:
        supportDetails.trim() || `${activeSupportMeta.title}（請專人儘速協助）`,
      status: "已受理",
      assignedTeam: activeSupportMeta.team,
      createdAt: now,
    };

    onCreateRoomTicket(ticket);
    setSupportSavedMsg(
      `已通報「${activeSupportMeta.title}」至 ${ticket.roomNumber} 房，${activeSupportMeta.team}已接單前往處理。`
    );
    setSupportDetails("");
  };

  const toggleItem = (list: string[], value: string, setter: (v: string[]) => void) => {
    setter(
      list.includes(value) ? list.filter((x) => x !== value) : [...list, value]
    );
  };

  const handleDiningSubmit = (e: FormEvent) => {
    e.preventDefault();
    const now = new Date().toLocaleString("zh-TW", {
      hour12: false,
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });

    const req: DiningRequest = {
      id: `dn-${Date.now()}`,
      restaurant,
      dateTime,
      guests: diningGuests,
      guestName: diningGuestName.trim() || "住宿貴賓",
      roomNumber: diningRoomNumber.trim() || "203",
      dietaryOptions: dietarySelected,
      seatingNeeds: seatingSelected,
      notes: diningNotes.trim(),
      status: "餐廳已備註確認",
      createdAt: now,
    };

    onCreateDiningRequest(req);
    setDiningSavedMsg(
      `已將您的友善餐飲與無障礙座位需求送交「${restaurant}」主廚與外場領班。`
    );
    setDiningNotes("");
  };

  return (
    <section
      id="room-dining"
      className="py-14 lg:py-18 bg-[var(--bg-surface)] border-b border-[var(--border-color)] hc:border-b-2"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Part 1: Room Care & Accessibility Support */}
        <div>
          <div className="mb-8">
            <p className="text-sm font-semibold text-[var(--accent-text)] mb-2">
              即時派工 · 解決浴室積水、清潔不足與移動困難
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              客房需求與無障礙即時支援中心
            </h2>
            <p className="text-base text-[var(--text-secondary)] mt-2 max-w-2xl leading-relaxed">
              點選大圖示項目即可一鍵通知房務或禮賓人員到房協助，不用打多通電話反覆轉接。
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-[var(--bg-subtle)] rounded-xl border border-[var(--border-color)] hc:border-2 p-6 sm:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {SUPPORT_ACTIONS.map((action) => {
                  const Icon = action.icon;
                  const active = action.id === selectedCategory;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(action.id);
                        setSupportSavedMsg("");
                      }}
                      className={`p-4 rounded-xl border text-left transition-colors cursor-pointer hc:border-2 ${
                        active
                          ? "bg-[var(--bg-surface)] border-[var(--accent-text)] ring-2 ring-[var(--accent-text)]/25"
                          : "bg-[var(--bg-surface)] border-[var(--border-color)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <Icon
                          className={`w-6 h-6 shrink-0 ${
                            active
                              ? "text-[var(--accent-text)]"
                              : "text-[var(--text-secondary)]"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-base font-bold text-[var(--text-primary)]">
                          {action.title}
                        </span>
                      </div>
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                        {action.desc}
                      </p>
                    </button>
                  );
                })}
              </div>

              {supportSavedMsg && (
                <div
                  role="status"
                  className="mb-5 p-4 rounded-lg bg-[var(--accent-soft-bg)] border border-[var(--accent-text)] hc:border-2 flex items-start gap-3"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[var(--accent-text)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-base font-medium text-[var(--text-primary)]">
                    {supportSavedMsg}
                  </p>
                </div>
              )}

              <form onSubmit={handleRoomSupportSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rs-room"
                      className="block text-base font-semibold text-[var(--text-primary)] mb-1.5"
                    >
                      您的房號（必填）
                    </label>
                    <input
                      id="rs-room"
                      type="text"
                      required
                      value={roomNumber}
                      onChange={(e) => setRoomNumber(e.target.value)}
                      placeholder="例如：203"
                      className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg tabular-nums"
                    />
                  </div>
                  <div>
                    <span className="block text-base font-semibold text-[var(--text-primary)] mb-1.5">
                      系統派工標準時效
                    </span>
                    <div className="px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-lg text-[var(--text-primary)] flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                      <span>{activeSupportMeta.defaultPriority}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rs-details"
                    className="block text-base font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    具體需求說明（選填）
                  </label>
                  <textarea
                    id="rs-details"
                    rows={3}
                    value={supportDetails}
                    onChange={(e) => setSupportDetails(e.target.value)}
                    placeholder={
                      selectedCategory === "bathroom_drainage"
                        ? "例如：浴室淋浴區靠門側有積水、需要多鋪一條止滑墊或請工程查看排水..."
                        : selectedCategory === "extra_cleaning"
                          ? "例如：地面灰塵未清乾淨、需更換潔淨枕套與擦拭扶手..."
                          : "請填寫您的具體需求或希望房務到訪的時間..."
                    }
                    className="w-full px-4 py-3 text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 min-h-[52px] text-base font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] rounded-lg hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
                >
                  一鍵送出「{activeSupportMeta.title}」需求
                </button>
              </form>
            </div>

            <div className="lg:col-span-5 bg-[var(--bg-subtle)] rounded-xl border border-[var(--border-color)] hc:border-2 p-6 sm:p-8">
              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                客房需求即時處理進度
              </h3>
              <p className="text-sm text-[var(--text-muted)] mb-5">
                即時追蹤房務與禮賓團隊的處理狀態，確保每一項需求獲得妥善完成。
              </p>
              <div className="space-y-4">
                {roomTickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] hc:border-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm mb-1.5">
                      <span className="font-semibold text-[var(--accent-text)] tabular-nums">
                        {ticket.roomNumber} 房 · {ticket.createdAt}
                      </span>
                      <span className="font-bold text-[var(--text-primary)]">
                        {ticket.status}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-[var(--text-primary)]">
                      {ticket.categoryLabel}
                    </h4>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">
                      {ticket.details}
                    </p>
                    <p className="text-xs text-[var(--text-muted)] mt-2">
                      負責單位：{ticket.assignedTeam} · {ticket.priority}
                    </p>

                    {ticket.status !== "已完成處理" && (
                      <button
                        type="button"
                        onClick={() => onAdvanceRoomTicket(ticket.id)}
                        className="mt-3 px-3.5 py-2 min-h-[40px] text-sm font-semibold text-[var(--text-primary)] bg-[var(--bg-subtle)] border border-[var(--border-strong)] rounded-lg hover:bg-[var(--bg-muted)] cursor-pointer"
                      >
                        {ticket.status === "已受理"
                          ? "更新為：專人前往中"
                          : "旅客確認：已完成處理"}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Accessible & Senior-Friendly Dining */}
        <div className="pt-12 border-t border-[var(--border-color)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-8">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[var(--accent-text)] mb-2">
                友善用餐體驗 · 軟質料理與桌邊端送服務
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-3">
                高齡與身心障礙友善餐飲服務
              </h2>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed mb-5">
                田園咖啡廳與福粵樓全面採平面無障礙動線，桌距寬達 130 公分以上，輪椅可直接滑入桌面下方。我們特別為長輩與吞嚥咀嚼不便旅客提供客製料理與免排隊桌邊端送餐點服務。
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[var(--text-secondary)] pt-4 border-t border-[var(--border-color)]">
                <div>
                  <h3 className="font-bold text-[var(--text-primary)] mb-1">
                    田園咖啡廳（1 樓）
                  </h3>
                  <p className="tabular-nums">
                    早餐 07:00–10:00 · 晚餐 17:30–21:00
                  </p>
                  <p className="mt-1">
                    提供專人協助夾取自助餐點與端送至座位服務。
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-[var(--text-primary)] mb-1">
                    福粵樓中餐廳（2 樓電梯直達）
                  </h3>
                  <p className="tabular-nums">
                    午餐 11:30–14:00 · 晚餐 17:30–21:00
                  </p>
                  <p className="mt-1">
                    可依長輩牙口客製燉煮軟爛、去骨去刺、低油少鹽合菜。
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] rounded-xl overflow-hidden border border-[var(--border-color)] hc:border-2 bg-[var(--bg-muted)]">
                <SafeImage
                  src={DINING_IMAGE_URL}
                  alt="福容大飯店福隆寬敞無障礙餐廳與服務人員桌邊送餐"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleDiningSubmit}
              className="lg:col-span-7 bg-[var(--bg-subtle)] rounded-xl border border-[var(--border-color)] hc:border-2 p-6 sm:p-8 space-y-5"
            >
              <h3 className="flex items-center gap-2 text-xl font-bold text-[var(--text-primary)]">
                <Utensils className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
                <span>事前預約友善餐飲與無障礙座位</span>
              </h3>

              {diningSavedMsg && (
                <div
                  role="status"
                  className="p-4 rounded-lg bg-[var(--accent-soft-bg)] border border-[var(--accent-text)] hc:border-2 flex items-start gap-3"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[var(--accent-text)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-base font-medium text-[var(--text-primary)]">
                    {diningSavedMsg}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="dn-rest"
                    className="block text-base font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    用餐餐廳
                  </label>
                  <select
                    id="dn-rest"
                    value={restaurant}
                    onChange={(e) => setRestaurant(e.target.value)}
                    className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg"
                  >
                    <option value="田園咖啡廳（1 樓無障礙平面直達）">
                      田園咖啡廳（1 樓無障礙平面直達）
                    </option>
                    <option value="福粵樓中餐廳（2 樓電梯直達）">
                      福粵樓中餐廳（2 樓電梯直達）
                    </option>
                    <option value="客房內安靜送餐服務">
                      客房內安靜送餐服務（免外出用餐）
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="dn-time"
                    className="block text-base font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    預計用餐時段
                  </label>
                  <input
                    id="dn-time"
                    type="text"
                    value={dateTime}
                    onChange={(e) => setDateTime(e.target.value)}
                    className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="dn-name"
                    className="block text-base font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    訂位貴賓姓名
                  </label>
                  <input
                    id="dn-name"
                    type="text"
                    value={diningGuestName}
                    onChange={(e) => setDiningGuestName(e.target.value)}
                    placeholder="例如：林陳秀英"
                    className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg"
                  />
                </div>
                <div>
                  <label
                    htmlFor="dn-room"
                    className="block text-base font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    房號（選填）
                  </label>
                  <input
                    id="dn-room"
                    type="text"
                    value={diningRoomNumber}
                    onChange={(e) => setDiningRoomNumber(e.target.value)}
                    className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg tabular-nums"
                  />
                </div>
                <div>
                  <label
                    htmlFor="dn-guests"
                    className="block text-base font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    用餐人數
                  </label>
                  <select
                    id="dn-guests"
                    value={diningGuests}
                    onChange={(e) => setDiningGuests(Number(e.target.value))}
                    className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} 位用餐
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-base font-semibold text-[var(--text-primary)] mb-2">
                  高齡與健康飲食客製項目（可複選）
                </span>
                <div className="flex flex-wrap gap-2">
                  {DIETARY_OPTIONS.map((opt) => {
                    const active = dietarySelected.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          toggleItem(dietarySelected, opt, setDietarySelected)
                        }
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[42px] text-sm font-semibold rounded-lg border cursor-pointer hc:border-2 ${
                          active
                            ? "bg-[var(--accent-bg)] text-[var(--accent-fg)] border-[var(--accent-bg)]"
                            : "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-strong)] hover:bg-[var(--bg-muted)]"
                        }`}
                      >
                        {active && <Check className="w-4 h-4" aria-hidden="true" />}
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-base font-semibold text-[var(--text-primary)] mb-2">
                  無障礙座位與協助方式（可複選）
                </span>
                <div className="flex flex-wrap gap-2">
                  {SEATING_OPTIONS.map((opt) => {
                    const active = seatingSelected.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          toggleItem(seatingSelected, opt, setSeatingSelected)
                        }
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[42px] text-sm font-semibold rounded-lg border cursor-pointer hc:border-2 ${
                          active
                            ? "bg-[var(--accent-bg)] text-[var(--accent-fg)] border-[var(--accent-bg)]"
                            : "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-strong)] hover:bg-[var(--bg-muted)]"
                        }`}
                      >
                        {active && <Check className="w-4 h-4" aria-hidden="true" />}
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="dn-notes"
                  className="block text-base font-semibold text-[var(--text-primary)] mb-1.5"
                >
                  過敏原或特殊烹調備註
                </label>
                <input
                  id="dn-notes"
                  type="text"
                  value={diningNotes}
                  onChange={(e) => setDiningNotes(e.target.value)}
                  placeholder="例如：不吃甲殼類、熱湯微溫即可、需要吸管或防滑餐盤"
                  className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 min-h-[52px] text-base font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] rounded-lg hover:bg-[var(--accent-hover)] cursor-pointer"
              >
                送出友善餐飲與座位預約
              </button>
            </form>

            <div className="lg:col-span-5 bg-[var(--bg-subtle)] rounded-xl border border-[var(--border-color)] hc:border-2 p-6 sm:p-8">
              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                已確認之餐飲客製備註
              </h3>
              <p className="text-sm text-[var(--text-muted)] mb-5">
                餐廳現場主廚與服務領班已同步收到以下飲食及動線安排。
              </p>
              <div className="space-y-4">
                {diningRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-color)] hc:border-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm mb-1.5">
                      <span className="font-semibold text-[var(--accent-text)] tabular-nums">
                        {req.dateTime}
                      </span>
                      <span className="font-bold text-[var(--text-primary)]">
                        {req.status}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-[var(--text-primary)]">
                      {req.restaurant}
                    </h4>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">
                      {req.guestName}（{req.roomNumber} 房 · {req.guests} 位）
                    </p>
                    {req.dietaryOptions.length > 0 && (
                      <p className="text-sm text-[var(--text-muted)] mt-2">
                        飲食調整：{req.dietaryOptions.join("、")}
                      </p>
                    )}
                    {req.seatingNeeds.length > 0 && (
                      <p className="text-sm text-[var(--text-muted)] mt-1">
                        座位協助：{req.seatingNeeds.join("、")}
                      </p>
                    )}
                    {req.notes && (
                      <p className="text-sm text-[var(--text-muted)] mt-1">
                        備註：{req.notes}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
