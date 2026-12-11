import { useState, type FormEvent } from "react";
import {
  MessageSquareWarning,
  Mic,
  MicOff,
  CheckCircle2,
  ClipboardCheck,
} from "lucide-react";
import type { FeedbackTicket } from "../types";
import { createSpeechRecognizer } from "../utils/speech";

interface FeedbackSectionProps {
  feedbacks: FeedbackTicket[];
  onCreateFeedback: (ticket: FeedbackTicket) => void;
  onAdvanceFeedbackStatus: (id: string) => void;
}

const FEEDBACK_CATEGORIES = [
  "無障礙設施與浴室積水",
  "房間清潔衛生問題",
  "海洋溫泉使用或安全建議",
  "餐飲服務與飲食適口性",
  "行李搬運與接駁協助",
  "服務人員讚許與感謝",
];

export function FeedbackSection({
  feedbacks,
  onCreateFeedback,
  onAdvanceFeedbackStatus,
}: FeedbackSectionProps) {
  const [category, setCategory] = useState<string>(FEEDBACK_CATEGORIES[0]);
  const [urgency, setUrgency] = useState<FeedbackTicket["urgency"]>(
    "緊急問題（15分鐘內主管聯繫）"
  );
  const [roomNumber, setRoomNumber] = useState<string>("203");
  const [guestName, setGuestName] = useState<string>("");
  const [contactPhone, setContactPhone] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [speechNotice, setSpeechNotice] = useState<string>("");
  const [submittedCase, setSubmittedCase] = useState<FeedbackTicket | null>(null);

  const handleVoiceDictation = () => {
    const recognizer = createSpeechRecognizer();
    if (!recognizer) {
      setSpeechNotice("目前瀏覽器不支援語音轉文字，請直接輸入文字即可。");
      return;
    }

    setSpeechNotice("請開始說話，說完後系統將自動填入意見欄...");
    setIsRecording(true);
    recognizer.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript || "";
      if (transcript) {
        setContent((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
      setSpeechNotice("已將您的語音內容填入意見欄。");
      setIsRecording(false);
    };
    recognizer.onerror = () => {
      setSpeechNotice("無法取得麥克風語音，請改用鍵盤輸入或點擊上方快捷分類。");
      setIsRecording(false);
    };
    recognizer.onend = () => {
      setIsRecording(false);
    };
    recognizer.start();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    const now = new Date().toLocaleString("zh-TW", {
      hour12: false,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
    const code = `FB-${Math.floor(1050 + Math.random() * 8900)}`;

    const newTicket: FeedbackTicket = {
      id: `fb-${Date.now()}`,
      caseCode: code,
      category,
      urgency,
      roomNumber: roomNumber.trim() || "未填寫",
      guestName: guestName.trim() || "貴賓",
      contactPhone: contactPhone.trim() || "由房內電話聯繫",
      content: content.trim(),
      status: "已立案",
      hotelReply:
        urgency === "緊急問題（15分鐘內主管聯繫）"
          ? "值班經理已收到您的緊急案件通知，正指派專人於 15 分鐘內親自致電或到房為您排除問題。"
          : "感謝您的寶貴意見，服務品質主管已收案並排入今日檢討與回覆。",
      createdAt: now,
    };

    onCreateFeedback(newTicket);
    setSubmittedCase(newTicket);
    setContent("");
  };

  return (
    <section
      id="feedback-center"
      className="py-14 lg:py-18 bg-[var(--bg-canvas)] border-b border-[var(--border-color)] hc:border-b-2"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-sm font-semibold text-[var(--accent-text)] mb-2">
            即時回饋 · 客訴立案與主管處理進度公開追蹤
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            即時意見回饋與客訴解決中心
          </h2>
          <p className="text-base text-[var(--text-secondary)] mt-2 max-w-2xl leading-relaxed">
            無須登入帳號，遇到清潔不周、浴室積水或任何不便時即可直接送出。每筆反映皆會產生專屬追蹤編號並由值班主管追蹤至妥善結案。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-6 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-color)] hc:border-2 p-6 sm:p-8 space-y-5"
          >
            <h3 className="flex items-center gap-2 text-xl font-bold text-[var(--text-primary)]">
              <MessageSquareWarning
                className="w-5 h-5 text-[var(--accent-text)]"
                aria-hidden="true"
              />
              <span>提交住宿意見或緊急客訴</span>
            </h3>

            {submittedCase && (
              <div
                role="status"
                className="p-4 rounded-lg bg-[var(--accent-soft-bg)] border border-[var(--accent-text)] hc:border-2 flex items-start gap-3"
              >
                <CheckCircle2
                  className="w-5 h-5 text-[var(--accent-text)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-base font-bold text-[var(--text-primary)]">
                    已正式立案，案件編號：
                    <span className="tabular-nums">{submittedCase.caseCode}</span>
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">
                    {submittedCase.hotelReply}
                  </p>
                </div>
              </div>
            )}

            <div>
              <span className="block text-base font-semibold text-[var(--text-primary)] mb-2">
                快速選擇反映類別
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {FEEDBACK_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3.5 py-2.5 min-h-[44px] text-sm font-semibold rounded-lg border text-left transition-colors cursor-pointer hc:border-2 ${
                      category === cat
                        ? "bg-[var(--accent-bg)] text-[var(--accent-fg)] border-[var(--accent-bg)]"
                        : "bg-[var(--bg-subtle)] text-[var(--text-primary)] border-[var(--border-strong)] hover:bg-[var(--bg-muted)]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-base font-semibold text-[var(--text-primary)] mb-2">
                需要處理的緊急程度
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(
                  [
                    "緊急問題（15分鐘內主管聯繫）",
                    "一般意見與建議",
                  ] as const
                ).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setUrgency(level)}
                    className={`px-4 py-3 min-h-[48px] text-sm font-semibold rounded-lg border text-left cursor-pointer hc:border-2 ${
                      urgency === level
                        ? "bg-[var(--accent-soft-bg)] border-[var(--accent-text)] text-[var(--text-primary)]"
                        : "bg-[var(--bg-surface)] border-[var(--border-strong)] text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="fb-room"
                  className="block text-sm font-semibold text-[var(--text-primary)] mb-1"
                >
                  房號（選填）
                </label>
                <input
                  id="fb-room"
                  type="text"
                  value={roomNumber}
                  onChange={(e) => setRoomNumber(e.target.value)}
                  placeholder="203"
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="fb-name"
                  className="block text-sm font-semibold text-[var(--text-primary)] mb-1"
                >
                  貴賓稱呼
                </label>
                <input
                  id="fb-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="陳先生"
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg"
                />
              </div>
              <div>
                <label
                  htmlFor="fb-phone"
                  className="block text-sm font-semibold text-[var(--text-primary)] mb-1"
                >
                  回電電話
                </label>
                <input
                  id="fb-phone"
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="0912-345-678"
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg tabular-nums"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label
                  htmlFor="fb-content"
                  className="text-base font-semibold text-[var(--text-primary)]"
                >
                  情況說明與希望協助事項（必填）
                </label>
                <button
                  type="button"
                  onClick={handleVoiceDictation}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg border cursor-pointer hc:border-2 ${
                    isRecording
                      ? "bg-amber-100 border-amber-600 text-amber-900"
                      : "bg-[var(--bg-subtle)] border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
                  }`}
                >
                  {isRecording ? (
                    <MicOff className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Mic className="w-3.5 h-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                  )}
                  <span>{isRecording ? "聆聽語音中..." : "語音輸入內容"}</span>
                </button>
              </div>
              {speechNotice && (
                <p className="text-xs text-[var(--accent-text)] mb-1.5">{speechNotice}</p>
              )}
              <textarea
                id="fb-content"
                rows={4}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="請簡述您遇到的狀況，例如：浴室門口排水較慢有積水、房間桌面灰塵待清理，或想表揚協助的服務同仁..."
                className="w-full px-4 py-3 text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 min-h-[52px] text-base font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] rounded-lg hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
            >
              立即送出並取得追蹤編號
            </button>
          </form>

          {/* Resolution Tracker */}
          <div className="lg:col-span-6 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-color)] hc:border-2 p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-xl font-bold text-[var(--text-primary)] mb-2">
              <ClipboardCheck
                className="w-5 h-5 text-[var(--accent-text)]"
                aria-hidden="true"
              />
              <span>案件處理與改善追蹤紀錄</span>
            </h3>
            <p className="text-sm text-[var(--text-muted)] mb-6">
              每一筆意見皆清楚紀錄受理時間、負責單位與主管回覆確認，確保問題不石沉大海。
            </p>

            <div className="space-y-4">
              {feedbacks.map((fb) => (
                <div
                  key={fb.id}
                  className="p-5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-color)] hc:border-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm mb-2">
                    <span className="font-semibold text-[var(--accent-text)] tabular-nums">
                      {fb.caseCode} · {fb.createdAt}
                    </span>
                    <span className="font-bold text-[var(--text-primary)]">
                      {fb.status}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-[var(--text-secondary)] mb-1">
                    {fb.category} · {fb.urgency}
                  </p>
                  <p className="text-base text-[var(--text-primary)] mb-3">
                    {fb.content}
                  </p>

                  <div className="p-3.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-color)] text-sm text-[var(--text-secondary)] leading-relaxed">
                    <p className="font-semibold text-[var(--text-primary)] mb-1">
                      飯店處理與主管回覆：
                    </p>
                    <p>{fb.hotelReply}</p>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                    <span>
                      旅客：{fb.guestName}（{fb.roomNumber} 房）
                    </span>
                    {fb.status !== "已結案" && (
                      <button
                        type="button"
                        onClick={() => onAdvanceFeedbackStatus(fb.id)}
                        className="px-3 py-1.5 min-h-[36px] text-sm font-semibold text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg hover:bg-[var(--bg-muted)] cursor-pointer"
                      >
                        {fb.status === "已立案"
                          ? "推進至：部門處理中"
                          : fb.status === "部門處理中"
                            ? "推進至：主管回覆確認"
                            : "旅客滿意確認：結案"}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
