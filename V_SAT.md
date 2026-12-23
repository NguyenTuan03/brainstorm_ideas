# V-SAT: toàn bộ đã tìm và phân tích

Cập nhật 23/12/2026. File gom mọi thứ đã tìm về V-SAT, kể cả phần chưa chắc và phần từng kết luận sai. Chỗ nào khác với MVP_GIAO_DUC.md thì theo file này.

- [n] là nguồn ở cuối file.
- Dấu \* là mới đọc tóm tắt kết quả tìm kiếm, chưa mở trang gốc.
- "Tự tính" là số suy ra từ nguồn, không phải số công bố.

## Đọc nhanh

- **V-SAT đang lớn nhanh.** Năm 2026 có 344.203 lượt bài thi, tăng 142% [1]. Khoảng hai phần ba nằm ở ĐH Cần Thơ.
- **Đã có ít nhất 11 web và trung tâm luyện thi.** Đề rất rẻ hoặc miễn phí, nên không làm thêm một kho đề.
- **Chỗ còn trống là sau khi làm sai.** Ba web xem được phần kết quả đều dừng ở lời giải hoặc cho làm lại cả đề. Chưa thấy web V-SAT nào gom lỗi của cả bài, giao câu mới cùng lỗi, rồi đo lại.
- **MVP:** sửa lỗi câu đúng/sai môn Toán giữa hai đợt thi, giá thử 99 nghìn một môn mỗi đợt.
- **Sửa được 3 câu đúng/sai** thì điểm Toán quy đổi tăng khoảng 0,2-0,7 trên thang 10 (tự tính từ bảng quy đổi 2026 [10]).
- **Rủi ro lớn nhất là trường bỏ V-SAT.** Cho năm 2027 đã thấy ba trường bỏ. Hạn công bố là trước 31/12/2026 [18], nên vài ngày nữa sẽ rõ hơn nhiều.
- **Chấm 13/20.** Đáng thử bằng tay, chưa đáng viết code.
- **Việc gần nhất:** 25-27/12 hỏi 15 bạn vừa thi đợt 1. Ngày 5/1/2027 hết hạn đăng ký đợt 2.

## V-SAT là gì

- Kỳ thi đầu vào đại học làm trên máy tính, gồm 8 môn độc lập, cần môn nào thi môn đó. Các trường đại học tổ chức, Trung tâm Khảo thí Quốc gia cấp ngân hàng câu hỏi và phần mềm [1][9].
- Nguồn ghi lệch năm bắt đầu: Tuổi Trẻ ghi hai đơn vị tổ chức năm 2022 [1], LSVN ghi lần đầu năm 2023 [9]. Môn Văn có từ 2025 [9].
- Toán và Văn 90 phút, môn khác 60 phút [5]. Riêng Tuyensinh247 ghi Hoá 50 phút [41].
- Biết điểm ngay khi thi xong, trừ bài viết môn Văn [1]. Được thi nhiều đợt; Học viện Ngân hàng cho lấy điểm cao nhất từng môn từ các đợt khác nhau [7].
- Khoảng 90% kiến thức lớp 12 [41]. Mới có đề minh hoạ, chưa công bố đề của các đợt đã thi [6].
- Vẫn phải thi tốt nghiệp: muốn vào đại học, tổng 3 môn thi THPT phải từ 15/30, trừ một số diện riêng và người tốt nghiệp từ 2025 trở về trước [12].

Đề Toán, Lí, Hoá, Sinh, Sử, Địa có 25 câu, thang 150 [2][6][41]:

| Dạng câu | Số câu | Điểm | Cách chấm |
|---|---|---|---|
| Đúng/sai, mỗi câu 4 ý | 9 | 54 | Đúng 1, 2, 3, 4 ý được 1, 2, 3, 6 điểm |
| Trắc nghiệm 4 lựa chọn | 6 | 36 | 6 điểm một câu |
| Ghép hợp, 4 ý chọn trong 6 phương án | 5 | 30 | 1,5 điểm một ý |
| Trả lời ngắn | 5 | 30 | 6 điểm một câu |
| **Cộng** | **25** | **150** | |

- Môn 60 phút chỉ có trung bình 2 phút 24 giây một câu [6].
- Đề Văn 21 câu, trong đó một câu viết đoạn khoảng 200 chữ [6], tối đa 30 điểm [41].
- Điểm trung bình các môn năm 2026 là 88-106/150. Điểm V-SAT đi cùng chiều với điểm thi THPT, hệ số tương quan khoảng 0,6-0,74, riêng Văn thấp hơn [1].
- Ngân hàng câu hỏi năm 2027 dự kiến tăng 52,1% [2].

## Quy mô

| | 2025 | 2026 | Thay đổi |
|---|---|---|---|
| Lượt bài thi cả nước | 142.113 [5] | 344.203 [1] | +142% |
| Riêng ĐH Cần Thơ | 81.067, chiếm 57% [5] | Hơn 230.000 [3], khoảng 67% | +184% (tự tính) |
| Các nơi khác | 61.046 | Khoảng 114.000 | +87% (tự tính) |
| Nơi tổ chức | 10 [5] | 11 [1] | |
| Trường, khoa dùng kết quả | 19 [5] | 25 [19] | |

Theo môn, năm 2026 [2]. Tổng của bảng là 344.083, lệch 120 lượt so với số của Tuổi Trẻ:

| Toán | Văn | Hoá | Lí | Anh | Sử | Sinh | Địa |
|---|---|---|---|---|---|---|---|
| 92.173 | 50.494 | 49.098 | 42.964 | 39.511 | 26.127 | 24.678 | 19.038 |

Bốn môn Toán, Lí, Hoá, Sinh cộng lại 208.913 lượt, khoảng 61%.

ĐH Cần Thơ, bảy đợt năm 2026 [3]:

| Đợt | Ngày thi\* | Lượt thí sinh | Lượt môn thi |
|---|---|---|---|
| 1 | 30/1-1/2 | Hơn 5.000 | Hơn 12.000 |
| 2 | 6-8/3 | Gần 8.000 | Hơn 17.000 |
| 3 | 9-12/4 | Gần 15.000 | Hơn 30.000 |
| 4 | 7-10/5 | Gần 16.000 | Gần 40.000 |
| 5 | 27-31/5 | Hơn 13.000 | Hơn 33.000 |
| 6 | 17-21/6 | Hơn 20.000 | Hơn 50.000 |
| 7 | 1-5/7 | Gần 18.000 | Hơn 48.000 |

- **Hai đợt cuối đông gấp khoảng 4 lần đợt đầu.** Ba đợt cuối chiếm hơn nửa cả năm. Nên thử ở các đợt đầu năm, bán mạnh từ tháng 5 tới tháng 7.
- Mỗi lượt thí sinh thi khoảng 2,4 môn (tự tính).
- "Hơn 95.000 thí sinh" là lượt, một người thi ba đợt được tính ba lần. Chưa có số người thật và số người thi lại.
- 62 bài đạt 150/150, trong đó Toán 39 bài [3].
- Điểm V-SAT dùng để xét gần 130 chương trình, hơn 11.000 chỉ tiêu của ĐH Cần Thơ [3]. ĐH Kinh tế TP.HCM chỉ nhận điểm V-SAT thi ở Cần Thơ, theo một trang tổng hợp [19].

## Lịch và lệ phí 2027

ĐH Cần Thơ, theo thông báo gốc [4]. Cột cuối là tự tính, tức khoảng thời gian học sinh có thể dùng để sửa lỗi:

| Đợt | Thi | Đăng ký | Cấp bảng điểm | Số ngày trống tới đợt sau |
|---|---|---|---|---|
| 1 | 25-27/12/2026 | 5-17/12/2026 | 4/1/2027 | 18 |
| 2 | 15-17/1/2027 | 18/12/2026-5/1/2027 | 25/1 | 39 |
| 3 | 26-28/2 | 18/1-14/2 | 8/3 | 17 |
| 4 | 18-21/3 | 15/2-6/3 | 29/3 | 16 |
| 5 | 7-11/4 | 8-24/3 | 19/4 | 30 |
| 6 | 12-16/5 | 25/3-28/4 | 24/5 | 29 |
| 7 | 15-20/6 | 10/5-2/6 | 28/6 | 9 |
| 8 | 30/6-4/7 | 6-20/6 | 12/7 | |

- **Lệ phí:** 170 nghìn một môn, Văn 240 nghìn, không hoàn tiền [4]. Năm 2026 là 150 và 220 nghìn [5]. Một lượt thí sinh trả khoảng 410 nghìn (tự tính, 2,4 môn).
- Đăng ký đợt 8 đóng đúng ngày cuối của đợt 7, ở giữa chỉ có 9 ngày, nên gói sửa lỗi giữa hai đợt này gần như không dùng được.
- **Nơi khác:** ĐH Trà Vinh tăng từ 3 lên 7 đợt, đợt đầu 19-21/2, đăng ký 15/1-11/2, lệ phí như Cần Thơ [8]. ĐH Đồng Tháp có 8 đợt từ tháng 1 tới tháng 7, theo hocaz.vn [36].

## Luật tuyển sinh và trường nào còn nhận

**Quy định gốc**, Thông tư 95/2026 ban hành ngày 11/11/2026 [12]:

- Mỗi trường dùng tối đa 5 phương thức. Mỗi chương trình tối đa 3 phương thức từ 2027 và 2 từ 2028.
- Mỗi phương thức gắn với một mã trong danh mục 11 mã. Ba mã có thể dính tới V-SAT: 401 (kỳ thi chung của các trường), 402 (kỳ thi của một trường), 403 (kỳ thi độc lập, tức tổ chức tách khỏi việc xét tuyển [13]). **Chưa tìm được nguồn nào nói V-SAT mang mã nào.** Nếu khác mã với V-ACT, HSA thì các kỳ thi này phải giành nhau 2-3 chỗ của mỗi chương trình.
- HOCMAI dẫn ĐH Kinh tế quốc dân nói mỗi phương thức chỉ được chọn một bài thi đánh giá năng lực [14]. Tôi đọc bản gốc không thấy câu này; gần nhất là yêu cầu "chỉ có duy nhất một thang điểm xét tuyển". ĐH Luật TP.HCM vẫn gộp V-SAT, V-ACT và HSA vào một phương thức [15].

**Các trường đã nói gì cho năm 2027**, tính tới 23/12/2026:

| Trường | V-SAT 2027 | Ghi chú |
|---|---|---|
| ĐH Cần Thơ | Tổ chức 8 đợt [4] | Chưa thấy phương án tuyển sinh 2027 |
| ĐH Y Dược Cần Thơ | Giữ, dự kiến [16] | Mọi ngành đều nhận, cả Y khoa và Răng - Hàm - Mặt. Năm thứ ba liên tiếp |
| ĐH Luật TP.HCM | Giữ, đã thông báo chính thức [15] | Thêm V-ACT và HSA |
| ĐH Trà Vinh, ĐH Đồng Tháp | Vẫn tổ chức thi [8][36] | |
| HUTECH, UEF | Bỏ, dự kiến [17] | Chuyển sang V-ACT. Năm 2025 cả hai còn trong nhóm 18 trường cùng tổ chức và dùng chung kết quả [9] |
| ĐH Sư phạm Thái Nguyên | Bỏ [20] | |
| 18 nơi còn lại trong danh sách [19] | Chưa rõ | Có ĐH Sài Gòn, Ngân hàng, Mở, Tài chính - Marketing, Kinh tế TP.HCM, Học viện Ngân hàng và 5 nơi khác của ĐH Thái Nguyên |

- **Tới giờ:** miền Tây giữ, còn ở TP.HCM có hai trường tư chuyển sang V-ACT. Nếu các trường TP.HCM khác bỏ theo, V-SAT chủ yếu còn là thị trường miền Tây.
- Thông tin chính thức còn chốt tới trước 31/5/2027 [16], nên phải kiểm lại hai lần: đầu tháng 1 và đầu tháng 6.
- Tin "Bộ không có chủ trương xây dựng bài thi V-SAT" đăng ngày 15/11/2024 [9], là tin cũ, kỳ thi vẫn chạy. Nội dung còn đáng nhớ: Bộ yêu cầu không truyền thông khiến người ta hiểu nhầm đây là bài thi của Bộ. Quảng cáo của mình cũng nên tránh.

## Tăng điểm V-SAT đáng bao nhiêu

ĐH Cần Thơ có bảng quy đổi chính thức năm 2026 sang điểm thi THPT [10]. Ví dụ in trong thông báo: Toán 115 điểm V-SAT bằng 8,30 điểm.

Một câu đúng/sai đang đúng 3 ý, sửa được ý còn lại là thêm 3 điểm. Ba câu như vậy là thêm 9 điểm V-SAT, đổi ra điểm thang 10 (tự tính):

| Đang được | Toán | Lí | Hoá | Sinh |
|---|---|---|---|---|
| 75 | +0,62 | +0,85 | +0,62 | +0,52 |
| 85 | +0,63 | +0,63 | +0,51 | +0,56 |
| 95 | +0,34 | +0,77 | +0,40 | +0,60 |
| 105 | +0,54 | +0,71 | +0,41 | +0,55 |
| 113 | +0,24 | +0,48 | +0,36 | +0,56 |

- Tính cho khoảng 60-120 điểm: Toán trung bình +0,51, Hoá +0,52, Sinh +0,57, Lí +0,70. **Cùng công sửa, Lí được nhiều nhất.**
- Đây là một môn. Mức này đủ để nói với phụ huynh, nhưng không được hứa trước.
- Mỗi năm một bảng quy đổi khác. Nghiên cứu trên 4.978 thí sinh thi Toán cả hai kỳ năm 2024 cho 121,5 điểm V-SAT ngang 8,6 điểm THPT [11]; theo bảng 2026 thì khoảng 8,47.

## Nỗi đau: có bằng chứng gì

**Có:**

- Dạng đúng/sai chiếm 54/150 điểm, và đúng 3 trên 4 ý chỉ được nửa số điểm.
- Thi THPT chấm cùng kiểu [2]. Một học sinh THPT ở TP.HCM nói: "Các bạn đều rất sợ phần đúng/sai". Một học sinh lớp 12 ở Phú Thọ thường mất 1,5-2 điểm ở phần này [21].
- Thi lại mất tiền thật: 170 nghìn một môn, không hoàn.
- Chính các web luyện thi mô tả nỗi đau này. Thi Trên Máy Tính viết rằng học sinh "luyện đại trà" rồi "lặp lại cùng kiểu sai" [29]. SCA Edu khuyên "Phân tích lỗi sai theo từng dạng câu hỏi" [6].

**Chưa có:**

- Sáu lượt tìm không ra thí sinh V-SAT nào than khó hay kể chuyện thi lại. Mọi lời than đều của học sinh thi THPT.
- Không có số liệu công khai về tỉ lệ làm đúng đủ 4 ý.

**Ngược lại:**

- Ở V-ACT 2026, 109.799 em thi cả hai đợt mà điểm trung bình chỉ tăng từ 696,3 lên 713,7 [23]. Một bài của HOCMAI cũng nói điểm hai đợt thi đánh giá năng lực hầu như không đổi [24].
- Người phụ trách kỳ thi V-SAT nói thí sinh không cần khoá luyện riêng [1].

## 11 web và trung tâm luyện V-SAT

Giá và số đề xem ngày 23/12/2026. Cột đề xếp theo Toán/Lí/Hoá/Sinh, tính cả đề minh hoạ trùng nhau.

| Web | Giá | Đề | Có gì | Thiếu gì | Đã xem tới đâu |
|---|---|---|---|---|---|
| luyenthivsat.com [25] | 39 nghìn/môn tới 31/7/2027 | 17/1/16/1 | Thống kê theo dạng câu và chuyên đề, lưu câu, ghi chú | Biết yếu chỗ nào nhưng không có câu luyện chỗ đó | Đọc mã trang công khai |
| Thi Trên Máy Tính [26] | Từ 15 nghìn/lượt, Văn 25 nghìn | 7/2/3/3 | AI giải thích câu sai khoảng 3 nghìn/câu [28], điểm dự đoán, môn yếu nhất [29], đề AI cho Toán và Anh [27] | Giải thích từng câu, không thấy gom lỗi cả bài | Trang giới thiệu |
| hocaz.vn [36] | 25 nghìn/đề, đề đầu miễn phí | 6/6/6/3 | Xem trước được đề, tự ghi hơn 3 nghìn lượt làm mỗi đề | Bắt đăng nhập mới làm được | Xem trước đề |
| hocthongminh.com [37] | 499 nghìn/môn | Chưa đếm | Quảng cáo tự phân tích câu sai, gợi ý bài giảng | Gợi ý bài giảng, không nói có câu mới cùng lỗi | Trang giới thiệu |
| luyendevsat.vn [34] | Theo mã in trong sách, vài đề miễn phí | 10/31/0/0 | Đúng/sai từng ý, lời giải có mục "Bẫy" nêu lỗi hay nhầm, có app | Xong là "Làm lại từ đầu" | Làm trọn một đề Toán |
| VietJack [38] | Gói cả web từ 199 nghìn | 5/10/10/0 | Nhiều đề Lí, Hoá | Chưa biết | Danh sách đề |
| Trung tâm Thành Công, Cần Thơ [39][40] | Khoá từ 400 nghìn/môn, thi thử miễn phí | 4/4/4/4 | Bốn đợt thi thử, hỏi đáp gắn với phút trong video | Trọng tâm là bán khoá học | Trang chủ, trang thi thử |
| Tuyensinh247 [41] | Miễn phí | 1/1/0/1 | Bảy đề minh hoạ | Đòi họ tên, số điện thoại; thiếu Hoá | Chưa làm được đề |
| lop12.com [42] | Miễn phí | 1/0/0/0 | Một đề Toán, một đề Anh | Chỉ có điểm và lời giải | Làm trọn đề Toán |
| SCA Edu [43] | 2 triệu/môn, trọn bộ 5 triệu | Chưa đếm | 65 buổi một môn, có thầy cô sửa lỗi qua Zoom | Đắt, học theo lịch lớp | Trang giới thiệu |
| toanlyhoa.vn [44] | 2,5 triệu cho 5 môn | Chưa đếm | Khoá học | Đắt, học theo lịch lớp | Trang giới thiệu |

- Tám web có đề cộng lại: Toán 51, Lí 55, Hoá 39, Sinh 12. **Sinh thiếu đề nhất**, nhưng cũng ít người thi nhất trong bốn môn.
- hocaz.vn và hocthongminh.com cùng một công ty. hocthongminh.com là bên quảng cáo gần ý của mình nhất.
- Có hai nơi đã chạm tới việc gọi tên lỗi: mục "Bẫy" của luyendevsat.vn và AI của Thi Trên Máy Tính. Cả hai dừng ở từng câu.
- **v-sat.edu.vn không phải trang chính thức.** Trang này dẫn về Thi Trên Máy Tính [31]. Trang của ĐH Cần Thơ là vsat.ctu.edu.vn.
- Thi Trên Máy Tính có trang giới thiệu học sinh cho trường đại học đối tác [30], nên có thể họ còn thu tiền từ trường và bán đề rẻ được lâu. Đây là suy đoán.

**Nơi khác đã xem:** cpen.vn (tài liệu, video miễn phí) [32], Thiên Tuệ ở Cần Thơ (luyện V-SAT tiếng Anh) [33], onthiv-sat.edu.vn (không đọc được nội dung), onthi247.vn (web lỗi). HOCMAI có khoá cho kỳ thi khác, không có V-SAT. Chưa thấy khoá V-SAT của Vuihoc, Onluyen, Mapstudy, Moon.vn. Trên kho ứng dụng chỉ thấy một app V-SAT, của luyendevsat.vn, hơn 10 lượt tải [35].

**Người học có trả tiền không?** Số lượt thi do Thi Trên Máy Tính tự công bố trên trang từng môn, ví dụ Toán [45] và Anh [46]:

| Loại đề | Số đề | Lượt thi | Trung bình một đề |
|---|---|---|---|
| Đề minh hoạ, miễn phí | 8 | 84.032 | 10.504 |
| Đề AI miễn phí | 2 | 1.177 | 589 |
| Đề AI trả phí | 8 | 414 | 52 |

Cùng là đề AI, đề miễn phí được làm gấp khoảng 11 lần đề trả phí. 16 đề trả phí khác có 18.808 lượt, nhưng số của phần lớn các đề gần bằng nhau bất kể môn và ngày đăng, nên không dùng làm bằng chứng.

### Đối thủ gián tiếp

Chưa làm V-SAT nhưng đã có sổ lỗi, thêm V-SAT vào là thành đối thủ ngay:

| Tên | Đã có gì | Giá |
|---|---|---|
| Dora [47] | Sổ lỗi, đề tương tự, tổng hợp lỗi theo chủ đề, lịch ôn theo ngày thi. Đề lớp 12 mới có Toán, Văn, Anh | Miễn phí 3 lượt/ngày; gói 99 nghìn tới 1,49 triệu/30 ngày, đề tương tự có từ gói 199 nghìn |
| mathstudy.vn [48] | Câu sai tự vào mục ôn lại, lộ trình 30 phút/ngày, chấm đúng/sai theo thang thi THPT | Làm đề không cần đăng ký |
| losan.ai [49] | Nhớ câu sai, cho câu tương tự | 130 và 390 nghìn/tháng |
| lumist.ai [50] | Sổ lỗi cho SAT, ACT, AP. Hoàn tiền nếu học theo kế hoạch mà điểm không tăng | Không thấy giá trên trang chủ |

App sổ lỗi khác\*: KinetStudy, MistakeBook, Cardify, GakuMate, Error Note; trong nước có QANDA, Uknow.AI, Dicamon, AISAVA.

## MVP: sửa lỗi câu đúng/sai giữa hai đợt thi

1. Học sinh chụp bài làm thử trên bất kỳ web hay đề giấy nào, chưa cần tài khoản. Nhờ vậy không phải xây kho đề.
2. AI hỏi "vì sao em chọn ý này?" rồi gom cả bài thành 2-3 lỗi hay lặp.
3. Mỗi ngày làm 3-5 câu mới cùng lỗi, 10-15 phút. Phần mềm tính lại đáp án, giáo viên duyệt rồi mới giao.
4. Sát đợt sau, làm một bộ ngắn để so trước và sau.

**Danh mục lỗi để bắt đầu**, theo một bài của losan.ai [22]: đọc vội sót một chữ; làm ẩu ý a, b vì thấy dễ; sai ý b kéo theo c, d; không kiểm lại câu đã chắc 3 ý.

| Họ dừng ở đâu | Mình làm tiếp |
|---|---|
| Điểm, lời giải, "Làm lại từ đầu" | Vài câu mới cùng lỗi |
| Giải thích hoặc cảnh báo bẫy ở từng câu | Gom cả bài thành 2-3 lỗi |
| Điểm dự đoán, biểu đồ, môn yếu nhất | Đo lại đúng các lỗi đó |
| Bắt đăng nhập, để lại số điện thoại | Gửi ảnh là có kết quả |

- **Môn đầu tiên:** Toán, vì đông nhất (92.173 lượt) và khối tự nhiên nào cũng cần. Nếu quen thầy cô Lí thì Lí cũng đáng thử trước, vì mỗi điểm V-SAT môn Lí đổi được nhiều hơn. Môn sau là Hoá.
- **Ai trả:** học sinh hoặc phụ huynh.
- **Giá thử:** 99 nghìn một môn mỗi đợt, rẻ hơn một lượt thi. Không thắng được bằng giá đề, vì luyenthivsat.com bán trọn một môn 39 nghìn.
- **Tiền:** bán được cho 1% của 208.913 lượt thi bốn môn tự nhiên là khoảng 207 triệu/năm. Muốn 1 tỷ/năm phải bán khoảng 10.100 lượt, tức gần 5% (tự tính). Riêng V-SAT thì nhỏ, muốn lớn phải mở sang thi THPT.
- **Chưa làm ở bản đầu:** app di động, video, đủ 8 môn, kho đề, phòng thi bấm giờ, thống kê theo chuyên đề.
- **Phải giữ:**
  - Chỉ dùng câu hỏi đã duyệt. AI dạy tự học dùng nguồn dữ liệu không kiểm soát, ở quy mô lớn, bị xếp nhóm rủi ro cao [51].
  - Ảnh học sinh gửi chỉ dùng để tìm lỗi, không đưa đề của web khác vào kho của mình.
  - Không nhờ thí sinh chép lại đề thi, không quảng cáo "đề thật", không hứa điểm.

## Vì sao chấm 13/20

Thang chấm giải thích ở mục "Cách chấm điểm" của MVP_GIAO_DUC.md.

| Cột | Điểm | Vì sao |
|---|---|---|
| Đau | 4 | Dạng đúng/sai mất điểm nhanh, thi lại tốn tiền. Điểm này còn là ước đoán, vì chưa hỏi thí sinh V-SAT nào |
| Chịu trả tiền | 3 | Đang trả lệ phí và mua đề giá rẻ, nhưng đề trả phí ít người làm |
| Tiếp cận | 5 | Hàng nghìn bạn tới cùng một chỗ, tám đợt một năm |
| Ít đối thủ | 1 | Ít nhất 11 web |

- Các ngách ôn thi khác: thi lại V-ACT đợt 2 được 14, môn Lí thi THPT 13, khối B 13, HSA 12. Chênh 1-2 điểm coi như ngang nhau.
- Chọn thử V-SAT trước vì có 8 đợt một năm để thử rồi sửa, V-ACT chỉ có 2.

**Đã đổi ý ở đâu:**

- Điểm V-SAT lúc đầu là 15, xuống 14 khi thấy Tuyensinh247 cũng có, xuống 13 khi đếm được 11 web.
- Lúc đầu tưởng chưa ai phân tích điểm yếu theo chuyên đề. Sai: luyenthivsat.com, Dora và mathstudy.vn đã có. Vì vậy góc của mình chuyển sang phần sau khi biết lỗi.

## Cách thử, không cần code

| Khi nào | Làm gì |
|---|---|
| 25-27/12/2026 | Đợt 1 ở Khu II, ĐH Cần Thơ. Hỏi 15 bạn vừa thi: thi lại môn nào, mất điểm ở dạng câu nào, đang trả tiền cho web hay lớp nào. Xin ảnh bài làm thử, trả lại 2-3 lỗi hay lặp, miễn phí |
| Sau 31/12 | Kiểm lại trường nào giữ, trường nào bỏ V-SAT |
| Chậm nhất 5/1/2027 | Chọn 10 bạn đăng ký thi lại Toán ở đợt 2, thu 99 nghìn trước |
| Tới 14/1 | Mỗi ngày gửi 3-5 câu qua Google Form, AI soạn, một thầy cô duyệt |
| 15-17/1 | Đợt 2. So điểm hai lần thi của từng bạn |

- Không ở gần Cần Thơ thì tìm trong các nhóm V-SAT trên mạng.
- **Đổi hướng** nếu dưới 5 trong 15 bạn nhắc tới câu đúng/sai: làm theo lỗi mà các bạn nhắc nhiều nhất.
- **Làm web** nếu ít nhất 5 trong 10 bạn trả tiền và đa số tăng điểm. **Bỏ** nếu dưới 3 bạn trả.
- Ở giữa thì thử lại ở đợt 3 (26-28/2), có 39 ngày để kèm.
- 10 bạn là quá ít để kết luận về điểm số. Lần này chủ yếu để biết có ai trả tiền không.

## Có thể chết vì

- **Trường bỏ V-SAT**, nhất là từ 2028 khi mỗi chương trình chỉ còn 2 phương thức. Bù lại, phần lớn câu hỏi dùng lại được cho thi THPT vì cùng chương trình và cùng cách chấm đúng/sai.
- **Học sinh thấy đề miễn phí là đủ.**
- **Bị chép nhanh.** Dora và mathstudy.vn đã có sổ lỗi, chỉ thiếu V-SAT.
- **Sửa lỗi mà điểm không tăng.** Số liệu V-ACT cho thấy thi lại thường tăng rất ít.
- **Mỗi năm phải tìm khách mới**, vì học sinh thi xong là đi.

## Chưa kiểm

- Thí sinh V-SAT có thấy câu đúng/sai là chỗ đau nhất không, và có trả 99 nghìn không.
- Bao nhiêu người thật sự thi lại, và điểm V-SAT thay đổi ra sao giữa hai lần thi.
- 18 nơi còn lại có nhận V-SAT năm 2027 không, và V-SAT mang mã phương thức nào.
- Phần kết quả của Thi Trên Máy Tính, hocaz.vn, hocthongminh.com, VietJack, Tuyensinh247, vì cần tài khoản hoặc phải trả tiền. Kết luận "chưa web nào gom lỗi" mới chắc cho ba web đã xem.
- Web nào bán chạy. Số lượt làm và số học viên đều do họ tự công bố.
- Ngày thi từng đợt năm 2026 ở Cần Thơ.
- Tốn bao nhiêu tiền AI và công giáo viên duyệt câu cho một học sinh.

## Đã tìm những gì

36 câu tìm trong ngày 23/12/2026, chưa kể các trang mở ra đọc và lượt quét kho ứng dụng.

| Nhóm | Số câu | Ra được gì | Không ra gì |
|---|---|---|---|
| Quy mô, đề, lịch, lệ phí | 3 | Số lượt thi theo môn, cấu trúc đề, lịch 2027 | Số người thi lại |
| Trường nhận điểm và quy chế | 9 | Trường giữ, trường bỏ, giới hạn phương thức, hạn 31/12 | Mã phương thức của V-SAT, phương án của phần lớn các trường |
| Web, khoá, sách, AI luyện V-SAT | 13 | 11 web và trung tâm | Khoá V-SAT của HOCMAI, Vuihoc, Onluyen, Mapstudy, Moon.vn |
| Lời kể thí sinh, thi lại, đánh giá | 6 | Lời khuyên của trung tâm | Lời than nào của thí sinh V-SAT |
| Sổ lỗi AI và câu đúng/sai | 5 | Đối thủ gián tiếp, lời than về cách chấm | Tỉ lệ làm đúng đủ 4 ý |

**Nguyên văn các câu tìm**

Quy mô, đề, lịch, lệ phí:

1. Kỳ thi V-SAT 2026 hơn 344.000 lượt bài thi tăng 142% số thí sinh theo môn Toán Vật lí Hóa học
2. Những điểm mới của bài thi V-SAT năm 2027 cấu trúc đề số câu thời gian thi trên máy tính trường sử dụng kết quả
3. lệ phí thi V-SAT 2027 mỗi môn lịch thi các đợt Cần Thơ Trà Vinh Ngân hàng TP.HCM Tài chính Marketing thi nhiều lần

Trường nhận điểm và quy chế:

1. Trường Đại học Sư phạm bỏ V-SAT 2027 các trường đại học còn xét tuyển V-SAT 2027 danh sách ĐH Cần Thơ Ngân hàng TP.HCM Luật TP.HCM Sài Gòn
2. quy chế tuyển sinh 2027 tối đa phương thức mỗi chương trình 2028 còn 2 phương thức kỳ thi V-SAT đánh giá năng lực có bị bỏ không Bộ GD&ĐT
3. Trường Đại học Y Dược Cần Thơ tuyển sinh 2027 xét tuyển V-SAT phương thức tổ hợp B00 A00 ngành Y khoa Dược học
4. 8 trường đại học phía Nam công bố phương án tuyển sinh 2027 V-SAT Ngân hàng TP.HCM Tài chính Marketing Cần Thơ giữ xét điểm V-SAT
5. Thông tư 95/2026/TT-BGDĐT Phụ lục V mã phương thức tuyển sinh "một bài thi" đánh giá năng lực mỗi phương thức V-SAT V-ACT HSA quy chế tuyển sinh 2027
6. phương án tuyển sinh 2027 xét điểm V-SAT trường đại học giữ V-SAT bỏ V-ACT một kỳ thi đánh giá năng lực TP.HCM Cần Thơ tháng 12/2026
7. phương thức tuyển sinh năm 2027 xét kết quả thi V-SAT Đại học Cần Thơ, Đại học Ngân hàng TP.HCM, Đại học Sài Gòn, Học viện Ngân hàng, Đại học Tài chính Marketing công bố tháng 12/2026
8. "kỳ thi độc lập" là gì Thông tư 06/2026/TT-BGDĐT giải thích từ ngữ "kỳ thi tuyển sinh" V-SAT mã phương thức 401 402 403
9. hạn 31/12/2026 các trường đại học công bố thông tin tuyển sinh 2027 kế hoạch Bộ GD&ĐT phương thức xét tuyển V-SAT

Web, khoá, sách, AI luyện V-SAT:

1. luyện thi V-SAT 2027 online đề thi thử V-SAT khóa học giá học phí môn Toán Lí Hóa
2. khóa luyện thi V-SAT 2027 học phí Cần Thơ trung tâm giá khóa học V-SAT Toán Lý Hóa triệu đồng
3. HOCMAI Tuyensinh247 khóa học luyện thi V-SAT 2027 2K9 môn Toán Lí Hóa học phí phòng luyện đề V-SAT
4. luyện thi V-SAT online 2027 khóa học đề thi thử trên máy tính
5. luyện thi V-SAT AI phân tích lỗi sai gia sư AI 2027
6. thi thử V-SAT miễn phí Toán Lí Hóa web luyện đề
7. HOCMAI khóa luyện thi V-SAT 2027 học phí
8. khóa học V-SAT online thầy cô livestream Zoom luyện thi V-SAT Cần Thơ học phí 2K9
9. Mầm bạn học AI thitrenmaytinh.edu.vn V-SAT đề thi động
10. sách luyện đề V-SAT 2027 kèm tài khoản thi thử online
11. phòng luyện V-SAT Vuihoc Onluyen Mapstudy Moon.vn khóa V-SAT 2027
12. "V-SAT" luyện thi online lớp học thầy cô Cần Thơ Toán Hóa khóa V-SAT 2027 đăng ký học phí nhóm kín
13. luyện thi V-SAT AI cá nhân hoá lỗi sai câu tương tự lộ trình theo đợt thi 2027

Lời kể thí sinh, thi lại, đánh giá:

1. thí sinh thi V-SAT nhiều đợt cải thiện điểm khó khăn làm bài trên máy tính nhận xét đề V-SAT 2026 môn Toán Vật lí Hóa
2. review luyện thi V-SAT kinh nghiệm ôn V-SAT học ở đâu web nào tốt
3. thi V-SAT về kể lại đề thật khó hơn đề minh họa câu đúng sai ghép hợp mất điểm kinh nghiệm thí sinh 2026
4. thí sinh thi V-SAT nhiều lần cải thiện điểm đợt sau ôn thế nào tâm sự 2K8 Cần Thơ
5. thí sinh V-SAT Cần Thơ "đợt" thi lại lần 2 lần 3 nâng điểm em thi môn Toán chia sẻ sau giờ thi 2026
6. thí sinh thi V-SAT nhiều đợt chia sẻ mất điểm phần đúng sai, ghép hợp, trả lời ngắn, thiếu thời gian, thao tác máy tính

Sổ lỗi AI và câu đúng/sai:

1. app sổ tay lỗi sai AI chụp ảnh câu sai phân loại lỗi ôn lại câu tương tự học sinh lớp 12
2. AI mistake notebook app photo wrong answers generates similar practice questions spaced repetition students pricing
3. Dora app học AI Dorabot chấm bài từ ảnh "Sổ lỗi" giá gói đánh giá lớp 12 Toán Lý Hóa
4. phân tích phổ điểm thi tốt nghiệp THPT 2026 phần trắc nghiệm đúng sai tỉ lệ thí sinh đúng cả 4 ý mất điểm nhiều nhất môn Toán Vật lí Hóa học
5. học sinh mất điểm câu đúng sai 3/4 ý được nửa điểm, giáo viên khuyên cách làm trắc nghiệm đúng sai Toán Hóa Lí thi trên máy tính

## Nguồn

1. Tuổi Trẻ, V-SAT 2026 và điểm mới 2027: https://tuoitre.vn/ky-thi-v-sat-2026-thu-hut-hon-344000-luot-thi-nam-2027-co-gi-moi-100261205113549322.htm
2. HOCMAI, V-SAT theo môn, cách chấm và ngân hàng câu hỏi: https://huongnghiep.hocmai.vn/bai-thi-v-sat-2027-8-mon-doc-lap-4-dang-cau-hoi-va-cac-diem-moi-du-kien
3. ĐH Cần Thơ, tổng kết V-SAT 2026: https://m.ctu.edu.vn/tin-tuc-su-kien/ky-thi-v-sat-2026-tai-dai-hoc-can-tho-07-dot-thi-tren-95-000-thi-sinh-dang-ky-hon-230-000-luot-mon-thi-cung-nhieu-dau-an.html
4. ĐH Cần Thơ, lịch và lệ phí V-SAT 2027: https://vsat.ctu.edu.vn/blogs/lich-to-chuc-ky-thi-v-sat-nam-2027
5. Mực Tím, số liệu V-SAT 2025 và lệ phí 2026: https://muctim.tuoitre.vn/lich-to-chuc-ky-thi-v-sat-nam-2026-tai-dai-hoc-can-tho-101251219122117281.htm
6. SCA Edu, cơ cấu đề V-SAT và cách luyện: https://hsca.edu.vn/tin-tuc/cap-nhat-bo-de-thi-v-sat-danh-gia-dau-vao-dai-hoc-tren-may-tinh
7. Học viện Ngân hàng, hỏi đáp V-SAT 2026: https://hvnh.edu.vn/bavts/vi/ky-thi-v-sat/faq-giai-dap-thac-mac-danh-cho-thi-sinh-dang-ky-thi-vsat-2026-tai-hoc-vien-ngan-hang-271.html
8. Công dân và Khuyến học, V-SAT 2027 ở ĐH Trà Vinh: https://congdankhuyenhoc.vn/dai-hoc-tra-vinh-to-chuc-7-dot-thi-v-sat-nam-2027-179261216101317955.htm
9. LSVN, công văn của Bộ GD&ĐT về V-SAT, 15/11/2024: https://lsvn.vn/bo-gd-dt-khong-co-chu-truong-xay-dung-bai-thi-v-sat-de-tuyen-sinh-dai-hoc-a149974.html
10. ĐH Cần Thơ, bảng quy đổi điểm V-SAT 2026: https://tuyensinh.ctu.edu.vn/images/upload/TT_TS/2026/Thong-bao-Bang-quy-doi-diem-V-SAT-nam-2026_chinh-thuc.signed.signed.signed.pdf
11. Tạp chí Giáo dục 2025, so điểm Toán V-SAT và thi THPT: https://tcgd.tapchigiaoduc.edu.vn/index.php/tapchi/article/download/3623/1150/2259
12. Thông tư 95/2026/TT-BGDĐT, bản gốc: https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/11/95-bgddt.signed.pdf
13. Thông tư 06/2026/TT-BGDĐT, định nghĩa các loại kỳ thi: https://xdcs.cdnchinhphu.vn/446259493575335936/2026/2/26/06-2026-tt-bgddt-c5e49-1-1772092289484744028495.pdf
14. HOCMAI, các trường siết phương thức 2027: https://huongnghiep.hocmai.vn/tuyen-sinh-dai-hoc-nam-2027-nhieu-truong-siet-chung-chi-quoc-te-bo-ky-thi-rieng
15. Đại biểu Nhân dân, phương án 2027 của ĐH Luật TP.HCM: https://daibieunhandan.vn/truong-dai-hoc-dau-tien-cong-bo-phuong-an-tuyen-sinh-chinh-thuc-nam-2027-10444713.html
16. Vietnam.vn, phương án 2027 của ĐH Y Dược Cần Thơ, 23/12/2026: https://www.vietnam.vn/truong-dai-hoc-y-duoc-can-tho-du-kien-tuyen-sinh-14-nganh-voi-5-phuong-thuc-xet-tuyen-nam-2027
17. Đời sống và Pháp luật, HUTECH và UEF bỏ V-SAT: https://doisongphapluat.com.vn/tuyen-sinh-dai-hoc-2027-nhieu-truong-bo-xet-diem-v-sat-dieu-chinh-nguong-diem-va-to-hop-a739757.html
18. Giáo dục Việt Nam, hạn công bố thông tin tuyển sinh 2027: https://giaoduc.net.vn/truong-dh-phai-cong-bo-thong-tin-tuyen-sinh-nam-2027-truoc-ngay-31122026-post263617.gd
19. 2k9.info, danh sách 25 trường, khoa nhận V-SAT, 7/11/2026: https://2k9.info/danh-sach-truong-xet-diem-thi-danh-gia-dau-vao-v-sat-nam-2027-a33962.html
20. Công Luận, ĐH Sư phạm Thái Nguyên bỏ V-SAT: https://congluan.vn/truong-su-pham-dau-tien-chot-phuong-an-tuyen-sinh-nam-2027-loai-v-sat-khoi-cuoc-choi-post370969.html
21. VnExpress, học sinh nói về cách chấm câu đúng/sai: https://vnexpress.net/thi-sinh-tam-tu-vi-cach-tinh-diem-trac-nghiem-moi-4813196.html
22. losan.ai, các kiểu mất điểm ở câu đúng/sai: https://losan.ai/blog/cau-dung-sai-trong-de-thi-tot-nghiep-thpt-tinh-diem-the-nao-vi-sao-dung-3-y-chi-duoc-nua-diem-2k9-thi-2027
23. SVVN Tiền Phong, V-ACT 2026 và lịch 2027: https://svvn.tienphong.vn/ky-thi-danh-gia-nang-luc-dhqg-tp-hcm-nam-2027-co-gi-moi-post1898171.tpo
24. HOCMAI, có nên thi đánh giá năng lực nhiều lần: https://huongnghiep.hocmai.vn/thi-sinh-dat-diem-cao-dgnl-van-thi-lai-dot-sau-co-nen-tham-gia-thi-nhieu-lan
25. luyenthivsat.com, gói môn học: https://luyenthivsat.com/packages
26. Thi Trên Máy Tính, bảng giá: https://thitrenmaytinh.edu.vn/bang-gia
27. Thi Trên Máy Tính, đề luyện thêm do AI tạo: https://thitrenmaytinh.edu.vn/de-luyen-them
28. Thi Trên Máy Tính, AI giải thích câu sai: https://thitrenmaytinh.edu.vn/mam
29. Thi Trên Máy Tính, theo dõi tiến độ: https://thitrenmaytinh.edu.vn/tinh-nang/tien-do
30. Thi Trên Máy Tính, cơ hội vào đại học: https://thitrenmaytinh.edu.vn/co-hoi-dai-hoc
31. v-sat.edu.vn: https://www.v-sat.edu.vn
32. cpen.vn, tài liệu V-SAT: https://cpen.vn/tailieudethidanhgiadauvaodaihocvsat/
33. Thiên Tuệ, V-SAT ở Cần Thơ: https://thientueedu.com/lich-thi-v-sat-2027-le-phi-thi-moi-nhat-ctu-dh-can-tho/
34. luyendevsat.vn: https://luyendevsat.vn/
35. Google Play, app của luyendevsat.vn: https://play.google.com/store/apps/details?id=vn.luyendevsat.app
36. hocaz.vn, luyện V-SAT: https://hocaz.vn/luyen-thi-vsat
37. hocthongminh.com, khoá V-SAT: https://hocthongminh.com/luyen-thi-vsat
38. VietJack, đề V-SAT: https://khoahoc.vietjack.com/trac-nghiem/danh-gia-nang-luc/mon-v-sat
39. Trung tâm Thành Công, khoá V-SAT: https://thanhcongedu.vn/
40. Trung tâm Thành Công, đề thi thử: https://thanhcongedu.vn/thi-thu
41. Tuyensinh247, thi thử V-SAT và cấu trúc đề: https://on.tuyensinh247.com/thi-thu/ky-thi-dgnl-vsat.html
42. lop12.com, thi thử V-SAT: https://lop12.com/lms/v-sat
43. SCA Edu, khoá V-SAT 2027: https://hsca.edu.vn/tin-tuc/khoa-luyen-thi-v-sat-danh-gia-dau-vao-dai-hoc-tren-may-tinh-nam-2027
44. toanlyhoa.vn, khoá V-SAT: https://toanlyhoa.vn/khoa-hoc-dgnl-vsat/
45. Thi Trên Máy Tính, lượt thi các đề Toán: https://thitrenmaytinh.edu.vn/de-thi-vsat/toan
46. Thi Trên Máy Tính, lượt thi các đề Tiếng Anh: https://thitrenmaytinh.edu.vn/de-thi-vsat/tieng-anh
47. Dora, bảng giá: https://dorabot.io/dora/bang-gia
48. mathstudy.vn: https://mathstudy.vn/
49. losan.ai, bảng giá: https://losan.ai/pricing
50. lumist.ai: https://www.lumist.ai/vi
51. VIA, nhóm AI rủi ro cao theo QĐ 33/2026/QĐ-TTg: https://via.org.vn/Tu-15-8-2026-nhung-he-thong-AI-nao-bi-xep-vao-nhom-rui-ro-cao
