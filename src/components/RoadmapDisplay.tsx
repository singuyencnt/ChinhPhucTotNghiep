import React, { useEffect, useState } from 'react';
import { Roadmap, StageAssessment } from '../types';
import { motion } from 'motion/react';
import { Calendar, BookOpen, Star, ArrowRight, Sparkles, Loader2 } from 'lucide-react';
import { generateAIAdvice } from '../services/geminiService';

interface RoadmapDisplayProps {
  roadmap: Roadmap;
  assessment: StageAssessment;
  onReset: () => void;
}

export const RoadmapDisplay: React.FC<RoadmapDisplayProps> = ({ roadmap, assessment, onReset }) => {
  const [aiAdvice, setAiAdvice] = useState<string>("");
  const [loadingAdvice, setLoadingAdvice] = useState<boolean>(true);

  useEffect(() => {
    const fetchAdvice = async () => {
      setLoadingAdvice(true);
      const advice = await generateAIAdvice(assessment, roadmap);
      setAiAdvice(advice);
      setLoadingAdvice(false);
    };
    fetchAdvice();
  }, [assessment, roadmap]);

  return (
    <div className="space-y-8 pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Lộ trình của bạn</h2>
          <p className="text-slate-500">Giai đoạn {roadmap.stageId} • {roadmap.weeks.length} tuần học tập</p>
        </div>
        <button 
          onClick={onReset}
          className="text-sm font-bold text-blue-600 hover:underline"
        >
          Làm lại đánh giá
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {roadmap.weeks.map((week, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col md:flex-row gap-6 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-blue-500" />
            
            <div className="md:w-32 flex flex-col items-center justify-center bg-slate-50 rounded-2xl p-4">
              <Calendar className="text-blue-500 mb-2" size={24} />
              <span className="text-sm font-bold text-slate-400 uppercase">Tuần</span>
              <span className="text-3xl font-black text-slate-800">{week.weekNumber}</span>
            </div>

            <div className="flex-1 space-y-4">
              <div className="flex justify-between items-start">
                <h4 className="text-xl font-bold text-slate-800">{week.title}</h4>
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider">
                  {week.duration}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <BookOpen className="text-slate-400 mt-1" size={18} />
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase mb-1">Chủ đề trọng tâm</p>
                    <div className="flex flex-wrap gap-2">
                      {week.topics.map((topic, tIdx) => (
                        <span key={tIdx} className="bg-slate-100 text-slate-700 px-3 py-1 rounded-lg text-sm font-medium">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Star className="text-orange-400 mt-1" size={18} />
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase mb-1">Mục tiêu tuần</p>
                    <p className="text-slate-600 text-sm">{week.focus}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:w-48 flex items-center justify-center">
              <button className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-2xl font-bold hover:bg-slate-800 transition-all">
                Bắt đầu học <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-blue-600 rounded-3xl p-8 text-white shadow-xl shadow-blue-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Sparkles size={120} />
        </div>
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Sparkles size={20} /> Lời khuyên cá nhân hóa từ AI
        </h3>
        {loadingAdvice ? (
          <div className="flex items-center gap-3 text-blue-100">
            <Loader2 className="animate-spin" size={20} />
            <p>AI đang phân tích năng lực và tạo lời khuyên cho bạn...</p>
          </div>
        ) : (
          <p className="text-blue-100 leading-relaxed whitespace-pre-wrap">
            {aiAdvice}
          </p>
        )}
      </div>
    </div>
  );
};
