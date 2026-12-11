interface FooterProps {
  onOpenAiChat: () => void;
}

export function Footer({ onOpenAiChat }: FooterProps) {
  return (
    <footer className="bg-[var(--bg-surface)] py-12 text-[var(--text-secondary)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[var(--border-color)]">
          <div className="md:col-span-5">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)] mb-2">
              福容大飯店 福隆｜智慧友善服務中心
            </h2>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-md">
              新北市貢寮區福隆里福隆街 41 號（台鐵福隆站步行 5 分鐘，提供無障礙接駁車預約）
            </p>
            <p className="text-sm font-semibold text-[var(--text-primary)] mt-3 tabular-nums">
              24 小時大廳專人服務專線：02-2499-1188
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-[var(--text-primary)] mb-3">
              服務快捷導覽
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              <li>
                <a
                  href="#facility-guide"
                  className="hover:text-[var(--accent-text)] hover:underline"
                >
                  無障礙與溫泉導覽
                </a>
              </li>
              <li>
                <a
                  href="#smart-booking"
                  className="hover:text-[var(--accent-text)] hover:underline"
                >
                  樂齡智慧訂房
                </a>
              </li>
              <li>
                <a
                  href="#checkin-out"
                  className="hover:text-[var(--accent-text)] hover:underline"
                >
                  免排隊報到退房
                </a>
              </li>
              <li>
                <a
                  href="#room-dining"
                  className="hover:text-[var(--accent-text)] hover:underline"
                >
                  客房支援與餐飲
                </a>
              </li>
              <li>
                <a
                  href="#feedback-center"
                  className="hover:text-[var(--accent-text)] hover:underline"
                >
                  意見回饋與追蹤
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between">
            <button
              type="button"
              onClick={onOpenAiChat}
              className="px-5 py-2.5 min-h-[44px] text-sm font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] rounded-lg hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
            >
              開啟 AI 智慧客服對話
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>© 2026 福容大飯店 福隆 · 無障礙友善數位旅宿服務系統</p>
          <p>資訊透明 · 操作簡單 · 即時協助 · 無障礙友善</p>
        </div>
      </div>
    </footer>
  );
}
