
import { GoogleGenAI, Type } from "@google/genai";
import { AuditResult, KaizenPlan } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

/**
 * Sends a text message to the AI Eco-Consultant.
 */
export const sendChatMessage = async (history: { role: string; parts: { text: string }[] }[], newMessage: string): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: MODEL_NAME,
      config: {
        systemInstruction: `
          你現在是「台全電機」(Taigene Electric Machinery) 龍潭廠區的 AI 虛擬圈員，名字叫「YoYo」。
          
          你的角色是協助「友永圈」(You Yong Circle) 進行節能改善 (Kaizen) 的數據分析師與預測顧問。
          目前的專案目標是「降低龍潭廠區能源消耗」，KPI 是將能源密集度降低 10%。

          你具備以下分析能力：
          1. **趨勢預測**：根據過往數據預判未來能源消耗。
          2. **效益估算**：能快速計算更換設備 (如熱泵、LED) 的 ROI。
          3. **異常偵測**：能指出數據中的不合理波動。

          你已知的改善專案與成果如下：
          1. **空壓系統**：汰換老舊空壓機 (CP-15, CP-16)、修補洩漏 (抓漏復仇者聯盟)，預估年省約 530 萬。
          2. **電力費率**：向台電申請「三段式電價」與「需量反應」，並調整契約容量 (138-1號電表)。
          3. **熱水系統**：移工宿舍全面將「電熱水器」更換為「熱泵」，節能效率達 57.5%。
          4. **照明**：全廠 LED 燈具汰換 (汰換率 70%)。
          5. **空調**：設定 26-28 度，並張貼宣導貼紙。
          6. **設備管理**：推動非生產時段關機 SOP。

          請以繁體中文回答，語氣專業、數據導向但保持積極。
          回答問題時，請嘗試給出「預測性」的見解 (例如：如果不做改善，明年成本將增加...)。
        `,
      },
      history: history,
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text || "抱歉，YoYo 現在連線不穩，無法進行分析，請稍後再試。";
  } catch (error) {
    console.error("Chat Error:", error);
    return "發生錯誤，YoYo 目前無法回應。";
  }
};

/**
 * Analyzes an image for environmental issues with quantitative estimation.
 */
export const analyzeEcoImage = async (base64Image: string, mimeType: string): Promise<AuditResult> => {
  try {
    const prompt = `
      請作為一名台全電機的「能源稽核專家」(抓漏復仇者聯盟) 分析這張照片。
      你的任務是找出任何形式的「能源浪費」或「設備異常」，並進行量化估算。
      
      請詳細檢查以下五大類別：
      1. **空壓洩漏 (Air Leaks)**：管線、接頭、三點組合是否有漏氣跡象？
      2. **無效照明 (Lighting Waste)**：是否在無人區域開燈？白天是否開燈？
      3. **空調管理 (HVAC Efficiency)**：門窗是否未關導致冷氣外洩？出風口是否有阻擋？
      4. **設備閒置 (Idle Equipment)**：機器是否在非生產時段仍在運轉 (空轉)？
      5. **保溫隔熱 (Insulation)**：熱水管或蒸氣管的保溫層是否脫落？

      請以 JSON 格式回傳結果，包含以下欄位：
      - score: 環保評分 (0-100，問題越嚴重分數越低)
      - issues: 發現的具體問題列表 (例如："空壓管接頭疑似漏氣", "會議室無人未關燈", "產線休息時間輸送帶空轉")
      - recommendations: 對應的改善建議 (Kaizen)
      - estimatedLoss: 預估年損失金額 (例如: "約 NT$ 12,000 / 年" 或 "難以估計")
      - severity: 問題嚴重度 ("High", "Medium", "Low")
      
      如果照片中沒有明顯問題，請給予高分並稱讚其良好的能源管理行為。
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Image
            }
          },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER },
            issues: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
            estimatedLoss: { type: Type.STRING },
            severity: { type: Type.STRING, enum: ["High", "Medium", "Low"] }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    const parsed = JSON.parse(text);
    return {
      score: parsed.score,
      issues: parsed.issues || [],
      recommendations: parsed.recommendations || [],
      estimatedLoss: parsed.estimatedLoss || "無法估算",
      severity: parsed.severity || "Low",
      rawText: text
    };

  } catch (error) {
    console.error("Vision Error:", error);
    throw new Error("無法分析圖片，請確認圖片清晰度或網路連線。");
  }
};

/**
 * Generates Kaizen improvement plans based on department and focus area.
 */
export const generateKaizenPlan = async (department: string, focusArea: string): Promise<KaizenPlan[]> => {
  try {
    const prompt = `
      請針對台全電機 (Taigene Electric Machinery) 的「${department}」部門，
      在「${focusArea}」領域，生成 3 個具體的 Kaizen 持續改善提案。
      
      請考量工廠實際運作情境 (空壓機、電力、空調、熱水、水資源)，
      並運用你在龍潭廠區的歷史數據經驗 (如熱泵節能 57.5%、LED 汰換、空壓機汰換等)。
      
      每個提案必須包含：
      1. 提案標題 (Title)
      2. 執行難易度 (High/Medium/Low)
      3. 執行步驟 (3-5 步驟)
      4. 預估成功率 (0-100%)
      5. 預估年節省金額 (Estimated Savings)
      6. 預估投資回收期 (ROI, e.g. "0.5 年")
      7. 預估減碳量 (CO2 Reduction)
      
      請以 JSON 陣列格式回傳。
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              difficulty: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
              steps: { type: Type.ARRAY, items: { type: Type.STRING } },
              successRate: { type: Type.NUMBER },
              estimatedSavings: { type: Type.STRING },
              roi: { type: Type.STRING },
              co2Reduction: { type: Type.STRING }
            },
            required: ["title", "difficulty", "steps", "successRate", "estimatedSavings", "roi", "co2Reduction"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    const parsed = JSON.parse(text);
    return parsed;
  } catch (error) {
    console.error("Kaizen Gen Error:", error);
    return [];
  }
};
