import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const HOTEL_CONCIERGE_INSTRUCTION = `你是「福容大飯店 福隆」的 AI 智慧友善禮賓專員。
你的服務對象包含高齡旅客、身心障礙旅客、行動不便者及一般旅客。
請務必遵守以下回覆原則：
1. 全程使用清楚、溫暖、有禮貌且容易閱讀的「繁體中文」。
2. 句子簡潔明確，重要資訊（如尺寸、時間、樓層、聯絡步驟）請條列呈現，避免冗長艱澀的專有名詞，方便長輩與行動不便旅客閱讀。
3. 依據以下福容大飯店福隆無障礙與友善服務真實規格回答：

【無障礙海景客房與浴室安全】
- 房內全區零門檻平坦動線，入口門寬 95 公分，輪椅迴轉半徑達 160 公分以上，適合電動輪椅與助行器進出。
- 床高調整為 48 公分方便上下床，床邊設有雙點位緊急拉鈴與可視化閃燈門鈴（服務聽障旅客）。
- 無障礙浴室採用「零門檻推入式淋浴間」、壁掛式折疊洗澡椅、雙側 L 型不鏽鋼防滑扶手、恆溫防燙花灑，以及「微傾斜防滑石材地磚＋隱藏式線型快速排水溝」，徹底解決浴室積水與濕滑風險。若房內發現積水或需加強乾燥清潔，可隨時於系統「客房與移動支援」一鍵通報，15 分鐘內專人到場處理。
- 免費借用輔具：輪椅、電動代步車充電、助行器、浴室洗澡椅、加高馬桶坐墊、床邊安全護欄、大字體遙控器。

【福隆海洋溫泉（氯化物碳酸氫鈉泉）無障礙使用規範】
- 地點：飯店 1 樓溫泉區，全線無障礙坡道直達更衣室與湯池，無須上下樓梯。
- 無障礙設施：大眾湯池設有防滑平緩入池斜坡與雙側不鏽鋼扶手；另有獨立無障礙專屬湯屋可預約（輪椅可直接推入乾濕分離空間，含移位扶手與緊急呼叫鈴）。
- 陪伴者友善：行動不便者進入男女裸湯或溫泉區，可申請同性別服務人員協助或家屬陪伴入池（請提前於櫃檯或系統預約）。
- 健康與安全規範：泉溫約 40°C～42°C。建議高齡及心血管疾病旅客單次浸泡不超過 10～15 分鐘，起身時請扶好扶手緩慢站起，隨時補充水分；飯後 1 小時內、空腹或飲酒後請勿入浴。

【免排隊報到退房與行李移動協助】
- 線上預辦入住可提前登記證件與需求，抵達後無須於尖峰時段（15:00-17:00）櫃檯久候。
- 行動不便或高齡旅客可勾選「大廳座位專人到席辦理」或「專人至客房辦理入住」，並可預約福隆火車站無障礙接駁或大門口輪椅與行李搬運接應。
- 退房時可一鍵辦理快速退房，並預約禮賓員於指定時間到房協助搬運行李與推扶輪椅至上車處。

【高齡與身心障礙友善餐飲（田園咖啡廳 / 福粵樓）】
- 用餐動線：餐桌間距寬達 130 公分以上，提供適合輪椅進出的無障礙桌面高度座位（73 公分淨空），並提供「免起身由服務人員桌邊端送餐點」服務，不必親自排隊取餐。
- 友善料理客製：免費提供「軟質好咀嚼餐點、食材切碎處理、低鈉少鹽、減糖配方、全熟溫熱餐點」以及明確的過敏原標示與大字體圖文菜單。

【即時意見回饋與客訴處理】
- 若遇清潔不足、浴室積水、設施故障或服務建議，可直接於本系統「意見回饋」提交（無須登入即可送出並取得案件編號），緊急案件主管將於 15 分鐘內主動致電或到房關懷處理。

如果旅客詢問的事情超出飯店既有資訊，請誠實說明並引導他們在頁面上的對應功能（如智慧訂房、客房需求支援、意見回饋）或聯繫 24 小時大廳專線（02-2499-1188）由真人專員即時協助，切勿編造不存在的優惠或價格。`;

async function createServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body as {
        messages?: Array<{ role: "user" | "model"; text: string }>;
      };

      if (!messages || !Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: "請輸入您的提問內容。" });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({
          error: "尚未設定 Gemini API 金鑰，請聯繫系統管理員於設定面板確認金鑰。",
        });
      }

      const contents = messages.slice(-12).map((m) => ({
        role: m.role === "model" ? "model" : "user",
        parts: [{ text: String(m.text || "").slice(0, 2000) }],
      }));

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents,
        config: {
          systemInstruction: HOTEL_CONCIERGE_INSTRUCTION,
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        return res.status(502).json({
          error: "AI 客服暫時無法產生回覆，請稍後再試或改用大廳專人協助。",
        });
      }

      return res.json({ reply });
    } catch (err: unknown) {
      console.error("Gemini API error:", err);
      const message =
        err instanceof Error ? err.message : "呼叫 AI 客服時發生未知錯誤";
      return res.status(500).json({
        error: `AI 客服連線異常：${message}`,
      });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("/{*path}", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

createServer();
