import { MessageSquareHeart, Menu, X } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  onOpenAiChat: () => void;
}

const NAV_ITEMS = [
  { href: "#facility-guide", label: "無障礙導覽" },
  { href: "#smart-booking", label: "智慧訂房" },
  { href: "#checkin-out", label: "入住退房" },
  { href: "#room-dining", label: "客房餐飲" },
  { href: "#feedback-center", label: "意見回饋" },
];

export function Header({ onOpenAiChat }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg-surface)]/95 backdrop-blur border-b border-[var(--border-color)] hc:border-b-2">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 hover:text-[var(--accent-text)] transition-colors"
        >
          福容大飯店 福隆
        </a>

        <nav
          aria-label="主要服務導覽"
          className="hidden lg:flex items-center gap-7 text-base font-medium text-[var(--text-secondary)]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-2 border-b-2 border-transparent hover:border-[var(--accent-text)] hover:text-[var(--accent-text)] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAiChat}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-base font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] rounded-lg hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageSquareHeart className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>AI 智慧客服</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "關閉功能選單" : "開啟功能選單"}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="行動版服務選單"
          className="lg:hidden bg-[var(--bg-surface)] border-b border-[var(--border-color)] px-4 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-3 text-lg font-medium text-[var(--text-primary)] rounded-lg hover:bg-[var(--bg-muted)] hover:text-[var(--accent-text)]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
