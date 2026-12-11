import {
  Accessibility,
  CalendarCheck,
  Volume2,
  VolumeX,
  Eye,
  ArrowRight,
  PhoneCall,
} from "lucide-react";
import { HERO_IMAGE_URL } from "../data/hotelData";
import type { FontScale } from "../types";
import { SafeImage } from "./SafeImage";

interface HeroSectionProps {
  fontScale: FontScale;
  onChangeFontScale: (scale: FontScale) => void;
  highContrast: boolean;
  onToggleHighContrast: () => void;
  isSpeaking: boolean;
  onToggleHeroSpeech: () => void;
  onOpenAiChat: (initialQuestion?: string) => void;
}

const QUICK_JUMP_CARDS = [
  {
    index: "01.",
    title: "無障礙房型與防積水衛浴",
    detail: "門寬 95 公分 · 推入式淋浴與即時排水檢查",
    href: "#facility-guide",
  },
  {
    index: "02.",
    title: "海洋溫泉入池規範與湯屋",
    detail: "1 樓平緩斜坡直達 · 雙側安全扶手與安全須知",
    href: "#facility-guide",
  },
  {
    index: "03.",
    title: "免排隊報到與行李接駁",
    detail: "大廳專座辦理 · 車站接駁與專人輪椅推助",
    href: "#checkin-out",
  },
  {
    index: "04.",
    title: "即時客房需求與客訴追蹤",
    detail: "浴室積水 15 分鐘處理 · 軟質餐飲與案件進度",
    href: "#room-dining",
  },
];

export function HeroSection({
  fontScale,
  onChangeFontScale,
  highContrast,
  onToggleHighContrast,
  isSpeaking,
  onToggleHeroSpeech,
  onOpenAiChat,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="bg-[var(--bg-surface)] border-b border-[var(--border-color)] hc:border-b-2"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-12 lg:pt-12 lg:pb-14">
        {/* Accessibility Reading Toolbar inside Hero */}
        <div
          role="region"
          aria-label="無障礙閱讀與語音輔助工具列"
          className="mb-8 p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-color)] hc:border-2 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] whitespace-nowrap">
              <Accessibility className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
              閱讀輔助設定
            </span>
            <div
              role="group"
              aria-label="字體大小切換"
              className="inline-flex items-center gap-1 p-1 bg-[var(--bg-surface)] border border-[var(--border-color)] hc:border-2 rounded-lg"
            >
              {(
                [
                  { id: "standard", label: "標準字體" },
                  { id: "large", label: "放大字體" },
                  { id: "elder", label: "特大長者字體" },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onChangeFontScale(option.id)}
                  aria-pressed={fontScale === option.id}
                  className={`px-3.5 py-2 min-h-[40px] text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    fontScale === option.id
                      ? "bg-[var(--accent-bg)] text-[var(--accent-fg)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onToggleHighContrast}
              aria-pressed={highContrast}
              className={`inline-flex items-center gap-2 px-4 py-2 min-h-[44px] text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                highContrast
                  ? "bg-[var(--accent-bg)] text-[var(--accent-fg)] border-[var(--border-strong)]"
                  : "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-strong)] hover:bg-[var(--bg-muted)]"
              }`}
            >
              <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{highContrast ? "高對比顯示：開啟中（點此關閉）" : "高對比顯示"}</span>
            </button>

            <button
              type="button"
              onClick={onToggleHeroSpeech}
              aria-pressed={isSpeaking}
              className={`inline-flex items-center gap-2 px-4 py-2 min-h-[44px] text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSpeaking
                  ? "bg-[var(--accent-bg)] text-[var(--accent-fg)] border-[var(--border-strong)]"
                  : "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-strong)] hover:bg-[var(--bg-muted)]"
              }`}
            >
              {isSpeaking ? (
                <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>{isSpeaking ? "停止語音導覽" : "語音朗讀服務簡介"}</span>
            </button>
          </div>
        </div>

        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[var(--accent-text)] tracking-wide mb-3">
              福容大飯店 福隆 · 樂齡與無障礙數位禮賓中心
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[var(--text-primary)] leading-tight mb-5">
              出發前看得清楚，入住後隨時找得到人幫忙
            </h1>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-7 max-w-xl">
              專為高齡長輩、身心障礙旅客、行動不便者與同遊家人設計。整合無障礙房型與海洋溫泉圖文規範、三步驟智慧訂房、免排隊報到接駁、防積水客房支援與即時客訴追蹤。
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <a
                href="#smart-booking"
                className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] text-base font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] rounded-lg hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0"
              >
                <CalendarCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>開始三步驟智慧訂房</span>
              </a>

              <button
                type="button"
                onClick={() =>
                  onOpenAiChat("請問無障礙海景房與海洋溫泉有哪些適合行動不便者的設施？")
                }
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] text-base font-semibold text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-strong)] hc:border-2 rounded-lg hover:bg-[var(--bg-muted)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>先問 AI 智慧客服</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--text-muted)] pt-4 border-t border-[var(--border-color)]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                <PhoneCall className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                24 小時大廳專人協助專線：02-2499-1188
              </span>
              <span aria-hidden="true">·</span>
              <span>緊急客房與積水排除 15 分鐘內到場</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-[var(--border-color)] hc:border-2 bg-[var(--bg-muted)]">
              <SafeImage
                src={HERO_IMAGE_URL}
                alt="福容大飯店福隆無障礙大廳緩坡入口與太平洋海景"
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Service Strip below Hero Split */}
        <div className="mt-10 pt-8 border-t border-[var(--border-color)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUICK_JUMP_CARDS.map((card) => (
            <a
              key={card.index}
              href={card.href}
              className="group block p-5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-color)] hc:border-2 hover:border-[var(--accent-text)] hover:bg-[var(--bg-surface)] transition-colors"
            >
              <div className="text-sm font-semibold text-[var(--accent-text)] tabular-nums mb-1.5">
                {card.index}
              </div>
              <h2 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors mb-1.5">
                {card.title}
              </h2>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {card.detail}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
