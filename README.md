# Thiệp cưới

Trang tĩnh một trang, tiếng Việt, để đăng bằng GitHub Pages.

Xem trên máy: mở `index.html`, hoặc chạy `python -m http.server 5500` rồi vào `http://localhost:5500`.

## Đăng lên GitHub Pages

Repo này là `hieudx97/cherryandpeachwedding`, nên trang sẽ ở địa chỉ dự án, không phải tên miền gốc của tài khoản.

1. Đẩy nhánh `main` lên GitHub.
2. Vào **Settings → Pages**.
3. **Build and deployment**: Deploy from a branch.
4. Branch: `main`, folder: `/ (root)`, rồi Save.

Sau vài phút, thiệp nằm tại [https://hieudx97.github.io/cherryandpeachwedding/](https://hieudx97.github.io/cherryandpeachwedding/).

## Chỗ cần điền

Trong `index.html`:

- Tên cô dâu và chú rể, kể cả thẻ `<title>`.
- Lời tựa trong mục **Hành trình yêu nhau**. Ảnh thì thay ô trống bằng `<img src="assets/story/01.jpg" alt="...">`.
- Google Form: dán link nhúng vào `data-form` của `#form-mount`.
- Mã QR: lưu file `assets/qr.png`. Sửa ngân hàng, số tài khoản và chủ tài khoản trong mục **Chúc mừng hạnh phúc**.

Đồng hồ đếm ngược lấy mốc Lễ Vu Quy 08:00 ngày 03/01/2027 (giờ Việt Nam), trong `js/main.js`.
