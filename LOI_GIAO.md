# Lời giao cho từng bước

Họ tên: Phạm Công Thành
Lớp: CNTT

Mỗi bước một khung bốn phần, nhỏ hơn khung tổng ở `THIET_KE.md`. Khung bước sau phải nói rõ bước trước đã xong những gì (đó là phần Bối cảnh của nó). Tiêu chí mỗi bước 3 đến 6 gạch. Commit khung của bước **trước khi giao** (`Yêu cầu bước K`); đã commit thì không sửa khối `text` đó nữa, câu sửa gửi thêm cho agent thì ghi vào nhật ký.

## Bước 1

```text
Mục tiêu: Thêm tùy chọn `--han <YYYY-MM-DD>` ở cuối lệnh `add` trong `todo.js` để lưu hạn của việc vào `todos.json`.
Bối cảnh: `todo.js` ở thư mục gốc hiện có ba lệnh `add`, `list`, `done`, lưu dữ liệu trong `todos.json` (`{ nextId, tasks }`). Hiện tại `add` nhận mọi tham số sau `add` làm tên việc, chưa tách `--han`.
Ràng buộc: Chỉ sửa `todo.js`. Không cài gói npm ngoài. Giữ nguyên `list` và `done`. Nếu không có `--han` thì hành vi, câu in ra và object lưu trong `todos.json` giữ y như cũ (không thêm trường `due`). Ngày sau `--han` phải đúng dạng `YYYY-MM-DD` và có thật trên lịch; tên việc trước `--han` không được rỗng.
Tiêu chí hoàn thành:
- `node todo.js add Đặt phòng họp --han 2026-12-20` in `Đã thêm #1: Đặt phòng họp (hạn 2026-12-20)` và lưu `due: "2026-12-20"` trong `todos.json`.
- `node todo.js add Gửi lịch demo --han 2026-12-21` in `Đã thêm #2: Gửi lịch demo (hạn 2026-12-21)` khi tên có nhiều từ không cần dấu nháy.
- `node todo.js add Việc thường` in `Đã thêm #3: Việc thường` và object lưu không có khóa `due`.
- `node todo.js add A --han 2026-02-30` in một dòng lỗi ra stderr, thoát mã 1 và giữ nguyên `todos.json`.
- `node todo.js add A --han` in một dòng lỗi ra stderr, thoát mã 1 và giữ nguyên `todos.json`.
```

## Bước 2

```text
Mục tiêu: Cập nhật lệnh `list` trong `todo.js` để hiển thị `(hạn <ngày>)` ở cuối dòng với các việc có trường `due`.
Bối cảnh: Bước 1 đã hoàn thành lệnh `add ... --han <YYYY-MM-DD>` và lưu trường `due` vào `todos.json` (việc không có hạn không có trường `due`). Trong `mau_du_lieu/todos_cu.json` có dữ liệu cũ chưa có trường `due`.
Ràng buộc: Chỉ sửa `todo.js`. Không cài gói npm ngoài. Không sửa `add` và `done` đã chạy đúng. Việc không có `due` (kể cả dữ liệu cũ) phải in y như cũ, tuyệt đối không in `(hạn undefined)`. Việc đã xong (`done: true`) vẫn giữ và hiển thị `due` bình thường.
Tiêu chí hoàn thành:
- `node todo.js list` với việc #1 có `due: "2026-12-20"` và việc #2 không có hạn in `#1 [ ] A (hạn 2026-12-20)` và `#2 [ ] B`.
- `node todo.js list` sau khi `node todo.js done 1` in `#1 [x] A (hạn 2026-12-20)`.
- `node todo.js list` trên dữ liệu cũ `mau_du_lieu/todos_cu.json` in đúng 3 dòng như bản cũ, không lỗi và không có `(hạn ...)`.
```

## Bước 3

```text
Mục tiêu: Thêm lệnh `due [<ngày>]` vào `todo.js` để liệt kê các việc chưa xong có hạn đến hoặc trước `<ngày>`, sắp xếp theo hạn và đánh dấu việc quá hạn.
Bối cảnh: Bước 1 và Bước 2 đã hoàn thành: `add ... --han <YYYY-MM-DD>` lưu `due`, `isValidDate` kiểm tra ngày có thật, và `list` hiển thị `(hạn <ngày>)`. Dữ liệu lưu trong `todos.json` cùng thư mục.
Ràng buộc: Chỉ sửa `todo.js`. Không cài gói npm ngoài. Không sửa `add`, `list`, `done`. Lệnh `due` chỉ đọc, không ghi `todos.json`. Nếu không đưa `<ngày>`, dùng ngày hôm nay theo giờ máy (không dùng UTC). Ngày sai định dạng hoặc không có thật phải báo lỗi một dòng ra stderr và thoát mã 1.
Tiêu chí hoàn thành:
- `node todo.js due 2026-12-20` chỉ in việc chưa xong có hạn `<= 2026-12-20`, xếp theo hạn tăng dần (cùng hạn xếp theo số nhỏ trước), việc có hạn `< 2026-12-20` hiện `, quá hạn` trước dấu đóng ngoặc.
- `node todo.js due` không truyền ngày dùng ngày hôm nay của máy và không làm đổi `todos.json`.
- `node todo.js due 2026-12-01` khi không có việc đến hạn in `Không có việc đến hạn.` và thoát mã 0.
- `node todo.js due 2026-13-40` in một dòng lỗi ra stderr và thoát mã 1.
```
