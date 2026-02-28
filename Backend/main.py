# backend/main.py

from fastapi import FastAPI, HTTPException, UploadFile, File
from pydantic import BaseModel, Field
from fastapi.middleware.cors import CORSMiddleware
import joblib
import pandas as pd
import numpy as np
import os
import io

app = FastAPI(title="Airline Satisfaction DSS API")

# --- 1. CẤU HÌNH CORS ---
# Cho phép Frontend React truy cập vào API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- 2. TẢI MÔ HÌNH ---
MODEL_PATH = "airline_model_rf.pkl"
model = None

def load_model():
    global model
    try:
        if os.path.exists(MODEL_PATH):
            model = joblib.load(MODEL_PATH)
            print("✅ Đã tải mô hình thành công!")
        else:
            print(f"❌ Không tìm thấy file {MODEL_PATH}")
    except Exception as e:
        print(f"❌ Lỗi khi tải mô hình: {e}")
        print("💡 Gợi ý: Hãy chạy file 'train_local.py' để tạo model tương thích với máy bạn.")

load_model()

# --- 3. ĐỊNH NGHĨA SCHEMA DỮ LIỆU (CHO DỰ BÁO ĐƠN) ---
class PassengerData(BaseModel):
    # Mapping chính xác tên biến React sang tên cột lúc train (có dấu cách)
    gender: str = Field(..., alias="Gender")
    customer_type: str = Field(..., alias="Customer Type")
    age: int = Field(..., alias="Age")
    type_of_travel: str = Field(..., alias="Type of Travel")
    flight_class: str = Field(..., alias="Class")
    flight_distance: float = Field(..., alias="Flight Distance")
    
    wifi: int = Field(..., alias="Inflight wifi service")
    time_conv: int = Field(..., alias="Departure/Arrival time convenient")
    booking: int = Field(..., alias="Ease of Online booking")
    gate: int = Field(..., alias="Gate location")
    food: int = Field(..., alias="Food and drink")
    boarding: int = Field(..., alias="Online boarding")
    seat: int = Field(..., alias="Seat comfort")
    entertainment: int = Field(..., alias="Inflight entertainment")
    onboard: int = Field(..., alias="On-board service")
    leg_room: int = Field(..., alias="Leg room service")
    baggage: int = Field(..., alias="Baggage handling")
    checkin: int = Field(..., alias="Checkin service")
    inflight: int = Field(..., alias="Inflight service")
    cleanliness: int = Field(..., alias="Cleanliness")
    
    dep_delay: float = Field(..., alias="Departure Delay in Minutes")
    arr_delay: float = Field(..., alias="Arrival Delay in Minutes")

    class Config:
        populate_by_name = True

# --- 4. ENDPOINT: DỰ BÁO ĐƠN (SINGLE PREDICTION) ---
@app.post("/predict")
def predict_single(data: PassengerData):
    if not model:
        raise HTTPException(status_code=500, detail="Model chưa được tải.")
    
    try:
        # Chuyển đổi sang DataFrame với tên cột chuẩn
        input_dict = data.dict(by_alias=True)
        df = pd.DataFrame([input_dict])
        
        # Dự báo
        prediction = model.predict(df)[0]
        probabilities = model.predict_proba(df)[0]
        confidence = float(probabilities[1] if prediction == 1 else probabilities[0])
        
        return {
            "prediction": int(prediction),
            "confidence": confidence,
            "status": "success"
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

# --- 5. ENDPOINT: DỰ BÁO HÀNG LOẠT (BATCH PREDICTION) ---
@app.post("/predict-batch")
async def predict_batch(file: UploadFile = File(...)):
    if not model:
        raise HTTPException(status_code=500, detail="Model chưa được tải.")
    
    try:
        # Đọc nội dung file
        contents = await file.read()
        
        # Tự động phát hiện dấu phân cách (sep=None dùng engine python để detect , hoặc ;)
        try:
            df = pd.read_csv(io.BytesIO(contents), sep=None, engine='python')
        except Exception:
            # Fallback nếu auto-detect thất bại
            df = pd.read_csv(io.BytesIO(contents), sep=';')

        # Làm sạch dữ liệu: Xóa các cột index thừa thường thấy trong file CSV
        # Ví dụ: cột đầu tiên không tên, cột Unnamed, cột id...
        df = df.loc[:, ~df.columns.str.contains('^Unnamed')]
        if '' in df.columns: df = df.drop(columns=[''])
        
        # Tạo bản sao để đưa vào Model (Xóa các cột định danh và cột kết quả nếu có)
        df_model = df.copy()
        cols_to_drop = ['id', 'satisfaction', 'Unnamed: 0']
        df_model = df_model.drop(columns=[c for c in cols_to_drop if c in df_model.columns])

        # Dự báo hàng loạt
        predictions = model.predict(df_model)
        probabilities = model.predict_proba(df_model)

        # Tổng hợp danh sách kết quả cho Frontend
        results = []
        for i in range(len(df)):
            pred = int(predictions[i])
            conf = float(probabilities[i][1] if pred == 1 else probabilities[i][0])
            
            # Phân loại rủi ro nghiệp vụ
            risk_level = "Safe"
            if pred == 0:
                risk_level = "High Risk" if conf > 0.8 else "Warning"

            results.append({
                "id": str(df.iloc[i].get('id', i)),
                "Gender": str(df.iloc[i].get('Gender', 'N/A')),
                "Customer Type": str(df.iloc[i].get('Customer Type', 'N/A')),
                "Class": str(df.iloc[i].get('Class', 'N/A')),
                "prediction": pred,
                "confidence": conf,
                "risk_level": risk_level
            })

        # Tính toán thống kê nhanh (KPI)
        total = len(df)
        satisfied_count = sum(1 for r in results if r['prediction'] == 1)
        high_risk_count = sum(1 for r in results if r['risk_level'] == 'High Risk')

        return {
            "status": "success",
            "summary": {
                "total": total,
                "satisfied_rate": round((satisfied_count / total * 100), 2) if total > 0 else 0,
                "high_risk_count": high_risk_count
            },
            "data": results
        }

    except Exception as e:
        print(f"❌ Lỗi Batch: {str(e)}")
        raise HTTPException(status_code=400, detail=f"Lỗi xử lý file CSV: {str(e)}")

@app.get("/")
def health_check():
    return {"status": "online", "model_loaded": model is not None}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)