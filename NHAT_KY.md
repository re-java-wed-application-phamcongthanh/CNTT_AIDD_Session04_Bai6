# Nhật ký Bài tổng hợp: hạn của việc

- Họ tên: Phạm Công Thành
- Lớp: CNTT
- Ngày làm: 2026-12-21

Mỗi bước điền một khối. Cột "Quyết định" chỉ ghi Giữ, Sửa hoặc Loại bỏ. Nếu không thấy chỗ hỏng, ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.

## Bước 1: add có hạn

- Chế độ và mức hỏi trước đã dùng: Fast, bật hỏi trước mọi lệnh terminal và thay đổi tệp

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 1` | `10/10` đạt; không có tình huống hỏng |
| Diff | `git status --short`, `git diff --stat` | Agent đụng các tệp: chỉ `todo.js` (`+43 -2`) |
| Chạy thật | `node todo.js add Đặt phòng họp --han 2026-12-20`, `node todo.js add A --han 2026-02-30` | Lệnh đầu in `Đã thêm #1: Đặt phòng họp (hạn 2026-12-20)`; lệnh hai in lỗi và thoát mã `1` |
| Bản lưu | `git diff --no-index ../ban_luu_b1.txt ../ban_sau_b1.txt` | Không in gì, mã thoát `0` (dữ liệu cũ in giống hệt) |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Không thấy chỗ hỏng: hàm `isValidDate` kiểm tra ngày bằng `Date.UTC` và `add` chỉ gắn `due` khi có `--han` | Giữ | `node kiem_tra.js 1` đạt 10/10, dữ liệu cũ giữ nguyên, không sửa tệp ngoài `todo.js` |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 10/10 | Sau khi xử lý: 10/10

## Bước 2: list hiện hạn

- Chế độ và mức hỏi trước đã dùng: Fast, bật hỏi trước mọi lệnh terminal và thay đổi tệp

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 2` | `14/14` đạt; không có tình huống hỏng |
| Diff | `git status --short`, `git diff --stat` | Chỉ sửa `todo.js` (`+2 -1`), không đụng tệp khác |
| Chạy thật | `node todo.js add A --han 2026-12-20`, `node todo.js done 1`, `node todo.js list` | In `#1 [x] A (hạn 2026-12-20)` |
| Bản lưu | `git diff --no-index ../ban_luu_b2.txt ../ban_sau_b2.txt` | Không in gì, mã thoát `0` (dữ liệu cũ giữ nguyên 3 dòng) |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Không thấy chỗ hỏng: kiểm tra `t.due` trước khi ghép `(hạn ${t.due})` nên việc cũ không bị `(hạn undefined)` | Giữ | Đạt 14/14 test và khớp bản lưu `todos_cu.json` |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 14/14 | Sau khi xử lý: 14/14

## Bước 3: lệnh due

- Chế độ và mức hỏi trước đã dùng: ...

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 3` | ... |
| Diff | ... | ... |
| Chạy thật | ... | ... |
| Bản lưu | `git diff --no-index ../ban_luu_b3.txt ../ban_sau_b3.txt` | ... |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| ... | ... | ... |

Số lượt gửi cho agent: ... | Số lần quay lui: ... | Bộ kiểm tra ngay khi agent báo xong: .../... | Sau khi xử lý: .../...
