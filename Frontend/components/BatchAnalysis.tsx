import React, { useState } from 'react';
import { UploadCloud, AlertTriangle, CheckCircle, PieChart as PieIcon, FileText, Download } from 'lucide-react';
import { uploadBatchFile } from '../services/geminiService';
import { BatchResult } from '../types'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const BatchAnalysis: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<BatchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    
    try {
      const res = await uploadBatchFile(file);
      if (res) {
        setResult(res);
      } else {
        setError("Không nhận được phản hồi từ server. Vui lòng kiểm tra file hoặc backend.");
      }
    } catch (err) {
      setError("Đã xảy ra lỗi khi xử lý file.");
    } finally {
      setLoading(false);
    }
  };

  const exportToExcel = () => {
    if (!result || !result.data.length) return;
    
    // Chuẩn bị dữ liệu cho CSV
    const headers = ['ID', 'Giới tính', 'Loại khách hàng', 'Hạng vé', 'Dự đoán', 'Độ tin cậy (%)', 'Mức rủi ro'];
    const rows = result.data.map(row => [
      row.id,
      row.Gender,
      row['Customer Type'],
      row.Class,
      row.prediction === 1 ? 'Hài lòng' : 'Không hài lòng',
      (row.confidence * 100).toFixed(1),
      row.risk_level,
    ]);

    // Tạo CSV content
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    // Tạo BOM cho UTF-8 để Excel hiển thị tiếng Việt đúng
    const BOM = '\uFEFF';
    const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    // Tạo link tải xuống
    const a = document.createElement('a');
    a.href = url;
    a.download = `ket_qua_du_bao_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Màu cho biểu đồ: Xanh lá, Đỏ
  const COLORS = ['#22c55e', '#ef4444']; 
  
  // Dữ liệu cho biểu đồ tròn
  const pieData = result ? [
      { name: 'Hài lòng', value: result.data.filter(x => x.prediction === 1).length },
      { name: 'Không hài lòng', value: result.data.filter(x => x.prediction === 0).length }
  ] : [];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* 1. KHU VỰC UPLOAD */}
      <div className="bg-white p-8 rounded-xl border-2 border-dashed border-indigo-200 hover:border-indigo-400 transition-colors text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="bg-indigo-50 p-4 rounded-full">
            <UploadCloud className="w-12 h-12 text-indigo-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Phân tích Hàng loạt (Batch Processing)</h2>
          <p className="text-slate-500 max-w-md mx-auto">
            Tải lên file <strong>.csv</strong> chứa danh sách hành khách để hệ thống AI quét và phân loại rủi ro tự động.
          </p>
          
          <input 
            type="file" 
            accept=".csv" 
            onChange={handleFileChange} 
            className="block w-full text-sm text-slate-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-indigo-50 file:text-indigo-700
              hover:file:bg-indigo-100
              cursor-pointer mx-auto max-w-xs
            "
          />
          
          {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

          <button
            onClick={handleUpload}
            disabled={!file || loading}
            className={`px-8 py-3 rounded-lg font-bold text-white shadow-md transition-all flex items-center gap-2 ${
              !file || loading 
                ? 'bg-slate-300 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-700 hover:scale-105 active:scale-95'
            }`}
          >
            {loading ? (
              <>Đang xử lý AI...</>
            ) : (
              <>Bắt đầu Phân tích</>
            )}
          </button>
        </div>
      </div>

      {/* 2. KẾT QUẢ PHÂN TÍCH (DASHBOARD) */}
      {result && (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-6 h-6 text-slate-700"/>
            <h3 className="text-xl font-bold text-slate-800">Kết quả tổng hợp</h3>
          </div>

          {/* KPI CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
              <p className="text-slate-500 text-sm font-medium uppercase">Tổng hành khách</p>
              <p className="text-4xl font-bold text-slate-800 mt-2">{result.summary.total.toLocaleString()}</p>
            </div>
            <div className="bg-green-50 p-5 rounded-xl shadow-sm border border-green-200">
              <p className="text-green-700 text-sm font-medium uppercase">Tỷ lệ Hài lòng</p>
              <p className="text-4xl font-bold text-green-700 mt-2">{result.summary.satisfied_rate}%</p>
            </div>
            <div className="bg-red-50 p-5 rounded-xl shadow-sm border border-red-200">
              <p className="text-red-700 text-sm font-medium uppercase flex items-center gap-2">
                <AlertTriangle className="w-4 h-4"/> Rủi ro cao (High Risk)
              </p>
              <p className="text-4xl font-bold text-red-700 mt-2">{result.summary.high_risk_count}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* BIỂU ĐỒ TRÒN */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 lg:col-span-1 flex flex-col items-center justify-center">
              <h4 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
                <PieIcon className="w-5 h-5 text-indigo-500" /> Phân bổ Cảm xúc
              </h4>
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%" cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => [value, 'Số lượng']} />
                    <Legend verticalAlign="bottom" height={36}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* BẢNG DANH SÁCH RỦI RO */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 lg:col-span-2">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold text-red-700 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" /> Top Khách hàng Rủi ro (Cần chăm sóc ngay)
                </h4>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                    <tr>
                      <th className="px-4 py-2">ID</th>
                      <th className="px-4 py-2">Loại khách</th>
                      <th className="px-4 py-2">Hạng vé</th>
                      <th className="px-4 py-2 text-center">Trạng thái</th>
                      <th className="px-4 py-2 text-right">Độ tin cậy</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.data
                      .filter(x => x.risk_level === 'High Risk')
                      .slice(0, 5) // Chỉ hiện 5 người rủi ro cao nhất
                      .map((item, idx) => (
                      <tr key={idx} className="border-b hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3 font-mono text-slate-900">{item.id}</td>
                        <td className="px-4 py-3">{item["Customer Type"]}</td>
                        <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                item.Class === 'Business' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-700'
                            }`}>
                                {item.Class}
                            </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="px-2 py-1 rounded-md text-xs font-bold bg-red-100 text-red-700 border border-red-200 animate-pulse">
                            HIGH RISK
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right font-bold text-slate-700">
                            {(item.confidence * 100).toFixed(1)}%
                        </td>
                      </tr>
                    ))}
                    
                    {result.summary.high_risk_count === 0 && (
                        <tr>
                            <td colSpan={5} className="text-center py-8 text-slate-500">
                                <div className="flex flex-col items-center gap-2">
                                    <CheckCircle className="w-10 h-10 text-green-500"/>
                                    <p>Tuyệt vời! Không phát hiện khách hàng nào có rủi ro rời bỏ cao.</p>
                                </div>
                            </td>
                        </tr>
                    )}
                  </tbody>
                </table>
              </div>
              
              {result.summary.high_risk_count > 5 && (
                  <div className="text-center mt-3 text-sm text-slate-500 italic">
                      ... và còn <strong>{result.summary.high_risk_count - 5}</strong> trường hợp khác. 
                  </div>
              )}
            </div>
          </div>

          {/* BUTTON XUẤT CSV */}
          <div className="flex justify-center mt-8">
            <button
              onClick={exportToExcel}
              className="px-8 py-3 rounded-lg font-bold text-white bg-green-600 hover:bg-green-700 shadow-md hover:shadow-lg transition-all flex items-center gap-2 hover:scale-105 active:scale-95"
            >
              <Download className="w-5 h-5" /> Xuất file CSV
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BatchAnalysis;