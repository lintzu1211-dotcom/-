import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  X,
  Send,
  Volume2,
  Mic,
  MicOff,
  Loader2,
  MessageSquareHeart,
} from "lucide-react";
import type { ChatMessage } from "../types";
import {
  createSpeechRecognizer,
  speakTraditionalChinese,
  stopSpeaking,
} from "../utils/speech";

interface AiConciergeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  presetQuestion: string | null;
  onClearPresetQuestion: () => void;
}

const QUICK_QUESTIONS = [
  "行動不便者可以泡福隆海洋溫泉嗎？有斜坡或扶手嗎？",
  "無障礙海景房的門寬與浴室防積水設計如何？",
  "長輩不方便在櫃檯排隊，如何預約到房報到或輪椅接駁？",
  "餐廳有提供軟質好咀嚼、低鈉或桌邊送餐嗎？",
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome-1",
    role: "model",
    text: "您好，歡迎來到福容大飯店福隆！我是您的 AI 智慧友善禮賓專員。無論您想查詢無障礙房型尺寸、海洋溫泉使用規範、預約輪椅與車站接駁，或是反映客房清潔與飲食需求，都可以直接用大字體點選下方問題，或直接輸入、語音提問。",
    timestamp: "禮賓專員在線服務",
  },
];

export function AiConciergeDrawer({
  isOpen,
  onClose,
  presetQuestion,
  onClearPresetQuestion,
}: AiConciergeDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string>("");
  const [isListening, setIsListening] = useState<boolean>(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const sendMessage = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isLoading) return;

    setErrorText("");
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
      timestamp: new Date().toLocaleTimeString("zh-TW", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok || !data.reply) {
        throw new Error(data.error || "AI 客服暫時無法回應，請稍後再試。");
      }

      const botMsg: ChatMessage = {
        id: `model-${Date.now()}`,
        role: "model",
        text: data.reply,
        timestamp: new Date().toLocaleTimeString("zh-TW", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "連線異常，請改洽大廳專人協助。";
      setErrorText(msg);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && presetQuestion) {
      const q = presetQuestion;
      onClearPresetQuestion();
      void sendMessage(q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, presetQuestion]);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleVoiceQuestion = () => {
    const recognizer = createSpeechRecognizer();
    if (!recognizer) {
      setErrorText("您的瀏覽器目前不支援語音辨識，請改用文字輸入或點選下方常見問題。");
      return;
    }

    setErrorText("");
    setIsListening(true);
    recognizer.onresult = (event) => {
      const spoken = event.results[0]?.[0]?.transcript || "";
      setIsListening(false);
      if (spoken) {
        void sendMessage(spoken);
      }
    };
    recognizer.onerror = () => {
      setIsListening(false);
      setErrorText("未能收到清晰語音，請重新點選或改用文字輸入。");
    };
    recognizer.onend = () => {
      setIsListening(false);
    };
    recognizer.start();
  };

  const handleReadAloud = (id: string, text: string) => {
    if (speakingMessageId === id) {
      stopSpeaking();
      setSpeakingMessageId(null);
      return;
    }
    setSpeakingMessageId(id);
    speakTraditionalChinese(text, () => setSpeakingMessageId(null));
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="福容大飯店福隆 AI 智慧友善客服"
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/55 backdrop-blur-xs"
    >
      <div className="w-full max-w-xl bg-[var(--bg-surface)] h-full flex flex-col shadow-2xl border-l border-[var(--border-color)] hc:border-l-2">
        {/* Drawer Header */}
        <div className="px-5 py-4 bg-[var(--accent-bg)] text-[var(--accent-fg)] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <MessageSquareHeart className="w-6 h-6 shrink-0" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-bold leading-snug">
                AI 智慧友善禮賓客服
              </h2>
              <p className="text-xs opacity-90">
                支援繁體中文大字對話、語音發問與語音朗讀回覆
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onClose();
            }}
            aria-label="關閉 AI 智慧客服"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-black/15 hover:bg-black/25 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Quick Question Chips */}
        <div className="px-5 py-3 bg-[var(--bg-subtle)] border-b border-[var(--border-color)] shrink-0">
          <p className="text-xs font-semibold text-[var(--text-muted)] mb-2">
            點選以下常見問題立即詢問：
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                disabled={isLoading}
                onClick={() => void sendMessage(q)}
                className="px-3 py-1.5 min-h-[38px] text-sm font-semibold text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg hover:border-[var(--accent-text)] hover:text-[var(--accent-text)] text-left transition-colors cursor-pointer disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[var(--bg-surface)]">
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[90%] rounded-xl px-4 py-3.5 text-base leading-relaxed whitespace-pre-wrap ${
                    isUser
                      ? "bg-[var(--accent-bg)] text-[var(--accent-fg)] font-medium"
                      : "bg-[var(--bg-muted)] text-[var(--text-primary)] border border-[var(--border-color)] hc:border-2"
                  }`}
                >
                  {msg.text}
                </div>

                <div className="mt-1.5 flex items-center gap-3 text-xs text-[var(--text-muted)]">
                  <span className="tabular-nums">{msg.timestamp}</span>
                  {!isUser && (
                    <button
                      type="button"
                      onClick={() => handleReadAloud(msg.id, msg.text)}
                      className="inline-flex items-center gap-1 font-semibold text-[var(--accent-text)] hover:underline cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {speakingMessageId === msg.id ? "停止朗讀" : "語音朗讀回覆"}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-2 text-base text-[var(--text-primary)] p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-color)]">
              <Loader2 className="w-5 h-5 animate-spin text-[var(--accent-text)]" />
              <span>AI 禮賓專員正在為您整理清楚回覆...</span>
            </div>
          )}

          {errorText && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-red-50 border border-red-300 text-red-900 hc:bg-red-950 hc:text-red-100 hc:border-red-400 text-sm font-medium"
            >
              {errorText}
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleFormSubmit}
          className="p-4 bg-[var(--bg-subtle)] border-t border-[var(--border-color)] shrink-0"
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleVoiceQuestion}
              disabled={isLoading}
              aria-label="語音提問"
              className={`inline-flex items-center justify-center w-12 h-12 rounded-lg border shrink-0 transition-colors cursor-pointer hc:border-2 ${
                isListening
                  ? "bg-amber-100 border-amber-600 text-amber-900"
                  : "bg-[var(--bg-surface)] border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--bg-muted)]"
              }`}
            >
              {isListening ? (
                <MicOff className="w-5 h-5" />
              ) : (
                <Mic className="w-5 h-5 text-[var(--accent-text)]" />
              )}
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isListening
                  ? "請開始說話..."
                  : "請輸入您的問題（例如：如何預約輪椅或溫泉湯屋？）"
              }
              className="flex-1 px-4 py-3 min-h-[48px] text-base bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hc:border-2 rounded-lg"
            />

            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="送出提問"
              className="inline-flex items-center justify-center gap-1.5 px-5 h-12 text-base font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] rounded-lg hover:bg-[var(--accent-hover)] disabled:opacity-50 transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>送出</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
