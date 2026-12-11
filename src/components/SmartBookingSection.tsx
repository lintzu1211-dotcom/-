import { useState, type FormEvent } from "react";
import {
  Check,
  PhoneCall,
  CalendarDays,
  Users,
  ArrowRight,
  ArrowLeft,
  Accessibility,
  CheckCircle2,
} from "lucide-react";
import { ACCESSIBILITY_AIDS, ROOM_TYPES } from "../data/hotelData";
import type { BookingRecord } from "../types";
import { SafeImage } from "./SafeImage";

interface SmartBookingSectionProps {
  bookings: BookingRecord[];
  onCreateBooking: (booking: BookingRecord) => void;
  onJumpToCheckIn: (bookingCode: string) => void;
}

export function SmartBookingSection({
  bookings,
  onCreateBooking,
  onJumpToCheckIn,
}: SmartBookingSectionProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedRoomId, setSelectedRoomId] = useState<string>(ROOM_TYPES[0].id);
  const [checkInDate, setCheckInDate] = useState<string>("2026-12-18");
  const [checkOutDate, setCheckOutDate] = useState<string>("2026-12-20");
  const [guests, setGuests] = useState<number>(2);
  const [aidsRequested, setAidsRequested] = useState<string[]>([
    "浴室防滑洗澡椅",
  ]);
  const [needsShuttle, setNeedsShuttle] = useState<boolean>(true);
  const [guestName, setGuestName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [checkInStyle, setCheckInStyle] =
    useState<BookingRecord["checkInStyle"]>("lobby_seat");
  const [notes, setNotes] = useState<string>("");
  const [formError, setFormError] = useState<string>("");
  const [justBooked, setJustBooked] = useState<BookingRecord | null>(null);

  const [callbackOpen, setCallbackOpen] = useState(false);
  const [callbackPhone, setCallbackPhone] = useState("");
  const [callbackName, setCallbackName] = useState("");
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);

  const selectedRoom =
    ROOM_TYPES.find((r) => r.id === selectedRoomId) || ROOM_TYPES[0];

  const toggleAid = (aid: string) => {
    setAidsRequested((prev) =>
      prev.includes(aid) ? prev.filter((item) => item !== aid) : [...prev, aid]
    );
  };

  const handleSubmitBooking = (e: FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!guestName.trim()) {
      setFormError("請填寫入住旅客姓名，方便我們為您安排接待。");
      return;
    }
    if (!phone.trim() || phone.trim().length < 8) {
      setFormError("請填寫可聯繫的手機或市話號碼（至少 8 碼）。");
      return;
    }
    if (checkOutDate <= checkInDate) {
      setFormError("退房日期必須晚於入住日期。");
      return;
    }

    const code = `FL2026-${Math.floor(100 + Math.random() * 900)}`;
    const now = new Date().toLocaleString("zh-TW", {
      hour12: false,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });

    const newBooking: BookingRecord = {
      id: `bk-${Date.now()}`,
      bookingCode: code,
      roomId: selectedRoom.id,
      roomName: selectedRoom.name,
      checkInDate,
      checkOutDate,
      guests,
      guestName: guestName.trim(),
      phone: phone.trim(),
      checkInStyle,
      aidsRequested,
      needsShuttle,
      notes: notes.trim(),
      status: "已確認訂房",
      createdAt: now,
    };

    onCreateBooking(newBooking);
    setJustBooked(newBooking);
    setGuestName("");
    setPhone("");
    setNotes("");
  };

  const handleCallbackSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!callbackPhone.trim()) return;
    setCallbackSubmitted(true);
  };

  return (
    <section
      id="smart-booking"
      className="py-14 lg:py-18 bg-[var(--bg-surface)] border-b border-[var(--border-color)] hc:border-b-2"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-sm font-semibold text-[var(--accent-text)] mb-2">
              操作簡單 · 大字體三步驟完成預訂與輔具保留
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              高齡與無障礙友善智慧訂房
            </h2>
            <p className="text-base text-[var(--text-secondary)] mt-2 max-w-2xl leading-relaxed">
              清楚標示每間房型的無障礙認證等級與衛浴安全配置，免去複雜選項，同時免費預約輪椅、洗澡椅與車站接駁。
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setCallbackOpen((prev) => !prev);
              setCallbackSubmitted(false);
            }}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] text-base font-semibold text-[var(--accent-text)] bg-[var(--accent-soft-bg)] border border-[var(--accent-text)] hc:border-2 rounded-lg hover:bg-[var(--bg-muted)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <PhoneCall className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>長輩不方便操作？預約專人致電代訂</span>
          </button>
        </div>

        {callbackOpen && (
          <div className="mb-8 p-6 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] hc:border-2">
            {callbackSubmitted ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[var(--accent-text)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">
                      已收到您的專人代訂電話預約
                    </h3>
                    <p className="text-base text-[var(--text-secondary)] mt-1">
                      福隆訂房專員將於 10 分鐘內致電 {callbackPhone}
                      （{callbackName || "貴賓"}），以親切清楚的語速為您完成訂房與輔具確認。
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCallbackOpen(false)}
                  className="px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg hover:bg-[var(--bg-muted)] cursor-pointer shrink-0"
                >
                  關閉視窗
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleCallbackSubmit}
                className="flex flex-col lg:flex-row lg:items-end gap-4"
              >
                <div className="flex-1">
                  <label
                    htmlFor="cb-name"
                    className="block text-base font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    稱呼（例如：林先生 / 陳女士）
                  </label>
                  <input
                    id="cb-name"
                    type="text"
                    value={callbackName}
                    onChange={(e) => setCallbackName(e.target.value)}
                    placeholder="請輸入您的稱呼"
                    className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg"
                  />
                </div>
                <div className="flex-1">
                  <label
                    htmlFor="cb-phone"
                    className="block text-base font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    聯絡電話（必選）
                  </label>
                  <input
                    id="cb-phone"
                    type="tel"
                    required
                    value={callbackPhone}
                    onChange={(e) => setCallbackPhone(e.target.value)}
                    placeholder="例如：0912-345-678"
                    className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg tabular-nums"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 min-h-[48px] text-base font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] rounded-lg hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  送出代訂來電預約
                </button>
              </form>
            )}
          </div>
        )}

        {/* Step Indicator */}
        <div
          aria-label="訂房步驟進度"
          className="grid grid-cols-3 gap-2 sm:gap-4 mb-8 p-2 bg-[var(--bg-muted)] border border-[var(--border-color)] rounded-xl"
        >
          {[
            { num: 1 as const, label: "1. 選擇友善房型" },
            { num: 2 as const, label: "2. 日期與免費輔具" },
            { num: 3 as const, label: "3. 聯絡方式與確認" },
          ].map((item) => (
            <button
              key={item.num}
              type="button"
              onClick={() => {
                setJustBooked(null);
                setStep(item.num);
              }}
              className={`py-3 px-3 min-h-[48px] text-sm sm:text-base font-semibold rounded-lg transition-colors text-center cursor-pointer ${
                step === item.num && !justBooked
                  ? "bg-[var(--bg-surface)] text-[var(--accent-text)] shadow-sm border border-[var(--border-strong)] hc:bg-[var(--accent-bg)] hc:text-[var(--accent-fg)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Success Confirmation View */}
        {justBooked ? (
          <div className="p-6 sm:p-8 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] hc:border-2">
            <div className="flex items-start gap-3 mb-4">
              <CheckCircle2
                className="w-8 h-8 text-[var(--accent-text)] shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-[var(--accent-text)]">
                  訂房已完成並同步記錄至本機行程
                </p>
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] mt-1">
                  預約編號：<span className="tabular-nums">{justBooked.bookingCode}</span>
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 border-y border-[var(--border-color)] text-base text-[var(--text-secondary)]">
              <div>
                <p>
                  <strong className="text-[var(--text-primary)]">入住房型：</strong>
                  {justBooked.roomName}
                </p>
                <p className="mt-1 tabular-nums">
                  <strong className="text-[var(--text-primary)]">住宿日期：</strong>
                  {justBooked.checkInDate} 至 {justBooked.checkOutDate}（
                  {justBooked.guests} 位）
                </p>
                <p className="mt-1">
                  <strong className="text-[var(--text-primary)]">旅客聯絡：</strong>
                  {justBooked.guestName} · {justBooked.phone}
                </p>
              </div>
              <div>
                <p>
                  <strong className="text-[var(--text-primary)]">預留輔具：</strong>
                  {justBooked.aidsRequested.length > 0
                    ? justBooked.aidsRequested.join("、")
                    : "無額外輔具"}
                </p>
                <p className="mt-1">
                  <strong className="text-[var(--text-primary)]">接駁服務：</strong>
                  {justBooked.needsShuttle
                    ? "已預約福隆火車站無障礙接駁協助"
                    : "自行抵達"}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onJumpToCheckIn(justBooked.bookingCode)}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] text-base font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] rounded-lg hover:bg-[var(--accent-hover)] cursor-pointer"
              >
                <span>立即前往預約免排隊報到與行李接應</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setJustBooked(null);
                  setStep(1);
                }}
                className="px-5 py-3 min-h-[48px] text-base font-semibold text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg hover:bg-[var(--bg-muted)] cursor-pointer"
              >
                再預訂另一間房
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-[var(--bg-subtle)] rounded-xl border border-[var(--border-color)] hc:border-2 p-5 sm:p-8">
            {step === 1 && (
              <div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-5">
                  步驟 1：請點選最適合的無障礙／友善房型
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {ROOM_TYPES.map((room) => {
                    const isSelected = room.id === selectedRoomId;
                    return (
                      <div
                        key={room.id}
                        className={`flex flex-col justify-between rounded-xl bg-[var(--bg-surface)] border transition-colors overflow-hidden hc:border-2 ${
                          isSelected
                            ? "border-[var(--accent-text)] ring-2 ring-[var(--accent-text)]/30"
                            : "border-[var(--border-color)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <div>
                          <div className="h-48 bg-[var(--bg-muted)]">
                            <SafeImage
                              src={room.imageUrl}
                              alt={room.imageAlt}
                              fallbackTitle={room.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-5">
                            <p className="text-sm font-semibold text-[var(--accent-text)] mb-1">
                              {room.accessibilityTier}
                            </p>
                            <h4 className="text-lg font-bold text-[var(--text-primary)] mb-1">
                              {room.name}
                            </h4>
                            <p className="text-sm text-[var(--text-muted)] mb-3 tabular-nums">
                              {room.specs}
                            </p>
                            <p className="text-sm text-[var(--text-secondary)] mb-4 pb-3 border-b border-[var(--border-color)]">
                              建議對象：{room.recommendedFor}
                            </p>
                            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                              {room.features.map((feat, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <Check
                                    className="w-4 h-4 text-[var(--accent-text)] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="p-5 pt-4 border-t border-[var(--border-color)] flex items-center justify-between gap-3">
                          <div>
                            <span className="text-xs text-[var(--text-muted)] block">
                              每晚參考房價
                            </span>
                            <span className="text-xl font-bold text-[var(--text-primary)] tabular-nums">
                              NT$ {room.pricePerNight.toLocaleString()}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedRoomId(room.id);
                              setStep(2);
                            }}
                            className={`px-4 py-2.5 min-h-[44px] text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isSelected
                                ? "bg-[var(--accent-bg)] text-[var(--accent-fg)]"
                                : "bg-slate-900 text-white hover:bg-[var(--accent-bg)] hc:bg-[var(--bg-muted)] hc:text-[var(--text-primary)] hc:border hc:border-[var(--border-color)]"
                            }`}
                          >
                            {isSelected ? "已選此房 · 下一步" : "選擇此房型"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                  步驟 2：入住日期與免費無障礙輔具預留
                </h3>
                <p className="text-base text-[var(--text-secondary)] mb-6">
                  已選房型：
                  <strong className="text-[var(--text-primary)]">{selectedRoom.name}</strong>
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                  <div>
                    <label
                      htmlFor="bk-checkin"
                      className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)] mb-2"
                    >
                      <CalendarDays className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                      入住日期
                    </label>
                    <input
                      id="bk-checkin"
                      type="date"
                      value={checkInDate}
                      onChange={(e) => setCheckInDate(e.target.value)}
                      className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg tabular-nums"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="bk-checkout"
                      className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)] mb-2"
                    >
                      <CalendarDays className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                      退房日期
                    </label>
                    <input
                      id="bk-checkout"
                      type="date"
                      value={checkOutDate}
                      onChange={(e) => setCheckOutDate(e.target.value)}
                      className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg tabular-nums"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="bk-guests"
                      className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)] mb-2"
                    >
                      <Users className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                      入住總人數
                    </label>
                    <select
                      id="bk-guests"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg"
                    >
                      {[1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n} 位旅客（含陪同照顧者）
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="flex items-center gap-2 text-base font-bold text-[var(--text-primary)] mb-3">
                    <Accessibility className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
                    免費預留無障礙輔具與房內安全設備（可複選）
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {ACCESSIBILITY_AIDS.map((aid) => {
                      const checked = aidsRequested.includes(aid);
                      return (
                        <button
                          key={aid}
                          type="button"
                          onClick={() => toggleAid(aid)}
                          aria-pressed={checked}
                          className={`flex items-center gap-3 p-3.5 min-h-[48px] rounded-lg border text-left text-base transition-colors cursor-pointer hc:border-2 ${
                            checked
                              ? "bg-[var(--accent-soft-bg)] border-[var(--accent-text)] text-[var(--text-primary)] font-semibold"
                              : "bg-[var(--bg-surface)] border-[var(--border-strong)] text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]"
                          }`}
                        >
                          <span
                            className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 ${
                              checked
                                ? "bg-[var(--accent-bg)] border-[var(--accent-bg)] text-[var(--accent-fg)]"
                                : "border-[var(--border-strong)] bg-[var(--bg-surface)]"
                            }`}
                          >
                            {checked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                          </span>
                          <span>{aid}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mb-8 p-4 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-color)] hc:border-2">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={needsShuttle}
                      onChange={(e) => setNeedsShuttle(e.target.checked)}
                      className="w-5 h-5 accent-[#0E5A6F]"
                    />
                    <span className="text-base font-medium text-[var(--text-primary)]">
                      需要預約「台鐵福隆站無障礙復康接駁車」或「大門口輪椅行李迎賓」
                    </span>
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] text-base font-semibold text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-strong)] hc:border-2 rounded-lg hover:bg-[var(--bg-muted)] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>回上一步選房型</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] text-base font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] rounded-lg hover:bg-[var(--accent-hover)] cursor-pointer"
                  >
                    <span>下一步：填寫聯絡資料</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <form onSubmit={handleSubmitBooking}>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-5">
                  步驟 3：填寫聯絡人與報到方式確認
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                  <div>
                    <label
                      htmlFor="bk-name"
                      className="block text-base font-semibold text-[var(--text-primary)] mb-2"
                    >
                      入住旅客或代表人姓名（必填）
                    </label>
                    <input
                      id="bk-name"
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="例如：林陳秀英（林先生陪同）"
                      className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="bk-phone"
                      className="block text-base font-semibold text-[var(--text-primary)] mb-2"
                    >
                      聯絡手機或市話（必填）
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="例如：0912-345-678"
                      className="w-full px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg tabular-nums"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <span className="block text-base font-semibold text-[var(--text-primary)] mb-2.5">
                    希望的報到方式（免去櫃檯排隊久站）
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(
                      [
                        {
                          id: "lobby_seat",
                          title: "大廳沙發專座專人辦理",
                          desc: "抵達後由禮賓員引導就座，無須站立排隊",
                        },
                        {
                          id: "in_room",
                          title: "直接進房專人辦理",
                          desc: "先推輪椅或休息至房內，專人隨後送房卡辦理",
                        },
                        {
                          id: "express_counter",
                          title: "無障礙櫃檯快速領卡",
                          desc: "低檯面櫃檯 1 分鐘快速驗證領取房卡",
                        },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setCheckInStyle(opt.id)}
                        className={`p-4 rounded-lg border text-left transition-colors cursor-pointer hc:border-2 ${
                          checkInStyle === opt.id
                            ? "bg-[var(--accent-soft-bg)] border-[var(--accent-text)]"
                            : "bg-[var(--bg-surface)] border-[var(--border-strong)] hover:bg-[var(--bg-muted)]"
                        }`}
                      >
                        <p className="text-base font-bold text-[var(--text-primary)]">
                          {opt.title}
                        </p>
                        <p className="text-sm text-[var(--text-muted)] mt-1">{opt.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="bk-notes"
                    className="block text-base font-semibold text-[var(--text-primary)] mb-2"
                  >
                    其他貼心提醒或住宿備註（選填）
                  </label>
                  <textarea
                    id="bk-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="例如：希望靠電梯低樓層、需要預約無障礙獨立湯屋時段、素食或軟質餐點需求..."
                    className="w-full px-4 py-3 text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg"
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="mb-4 p-3 rounded-lg bg-red-50 border border-red-300 text-red-900 hc:bg-red-950 hc:text-red-100 hc:border-red-400 text-base font-medium"
                  >
                    {formError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--border-color)]">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] text-base font-semibold text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-strong)] hc:border-2 rounded-lg hover:bg-[var(--bg-muted)] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>回上一步修改輔具</span>
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3.5 min-h-[50px] text-base font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] rounded-lg hover:bg-[var(--accent-hover)] cursor-pointer"
                  >
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    <span>確認送出智慧訂房</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Saved Bookings Summary Strip */}
        {bookings.length > 0 && (
          <div className="mt-10 pt-8 border-t border-[var(--border-color)]">
            <h3 className="text-lg font-bold text-[var(--text-primary)] mb-4">
              您目前的住宿預訂紀錄（共 {bookings.length} 筆）
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bookings.map((b) => (
                <div
                  key={b.id}
                  className="p-5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-color)] hc:border-2 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[var(--text-muted)] mb-1.5">
                      <span className="font-semibold text-[var(--accent-text)] tabular-nums">
                        編號 {b.bookingCode}
                      </span>
                      <span className="font-semibold text-[var(--text-primary)]">
                        {b.status}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-[var(--text-primary)]">
                      {b.roomName}
                    </h4>
                    <p className="text-sm text-[var(--text-secondary)] mt-1 tabular-nums">
                      {b.checkInDate} 至 {b.checkOutDate} · {b.guestName}
                    </p>
                    {b.aidsRequested.length > 0 && (
                      <p className="text-sm text-[var(--text-muted)] mt-1.5">
                        已預留輔具：{b.aidsRequested.join("、")}
                      </p>
                    )}
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => onJumpToCheckIn(b.bookingCode)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-text)] hover:underline cursor-pointer"
                    >
                      <span>用此訂房編號辦理免排隊報到 / 接駁</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
