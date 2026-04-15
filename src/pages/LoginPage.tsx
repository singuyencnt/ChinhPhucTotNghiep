import React, { useState } from 'react';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { GraduationCap, BookOpen, LogIn } from 'lucide-react';
import { UserProfile } from '../types';

export const LoginPage: React.FC = () => {
  const { setProfile } = useAuth();
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({ name: '', grade: '12', role: 'student' as 'student' | 'teacher' });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setError(null);
    setIsLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      const path = `users/${user.uid}`;
      try {
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
          setIsRegistering(true);
        } else {
          setProfile(docSnap.data() as UserProfile);
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, path);
      }
    } catch (err: any) {
      if (err.code === 'auth/popup-closed-by-user') {
        setError('Cửa sổ đăng nhập đã bị đóng. Vui lòng thử lại.');
      } else if (err.code === 'auth/popup-blocked') {
        setError('Cửa sổ đăng nhập bị chặn bởi trình duyệt. Vui lòng kiểm tra cài đặt popup.');
      } else {
        setError('Đăng nhập thất bại. Vui lòng thử lại sau.');
      }
      console.error("Login failed", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCompleteProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) return;

    const newProfile: UserProfile = {
      uid: auth.currentUser.uid,
      email: auth.currentUser.email || '',
      displayName: formData.name,
      role: formData.role,
      grade: formData.role === 'student' ? formData.grade : undefined,
      createdAt: Date.now(),
    };

    const path = `users/${auth.currentUser.uid}`;
    try {
      await setDoc(doc(db, 'users', auth.currentUser.uid), newProfile);
      setProfile(newProfile);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  if (isRegistering) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full border border-slate-100"
        >
          <div className="flex justify-center mb-6">
            <div className="bg-blue-100 p-3 rounded-full">
              <GraduationCap className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center mb-6">Hoàn tất thông tin</h2>
          <form onSubmit={handleCompleteProfile} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Họ và tên</label>
              <input 
                required
                type="text"
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                placeholder="Nguyễn Văn A"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Vai trò</label>
              <select 
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.role}
                onChange={e => setFormData({...formData, role: e.target.value as any})}
              >
                <option value="student">Học sinh</option>
                <option value="teacher">Giáo viên</option>
              </select>
            </div>

            {formData.role === 'student' && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Lớp</label>
                <select 
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.grade}
                  onChange={e => setFormData({...formData, grade: e.target.value})}
                >
                  <option value="10">Lớp 10</option>
                  <option value="11">Lớp 11</option>
                  <option value="12">Lớp 12</option>
                </select>
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
            >
              Bắt đầu học tập
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center mb-12"
      >
        <div className="inline-block bg-blue-600 p-4 rounded-3xl shadow-2xl mb-6">
          <BookOpen className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">Chinh phục tốt nghiệp</h1>
        <p className="text-slate-500 text-lg">Lộ trình cá nhân hóa giúp bạn bứt phá điểm số môn Toán 12</p>
      </motion.div>

      {error && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm font-bold"
        >
          {error}
        </motion.div>
      )}

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleGoogleLogin}
        disabled={isLoading}
        className={`flex items-center gap-3 bg-white px-8 py-4 rounded-2xl shadow-lg border border-slate-100 font-semibold text-slate-700 transition-all ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-slate-50'}`}
      >
        {isLoading ? (
          <div className="w-6 h-6 border-2 border-slate-300 border-t-blue-600 rounded-full animate-spin" />
        ) : (
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-6 h-6" />
        )}
        {isLoading ? 'Đang kết nối...' : 'Đăng nhập với Google'}
      </motion.button>
      
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
        <FeatureCard icon={<GraduationCap className="text-blue-500" />} title="Lộ trình 4 giai đoạn" desc="Chiến lược ôn thi xoáy ốc từ cơ bản đến vận dụng cao." />
        <FeatureCard icon={<LogIn className="text-emerald-500" />} title="Đánh giá năng lực" desc="Phân tích điểm mạnh, điểm yếu dựa trên kết quả thực tế." />
        <FeatureCard icon={<BookOpen className="text-orange-500" />} title="Trợ lý AI thông minh" desc="Nhận lời khuyên và hướng dẫn chi tiết cho từng tuần học." />
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
    <div className="mb-4">{icon}</div>
    <h3 className="font-bold text-slate-800 mb-2">{title}</h3>
    <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
  </div>
);
