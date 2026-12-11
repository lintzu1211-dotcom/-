import { useState } from "react";
import {
  MapPin,
  Volume2,
  CheckCircle2,
  ShieldAlert,
  MessageCircleQuestion,
} from "lucide-react";
import { FACILITY_GUIDES } from "../data/hotelData";
import type { FacilityCategory } from "../types";
import { speakTraditionalChinese } from "../utils/speech";
import { SafeImage } from "./SafeImage";

interface FacilityGuideSectionProps {
  onAskAiAboutFacility: (question: string) => void;
}

const FILTER_TABS: Array<{ id: FacilityCategory; label: string }> = [
  { id: "all", label: "全部無障礙導覽" },
  { id: "room", label: "無障礙客房與浴室" },
  { id: "hotspring", label: "海洋溫泉規範" },
  { id: "mobility", label: "館內動線與輔具" },
];

export function FacilityGuideSection({
  onAskAiAboutFacility,
}: FacilityGuideSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<FacilityCategory>("all");
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const visibleGuides =
    selectedCategory === "all"
      ? FACILITY_GUIDES
      : FACILITY_GUIDES.filter((item) => item.category === selectedCategory);

  const handleSpeakGuide = (id: string, title: string, summary: string, steps: string[]) => {
    setSpeakingId(id);
    const fullText = `${title}。${summary} 使用方法：${steps.join(" ")}`;
    speakTraditionalChinese(fullText, () => setSpeakingId(null));
  };

  return (
    <section
      id="facility-guide"
      className="py-14 lg:py-18 bg-[var(--bg-canvas)] border-b border-[var(--border-color)] hc:border-b-2"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-semibold text-[var(--accent-text)] mb-2">
              資訊透明 · 出發前完整確認設備與規範
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              無障礙設施與海洋溫泉圖文導覽
            </h2>
            <p className="text-base text-[var(--text-secondary)] mt-2 max-w-2xl leading-relaxed">
              清楚列出門寬尺寸、浴室防積水設計、海洋溫泉無障礙入池方式與免費借用輔具，讓每位旅客與照顧者行前安心掌握細節。
            </p>
          </div>

          <div
            role="tablist"
            aria-label="設施分類篩選"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[var(--bg-surface)] border border-[var(--border-color)] hc:border-2 rounded-xl shrink-0"
          >
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-4 py-2.5 min-h-[44px] text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === tab.id
                    ? "bg-[var(--accent-bg)] text-[var(--accent-fg)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {visibleGuides.map((guide, idx) => (
            <article
              key={guide.id}
              className="bg-[var(--bg-surface)] rounded-xl border border-[var(--border-color)] hc:border-2 overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div
                  className={`lg:col-span-5 bg-[var(--bg-muted)] min-h-[240px] ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <SafeImage
                    src={guide.imageUrl}
                    alt={guide.imageAlt}
                    fallbackTitle={guide.title}
                    className="w-full h-full object-cover min-h-[260px]"
                  />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--text-muted)] mb-2">
                      <span className="font-semibold text-[var(--accent-text)]">
                        {guide.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-[var(--text-muted)]" aria-hidden="true" />
                        {guide.location}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-2">
                      {guide.title}
                    </h3>

                    <p className="text-sm font-medium text-[var(--text-secondary)] tabular-nums mb-4 pb-4 border-b border-[var(--border-color)]">
                      {guide.keySpecs}
                    </p>

                    <p className="text-base text-[var(--text-secondary)] leading-relaxed mb-5">
                      {guide.summary}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h4 className="text-base font-bold text-[var(--text-primary)] mb-2.5">
                          使用方式與現場配置
                        </h4>
                        <ul className="space-y-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                          {guide.usageSteps.map((step, stepIndex) => (
                            <li key={stepIndex} className="flex items-start gap-2">
                              <CheckCircle2
                                className="w-4 h-4 text-[var(--accent-text)] shrink-0 mt-1"
                                aria-hidden="true"
                              />
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-base font-bold text-[var(--text-primary)] mb-2.5">
                          安全提醒與貼心規範
                        </h4>
                        <ul className="space-y-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                          {guide.safetyNotes.map((note, noteIndex) => (
                            <li key={noteIndex} className="flex items-start gap-2">
                              <ShieldAlert
                                className="w-4 h-4 text-amber-700 hc:text-amber-300 shrink-0 mt-1"
                                aria-hidden="true"
                              />
                              <span>{note}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-color)] flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        handleSpeakGuide(
                          guide.id,
                          guide.title,
                          guide.summary,
                          guide.usageSteps
                        )
                      }
                      className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[var(--text-primary)] bg-[var(--bg-subtle)] border border-[var(--border-strong)] hc:border-2 rounded-lg hover:bg-[var(--bg-muted)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                      <span>
                        {speakingId === guide.id ? "正在語音朗讀..." : "語音朗讀此項說明"}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onAskAiAboutFacility(
                          `我想更了解「${guide.title}」的具體使用方式與預約注意事項。`
                        )
                      }
                      className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-[var(--accent-text)] bg-[var(--bg-surface)] border border-[var(--accent-text)] hc:border-2 rounded-lg hover:bg-[var(--accent-soft-bg)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <MessageCircleQuestion className="w-4 h-4" aria-hidden="true" />
                      <span>向 AI 客服詢問細節</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
