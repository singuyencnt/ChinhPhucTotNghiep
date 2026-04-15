import { Roadmap, StageAssessment, RoadmapWeek } from "../types";

const STAGE_TOPICS = [
  // Stage 1: HK1 Foundation
  [
    "Khảo sát hàm số (Đơn điệu, Cực trị, GTLN-GTNN)",
    "Tiệm cận và Đồ thị hàm số",
    "Hàm số Lũy thừa, Mũ và Logarit",
    "Khối đa diện và Thể tích",
    "Vectơ và Hệ tọa độ trong không gian",
    "Lượng giác cơ bản và Nâng cao (Lớp 11)",
    "Dãy số, Cấp số cộng, Cấp số nhân"
  ],
  // Stage 2: HK2 New Knowledge
  [
    "Nguyên hàm và các phương pháp tính",
    "Tích phân và Ứng dụng (Diện tích, Thể tích)",
    "Số phức và các phép toán",
    "Mặt cầu, Mặt trụ, Mặt nón",
    "Thống kê và Phân tích dữ liệu"
  ],
  // Stage 3: Completion
  [
    "Phương pháp tọa độ trong không gian (Oxyz)",
    "Phương trình mặt phẳng, đường thẳng, mặt cầu",
    "Xác suất và Biến cố",
    "Phân phối xác suất",
    "Ôn tập tổng hợp kiến thức Lớp 11"
  ],
  // Stage 4: Intensive Review
  [
    "Luyện đề thi thử Tốt nghiệp THPT",
    "Tổng ôn các chuyên đề vận dụng cao (VDC)",
    "Mẹo giải nhanh trắc nghiệm và Casio",
    "Kỹ năng kiểm soát thời gian và tâm lý phòng thi"
  ]
];

export function generateRoadmap(assessment: StageAssessment): Roadmap {
  const { stageId, topicAssessments, studyTimePerDay, goalScore } = assessment;
  const weeks: RoadmapWeek[] = [];
  
  const weakTopics = topicAssessments.filter(t => t.level === 'weak').map(t => t.topicName);
  const normalTopics = topicAssessments.filter(t => t.level === 'normal').map(t => t.topicName);
  const confidentTopics = topicAssessments.filter(t => t.level === 'confident').map(t => t.topicName);

  const stageDuration = stageId === 4 ? 4 : 8;
  
  // Create a pool of topics for this stage
  let stageTopicsPool = [...STAGE_TOPICS[stageId - 1]];
  
  // If goal is high, add some advanced topics or review from previous stages
  if (goalScore >= 8.5 && stageId < 4) {
    stageTopicsPool.push("Các bài toán Vận dụng cao (VDC) chuyên đề");
  }

  for (let i = 1; i <= stageDuration; i++) {
    const weekTopics: string[] = [];
    let focus = "";
    
    // Logic for distribution
    if (i === 1) {
      // Week 1: Focus on the weakest topics or foundation
      const initialTopics = weakTopics.length > 0 ? weakTopics.slice(0, 2) : [stageTopicsPool[0]];
      weekTopics.push(...initialTopics);
      focus = "Xây dựng nền tảng và khắc phục lỗ hổng kiến thức.";
    } else if (i === stageDuration) {
      // Last week: Review and Test
      weekTopics.push("Tổng hợp kiến thức giai đoạn", "Làm bài kiểm tra đánh giá");
      focus = "Hệ thống hóa toàn bộ kiến thức và rèn luyện kỹ năng làm đề.";
    } else {
      // Middle weeks: Distribute topics
      const index = (i - 1) % stageTopicsPool.length;
      weekTopics.push(stageTopicsPool[index]);
      
      // Add a weak topic for extra review if available
      if (weakTopics.length > 0) {
        const weakIndex = (i - 1) % weakTopics.length;
        if (!weekTopics.includes(weakTopics[weakIndex])) {
          weekTopics.push(weakTopics[weakIndex]);
        }
      }
      
      focus = "Luyện tập chuyên sâu và ứng dụng bài tập thực tế.";
    }

    weeks.push({
      weekNumber: i,
      title: `Tuần ${i}: ${weekTopics[0]}`,
      topics: weekTopics,
      focus,
      duration: `${studyTimePerDay} phút/ngày`
    });
  }

  return { 
    userId: "", // Will be set in App.tsx
    stageId, 
    weeks, 
    assessment, 
    createdAt: Date.now() 
  };
}

export const STAGES = [
  {
    id: 1,
    title: "Giai đoạn 1: Củng cố nền tảng HK1",
    subtitle: "Từ sau thi Giữa HK1 đến hết HK1",
    duration: "8 tuần",
    topics: STAGE_TOPICS[0]
  },
  {
    id: 2,
    title: "Giai đoạn 2: Bứt phá kiến thức mới",
    subtitle: "Từ đầu HK2 đến Giữa HK2",
    duration: "8 tuần",
    topics: STAGE_TOPICS[1]
  },
  {
    id: 3,
    title: "Giai đoạn 3: Hoàn thiện chương trình",
    subtitle: "Từ sau thi Giữa HK2 đến cuối năm học",
    duration: "8 tuần",
    topics: STAGE_TOPICS[2]
  },
  {
    id: 4,
    title: "Giai đoạn 4: Tổng ôn và Luyện đề",
    subtitle: "1 tháng cuối trước kỳ thi Tốt nghiệp",
    duration: "4 tuần",
    topics: STAGE_TOPICS[3]
  }
];
