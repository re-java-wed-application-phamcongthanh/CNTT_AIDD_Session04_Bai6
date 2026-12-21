# Thiết kế: thêm "hạn của việc" cho app Todo

Họ tên: Phạm Công Thành
Lớp: CNTT

## 1. Khung tổng cho cả tính năng

```text
Mục tiêu: Thêm tính năng hạn của việc vào app Todo theo `HOP_DONG_V2.md` (gồm `add --han`, hiển thị hạn ở `list`, và lệnh `due`), giúp nhóm chị Linh theo dõi các việc sắp đến hạn và quá hạn.
Bối cảnh: App Todo chạy bằng Node 22 tại `todo.js` ở thư mục gốc, hiện có `add`, `list`, `done` và lưu dữ liệu trong `todos.json` cùng thư mục (`{ nextId, tasks }`). Có dữ liệu cũ trong `mau_du_lieu/todos_cu.json` chưa có trường `due`.
Ràng buộc: Chỉ sửa `todo.js`. Không sửa `HOP_DONG.md`, `HOP_DONG_V2.md`, `kiem_tra.js`, `mau_du_lieu/todos_cu.json`. Không cài gói npm ngoài. Giữ nguyên hành vi và định dạng cũ với việc không có hạn và dữ liệu cũ. Ngày phải là `YYYY-MM-DD` có thật trên lịch.
Tiêu chí hoàn thành:
- Thêm việc có hạn: `node todo.js add Đặt phòng họp --han 2026-12-20` in `Đã thêm #1: Đặt phòng họp (hạn 2026-12-20)` và lưu `due` trong `todos.json`.
- Ngày sai định dạng hoặc không có thật: `node todo.js add A --han 2026-02-30` in một dòng lỗi ra stderr, thoát mã 1 và giữ nguyên `todos.json`.
- Thêm việc không có hạn: `node todo.js add B` in `Đã thêm #2: B` và không tạo trường `due`.
- Liệt kê hỗn hợp: `node todo.js list` in `#1 [ ] Đặt phòng họp (hạn 2026-12-20)` và `#2 [ ] B`, dữ liệu cũ in y như bản cũ.
- Xem việc đến hạn: `node todo.js due 2026-12-20` chỉ in việc chưa xong có hạn `<= 2026-12-20`, xếp theo hạn rồi số thứ tự, đánh dấu `, quá hạn` nếu hạn `< 2026-12-20`.
- Xem hạn mặc định hôm nay: `node todo.js due` dùng ngày hôm nay của máy, không ghi đè `todos.json`, và in `Không có việc đến hạn.` nếu không có việc nào khớp.
- Ngày sai ở lệnh due: `node todo.js due 2026-13-40` in một dòng lỗi ra stderr và thoát mã 1.
```

## 2. Chia thành ba bước

| Bước | Việc làm | Lệnh kiểm (nêu kết quả mong đợi) | Vì sao đặt ở thứ tự này |
|---|---|---|---|
| 1 | Thêm `--han <YYYY-MM-DD>` cho `add`, kiểm tra ngày có thật, lưu `due` | `node todo.js add A --han 2026-12-20` in `Đã thêm #1: A (hạn 2026-12-20)`; `node kiem_tra.js 1` đạt 10/10 | Tạo dữ liệu `due` chuẩn trước; app vẫn chạy bình thường với `add`/`list`/`done` |
| 2 | Cập nhật `list` in `(hạn <ngày>)` cho việc có `due`, giữ nguyên dữ liệu cũ và `done` | `node todo.js list` trên dữ liệu có hạn và `todos_cu.json`; `node kiem_tra.js 2` đạt 14/14 | Sau khi có `due` ở bước 1 mới kiểm chứng được hiển thị hạn và tương thích ngược |
| 3 | Thêm lệnh `due [<ngày>]` lọc, sắp xếp, đánh dấu quá hạn, mặc định hôm nay | `node todo.js due 2026-12-20` và `node todo.js due`; `node kiem_tra.js 3` đạt 20/20 | Lệnh truy vấn phụ thuộc cả cấu trúc `due` ở bước 1 và định dạng dòng ở bước 2 |

## 3. Cách giao cho Antigravity cho từng bước

| Bước | Chế độ | Mức hỏi trước | Lý do |
|---|---|---|---|
| 1 | Fast | Bật hỏi trước mọi lệnh terminal và thay đổi tệp | Bước nhỏ, chỉ thêm phân tích `--han` và kiểm tra ngày trong `todo.js` |
| 2 | Fast | Bật hỏi trước mọi lệnh terminal và thay đổi tệp | Chỉ sửa phần format dòng trong `list`, dễ đối chiếu bằng bản lưu `todos_cu.json` |
| 3 | Planning (hoặc duyệt kỹ từng diff) | Bật hỏi trước mọi lệnh terminal và thay đổi tệp | Logic nhiều nhánh: lọc chưa xong, so sánh ngày, xếp theo hạn + ID, đánh dấu quá hạn, ngày hôm nay |

## 4. Rủi ro đoán trước

| Chỗ dễ sai | Vì sao tôi đoán vậy | Cách phát hiện (lệnh và kết quả) |
|---|---|---|
| Chấp nhận ngày không có thật như `2026-02-30` | Dùng regex `/^\d{4}-\d{2}-\d{2}$/` hoặc `new Date(...)` không kiểm tra tràn tháng | `node todo.js add A --han 2026-02-30` và `node kiem_tra.js 1` |
| Thêm `due: null` vào việc không có `--han` | Gán mặc định `due = null` cho mọi task mới | `node kiem_tra.js 1` mục `!('due' in ds[1])` |
| Lệnh `list` in `(hạn undefined)` trên `todos_cu.json` | Nối chuỗi `(hạn ${t.due})` mà không kiểm tra `if (t.due)` | Chạy `list` trên `todos_cu.json` và so `git diff --no-index ../ban_luu_b2.txt ../ban_sau_b2.txt` |
| Dùng ngày UTC (`toISOString().slice(0,10)`) thay vì giờ máy trong `due` | Thói quen phổ biến khi lấy ngày hôm nay trong JS | `node kiem_tra.js 3` test `due` không đưa ngày, đối chiếu giờ máy |
| Khi tên việc rỗng nhưng có `--han 2026-12-20` vẫn cho thêm | Chỉ kiểm tra `--han` ở cuối mà quên kiểm tra phần tên trước `--han` sau khi cắt | Thử phá `node todo.js add --han 2026-12-20` |
