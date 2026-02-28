# AIRLINE PASSENGER SATISFACTION: DECISION SUPPORT SYSTEM

## PROJECT OVERVIEW
Dự án **"Hệ hỗ trợ quyết định dự đoán mức độ hài lòng của hành khách hàng không"** được nghiên cứu và phát triển trong khuôn khổ học phần Hệ hỗ trợ quyết định (HHTQĐ) tại Khoa Toán - Tin, Đại học Bách khoa Hà Nội (HUST).

Hệ thống được thiết kế để giải quyết bài toán tối ưu hóa trải nghiệm khách hàng cho các hãng hàng không bằng cách kết hợp sức mạnh của học máy truyền thống (**Random Forest**) và trí tuệ nhân tạo tạo sinh (**Google Gemini AI**). Hệ thống không chỉ dừng lại ở việc dự đoán mà còn đóng vai trò một "chuyên gia tư vấn" giúp doanh nghiệp hiểu rõ các điểm yếu trong dịch vụ và đề xuất giải pháp chiến lược dựa trên dữ liệu.

## KEY FEATURES
- **Dự đoán cá nhân (Single Prediction):** Tiếp nhận thông tin chi tiết của một hành khách và dự đoán ngay lập tức mức độ hài lòng (Satisfied/Neutral or Dissatisfied).
- **Phân tích hàng loạt (Batch Analysis):** Xử lý tệp dữ liệu lớn dưới dạng file .CSV, giúp quản trị viên có cái nhìn tổng thể về chất lượng phục vụ của toàn hệ thống.
- **Báo cáo Dashboard trực quan:** Hiển thị các chỉ số KPI quan trọng như tổng hành khách, tỷ lệ hài lòng và danh sách khách hàng có nguy cơ rời bỏ cao (High Risk).
- **Tư vấn chiến lược bằng AI:** Tích hợp Gemini AI để phân tích các chỉ số kém nhất từ tập dữ liệu, từ đó tự động đề xuất các hành động cụ thể để cải thiện dịch vụ.

## TECHNICAL SPECIFICATIONS

### Artificial Intelligence & Backend
- **Core Model:** Random Forest Classifier (Kiến trúc tối ưu cho bài toán phân loại dữ liệu bảng).
- **Frameworks:** Python, Scikit-learn, Flask/FastAPI.
- **Generative AI:** Google Gemini API (Dùng cho module tư vấn chiến lược).
- **Model Storage:** [Tải Model tại đây](https://drive.google.com/drive/folders/1qjR4WYqTXKRO0uZzXn4MdrF3dM1DjCOu?usp=sharing).

### Frontend Development
- **Library/Framework:** React.js (TypeScript).
- **Build Tool:** Vite.
- **Styling:** Tailwind CSS.

## DATASET AND TRAINING
Dự án sử dụng bộ dữ liệu chuẩn quốc tế về mức độ hài lòng của hành khách:
- **Nguồn dữ liệu:** [Airline Passenger Satisfaction (Kaggle)](https://www.kaggle.com/datasets/teejmahal20/airline-passenger-satisfaction).
- **Đặc trưng (Features):** Bao gồm hơn 20 biến độc lập như Độ tuổi, Loại khách hàng, Tiện ích Wifi, Thời gian bay, Độ thoải mái của ghế, Vệ sinh, và các chỉ số về chậm trễ (Delay).
- **Quy trình:** Tiền xử lý dữ liệu -> Trích xuất đặc trưng -> Huấn luyện mô hình Random Forest -> Đóng gói mô hình (.pkl).

## SYSTEM INTERFACE
Hệ thống được thiết kế với giao diện hiện đại, tập trung vào trải nghiệm người dùng:

- **Giao diện trang chủ và Nhập liệu:** ![Main Interface](./Assets/image1.png)
- **Giao diện kết quả và Phân tích chuyên sâu từ AI:** ![AI Analysis](./Assets/image2.png)
- **Dashboard quản trị và Danh sách rủi ro cao:** ![Management Dashboard](./Assets/image3.png)

## INSTALLATION AND SETUP

### Prerequisites
- Python 3.9+
- Node.js & npm
- Google Gemini API Key (Cấu hình trong file `.env.local` tại thư mục Frontend)

### Backend Setup
1. Truy cập vào thư mục Backend:
   cd Backend
2. Cài đặt các thư viện cần thiết:
   pip install -r requirements.txt
3. Tải file airline_model_rf.pkl từ link cung cấp phía trên và đặt vào thư mục Backend/.
4. Khởi chạy Server:
   python main.py
   
### Frontend Setup
1. Truy cập vào thư mục Frontend:
   ```bash
   cd Frontend
   ```
2. Cài đặt các gói phụ thuộc:
   ```bash
   npm install
   ```
3. Khởi chạy ứng dụng:
   ```bash
   npm run dev
   ```

## PROJECT STRUCTURE
- /Assets: Chứa hình ảnh minh họa giao diện hệ thống.
- /Backend: Mã nguồn xử lý API, logic dự báo và tệp mô hình Machine Learning.
- /Frontend: Giao diện người dùng được xây dựng bằng React và Tailwind CSS.
- /Model: Chứa Notebook huấn luyện mô hình (.ipynb) và tập dữ liệu mẫu.
- /Data test: Các tệp dữ liệu `.csv` dùng để kiểm thử chức năng phân tích hàng loạt.

## AUTHOR INFORMATION
- Họ và tên: Nguyễn Tiến Cường.
- Đơn vị: Khoa Toán - Tin, Đại học Bách Khoa Hà Nội (HUST).
- Chuyên ngành: Toán - Tin.
- Lĩnh vực quan tâm: Artificial Intelligence, Machine Learning, Deep Learning, Data Scince.

   
