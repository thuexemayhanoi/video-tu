# video-tu
Kênh thương hiệu

## Phim giải thích bằng mã: mẫu thử CVT

Nhánh thử này ghim toàn bộ Explainer Video tại commit `54a75ec737d3f184998b5efeff1e823d6253c048` trong submodule `vendor/explainer-video`. Kho gốc chứa bộ dựng và 132 mẫu theo danh mục của tác giả; mã nguồn gốc giữ nguyên giấy phép MIT tại `vendor/explainer-video/LICENSE`. Không đồng nhất giấy phép mã nguồn với quyền sử dụng logo, nhãn hiệu hay tư liệu của các kênh tham chiếu.

Mẫu CVT riêng ở `pilot/cvt/`: sơ đồ hai puly và dây đai, nhãn tiếng Việt, chuyển cảnh có thể tua theo thời gian. Đây là minh họa nguyên lý, không phải mô hình đo đạc hay hướng dẫn sửa xe. Kích thước và tốc độ hiển thị chỉ phục vụ giải thích. Bộ nạp giọng nhận WAV và SRT của VieNeu do anh chuẩn bị; không gọi TTS mạng và không rơi về track giọng im lặng khi kiểm tra lỗi.

### Lấy nguyên bộ và kiểm tra

```sh
git clone --branch explainer-video-cvt-pilot --recurse-submodules https://github.com/thuexemayhanoi/video-tu.git
cd video-tu
git submodule status
node --test pilot/cvt/model.test.mjs
python3 -m unittest discover -s tests -p 'test_*.py' -v
```

Nếu thiết bị không dùng Git, tải [ZIP bản gốc ghim commit](https://github.com/doorlessai/explainer-video/archive/54a75ec737d3f184998b5efeff1e823d6253c048.zip). ZIP của riêng repo video-tu không tự kèm nội dung submodule, nên cần tải ZIP upstream riêng khi không clone bằng Git.

### Render nháp khi máy đã có trình duyệt

Cần Node.js, Chromium/Chrome chạy được, FFmpeg, Python 3, Pillow và NumPy. Cài phụ thuộc Node cục bộ từ lockfile upstream bằng `cd vendor/explainer-video && npm ci --ignore-scripts`, sau đó quay về gốc repo. Dùng `CHROME_PATH` nếu Chrome không nằm tại đường dẫn mặc định. Không dùng API trả phí. Mở `pilot/cvt/narration-vi.md` để chuẩn bị giọng thật và phụ đề đã căn theo WAV.

```sh
node tools/render-cvt.mjs --voice inputs/cvt.wav --srt inputs/cvt.srt --aspect 16:9 --out out/cvt-720.mp4
```

Hai tỷ lệ được kiểm chữ/tràn khung trước khi render. Nháp mặc định 720p; thêm `--full-hd` để xuất 1080p. Phụ đề SRT đi kèm, không đốt chữ cố định vào ảnh. Tệp âm thanh cần còn lời nói nghe được, không tràn 26 giây; script cân mức thoại về -14 LUFS trước khi ghép. Thành phẩm chỉ lưu dưới `out/`, không tự tải lên YouTube.

**Mốc kiểm thử:** đọc `docs/PILOT.md` để phân biệt kiểm tra mô hình/giọng với render thực tế. Không gọi một mẫu là đạt nếu chưa nhìn và nghe MP4.
