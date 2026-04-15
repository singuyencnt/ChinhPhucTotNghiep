import React, { useState, useEffect } from 'react';
import { useAuth } from './contexts/AuthContext';
import { LoginPage } from './pages/LoginPage';
import { AssessmentForm } from './components/AssessmentForm';
import { RoadmapDisplay } from './components/RoadmapDisplay';
import { STAGES, generateRoadmap } from './lib/roadmapLogic';
import { StageAssessment, Roadmap } from './types';
import { auth, db, handleFirestoreError, OperationType } from './lib/firebase';
import { collection, addDoc, query, where, getDocs, orderBy } from 'firebase/firestore';
import { 
  LayoutDashboard, 
  Map, 
  History, 
  Settings, 
  LogOut, 
  ChevronRight,
  Sparkles,
  Info,
  Calendar,
  ArrowRight
} from 'lucide-react';

import { GoalSettings } from './components/GoalSettings';

export default function App() {
  const { user, profile, loading, logout, updateProfile } = useAuth();
  const [activeStageId, setActiveStageId] = useState<number>(1);
  const [view, setView] = useState<'dashboard' | 'assessment' | 'roadmap' | 'history' | 'settings'>('dashboard');
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [history, setHistory] = useState<Roadmap[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  useEffect(() => {
    if (user && view === 'history') {
      fetchHistory();
    }
  }, [user, view]);

  const fetchHistory = async () => {
    if (!user) return;
    setLoadingHistory(true);
    const path = 'roadmaps';
    try {
      const q = query(
        collection(db, 'roadmaps'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const roadmaps = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Roadmap[];
      setHistory(roadmaps);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    } finally {
      setLoadingHistory(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!user || !profile) {
    return <LoginPage />;
  }

  const handleAssessmentSubmit = async (data: StageAssessment) => {
    const generatedWeeks = generateRoadmap(data).weeks;
    const newRoadmap: Roadmap = {
      userId: user.uid,
      stageId: data.stageId,
      weeks: generatedWeeks,
      assessment: data,
      createdAt: Date.now()
    };

    const path = 'roadmaps';
    try {
      const docRef = await addDoc(collection(db, 'roadmaps'), newRoadmap);
      setRoadmap({ ...newRoadmap, id: docRef.id });
      setView('roadmap');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
      // Still show the roadmap even if saving fails
      setRoadmap(newRoadmap);
      setView('roadmap');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-white border-r border-slate-200 flex flex-col sticky top-0 h-screen z-20">
        <div className="p-8 border-b border-slate-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <Sparkles size={24} fill="white" />
            </div>
            <div>
              <span className="font-black text-2xl tracking-tight text-slate-900">MathAI</span>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Chinh phục tốt nghiệp</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-3">
          <NavItem 
            icon={<LayoutDashboard size={22} />} 
            label="Tổng quan" 
            active={view === 'dashboard'} 
            onClick={() => setView('dashboard')} 
          />
          <NavItem 
            icon={<Map size={22} />} 
            label="Lộ trình học" 
            active={view === 'roadmap' || view === 'assessment'} 
            onClick={() => roadmap ? setView('roadmap') : setView('dashboard')} 
          />
          <NavItem 
            icon={<History size={22} />} 
            label="Lịch sử đánh giá" 
            active={view === 'history'}
            onClick={() => setView('history')}
          />
          <NavItem 
            icon={<Settings size={22} />} 
            label="Cài đặt mục tiêu" 
            active={view === 'settings'}
            onClick={() => setView('settings')}
          />
        </nav>

        <div className="p-6 border-t border-slate-100">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 mb-6">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-black text-xl border-2 border-white shadow-sm">
              {profile.displayName.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-black text-slate-800 truncate">{profile.displayName}</p>
              <p className="text-xs font-bold text-slate-400">Học sinh Lớp 12</p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl text-red-500 font-black text-sm hover:bg-red-50 transition-all"
          >
            <LogOut size={18} /> ĐĂNG XUẤT
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-100 p-8 flex justify-between items-center sticky top-0 z-10">
          <div>
            <h2 className="text-2xl font-black text-slate-900">
              {view === 'dashboard' && "Chào mừng quay trở lại!"}
              {view === 'assessment' && "Phiếu tự đánh giá năng lực"}
              {view === 'roadmap' && "Lộ trình ôn tập chi tiết"}
              {view === 'history' && "Lịch sử lộ trình học tập"}
              {view === 'settings' && "Cài đặt cá nhân"}
            </h2>
            <p className="text-slate-400 font-bold text-sm">
              {view === 'dashboard' && "Hãy chọn giai đoạn để bắt đầu xây dựng lộ trình."}
              {view === 'assessment' && `Giai đoạn ${activeStageId}: ${STAGES.find(s => s.id === activeStageId)?.subtitle}`}
              {view === 'roadmap' && "Bám sát lộ trình để đạt kết quả tốt nhất."}
              {view === 'history' && "Xem lại các lộ trình bạn đã xây dựng."}
              {view === 'settings' && "Cập nhật thông tin và mục tiêu của bạn."}
            </p>
          </div>
          
          <div className="hidden lg:flex items-center gap-6">
            <div className="text-right">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Trạng thái</p>
              <p className="text-sm font-black text-emerald-500">Đang hoạt động</p>
            </div>
            <div className="h-10 w-[1px] bg-slate-100" />
            <div className="text-right">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Ngày hôm nay</p>
              <p className="text-sm font-black text-slate-700">{new Date().toLocaleDateString('vi-VN')}</p>
            </div>
          </div>
        </header>

        <div className="p-8 md:p-12 max-w-6xl mx-auto">
          {view === 'dashboard' && (
            <div className="space-y-12">
              <div className="bg-blue-600 rounded-[2.5rem] p-10 text-white shadow-2xl shadow-blue-200 relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-3xl font-black mb-4">Lộ trình ôn tập 4 giai đoạn</h3>
                  <p className="text-blue-100 max-w-2xl text-lg leading-relaxed mb-8">
                    Hệ thống AI sẽ dựa vào điểm số và đánh giá năng lực của bạn để phân bổ thời gian học tập 
                    hợp lý nhất cho từng chuyên đề.
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                      {[1,2,3,4].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-blue-600 bg-blue-400 flex items-center justify-center font-bold text-xs">
                          G{i}
                        </div>
                      ))}
                    </div>
                    <span className="text-sm font-bold text-blue-200">Chiến lược ôn thi xoáy ốc toàn diện</span>
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
              </div>

              <section>
                <div className="flex justify-between items-end mb-8">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">Chọn giai đoạn ôn tập</h3>
                  <button className="text-blue-600 font-bold text-sm flex items-center gap-1 hover:underline">
                    Xem chi tiết kế hoạch <ChevronRight size={16} />
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {STAGES.map((stage) => (
                    <StageCard 
                      key={stage.id}
                      stage={stage}
                      onClick={() => {
                        setActiveStageId(stage.id);
                        setView('assessment');
                      }}
                    />
                  ))}
                </div>
              </section>

              <div className="bg-slate-900 rounded-[2rem] p-8 text-white flex flex-col md:flex-row items-center gap-8">
                <div className="bg-white/10 p-4 rounded-2xl">
                  <Info className="text-blue-400" size={32} />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h4 className="text-lg font-bold mb-1">Lưu ý quan trọng</h4>
                  <p className="text-slate-400 text-sm">
                    Hãy trung thực với bản thân khi điền phiếu đánh giá. AI cần dữ liệu chính xác để đưa ra lộ trình phù hợp nhất với năng lực hiện tại của bạn.
                  </p>
                </div>
              </div>
            </div>
          )}

          {view === 'assessment' && (
            <AssessmentForm 
              stageId={activeStageId} 
              onSubmit={handleAssessmentSubmit} 
            />
          )}

          {view === 'roadmap' && roadmap && (
            <RoadmapDisplay 
              roadmap={roadmap} 
              assessment={roadmap.assessment}
              onReset={() => setView('assessment')}
            />
          )}

          {view === 'history' && (
            <div className="space-y-6">
              {loadingHistory ? (
                <div className="flex justify-center py-20">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                </div>
              ) : history.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-[2rem] border border-dashed border-slate-200">
                  <History className="mx-auto text-slate-300 mb-4" size={48} />
                  <p className="text-slate-500 font-bold">Bạn chưa có lộ trình nào. Hãy bắt đầu đánh giá ngay!</p>
                  <button 
                    onClick={() => setView('dashboard')}
                    className="mt-4 text-blue-600 font-black hover:underline"
                  >
                    Quay lại Trang chủ
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {history.map((item) => (
                    <div 
                      key={item.id}
                      onClick={() => {
                        setRoadmap(item);
                        setView('roadmap');
                      }}
                      className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 font-black">
                          G{item.stageId}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800">Giai đoạn {item.stageId}: {STAGES.find(s => s.id === item.stageId)?.title}</h4>
                          <div className="flex items-center gap-3 text-xs text-slate-400 font-bold mt-1">
                            <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(item.createdAt).toLocaleDateString('vi-VN')}</span>
                            <span>•</span>
                            <span>Mục tiêu: {item.assessment.goalScore} điểm</span>
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {view === 'settings' && (
            <GoalSettings 
              profile={profile} 
              onUpdate={updateProfile} 
            />
          )}
        </div>
      </main>
    </div>
  );
}

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active = false, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 p-4 rounded-2xl font-black text-sm transition-all duration-300 ${
      active 
        ? 'bg-blue-600 text-white shadow-xl shadow-blue-100 scale-[1.02]' 
        : 'text-slate-400 hover:bg-white hover:text-slate-900 hover:shadow-sm'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

interface StageCardProps {
  stage: any;
  onClick: () => void;
}

const StageCard: React.FC<StageCardProps> = ({ stage, onClick }) => (
  <div 
    onClick={onClick}
    className="group bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-500 cursor-pointer relative overflow-hidden"
  >
    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
      <Sparkles size={80} />
    </div>
    
    <div className="relative z-10">
      <div className="flex justify-between items-start mb-6">
        <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-blue-600 font-black text-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
          {stage.id}
        </div>
        <span className="px-4 py-1.5 rounded-full bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
          {stage.duration}
        </span>
      </div>
      
      <h4 className="text-xl font-black text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{stage.title}</h4>
      <p className="text-slate-400 font-bold text-sm mb-6">{stage.subtitle}</p>
      
      <div className="flex items-center gap-2 text-blue-600 font-black text-sm">
        Bắt đầu đánh giá <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  </div>
);
