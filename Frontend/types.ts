// frontend/types.ts

// 1. Dữ liệu form nhập vào (Dùng cho Single Prediction)
export interface PassengerData {
  // --- Thông tin định danh & Chuyến bay ---
  gender: string;          // 'Male' | 'Female'
  customerType: string;    // 'Loyal Customer' | 'disloyal Customer'
  age: number;
  typeOfTravel: string;    // 'Business travel' | 'Personal Travel'
  classType: string;       // 'Business' | 'Eco' | 'Eco Plus'
  flightDistance: number;
  
  // --- Thông tin Vận hành (Delay) ---
  departureDelay: number;
  arrivalDelay: number;
  
  // --- Đánh giá dịch vụ (Rating 0-5) ---
  inflightWifiService: number;
  departureArrivalTimeConvenient: number;
  easeOfOnlineBooking: number;
  gateLocation: number;
  foodAndDrink: number;
  onlineBoarding: number;
  seatComfort: number;
  inflightEntertainment: number;
  onBoardService: number;
  legRoomService: number;
  baggageHandling: number;
  checkinService: number;
  inflightService: number;
  cleanliness: number;
}

// 2. Kết quả trả về cho Dự báo đơn (Single Prediction)
export interface PredictionResult {
  isSatisfied: boolean; // Đã map từ 0/1 sang true/false
  prediction: number;   // 1 hoặc 0 (giữ nguyên từ backend)
  probability: number;  // Độ tin cậy (0.0 - 1.0)
  timestamp: number;
}

// 3. Kết quả trả về cho Dự báo hàng loạt (Batch Prediction)
export interface BatchResult {
  status: string;
  summary: {
    total: number;
    satisfied_rate: number;
    high_risk_count: number;
  };
  data: Array<{
    id: string | number;
    Gender: string;
    "Customer Type": string;
    Class: string;
    prediction: number; // 1 hoặc 0
    confidence: number; // 0.0 - 1.0
    risk_level: string; // 'Safe' | 'Warning' | 'High Risk'
  }>;
}