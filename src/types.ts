export type FontScale = "standard" | "large" | "elder";

export type FacilityCategory = "all" | "room" | "hotspring" | "mobility";

export interface FacilityGuideItem {
  id: string;
  category: Exclude<FacilityCategory, "all">;
  categoryLabel: string;
  title: string;
  location: string;
  keySpecs: string;
  imageUrl?: string;
  imageAlt: string;
  summary: string;
  usageSteps: string[];
  safetyNotes: string[];
}

export interface RoomType {
  id: string;
  name: string;
  subtitle: string;
  accessibilityTier: string;
  specs: string;
  pricePerNight: number;
  imageUrl: string;
  imageAlt: string;
  features: string[];
  recommendedFor: string;
}

export interface BookingRecord {
  id: string;
  bookingCode: string;
  roomId: string;
  roomName: string;
  checkInDate: string;
  checkOutDate: string;
  guests: number;
  guestName: string;
  phone: string;
  checkInStyle: "lobby_seat" | "in_room" | "express_counter";
  aidsRequested: string[];
  needsShuttle: boolean;
  notes: string;
  status: "已確認訂房" | "已完成線上報到" | "已辦理快速退房";
  createdAt: string;
}

export interface CheckInOutRecord {
  id: string;
  bookingCode: string;
  guestName: string;
  roomNumber: string;
  type: "check_in" | "check_out" | "luggage_shuttle";
  arrivalOrPickupTime: string;
  serviceMode: string;
  luggageCount: number;
  needsWheelchairEscort: boolean;
  shuttleLocation: string;
  notes: string;
  status: "已預約排程" | "禮賓員前往中" | "已完成服務";
  createdAt: string;
}

export type RoomSupportCategory =
  | "bathroom_drainage"
  | "extra_cleaning"
  | "luggage_mobility"
  | "aid_rental";

export interface RoomSupportTicket {
  id: string;
  roomNumber: string;
  category: RoomSupportCategory;
  categoryLabel: string;
  priority: "緊急優先（15分鐘內到場）" | "一般服務（30分鐘內到場）";
  details: string;
  status: "已受理" | "專人前往中" | "已完成處理";
  assignedTeam: string;
  createdAt: string;
}

export interface DiningRequest {
  id: string;
  restaurant: string;
  dateTime: string;
  guests: number;
  guestName: string;
  roomNumber: string;
  dietaryOptions: string[];
  seatingNeeds: string[];
  notes: string;
  status: "餐廳已備註確認" | "主廚備餐中";
  createdAt: string;
}

export interface FeedbackTicket {
  id: string;
  caseCode: string;
  category: string;
  urgency: "緊急問題（15分鐘內主管聯繫）" | "一般意見與建議";
  roomNumber: string;
  guestName: string;
  contactPhone: string;
  content: string;
  status: "已立案" | "部門處理中" | "主管回覆確認" | "已結案";
  hotelReply: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
}
