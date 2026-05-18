# Lotto Korea Analyzer (MVP)

Ứng dụng mobile MVP (React Native + Expo) để phân tích xổ số Lotto 6/45 Hàn Quốc, giao diện tiếng Việt, đơn giản và hiện đại.

## Tính năng chính

1. **Trang chủ**: Hiển thị kỳ quay mới nhất, 6 số trúng và số bonus.
2. **Lịch sử kết quả**: Danh sách lịch sử kỳ quay.
3. **Phân tích số**: Số nóng/lạnh, tần suất chẵn/lẻ, cao/thấp, cặp số hay xuất hiện.
4. **Tạo bộ số**: Tạo 1–5 bộ số theo chế độ Random thông minh, Số nóng, Số lạnh, Cân bằng.
5. **Kiểm tra vé**: Nhập 6 số và đối chiếu với kỳ quay mới nhất.

> Cảnh báo luôn hiển thị trong app:
> **"Phân tích chỉ mang tính tham khảo, xổ số là trò chơi may rủi, không đảm bảo trúng thưởng."**

## Cấu trúc project

- `src/components`: Component UI tái sử dụng (`NumberBall`, `WarningText`).
- `src/screens`: 5 màn hình chính của app.
- `src/services`: Service đọc dữ liệu kỳ quay.
- `src/utils`: Hàm phân tích, tạo số, kiểm tra vé.
- `src/data`: Dữ liệu mẫu 30 kỳ quay.

## Cách chạy project

### 1) Cài môi trường

- Node.js >= 18
- npm hoặc yarn
- Expo Go trên điện thoại (Android/iOS) hoặc Android Studio/Xcode để chạy emulator.

### 2) Cài dependency

```bash
npm install
```

### 3) Chạy app

```bash
npm run start
```

Sau đó:
- Bấm `a` để mở Android emulator.
- Bấm `i` để mở iOS simulator (macOS).
- Hoặc dùng app **Expo Go** quét QR code.

## Lưu ý MVP

- Hiện tại app dùng **dữ liệu mẫu local** để test nhanh UI và logic.
- Có thể nâng cấp bằng cách kết nối API Lotto Korea thật ở bước tiếp theo.
