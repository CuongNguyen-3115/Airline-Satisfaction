// frontend/services/geminiService.ts

import { PassengerData, PredictionResult, BatchResult } from '../types';

const API_URL = 'http://127.0.0.1:8000'; // Địa chỉ Backend FastAPI

// --- API 1: DỰ BÁO ĐƠN (SINGLE) ---
export const predictSatisfaction = async (formData: PassengerData): Promise<PredictionResult | null> => {
  try {
    // 1. ÁNH XẠ DỮ LIỆU (MAPPING)
    // Chuyển từ tên biến React (camelCase) sang tên cột Python (có dấu cách)
    // Backend Pydantic mong đợi các key bên trái (alias)
    const backendData = {
      // Nhóm thông tin chung
      "Gender": formData.gender,
      "Customer Type": formData.customerType,
      "Age": Number(formData.age),
      "Type of Travel": formData.typeOfTravel,
      "Class": formData.classType, // Lưu ý: React dùng classType, Python dùng Class
      "Flight Distance": Number(formData.flightDistance),
      "Departure Delay in Minutes": Number(formData.departureDelay),
      "Arrival Delay in Minutes": Number(formData.arrivalDelay),

      // Nhóm đánh giá dịch vụ
      "Inflight wifi service": Number(formData.inflightWifiService),
      "Departure/Arrival time convenient": Number(formData.departureArrivalTimeConvenient),
      "Ease of Online booking": Number(formData.easeOfOnlineBooking),
      "Gate location": Number(formData.gateLocation),
      "Food and drink": Number(formData.foodAndDrink),
      "Online boarding": Number(formData.onlineBoarding),
      "Seat comfort": Number(formData.seatComfort),
      "Inflight entertainment": Number(formData.inflightEntertainment),
      "On-board service": Number(formData.onBoardService),
      "Leg room service": Number(formData.legRoomService),
      "Baggage handling": Number(formData.baggageHandling),
      "Checkin service": Number(formData.checkinService),
      "Inflight service": Number(formData.inflightService),
      "Cleanliness": Number(formData.cleanliness),
    };

    console.log("📤 Đang gửi dữ liệu xuống Backend:", backendData);

    // 2. Gửi Request
    const response = await fetch(`${API_URL}/predict`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(backendData),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Server Error: ${response.status} - ${errorText}`);
    }

    // 3. Nhận kết quả từ Backend
    const rawResult = await response.json();
    console.log("📥 Kết quả nhận được:", rawResult);
    
    // Map kết quả trả về cho khớp với interface Frontend
    return {
      prediction: rawResult.prediction,
      probability: rawResult.confidence,
      isSatisfied: rawResult.prediction === 1,
      timestamp: Date.now()
    };

  } catch (error) {
    console.error("❌ Lỗi khi gọi API predict:", error);
    alert("Không thể kết nối tới Server Backend (127.0.0.1:8000). Hãy kiểm tra terminal backend.");
    return null;
  }
};

// --- API 2: DỰ BÁO HÀNG LOẠT (BATCH - UPLOAD CSV) ---
export const uploadBatchFile = async (file: File): Promise<BatchResult | null> => {
  try {
    const formData = new FormData();
    formData.append('file', file);

    console.log("📤 Đang upload file:", file.name);

    const response = await fetch(`${API_URL}/predict-batch`, {
      method: 'POST',
      body: formData, // Browser tự động set Content-Type là multipart/form-data
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Server Error: ${response.status} - ${errorText}`);
    }

    const result: BatchResult = await response.json();
    console.log("📥 Kết quả Batch nhận được:", result);
    
    return result;

  } catch (error) {
    console.error("❌ Lỗi upload file:", error);
    alert("Lỗi khi xử lý file. Vui lòng kiểm tra định dạng CSV hoặc Server Backend.");
    return null;
  }
};