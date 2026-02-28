import React, { useState } from 'react';
import InputForm from './components/InputForm';
import PredictionResultDisplay from './components/PredictionResult';
import BatchAnalysis from './components/BatchAnalysis';
import { PassengerData, PredictionResult } from './types';
import { INITIAL_DATA } from './constants';
import { PlaneTakeoff, RefreshCw, User, Users, Activity } from 'lucide-react';
import { predictSatisfaction } from './services/geminiService';

const App: React.FC = () => {
  // --- STATE QUẢN LÝ TAB (Single vs Batch) ---
  const [activeTab, setActiveTab] = useState<'single' | 'batch'>('single');

  // --- STATE CHO DỰ BÁO ĐƠN (SINGLE PREDICTION) ---
  const [formData, setFormData] = useState<PassengerData>(INITIAL_DATA as unknown as PassengerData);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Hàm cập nhật dữ liệu form khi người dùng nhập liệu
  const handleFormChange = (field: keyof PassengerData, value: string | number) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    // Tùy chọn: Reset kết quả cũ khi form thay đổi để tránh nhầm lẫn
    // setResult(null); 
  };

  // Hàm xử lý khi bấm nút "Dự báo ngay"
  const handlePredict = async () => {
    setIsProcessing(true);
    setResult(null); // Reset kết quả cũ

    try {
      // Gọi API từ geminiService
      const apiResult = await predictSatisfaction(formData);

      if (apiResult) {
        setResult(apiResult);
      }
    } catch (error) {
      console.error("Lỗi không mong muốn:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50 text-slate-800">
      
      {/* ================= HEADER ================= */}
      <header className="bg-white border-b border-slate-200 px-4 md:px-6 py-3 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg text-white shadow-md">
            <PlaneTakeoff className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 hidden md:block tracking-tight">
              Airline Satisfaction DSS
            </h1>
            <h1 className="text-lg font-bold text-slate-800 md:hidden">Airline DSS</h1>
            <p className="text-xs text-slate-500 font-medium hidden md:block">Hệ thống hỗ trợ ra quyết định bằng AI</p>
          </div>
        </div>
        
        {/* Tab Switcher */}
        <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
          <button
            onClick={() => setActiveTab('single')}
            className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-md text-sm font-semibold transition-all ${
              activeTab === 'single' 
                ? 'bg-white text-indigo-600 shadow-sm border border-slate-100' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200'
            }`}
          >
            <User className="w-4 h-4" /> 
            <span className="hidden sm:inline">Dự báo Cá nhân</span>
          </button>
          <button
            onClick={() => setActiveTab('batch')}
            className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-md text-sm font-semibold transition-all ${
              activeTab === 'batch' 
                ? 'bg-white text-indigo-600 shadow-sm border border-slate-100' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Users className="w-4 h-4" /> 
            <span className="hidden sm:inline">Dự báo Hàng loạt</span>
          </button>
        </div>
      </header>

      {/* ================= BODY CONTENT ================= */}
      <div className="flex-1 overflow-hidden relative">
        
        {/* --- TRƯỜNG HỢP 1: DỰ BÁO CÁ NHÂN (SINGLE) --- */}
        {activeTab === 'single' && (
          <div className="flex flex-col md:flex-row h-[calc(100vh-73px)]">
            
            {/* Sidebar Nhập liệu */}
            <aside className="w-full md:w-96 bg-white border-r border-slate-200 overflow-y-auto shrink-0 z-20">
              <div className="p-5 border-b border-slate-100 bg-slate-50/50 sticky top-0 backdrop-blur-sm z-10">
                <h2 className="font-bold text-slate-800 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-indigo-600"/> Dữ liệu đầu vào
                </h2>
                <p className="text-xs text-slate-500 mt-1">Điều chỉnh các thông số để dự báo.</p>
              </div>
              <div className="p-5">
                <InputForm data={formData} onChange={handleFormChange} />
              </div>
            </aside>

            {/* Khu vực Chính (Hiển thị kết quả) */}
            <main className="flex-1 p-4 md:p-8 overflow-y-auto bg-slate-50">
              <div className="max-w-4xl mx-auto space-y-8">
                
                {/* Banner Chào mừng / Nút hành động */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 transition-all hover:shadow-md">
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg">Phân tích Hồ sơ Hành khách</h3>
                    <p className="text-slate-500 text-sm mt-1">
                      Mô hình <span className="font-mono text-indigo-600 bg-indigo-50 px-1 rounded">Random Forest Tuned</span> đã sẵn sàng.
                    </p>
                  </div>
                  
                  <button
                    onClick={handlePredict}
                    disabled={isProcessing}
                    className={`
                      px-8 py-3 rounded-lg font-bold text-white shadow-lg shadow-indigo-200 transition-all flex items-center gap-2 min-w-[180px] justify-center
                      ${isProcessing 
                        ? 'bg-slate-400 cursor-not-allowed translate-y-0 shadow-none' 
                        : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-0.5 active:translate-y-0'
                      }
                    `}
                  >
                    {isProcessing ? (
                      <>
                        <RefreshCw className="w-5 h-5 animate-spin" /> Đang xử lý...
                      </>
                    ) : (
                      <>Phân tích ngay</>
                    )}
                  </button>
                </div>

                {/* Khu vực Kết quả */}
                {result ? (
                  <div className="animate-fade-in-up">
                    <PredictionResultDisplay data={formData} result={result} />
                  </div>
                ) : (
                  // Placeholder khi chưa có kết quả
                  <div className="flex flex-col items-center justify-center py-20 text-slate-400 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                    <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                      <PlaneTakeoff className="w-10 h-10 text-indigo-200" />
                    </div>
                    <p className="font-medium">Vui lòng nhập thông tin và nhấn nút "Phân tích ngay"</p>
                    <p className="text-sm mt-1 text-slate-400">Kết quả sẽ hiển thị tại đây.</p>
                  </div>
                )}
              </div>
            </main>
          </div>
        )}

        {/* --- TRƯỜNG HỢP 2: DỰ BÁO HÀNG LOẠT (BATCH) --- */}
        {activeTab === 'batch' && (
          <main className="h-[calc(100vh-73px)] overflow-y-auto bg-slate-50 p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
              <BatchAnalysis />
            </div>
          </main>
        )}

      </div>
    </div>
  );
};

export default App;