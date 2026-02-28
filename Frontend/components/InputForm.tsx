import React from 'react';
import { PassengerData } from '../types';
import { SERVICE_CRITERIA } from '../constants';
import { User, Plane, Clock, Star } from 'lucide-react';

interface InputFormProps {
  data: PassengerData;
  onChange: (field: keyof PassengerData, value: string | number) => void;
}

const InputForm: React.FC<InputFormProps> = ({ data, onChange }) => {
  
  // Hàm helper để xử lý input số, tránh lỗi string
  const handleNumChange = (field: keyof PassengerData, val: string) => {
    onChange(field, val === '' ? 0 : Number(val));
  };

  return (
    <div className="space-y-6 text-sm animate-fade-in">
      
      {/* NHÓM 1: THÔNG TIN HÀNH KHÁCH */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <h3 className="flex items-center text-indigo-600 font-semibold mb-4 border-b pb-2">
          <User className="w-4 h-4 mr-2" /> Hồ sơ cá nhân
        </h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-600 mb-1 font-medium">Giới tính</label>
              <select 
                value={data.gender}
                onChange={(e) => onChange('gender', e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              >
                <option value="Male">Nam</option>
                <option value="Female">Nữ</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-600 mb-1 font-medium">Độ tuổi: <span className="text-indigo-600">{data.age}</span></label>
              <input 
                type="number" min="7" max="85"
                value={data.age}
                onChange={(e) => handleNumChange('age', e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-600 mb-1 font-medium">Loại khách hàng</label>
            <select 
              value={data.customerType}
              onChange={(e) => onChange('customerType', e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value="Loyal Customer">Khách hàng thân thiết (Loyal)</option>
              <option value="disloyal Customer">Khách vãng lai (Disloyal)</option>
            </select>
          </div>
        </div>
      </div>

      {/* NHÓM 2: CHI TIẾT CHUYẾN BAY */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <h3 className="flex items-center text-indigo-600 font-semibold mb-4 border-b pb-2">
          <Plane className="w-4 h-4 mr-2" /> Chi tiết chuyến bay
        </h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
             <div>
              <label className="block text-slate-600 mb-1 font-medium">Mục đích</label>
              <select 
                value={data.typeOfTravel}
                onChange={(e) => onChange('typeOfTravel', e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
              >
                <option value="Business travel">Công tác</option>
                <option value="Personal Travel">Cá nhân</option>
              </select>
            </div>
             <div>
              <label className="block text-slate-600 mb-1 font-medium">Hạng vé</label>
              <select 
                value={data.classType}
                onChange={(e) => onChange('classType', e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
              >
                <option value="Business">Thương gia</option>
                <option value="Eco">Phổ thông</option>
                <option value="Eco Plus">PT Đặc biệt</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-slate-600 mb-1 font-medium">Khoảng cách bay (dặm)</label>
            <input 
              type="number" min="0" 
              value={data.flightDistance}
              onChange={(e) => handleNumChange('flightDistance', e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-600 mb-1 font-medium flex items-center gap-1">
                <Clock className="w-3 h-3"/> Trễ đi (phút)
              </label>
              <input 
                type="number" min="0" 
                value={data.departureDelay}
                onChange={(e) => handleNumChange('departureDelay', e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-600 mb-1 font-medium flex items-center gap-1">
                 <Clock className="w-3 h-3"/> Trễ đến (phút)
              </label>
              <input 
                type="number" min="0" 
                value={data.arrivalDelay}
                onChange={(e) => handleNumChange('arrivalDelay', e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* NHÓM 3: ĐÁNH GIÁ DỊCH VỤ */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <h3 className="flex items-center text-indigo-600 font-semibold mb-4 border-b pb-2">
          <Star className="w-4 h-4 mr-2" /> Đánh giá dịch vụ (0-5)
        </h3>
        
        <div className="grid grid-cols-2 gap-4">
          {SERVICE_CRITERIA.map((criterion) => {
            const val = data[criterion.key as keyof PassengerData] as number;
            // Logic màu sắc: <3 Đỏ, 3 Vàng, >3 Xanh
            let colorClass = 'border-gray-300 focus:ring-gray-500';
            if (val < 3) colorClass = 'border-red-300 focus:ring-red-500';
            if (val > 3) colorClass = 'border-green-300 focus:ring-green-500';

            return (
              <div key={criterion.key} className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-medium text-slate-600 mb-1 truncate" title={criterion.label}>
                  {criterion.label}
                </label>
                <input 
                  type="number" 
                  min="0" max="5" 
                  value={val}
                  onChange={(e) => handleNumChange(criterion.key as keyof PassengerData, e.target.value)}
                  className={`w-full p-2 bg-slate-50 border-2 rounded focus:ring-2 outline-none transition-all ${colorClass}`}
                />
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

export default InputForm;