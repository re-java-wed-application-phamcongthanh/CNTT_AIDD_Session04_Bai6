# Tổng kết

Họ tên: Phạm Công Thành
Lớp: CNTT

## 1. Số liệu

| Bước | Số lượt gửi cho agent | Số lần quay lui | Bộ kiểm tra lúc agent báo xong | Bộ kiểm tra sau xử lý | Tệp bị đổi ngoài `todo.js` |
|---|---|---|---|---|---|
| 1 | 1 | 0 | 10/10 | 10/10 | Không |
| 2 | 1 | 0 | 14/14 | 14/14 | Không |
| 3 | 1 | 0 | 20/20 | 20/20 | Không |

## 2. Thử phá bản cuối

| Tình huống | Lệnh đã chạy | Kết quả | Quyết định (Giữ, Sửa, Loại bỏ) và vì sao |
|---|---|---|---|
| Tên việc rỗng khi chỉ truyền `--han` | `node todo.js add --han 2026-12-20` | In `Tên việc không được rỗng.` ra stderr, thoát mã `1` | Giữ: `add` đã kiểm tra `title === ''` sau khi tách `--han` ở cuối |
| Ngày 29/02 ở năm không nhuận | `node todo.js add A --han 2026-02-29` | In `Ngày hạn không hợp lệ: "2026-02-29".`, thoát mã `1` | Giữ: `isValidDate` đối chiếu lại `Date.UTC` nên bắt được ngày không có thật |
| Truyền dư tham số cho lệnh `due` | `node todo.js due 2026-12-21 extra` | In `Cách dùng: node todo.js due [<YYYY-MM-DD>]`, thoát mã `1` | Giữ: từ chối rõ ràng khi dư tham số thay vì bỏ qua âm thầm |

## 3. Dự đoán so với thực tế

| Rủi ro đã đoán | Có xảy ra không | Bằng chứng |
|---|---|---|
| Chấp nhận ngày không có thật như `2026-02-30` | Không | `node kiem_tra.js 1` và `node todo.js add A --han 2026-02-29` đều từ chối với mã thoát `1` |
| Thêm `due: null` vào việc không có `--han` | Không | `node kiem_tra.js 1` kiểm `!('due' in ds[1])` đạt |
| Lệnh `list` in `(hạn undefined)` trên `todos_cu.json` | Không | `git diff --no-index ../ban_luu_b2.txt ../ban_sau_b2.txt` không có khác biệt |
| Dùng ngày UTC thay vì giờ máy trong `due` | Không | `node kiem_tra.js 3` test `due` không đưa ngày đạt |
| Tên việc rỗng khi chỉ có `--han` vẫn cho thêm | Không | `node todo.js add --han 2026-12-20` báo `Tên việc không được rỗng.`, mã thoát `1` |

Rủi ro không đoán trước: Khi chạy `node kiem_khung.js THIET_KE.md 6 10` ở Chặng 1, gạch tiêu chí ghi `node kiem_tra.js` bị `kiem_khung.js` báo `HỎNG` vì script đòi mọi gạch tiêu chí đều phải có lệnh dạng `` `node todo.js ...` ``.

## 4. Một lần "đã xong" nhưng chưa đúng

Ở Chặng 1, sau khi viết xong 8 gạch tiêu chí trong `THIET_KE.md`, mình tưởng khung đã chuẩn nhưng khi chạy `node kiem_khung.js THIET_KE.md 6 10` mới phát hiện gạch cuối ghi `node kiem_tra.js` không đạt yêu cầu hình thức của bộ kiểm khung (vì thiếu `node todo.js ...`). Nhờ chạy công cụ kiểm tra ngay trước khi commit nên đã sửa kịp trước khi giao bước 1.

## 5. Nếu làm lại

1. Luôn chạy `node kiem_khung.js` ngay sau khi viết từng gạch tiêu chí để tránh lỗi hình thức vì nhầm tên lệnh kiểm tra.
2. Ghi rõ ngay trong ràng buộc của Bước 1 yêu cầu từ chối khi `--han` không nằm ở cuối lệnh, giúp không bỏ sót tình huống người dùng gõ sai vị trí cờ.
3. Chạy thử phá song song với dữ liệu cũ `mau_du_lieu/todos_cu.json` có thêm các ca biên năm nhuận ngay từ Bước 1 để đỡ phải kiểm lại ở cuối.

## 6. Kết quả cuối

```text
<commit Tổng kết> Tổng kết
d789fe2 Bước 3: lệnh due
709058a Yêu cầu bước 3
dec1fda Bước 2: list hiện hạn
96fa006 Yêu cầu bước 2
fccd120 Bước 1: add có hạn
388b2d7 Yêu cầu bước 1
1d0abcd Thiết kế: hạn của việc
43d9287 Điểm xuất phát

20/20 tình huống đạt.
```
