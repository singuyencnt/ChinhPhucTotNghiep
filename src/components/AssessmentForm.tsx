import React, { useState } from 'react';
import { STAGES } from '../lib/roadmapLogic';
import { StageAssessment, TopicAssessment } from '../types';
import { motion } from 'motion/react';
import { CheckCircle2, Circle, Target, Clock, GraduationCap } from 'lucide-react';

interface AssessmentFormProps {
  stageId: number;
  onSubmit: (data: StageAssessment) => void;
}

export const AssessmentForm: React.FC<AssessmentFormProps> = ({ stageId, onSubmit }) => {
  const stage = STAGES.find(s => s.id === stageId)!;
  
  const [formData, setFormData] = useState<Partial<StageAssessment>>({
    stageId,
    goalScore: 8,
    studyTimePerDay: 60,
    admissionMethod: 'university',
    topicAssessments: stage.topics.map(t => ({ topicName: t, level: 'normal' })),
    casioSkill: 'basic',
    barriers: [],
    aiRole: 'Giải thích lý thuyết đơn giản, dễ hiểu',
    testScore: 0
  });

  const handleLevelChange = (topicName: string, level: 'confident' | 'normal' | 'weak') => {
    const newAssessments = formData.topicAssessments?.map(t => 
      t.topicName === topicName ? { ...t, level } : t
    ) || [];
    setFormData({ ...formData, topicAssessments: newAssessments });
  };

  const toggleBarrier = (barrier: string) => {
    const current = formData.barriers || [];
    if (current.includes(barrier)) {
      setFormData({ ...formData, barriers: current.filter(b => b !== barrier) });
    } else {
      setFormData({ ...formData, barriers: [...current, barrier] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData as StageAssessment);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-10 pb-20">
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Target className="text-blue-500" /> I. THÔNG TIN MỤC TIÊU & THỜI GIAN
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">Mục tiêu điểm số (0-10)</label>
            <input 
              type="number" step="0.1" min="0" max="10"
              className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.goalScore}
              onChange={e => setFormData({...formData, goalScore: parseFloat(e.target.value)})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">Điểm kiểm tra giai đoạn trước</label>
            <input 
              type="number" step="0.1" min="0" max="10"
              className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.testScore}
              onChange={e => setFormData({...formData, testScore: parseFloat(e.target.value)})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">Thời gian học mỗi ngày (phút)</label>
            <input 
              type="number"
              className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.studyTimePerDay}
              onChange={e => setFormData({...formData, studyTimePerDay: parseInt(e.target.value)})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">Hình thức xét tuyển</label>
            <div className="flex gap-4">
              <button 
                type="button"
                onClick={() => setFormData({...formData, admissionMethod: 'graduation'})}
                className={`flex-1 py-2 rounded-xl border-2 transition-all ${formData.admissionMethod === 'graduation' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-100'}`}
              >
                Xét tốt nghiệp
              </button>
              <button 
                type="button"
                onClick={() => setFormData({...formData, admissionMethod: 'university'})}
                className={`flex-1 py-2 rounded-xl border-2 transition-all ${formData.admissionMethod === 'university' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-100'}`}
              >
                Xét đại học
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
          <GraduationCap className="text-emerald-500" /> II. ĐÁNH GIÁ NĂNG LỰC THEO CHUYÊN ĐỀ
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-slate-400 text-xs uppercase tracking-wider">
                <th className="pb-4 font-bold">Chuyên đề trọng tâm</th>
                <th className="pb-4 font-bold text-center">Rất tự tin</th>
                <th className="pb-4 font-bold text-center">Bình thường</th>
                <th className="pb-4 font-bold text-center">Rất yếu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {formData.topicAssessments?.map((topic, idx) => (
                <tr key={idx}>
                  <td className="py-4 text-slate-700 font-medium">{topic.topicName}</td>
                  <td className="py-4 text-center">
                    <button type="button" onClick={() => handleLevelChange(topic.topicName, 'confident')}>
                      {topic.level === 'confident' ? <CheckCircle2 className="text-blue-500 mx-auto" /> : <Circle className="text-slate-200 mx-auto" />}
                    </button>
                  </td>
                  <td className="py-4 text-center">
                    <button type="button" onClick={() => handleLevelChange(topic.topicName, 'normal')}>
                      {topic.level === 'normal' ? <CheckCircle2 className="text-blue-500 mx-auto" /> : <Circle className="text-slate-200 mx-auto" />}
                    </button>
                  </td>
                  <td className="py-4 text-center">
                    <button type="button" onClick={() => handleLevelChange(topic.topicName, 'weak')}>
                      {topic.level === 'weak' ? <CheckCircle2 className="text-blue-500 mx-auto" /> : <Circle className="text-slate-200 mx-auto" />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Clock className="text-orange-500" /> III. PHÂN TÍCH KỸ NĂNG CÁ NHÂN
        </h3>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-3">Kỹ năng sử dụng máy tính Casio</label>
            <div className="flex flex-wrap gap-3">
              {['Thành thạo', 'Biết cơ bản', 'Chưa biết dùng'].map(skill => (
                <button 
                  key={skill} type="button"
                  onClick={() => setFormData({...formData, casioSkill: skill as any})}
                  className={`px-4 py-2 rounded-full border-2 transition-all ${formData.casioSkill === skill ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-100 text-slate-500'}`}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-3">Rào cản lớn nhất khi tự học</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                'Không hiểu bản chất lý thuyết',
                'Hiểu bài nhưng không biết cách trình bày/giải',
                'Hay tính toán sai số, nhầm dấu',
                'Quên công thức nhanh'
              ].map(barrier => (
                <button 
                  key={barrier} type="button"
                  onClick={() => toggleBarrier(barrier)}
                  className={`text-left px-4 py-3 rounded-xl border-2 transition-all ${formData.barriers?.includes(barrier) ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-100 text-slate-500'}`}
                >
                  {barrier}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-3">Bạn muốn AI đóng vai trò gì nhất?</label>
            <select 
              className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.aiRole}
              onChange={e => setFormData({...formData, aiRole: e.target.value})}
            >
              <option>Giải thích lý thuyết đơn giản, dễ hiểu</option>
              <option>Giải bài tập chi tiết khi được yêu cầu</option>
              <option>Hướng dẫn cách giải chứ không đưa ra đáp án ngay</option>
              <option>Cung cấp các dạng bài tập tương tự để luyện tập</option>
              <option>Hướng dẫn các mẹo giải nhanh và bấm máy tính Casio</option>
            </select>
          </div>
        </div>
      </section>

      <div className="flex justify-center">
        <button 
          type="submit"
          className="bg-blue-600 text-white px-12 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all transform hover:scale-105"
        >
          Xây dựng lộ trình ngay
        </button>
      </div>
    </form>
  );
};
