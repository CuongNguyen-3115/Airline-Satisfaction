import React from 'react';
import { PassengerData, PredictionResult } from '../types';
import { CheckCircle, AlertTriangle, Flame, Info } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface PredictionResultProps {
  data: PassengerData;
  result: PredictionResult;
}

const PredictionResultDisplay: React.FC<PredictionResultProps> = ({ data, result }) => {
  
  const percentage = Math.round(result.probability * 100);
  
  // Logic hiển thị cảnh báo
  const isHighRisk = !result.isSatisfied && result.probability > 0.8;
  const isWarning = !result.isSatisfied && result.probability >= 0.5 && result.probability <= 0.8;

  // Dữ liệu cho biểu đồ nhỏ
  const chartData = [
    { name: 'Confidence', value: percentage },
    { name: 'Remaining', value: 100 - percentage },
  ];
  
  // Màu sắc động
  const chartColor = result.isSatisfied ? '#16a34a' : (isHighRisk ? '#dc2626' : '#f97316');
  const bgColor = result.isSatisfied ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200';
  const textColor = result.isSatisfied ? 'text-green-800' : 'text-red-800';

  return (
    <div className="animate-fade-in-up">
      
      {/* CARD KẾT QUẢ CHÍNH */}
      <div className={`p-6 rounded-xl border-l-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6 ${bgColor} border-l-${result.isSatisfied ? 'green' : 'red'}-600`}>
        
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            {result.isSatisfied ? (
              <CheckCircle className="w-8 h-8 text-green-600" />
            ) : (
              isHighRisk ? <Flame className="w-8 h-8 text-red-600 animate-pulse" /> : <AlertTriangle className="w-8 h-8 text-orange-600" />
            )}
            <h2 className={`text-2xl font-bold ${textColor}`}>
              {result.isSatisfied ? "HÀNH KHÁCH HÀI LÒNG" : "KHÔNG HÀI LÒNG"}
            </h2>
          </div>
          
          <p className="text-slate-600 font-medium mb-1">
            Độ tin cậy của mô hình: <span className="font-bold text-xl ml-1">{percentage}%</span>
          </p>

          {/* BOX KHUYẾN NGHỊ */}
          <div className="mt-4 p-4 bg-white/80 rounded-lg border border-white/50 backdrop-blur-sm">
             <h4 className="text-sm font-bold text-slate-700 mb-2 flex items-center">
                <Info className="w-4 h-4 mr-1 text-indigo-500"/> KHUYẾN NGHỊ HÀNH ĐỘNG:
             </h4>
             
             {result.isSatisfied && (
               <ul className="list-disc list-inside text-sm text-green-800 space-y-1">
                 <li>Gửi Email cảm ơn & Gợi ý chuyến bay tiếp theo.</li>
                 <li>Tặng mã giảm giá 5% hoặc điểm thưởng Loyalty.</li>
               </ul>
             )}
             
             {isHighRisk && (
               <ul className="list-disc list-inside text-sm text-red-800 space-y-1 font-medium">
                 <li><strong>GỌI ĐIỆN NGAY:</strong> Khách hàng có nguy cơ rời bỏ dịch vụ rất cao.</li>
                 <li>Gửi Voucher đền bù hoặc đề nghị nâng hạng ghế cho chuyến sau.</li>
                 <li>Kiểm tra lại lịch sử khiếu nại của khách.</li>
               </ul>
             )}
             
             {isWarning && (
               <ul className="list-disc list-inside text-sm text-orange-800 space-y-1">
                 <li>Gửi phiếu khảo sát chi tiết để tìm hiểu nguyên nhân bất mãn.</li>
                 <li>Gửi thư xin lỗi tự động nếu có delay hoặc sự cố dịch vụ.</li>
               </ul>
             )}
          </div>
        </div>

        {/* BIỂU ĐỒ GAUGE NHỎ */}
        <div className="w-32 h-32 flex-shrink-0 relative">
           <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%" cy="50%"
                  innerRadius={30}
                  outerRadius={45}
                  startAngle={90}
                  endAngle={-270}
                  dataKey="value"
                  stroke="none"
                >
                  <Cell key="c1" fill={chartColor} />
                  <Cell key="c2" fill="#e2e8f0" />
                </Pie>
              </PieChart>
           </ResponsiveContainer>
           {/* Số % ở giữa */}
           <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className={`font-bold text-sm ${textColor}`}>{percentage}%</span>
           </div>
        </div>
      </div>

    </div>
  );
};

export default PredictionResultDisplay;