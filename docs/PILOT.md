# Pilot CVT · video-tu

- Nguồn: [doorlessai/explainer-video](https://github.com/doorlessai/explainer-video/tree/54a75ec737d3f184998b5efeff1e823d6253c048), ghim toàn bộ mã và danh mục mẫu. Tham khảo phong cách mặt cắt `styles/machine-cutaway-3d`; mẫu CVT trong repo này là sơ đồ riêng, không giả định upstream đã có cơ cấu CVT.
- Clock: 26 giây. 0–6: puly chủ động, puly bị động, dây đai. 6–17: chuyển tỷ số êm, nhãn bán kính làm việc. 17–26: tóm tắt lợi lực và tăng tốc. Nhãn được đo theo vị trí render thực để đưa cho Readcheck.
- Voice: dùng WAV từ VieNeu và SRT căn theo âm thanh thật. WAV PCM 16-bit, không im lặng; SRT không chồng, không dài hơn giọng hoặc cảnh. Không dùng bản chép chữ sinh ngẫu nhiên, không mock lời thoại.
- Kiểm tra tại phiên tích hợp: mô hình xác minh chiều thay đổi bán kính, độ dài dây đai, đường tiếp tuyến và dữ liệu ở đầu/cuối; pipeline audio kiểm tra WAV/SRT sai và đúng; chưa chạy thử MP4 vì Chromium cục bộ hiện thiếu binary chạy được.
- Khi đủ Chromium: chạy cả ngang và dọc; xem đầu/giữa/cuối, nghe giọng trên điện thoại, xác minh kích thước, âm lượng, thời lượng bằng ffprobe. Ghi thời gian render 720p trước khi chạy 1080p. Không tuyên bố tốc độ hoặc đăng YouTube chỉ vì qua kiểm tra tĩnh.

ZIP gốc đã kiểm tra: 1.666 mục theo bảng ZIP, SHA-256 `1a044d9d1aefa3baa6fcda97bf9aa7d57e578db4ef42b6ab81be4b8e00ef7d63`. Kết quả hiện tại: 2 kiểm thử mô hình, 1 kiểm thử WAV/SRT nhiều trường hợp, kiểm cú pháp JavaScript; chưa có MP4 được xác minh.
