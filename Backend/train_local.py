# file: backend/create_final_model.py

import pandas as pd
import joblib
import os
from sklearn.preprocessing import LabelEncoder, OneHotEncoder, StandardScaler
from sklearn.impute import SimpleImputer
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer

print("🚀 Đang khởi tạo quy trình huấn luyện Model 7 (Final Version)...")

# --- 1. LOAD DỮ LIỆU ---
# Đảm bảo bạn đã có file train.csv trong thư mục backend hoặc dataset
try:
    if os.path.exists("train.csv"):
        df = pd.read_csv("train.csv")
    elif os.path.exists("../Model/Dataset/train.csv"):
        df = pd.read_csv("../Model/Dataset/train.csv")
    else:
        raise FileNotFoundError("Thiếu file dữ liệu! Hãy copy file 'train.csv' (từ Kaggle) vào thư mục backend.")
    print(f"✅ Đã tải dữ liệu: {df.shape}")
except Exception as e:
    print(f"❌ Lỗi: {e}")
    exit()

# --- 2. TIỀN XỬ LÝ (GIỐNG HỆT COLAB) ---
target = 'satisfaction'
drop_cols = ['Unnamed: 0', 'id']

# Loại bỏ cột không cần thiết
df = df.drop(columns=[c for c in drop_cols if c in df.columns])

# Tách Feature và Target
X = df.drop(columns=[target])
y = df[target]

# Mã hóa nhãn (Label Encoding cho Target)
le = LabelEncoder()
y = le.fit_transform(y)
print("✅ Đã xử lý xong dữ liệu đầu vào.")

# --- 3. ĐỊNH NGHĨA PIPELINE ---
# Xác định cột số và cột phân loại tự động
num_cols = ["Age", "Flight Distance", "Departure Delay in Minutes", "Arrival Delay in Minutes"]
cat_cols = ["Gender", "Customer Type", "Type of Travel", "Class"]
# Các cột còn lại là Rating (số)
other_num_cols = [c for c in X.select_dtypes(include=['number']).columns if c not in num_cols]
all_num_cols = num_cols + other_num_cols

# Pipeline xử lý đặc trưng
preprocessor = ColumnTransformer(
    transformers=[
        ('num', Pipeline(steps=[
            ('imputer', SimpleImputer(strategy='median')), 
            ('scaler', StandardScaler())
        ]), all_num_cols),
        ('cat', OneHotEncoder(handle_unknown='ignore'), cat_cols)
    ])

# --- 4. CẤU HÌNH MODEL 7 (THAM SỐ TỐI ƯU TỪ COLAB) ---
# Đây là phần quan trọng nhất: Sử dụng đúng tham số bạn cung cấp
best_params = {
    'n_estimators': 200,
    'min_samples_split': 2,
    'min_samples_leaf': 1,
    'max_depth': None,
    'bootstrap': False,
    'random_state': 42,
    'n_jobs': -1  # Sử dụng hết CPU để train nhanh
}

final_model = Pipeline(steps=[
    ('preprocessor', preprocessor),
    ('classifier', RandomForestClassifier(**best_params)) # Unpack tham số vào đây
])

# --- 5. HUẤN LUYỆN VÀ LƯU ---
print("⚙️ Đang huấn luyện Model (Sẽ mất khoảng 30s - 1 phút)...")
final_model.fit(X, y)

output_file = 'airline_model_rf.pkl'
joblib.dump(final_model, output_file)

print("-" * 30)
print(f"🎉 THÀNH CÔNG! Đã lưu model tại: {output_file}")
print("Bây giờ bạn có thể khởi động lại Backend (uvicorn) để sử dụng model này.")
print("-" * 30)