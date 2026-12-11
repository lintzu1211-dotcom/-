import { useEffect, useState } from "react";
import { AiConciergeDrawer } from "./components/AiConciergeDrawer";
import { CheckInOutSection } from "./components/CheckInOutSection";
import { FacilityGuideSection } from "./components/FacilityGuideSection";
import { FeedbackSection } from "./components/FeedbackSection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { RoomSupportAndDiningSection } from "./components/RoomSupportAndDiningSection";
import { SmartBookingSection } from "./components/SmartBookingSection";
import {
  INITIAL_BOOKINGS,
  INITIAL_CHECKINS,
  INITIAL_DINING_REQUESTS,
  INITIAL_FEEDBACKS,
  INITIAL_ROOM_SUPPORTS,
} from "./data/hotelData";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type {
  BookingRecord,
  CheckInOutRecord,
  DiningRequest,
  FeedbackTicket,
  FontScale,
  RoomSupportTicket,
} from "./types";
import { speakTraditionalChinese, stopSpeaking } from "./utils/speech";

export default function App() {
  const [fontScale, setFontScale] = useLocalStorage<FontScale>(
    "fulong_font_scale",
    "standard"
  );
  const [highContrast, setHighContrast] = useLocalStorage<boolean>(
    "fulong_high_contrast",
    false
  );

  const [bookings, setBookings] = useLocalStorage<BookingRecord[]>(
    "fulong_bookings_v1",
    INITIAL_BOOKINGS
  );
  const [checkIns, setCheckIns] = useLocalStorage<CheckInOutRecord[]>(
    "fulong_checkins_v1",
    INITIAL_CHECKINS
  );
  const [roomTickets, setRoomTickets] = useLocalStorage<RoomSupportTicket[]>(
    "fulong_room_tickets_v1",
    INITIAL_ROOM_SUPPORTS
  );
  const [diningRequests, setDiningRequests] = useLocalStorage<DiningRequest[]>(
    "fulong_dining_v1",
    INITIAL_DINING_REQUESTS
  );
  const [feedbacks, setFeedbacks] = useLocalStorage<FeedbackTicket[]>(
    "fulong_feedbacks_v1",
    INITIAL_FEEDBACKS
  );

  const [prefilledBookingCode, setPrefilledBookingCode] = useState<string>("");
  const [aiChatOpen, setAiChatOpen] = useState<boolean>(false);
  const [aiPresetQuestion, setAiPresetQuestion] = useState<string | null>(null);
  const [isHeroSpeaking, setIsHeroSpeaking] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (fontScale === "standard") {
      root.removeAttribute("data-font-scale");
    } else {
      root.setAttribute("data-font-scale", fontScale);
    }
  }, [fontScale]);

  useEffect(() => {
    const root = document.documentElement;
    if (highContrast) {
      root.classList.add("high-contrast");
    } else {
      root.classList.remove("high-contrast");
    }
  }, [highContrast]);

  const handleOpenAiChat = (initialQuestion?: string) => {
    if (initialQuestion) {
      setAiPresetQuestion(initialQuestion);
    }
    setAiChatOpen(true);
  };

  const handleToggleHeroSpeech = () => {
    if (isHeroSpeaking) {
      stopSpeaking();
      setIsHeroSpeaking(false);
      return;
    }
    setIsHeroSpeaking(true);
    speakTraditionalChinese(
      "歡迎使用福容大飯店福隆 AI 智慧友善服務系統。本頁面提供無障礙海景房與防積水浴室圖文導覽、福隆海洋溫泉安全入池規範、三步驟高齡友善訂房、免排隊線上報到與行李接駁、即時客房支援與餐飲軟質餐預約，以及右上角的 AI 智慧客服對話。如有任何需要，隨時點擊即可由專人或 AI 為您服務。",
      () => setIsHeroSpeaking(false)
    );
  };

  const handleCreateBooking = (booking: BookingRecord) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const handleJumpToCheckIn = (code: string) => {
    setPrefilledBookingCode(code);
    const el = document.getElementById("checkin-out");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleAddCheckInRecord = (record: CheckInOutRecord) => {
    setCheckIns((prev) => [record, ...prev]);
    if (record.type === "check_in" || record.type === "check_out") {
      setBookings((prev) =>
        prev.map((b) =>
          b.bookingCode === record.bookingCode
            ? {
                ...b,
                status:
                  record.type === "check_in"
                    ? "已完成線上報到"
                    : "已辦理快速退房",
              }
            : b
        )
      );
    }
  };

  const handleAdvanceCheckInStatus = (id: string) => {
    setCheckIns((prev) =>
      prev.map((rec) => {
        if (rec.id !== id) return rec;
        const nextStatus =
          rec.status === "已預約排程" ? "禮賓員前往中" : "已完成服務";
        return { ...rec, status: nextStatus };
      })
    );
  };

  const handleCreateRoomTicket = (ticket: RoomSupportTicket) => {
    setRoomTickets((prev) => [ticket, ...prev]);
  };

  const handleAdvanceRoomTicket = (id: string) => {
    setRoomTickets((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const nextStatus =
          t.status === "已受理" ? "專人前往中" : "已完成處理";
        return { ...t, status: nextStatus };
      })
    );
  };

  const handleCreateDiningRequest = (req: DiningRequest) => {
    setDiningRequests((prev) => [req, ...prev]);
  };

  const handleCreateFeedback = (ticket: FeedbackTicket) => {
    setFeedbacks((prev) => [ticket, ...prev]);
  };

  const handleAdvanceFeedbackStatus = (id: string) => {
    setFeedbacks((prev) =>
      prev.map((fb) => {
        if (fb.id !== id) return fb;
        if (fb.status === "已立案") {
          return {
            ...fb,
            status: "部門處理中",
            hotelReply: "相關主管已派員前往現場處理，完成後將第一時間通知您。",
          };
        }
        if (fb.status === "部門處理中") {
          return {
            ...fb,
            status: "主管回覆確認",
            hotelReply:
              "現場問題已改善並完成覆檢，誠摯邀請您確認是否滿意本次處理。",
          };
        }
        return { ...fb, status: "已結案" };
      })
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onOpenAiChat={() => handleOpenAiChat()} />

      <main className="flex-1">
        <HeroSection
          fontScale={fontScale}
          onChangeFontScale={setFontScale}
          highContrast={highContrast}
          onToggleHighContrast={() => setHighContrast((prev) => !prev)}
          isSpeaking={isHeroSpeaking}
          onToggleHeroSpeech={handleToggleHeroSpeech}
          onOpenAiChat={handleOpenAiChat}
        />

        <FacilityGuideSection
          onAskAiAboutFacility={(q) => handleOpenAiChat(q)}
        />

        <SmartBookingSection
          bookings={bookings}
          onCreateBooking={handleCreateBooking}
          onJumpToCheckIn={handleJumpToCheckIn}
        />

        <CheckInOutSection
          bookings={bookings}
          records={checkIns}
          prefilledBookingCode={prefilledBookingCode}
          onAddRecord={handleAddCheckInRecord}
          onAdvanceStatus={handleAdvanceCheckInStatus}
        />

        <RoomSupportAndDiningSection
          roomTickets={roomTickets}
          onCreateRoomTicket={handleCreateRoomTicket}
          onAdvanceRoomTicket={handleAdvanceRoomTicket}
          diningRequests={diningRequests}
          onCreateDiningRequest={handleCreateDiningRequest}
        />

        <FeedbackSection
          feedbacks={feedbacks}
          onCreateFeedback={handleCreateFeedback}
          onAdvanceFeedbackStatus={handleAdvanceFeedbackStatus}
        />
      </main>

      <Footer onOpenAiChat={() => handleOpenAiChat()} />

      <AiConciergeDrawer
        isOpen={aiChatOpen}
        onClose={() => setAiChatOpen(false)}
        presetQuestion={aiPresetQuestion}
        onClearPresetQuestion={() => setAiPresetQuestion(null)}
      />
    </div>
  );
}
