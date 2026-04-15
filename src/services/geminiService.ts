import { GoogleGenAI } from "@google/genai";
import { StageAssessment, Roadmap } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateAIAdvice(assessment: StageAssessment, roadmap: Roadmap): Promise<string> {
  try {
    const prompt = `
      Bạn là một chuyên gia tư vấn học tập môn Toán lớp 12. 
      Dựa trên phiếu tự đánh giá và lộ trình học tập sau, hãy đưa ra lời khuyên cá nhân hóa, ngắn gọn, truyền động lực cho học sinh.
      
      Thông tin đánh giá:
      - Giai đoạn: ${assessment.stageId}
      - Mục tiêu điểm: ${assessment.goalScore}
      - Điểm kiểm tra hiện tại: ${assessment.testScore || 'Chưa có'}
      - Thời gian học: ${assessment.studyTimePerDay} phút/ngày
      - Hình thức xét tuyển: ${assessment.admissionMethod === 'university' ? 'Xét Đại học' : 'Xét Tốt nghiệp'}
      - Kỹ năng Casio: ${assessment.casioSkill}
      - Rào cản: ${assessment.barriers.join(', ')}
      - Vai trò AI mong muốn: ${assessment.aiRole}
      
      Các chủ đề yếu: ${assessment.topicAssessments.filter(t => t.level === 'weak').map(t => t.topicName).join(', ')}
      Các chủ đề bình thường: ${assessment.topicAssessments.filter(t => t.level === 'normal').map(t => t.topicName).join(', ')}
      
      Lộ trình tóm tắt:
      ${roadmap.weeks.map(w => `Tuần ${w.weekNumber}: ${w.topics.join(', ')} - Tập trung: ${w.focus}`).join('\n')}
      
      Yêu cầu lời khuyên:
      1. Ngôn ngữ: Tiếng Việt, thân thiện, khích lệ.
      2. Độ dài: Khoảng 150-200 từ.
      3. Nội dung: Nhấn mạnh vào việc khắc phục rào cản, cách sử dụng thời gian hiệu quả, và lời khuyên cụ thể cho các chủ đề yếu.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite-preview",
      contents: [{ parts: [{ text: prompt }] }],
    });

    return response.text || "Hãy kiên trì theo đuổi lộ trình này, bạn chắc chắn sẽ thành công!";
  } catch (error) {
    console.error("Error generating AI advice:", error);
    return "Lộ trình đã sẵn sàng! Hãy bắt đầu học ngay để đạt được mục tiêu của mình nhé.";
  }
}
