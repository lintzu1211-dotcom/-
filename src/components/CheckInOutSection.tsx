import { useEffect, useState, type FormEvent } from "react";
import {
  Clock,
  Luggage,
  LogIn,
  LogOut,
  CheckCircle2,
  Bus,
} from "lucide-react";
import type { BookingRecord, CheckInOutRecord } from "../types";

interface CheckInOutSectionProps {
  bookings: BookingRecord[];
  records: CheckInOutRecord[];
  prefilledBookingCode: string;
  onAddRecord: (record: CheckInOutRecord) => void;
  onAdvanceStatus: (id: string) => void;
}

type ActiveTab = "check_in" | "check_out" | "luggage_shuttle";

export function CheckInOutSection({
  bookings,
  records,
  prefilledBookingCode,
  onAddRecord,
  onAdvanceStatus,
}: CheckInOutSectionProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>("check_in");
  const [bookingCode, setBookingCode] = useState<string>(
    prefilledBookingCode || bookings[0]?.bookingCode || "FL2026-881"
  );
  const [guestName, setGuestName] = useState<string>(
    bookings[0]?.guestName || "林陳秀英"
  );

  useEffect(() => {
    if (!prefilledBookingCode) return;
    setBookingCode(prefilledBookingCode);
    const matched = bookings.find((b) => b.bookingCode === prefilledBookingCode);
    if (matched) {
      setGuestName(matched.guestName);
    }
    setActiveTab("check_in");
  }, [prefilledBookingCode, bookings]);

  const [roomNumber, setRoomNumber] = useState<string>("203");
  const [timeInput, setTimeInput] = useState<string>("14:30");
  const [serviceMode, setServiceMode] = useState<string>(
    "大廳沙發專座由專人到席辦理（免站立排隊）"
  );
  const [luggageCount, setLuggageCount] = useState<number>(2);
  const [needsWheelchairEscort, setNeedsWheelchairEscort] = useState<boolean>(true);
  const [shuttleLocation, setShuttleLocation] = useState<string>(
    "台鐵福隆站無障礙出口"
  );
  const [notes, setNotes] = useState<string>("");
  const [submittedNotice, setSubmittedNotice] = useState<string>("");

  const handleTabSwitch = (tab: ActiveTab) => {
    setActiveTab(tab);
    setSubmittedNotice("");
    if (tab === "check_in") {
      setTimeInput("14:30");
      setServiceMode("大廳沙發專座由專人到席辦理（免站立排隊）");
    } else if (tab === "check_out") {
      setTimeInput("11:00");
      setServiceMode("房內一鍵快速退房（免至櫃檯排隊＋禮賓收行李）");
    } else {
      setTimeInput("14:20");
      setServiceMode("大門口輪椅迎賓＋專人行李搬運直達房內");
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const now = new Date().toLocaleString("zh-TW", {
      hour12: false,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });

    const newRecord: CheckInOutRecord = {
      id: `ci-${Date.now()}`,
      bookingCode: bookingCode.trim() || "現場登記",
      guestName: guestName.trim() || "貴賓",
      roomNumber: activeTab === "check_out" ? roomNumber.trim() || "未填寫" : "待分派低樓層無障礙房",
      type: activeTab,
      arrivalOrPickupTime: timeInput,
      serviceMode,
      luggageCount,
      needsWheelchairEscort,
      shuttleLocation:
        activeTab === "luggage_shuttle" ? shuttleLocation : "飯店大廳入口車道",
      notes: notes.trim(),
      status: "已預約排程",
      createdAt: now,
    };

    onAddRecord(newRecord);
    setSubmittedNotice(
      activeTab === "check_in"
        ? "已完成免排隊線上預辦入住！抵達時禮賓員將立即引導至專屬座位或直接進房。"
        : activeTab === "check_out"
          ? "已完成一鍵快速退房預約！無須至櫃檯排隊，禮賓員將於指定時間到房協助行李與輪椅移動。"
          : "已受理行李搬運與接駁預約！專人將於指定時間在約定地點持輪椅等候。"
    );
    setNotes("");
  };

  return (
    <section
      id="checkin-out"
      className="py-14 lg:py-18 bg-[var(--bg-canvas)] border-b border-[var(--border-color)] hc:border-b-2"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-sm font-semibold text-[var(--accent-text)] mb-2">
            尖峰免久候 · 行李搬運與輪椅移動接應
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            免排隊線上報到、快速退房與移動協助
          </h2>
          <p className="text-base text-[var(--text-secondary)] mt-2 max-w-2xl leading-relaxed">
            避開假日大廳人潮，行動不便者與高齡旅客可選擇大廳專座辦理、客房內辦理，並同步預約行李搬運與車站接駁。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Form */}
          <div className="lg:col-span-7 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-color)] hc:border-2 p-6 sm:p-8">
            <div
              role="tablist"
              aria-label="報到與移動協助類型"
              className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 bg-[var(--bg-muted)] border border-[var(--border-color)] rounded-xl mb-6"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "check_in"}
                onClick={() => handleTabSwitch("check_in")}
                className={`inline-flex items-center justify-center gap-2 py-3 px-3 min-h-[48px] text-sm sm:text-base font-semibold rounded-lg transition-colors cursor-pointer ${
                  activeTab === "check_in"
                    ? "bg-[var(--bg-surface)] text-[var(--accent-text)] shadow-sm hc:bg-[var(--accent-bg)] hc:text-[var(--accent-fg)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <LogIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>免排隊報到</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "check_out"}
                onClick={() => handleTabSwitch("check_out")}
                className={`inline-flex items-center justify-center gap-2 py-3 px-3 min-h-[48px] text-sm sm:text-base font-semibold rounded-lg transition-colors cursor-pointer ${
                  activeTab === "check_out"
                    ? "bg-[var(--bg-surface)] text-[var(--accent-text)] shadow-sm hc:bg-[var(--accent-bg)] hc:text-[var(--accent-fg)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>一鍵快速退房</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "luggage_shuttle"}
                onClick={() => handleTabSwitch("luggage_shuttle")}
                className={`inline-flex items-center justify-center gap-2 py-3 px-3 min-h-[48px] text-sm sm:text-base font-semibold rounded-lg transition-colors cursor-pointer ${
                  activeTab === "luggage_shuttle"
                    ? "bg-[var(--bg-surface)] text-[var(--accent-text)] shadow-sm hc:bg-[var(--accent-bg)] hc:text-[var(--accent-fg)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Luggage className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>接駁與行李協助</span>
              </button>
            </div>

            {submittedNotice && (
              <div
                role="status"
                className="mb-6 p-4 rounded-lg bg-[var(--accent-soft-bg)] border border-[var(--accent-text)] hc:border-2 flex items-start gap-3"
              >
                <CheckCircle2
                  className="w-5 h-5 text-[var(--accent-text)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-base font-medium text-[var(--text-primary)]">
                  {submittedNotice}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="ci-code"
                    className="block text-base font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    訂房編號
                  </label>
                  <input
                    id="ci-code"
                    type="text"
                    value={bookingCode}
                    onChange={(e) => setBookingCode(e.target.value)}
                    placeholder="例如：FL2026-881"
                    className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ci-guest"
                    className="block text-base font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    旅客姓名
                  </label>
                  <input
                    id="ci-guest"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="請輸入入住姓名"
                    className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeTab === "check_out" ? (
                  <div>
                    <label
                      htmlFor="ci-room"
                      className="block text-base font-semibold text-[var(--text-primary)] mb-1.5"
                    >
                      退房房號
                    </label>
                    <input
                      id="ci-room"
                      type="text"
                      required
                      value={roomNumber}
                      onChange={(e) => setRoomNumber(e.target.value)}
                      placeholder="例如：203"
                      className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg tabular-nums"
                    />
                  </div>
                ) : (
                  <div>
                    <label
                      htmlFor="ci-luggage"
                      className="block text-base font-semibold text-[var(--text-primary)] mb-1.5"
                    >
                      需協助搬運之行李件數
                    </label>
                    <select
                      id="ci-luggage"
                      value={luggageCount}
                      onChange={(e) => setLuggageCount(Number(e.target.value))}
                      className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg"
                    >
                      {[0, 1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n === 0 ? "無須行李搬運" : `${n} 件大件行李`}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="ci-time"
                    className="flex items-center gap-1.5 text-base font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    <Clock className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                    {activeTab === "check_out"
                      ? "預計退房離房時間"
                      : "預計抵達／接駁時間"}
                  </label>
                  <input
                    id="ci-time"
                    type="time"
                    value={timeInput}
                    onChange={(e) => setTimeInput(e.target.value)}
                    className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg tabular-nums"
                  />
                </div>
              </div>

              {activeTab === "luggage_shuttle" && (
                <div>
                  <label
                    htmlFor="ci-shuttle-loc"
                    className="flex items-center gap-1.5 text-base font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    <Bus className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                    接應地點選擇
                  </label>
                  <select
                    id="ci-shuttle-loc"
                    value={shuttleLocation}
                    onChange={(e) => setShuttleLocation(e.target.value)}
                    className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg"
                  >
                    <option value="台鐵福隆站無障礙出口">
                      台鐵福隆站無障礙出口（飯店無障礙復康接駁車）
                    </option>
                    <option value="飯店 1 樓大門口無障礙車道">
                      飯店 1 樓大門口無障礙車道（家屬自駕／計程車下車處）
                    </option>
                    <option value="地下室無障礙專屬停車位電梯口">
                      地下室無障礙專屬停車位電梯口
                    </option>
                  </select>
                </div>
              )}

              <div>
                <label
                  htmlFor="ci-mode"
                  className="block text-base font-semibold text-[var(--text-primary)] mb-1.5"
                >
                  服務方式選擇
                </label>
                <select
                  id="ci-mode"
                  value={serviceMode}
                  onChange={(e) => setServiceMode(e.target.value)}
                  className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg"
                >
                  {activeTab === "check_in" && (
                    <>
                      <option value="大廳沙發專座由專人到席辦理（免站立排隊）">
                        大廳沙發專座由專人到席辦理（免站立排隊）
                      </option>
                      <option value="先入客房休息，專人至房內辦理報到">
                        先入客房休息，專人至房內辦理報到
                      </option>
                      <option value="無障礙低檯面櫃檯快速領取房卡">
                        無障礙低檯面櫃檯快速領取房卡
                      </option>
                    </>
                  )}
                  {activeTab === "check_out" && (
                    <>
                      <option value="房內一鍵快速退房（免至櫃檯排隊＋禮賓收行李）">
                        房內一鍵快速退房（免至櫃檯排隊＋禮賓收行李）
                      </option>
                      <option value="帳單寄送電子信箱，門房協助推輪椅至乘車處">
                        帳單寄送電子信箱，門房協助推輪椅至乘車處
                      </option>
                    </>
                  )}
                  {activeTab === "luggage_shuttle" && (
                    <>
                      <option value="大門口輪椅迎賓＋專人行李搬運直達房內">
                        大門口輪椅迎賓＋專人行李搬運直達房內
                      </option>
                      <option value="福隆車站復康接駁＋雙人協助上下車與行李">
                        福隆車站復康接駁＋雙人協助上下車與行李
                      </option>
                      <option value="退房時至客房搬運行李並護送至上車處">
                        退房時至客房搬運行李並護送至上車處
                      </option>
                    </>
                  )}
                </select>
              </div>

              <div className="p-4 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-color)] hc:border-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={needsWheelchairEscort}
                    onChange={(e) => setNeedsWheelchairEscort(e.target.checked)}
                    className="w-5 h-5 accent-[#0E5A6F]"
                  />
                  <span className="text-base font-medium text-[var(--text-primary)]">
                    需要禮賓人員備妥輪椅並全程推助引導至客房／餐廳／乘車處
                  </span>
                </label>
              </div>

              <div>
                <label
                  htmlFor="ci-notes"
                  className="block text-base font-semibold text-[var(--text-primary)] mb-1.5"
                >
                  補充說明（例如車號、列車班次或特殊輔具需求）
                </label>
                <input
                  id="ci-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="例如：白色休旅車 ABC-1234、需協助將摺疊輪椅搬下車"
                  className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 min-h-[52px] text-base font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] rounded-lg hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
              >
                {activeTab === "check_in"
                  ? "送出免排隊線上預辦入住"
                  : activeTab === "check_out"
                    ? "送出一鍵快速退房與行李協助"
                    : "送出接駁與行李搬運預約"}
              </button>
            </form>
          </div>

          {/* Right: Live Dispatch Schedule */}
          <div className="lg:col-span-5 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-color)] hc:border-2 p-6 sm:p-8">
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
              已預約之報到與移動協助排程
            </h3>
            <p className="text-sm text-[var(--text-muted)] mb-6">
              飯店禮賓團隊將依照以下時間準時於現場等候，您也可直接更新目前進度。
            </p>

            <div className="space-y-4">
              {records.map((rec) => (
                <div
                  key={rec.id}
                  className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-color)] hc:border-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm mb-2">
                    <span className="font-semibold text-[var(--accent-text)] tabular-nums">
                      {rec.bookingCode} · 預定 {rec.arrivalOrPickupTime}
                    </span>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {rec.status}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-[var(--text-primary)] mb-1">
                    {rec.serviceMode}
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)]">
                    旅客：{rec.guestName} · 行李 {rec.luggageCount} 件
                    {rec.needsWheelchairEscort ? " · 含專人輪椅引導" : ""}
                  </p>
                  {rec.shuttleLocation && (
                    <p className="text-sm text-[var(--text-muted)] mt-1">
                      接應點：{rec.shuttleLocation}
                    </p>
                  )}
                  {rec.notes && (
                    <p className="text-sm text-[var(--text-muted)] mt-1">
                      備註：{rec.notes}
                    </p>
                  )}

                  {rec.status !== "已完成服務" && (
                    <button
                      type="button"
                      onClick={() => onAdvanceStatus(rec.id)}
                      className="mt-3 px-3.5 py-2 min-h-[40px] text-sm font-semibold text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg hover:bg-[var(--bg-muted)] cursor-pointer"
                    >
                      {rec.status === "已預約排程"
                        ? "更新為：禮賓員前往中"
                        : "標記為：已完成服務"}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
