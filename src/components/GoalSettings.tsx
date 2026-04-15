import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Target, School, Award, Save } from 'lucide-react';

interface GoalSettingsProps {
  profile: UserProfile;
  onUpdate: (data: Partial<UserProfile>) => void;
}

export const GoalSettings: React.FC<GoalSettingsProps> = ({ profile, onUpdate }) => {
  const [formData, setFormData] = useState({
    displayName: profile.displayName,
    grade: profile.grade || '12',
    targetUniversity: '',
    targetMajor: '',
    dreamScore: 9
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({
      displayName: formData.displayName,
      grade: formData.grade
    });
    alert('Cài đặt đã được lưu!');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
        <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
          <Target className="text-blue-600" /> Cài đặt mục tiêu học tập
        </h3>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Họ và tên</label>
              <input 
                type="text"
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-700"
                value={formData.displayName}
                onChange={e => setFormData({...formData, displayName: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Lớp</label>
                <select 
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-700"
                  value={formData.grade}
                  onChange={e => setFormData({...formData, grade: e.target.value})}
                >
                  <option value="10">Lớp 10</option>
                  <option value="11">Lớp 11</option>
                  <option value="12">Lớp 12</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Điểm mơ ước</label>
                <input 
                  type="number" step="0.1"
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-700"
                  value={formData.dreamScore}
                  onChange={e => setFormData({...formData, dreamScore: parseFloat(e.target.value)})}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                <School size={16} /> Trường Đại học mơ ước
              </label>
              <input 
                type="text"
                placeholder="Ví dụ: Đại học Bách Khoa Hà Nội"
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-700"
                value={formData.targetUniversity}
                onChange={e => setFormData({...formData, targetUniversity: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                <Award size={16} /> Ngành học mục tiêu
              </label>
              <input 
                type="text"
                placeholder="Ví dụ: Khoa học máy tính"
                className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-700"
                value={formData.targetMajor}
                onChange={e => setFormData({...formData, targetMajor: e.target.value})}
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
          >
            <Save size={20} /> LƯU THAY ĐỔI
          </button>
        </form>
      </div>

      <div className="bg-slate-900 rounded-[2rem] p-8 text-white">
        <h4 className="font-bold mb-4">Tại sao cần cài đặt mục tiêu?</h4>
        <p className="text-slate-400 text-sm leading-relaxed">
          Việc xác định rõ trường và ngành học giúp AI cá nhân hóa lộ trình của bạn sâu sắc hơn. 
          Ví dụ, nếu bạn thi vào các trường khối kỹ thuật, AI sẽ ưu tiên các bài toán vận dụng cao về Giải tích và Hình học không gian.
        </p>
      </div>
    </div>
  );
};
