# MVP giáo dục có AI

Cập nhật 23/12/2026. Viết tiếp [PAIN_POINTS.md](PAIN_POINTS.md), gộp ba việc: đọc kết quả sleepytoken, quét các ngành khác, rồi đào sâu mảng giáo dục có AI. **Chưa phỏng vấn ai.** Điểm số và giá thử là nhận định, chưa kiểm chứng với khách. "Chưa thấy đối thủ" nghĩa là chưa thấy qua vài lượt tìm kiếm, không phải chắc chắn không có. Dấu \* là chỉ đọc tóm tắt kết quả tìm kiếm, chưa mở được trang gốc.

## Kết luận

- **Nên theo trước: "Thực tập thật" (14/20).** Nhật ký thực tập cho trường nghề: doanh nghiệp xác nhận qua link, AI soạn câu hỏi để giảng viên hỏi miệng. Chưa thấy sản phẩm bán sẵn nào làm việc này. Từ 10/11/2026, quy định mới yêu cầu doanh nghiệp phối hợp đánh giá người học qua nhật ký điện tử hoặc nền tảng số dùng chung [1].
- **Trong mảng dạy học, ôn tập: "Trả bài bằng giọng nói" (13/20).** Web cho giáo viên dạy thêm Toán, Văn lớp 8-9. AI đặt câu hỏi từ bài vừa dạy, học sinh nói câu trả lời, giáo viên biết em nào hiểu thật. Chỗ hở hẹp, vì VieQuizz đã có gần hết các phần khác.
- **Hai tuần tới:** gọi trường nghề trước 9/1/2027, song song hỏi 5 giáo viên dạy thêm. Chưa code cái nào cho tới khi qua phần "Cách thử".
- **Nên tránh:** app giải bài, app ôn đủ môn, ngân hàng đề, app quản lý lớp học thêm. Các mảng này đã đông.
- **Lõi dùng chung cho hai MVP:** người học đưa bằng chứng, AI hỏi ngược, con người xác nhận, hệ thống lưu lịch sử. Làm một cái thì dùng lại được cho cái kia.

## Pain point mảng giáo dục

| Mảng | Đau ở đâu | Bằng chứng | Còn chỗ không |
|---|---|---|---|
| Giảng dạy | Bài nộp đẹp nhưng không biết em nào hiểu thật | Hơn 26.000 học sinh Trung Quốc: dùng AI thì điểm bài tập tăng 18%, điểm thi vào THPT giảm 24% [2]. Một giáo viên Văn kể mình "ngày càng dè dặt khi giao bài văn về nhà" [3] | Còn một chỗ: bắt học sinh nói ra cách nghĩ |
| Ôn tập | App giải hộ nên học sinh chép, có khi giải sai hoặc dùng cách chưa học | Cùng nghiên cứu: 81% nhóm dùng AI chép thẳng đáp án; 19% dùng như gia sư thì điểm thi giữ ổn định [2]. Đánh giá QANDA, VietJack trên App Store có người than giải sai hoặc lệch lớp | Chật |
| Quản lý | App giao bài hay lỗi nộp, lệch điểm, không báo bài mới | Đánh giá App Store, số liệu ngay dưới | Khó chen: trường mới là người mua |
| Phụ huynh | Trả khoảng 1 triệu/tháng mỗi môn mà ít biết con tiến bộ ra sao | Lớp trên 30 em thu 120-150 nghìn/buổi [4] | Hẹp: Dora, VieQuizz đã có báo cáo phụ huynh |

Số liệu thêm:

- **Học bạ và điểm thi:** năm 2026 điểm học bạ cao hơn điểm thi tốt nghiệp ở cả 12 môn, từ 0,83 đến 3,04 điểm [5]. Khoảng cách này có từ trước, không chỉ do AI.
- **Học sinh yếu:** trường lo các em sa sút khi siết dạy thêm [6].
- **Chấm văn:** AI giúp một cô giáo giảm từ khoảng 20 xuống khoảng 3 phút mỗi bài [7]. Phần chấm đã có nhiều công cụ.
- **App bị ghét:** số đánh giá 1 sao trong các đánh giá gần nhất trên App Store Việt Nam (23/12/2026) là Azota Student 192/200, K12Online 187/200, vnEdu LMS 92/100, OLM 156/200, Onluyen 117/150, QANDA 98/150, VUIHOC 81/200, Gauth 24/250. Người đang bực hay viết đánh giá hơn nên tỷ lệ này có thể cao hơn thực tế.

### Chỗ đã đông

| Loại | Ai đang giữ |
|---|---|
| Giải bài | Lượt đánh giá trên App Store Việt Nam: Gauth 147.803, AI Hay 127.402, Dicamon 86.568, QANDA 53.034. AI Hay đã gọi hơn 26 triệu USD [8] |
| Soạn đề, chấm bài, phân tích lỗi cả lớp | VieQuizz từ miễn phí tới 1,9 triệu/tháng, đã có bảng học sinh cần chú ý và báo cáo phụ huynh do giáo viên duyệt [9]; Azota [10]; AI Ngữ Văn 199 nghìn/3 tháng, 699 nghìn/năm [11] |
| Luyện nói với AI | THAYTRO.VN có giám khảo AI hỏi bằng giọng nói, nhưng cho thi nói IELTS, TOEIC, VSTEP [12] |
| Chụp vở, sổ lỗi sai | Dora từ miễn phí tới 999 nghìn/30 ngày [13]; THAYTRO.VN 79 nghìn/tháng [14]; VieQuizz có sổ câu sai và nhắc ôn [9] |
| Quản lý lớp học thêm | Khoảng 20 app trên App Store. Klassi, StuMana, Sổ Gia Sư, CenStu có gói miễn phí [15][16][17][18] |
| Ngân hàng đề | mathstudy.vn có 155 đề, 3.350 câu nhưng đa số đề chỉ 0-11 lượt làm [19]. Thêm đề không phải điểm nghẽn |

## Các mix có AI

Bốn số là Đau / Chịu trả tiền / Tiếp cận / Ít đối thủ, thang 1-5 như PAIN_POINTS.md.

| # | Ý tưởng | AI làm gì | Ai trả | Điểm | Tổng | Vướng ở đâu |
|---|---|---|---|---|---|---|
| 1 | Thực tập thật (xác nhận hai bên + luật mới + hỏi ngược) | Soạn câu hỏi từ nhật ký thực tập | Trường nghề | 4/3/3/4 | **14** | Trường mua chậm, có thể thích mua trọn gói |
| 2 | Trả bài bằng giọng nói (hỏi miệng + dạy thêm + Zalo) | Soạn câu hỏi, hỏi vặn, tóm tắt cả lớp | Giáo viên, trung tâm | 4/3/4/2 | **13** | VieQuizz đã có nửa sau; học sinh ngại nói |
| 3 | Luyện Văn vào 10 (bài viết tay + barem + viết lại) | Gạch lỗi, giáo viên duyệt | Giáo viên, phụ huynh | 4/3/4/2 | **13** | AI Ngữ Văn, VieQuizz, Azota đã có |
| 4 | Ôn thi hành nghề bác sĩ (ca bệnh + hỏi ngược) | Đóng vai giám khảo | Bác sĩ trẻ | 4/4/2/2 | **12** | Kỳ đầu tháng 3/2027 [20], Pivie đã bán khoá [21]; cần chuyên gia y |
| 5 | Sổ lỗi sai tự nhắc ôn | Gom câu sai, cho làm lại sau vài ngày | Phụ huynh | 3/3/3/2 | **11** | VieQuizz, Dora, THAYTRO.VN đã có; chỉ nên là tính năng |
| 6 | Hộp gom bài tập từ ảnh chụp Zalo, Azota | Đọc ảnh, nhắc hạn nộp | Gần như không ai | 4/1/3/3 | **11** | Chỉ hợp làm mồi miễn phí |
| 7 | Môn văn hoá cho học sinh trường nghề | Đổi ví dụ theo nghề | Trường nghề | 3/2/2/4 | **11** | Nội dung nặng, bán chậm |
| 8 | Bộ tiết dạy AI cho trường phổ thông | Soạn học liệu | Trường | 3/3/2/3 | **11** | Trường mua chậm |

"Trả bài bằng giọng nói" lúc đầu được 14 điểm. Sau khi xem kỹ VieQuizz, điểm "ít đối thủ" hạ từ 3 xuống 2. Chênh nhau 1 điểm không nói lên nhiều. Lý do chính để theo "Thực tập thật" trước là có quy định mới và hạn 9/1/2027, còn "Trả bài" phải cạnh tranh với VieQuizz đang có gói miễn phí.

## Thực tập thật (14/20)

- **Pain:** trường khó biết sinh viên có đi thực tập thật không. Có trang rao dịch vụ xin dấu xác nhận thực tập [22], có trang nhắm cả sinh viên không muốn đi thực tập [23]. Báo chí đã nêu chuyện mua báo cáo thực tập từ 2015 [24].
- **Vì sao lúc này:** Thông tư 79/2026 có hiệu lực từ 10/11/2026 [1].
  - Điều 17: điểm thực tập tốt nghiệp căn cứ vào mức hoàn thành nhiệm vụ, sản phẩm hoặc nhật ký, nhận xét của doanh nghiệp và báo cáo của người học.
  - Điều 41: doanh nghiệp phối hợp nhận xét, đánh giá người học qua "hệ thống nhật ký điện tử hoặc các nền tảng số dùng chung".
  - Điều 43: dữ liệu đào tạo gồm cả nhật ký và tiến độ thực tập tại doanh nghiệp. Hồ sơ chủ yếu phải là dữ liệu số; trường thiếu hạ tầng được dùng giấy kèm lộ trình.
  - Điều 45: trường được tự chọn phần mềm. Phần mềm phải lưu lịch sử chỉnh sửa và kết nối được với cơ sở dữ liệu ngành.
  - Trường có 60 ngày để sửa quy chế, tức khoảng **9/1/2027**. Đây là lúc dễ mở lời nhất.
- **Giải pháp:**
  1. Sinh viên gửi ảnh và vài dòng mỗi tuần.
  2. Người hướng dẫn ở doanh nghiệp bấm link xác nhận, không cần tài khoản.
  3. AI soạn 5 câu hỏi từ chính nhật ký đó để giảng viên hỏi miệng.
  4. Trường xuất hồ sơ PDF/Excel có lịch sử chỉnh sửa.
- **Chưa làm ở bản đầu:** app di động, chấm điểm tự động, tìm chỗ thực tập.
- **Quy mô:** 538 trường, 911.021 người học [25]. Nên bắt đầu từ 325 trường tư, vì đoán là họ quyết nhanh hơn.
- **Đối thủ:** chưa thấy sản phẩm bán sẵn nào chỉ làm thực tập, cũng chưa thấy ai để AI soạn câu hỏi từ nhật ký. Trường lớn như UEH tự làm hệ thống riêng\* [26]. Golden Bee (Cần Thơ) nhận viết phần mềm riêng cho trường [27]; tóm tắt tìm kiếm có nhắc phân hệ nhật ký thực tập\*, nhưng trang mở ngày 23/12 không thấy phần này.
- **Có thể chết vì:**
  - Link cũng giả được như con dấu. Trường phải duyệt trước người xác nhận, và hệ thống cảnh báo khi một số điện thoại xác nhận cho quá nhiều sinh viên.
  - Điều 45 đòi phần mềm quản lý đồng bộ mọi nhóm hồ sơ, nên trường có thể thích mua trọn gói hơn mua riêng phần thực tập. Hãng phần mềm đào tạo sẵn có cũng có thể tự thêm.
  - Thị trường nhỏ. Nếu mỗi trường trả 20 triệu/năm (số giả định), cả 538 trường mới được khoảng 10,8 tỷ/năm.

## Trả bài bằng giọng nói (13/20)

- **Pain:** giáo viên nhận bài đúng nhưng không biết em nào tự làm, em nào chép.
- **Giải pháp:**
  1. Giáo viên chụp trang bài vừa dạy. AI soạn 3 câu hỏi, giáo viên sửa rồi gửi link vào nhóm Zalo.
  2. Học sinh mở link và nói khoảng 3 phút. AI hỏi vặn thêm một câu từ chính câu trả lời đó để hạn chế đọc vở.
  3. Giáo viên nhận một trang: em nào cần kèm, lỗi nào cả lớp hay mắc, kèm lời trích nguyên văn.
  4. Giáo viên duyệt, rồi chép một dòng nhận xét gửi phụ huynh.
- **Góc khác biệt:** VieQuizz phân tích bài viết và trắc nghiệm. Ở đây học sinh phải nói ra cách nghĩ, và AI hỏi vặn từ chính câu trả lời đó. AI chỉ hỏi, không giải hộ.
- **Chưa làm ở bản đầu:** app di động, điểm danh, học phí, ngân hàng đề, sổ điểm, chấm điểm chính thức. Đừng làm lại phần VieQuizz đã có.
- **Môn đầu tiên:** Toán và Văn lớp 9. Phương án thi lớp 10 năm tới chưa chốt [28], nhưng dù thi 2 hay 3 môn thì vẫn có hai môn này.
- **Ai trả:** giáo viên hoặc trung tâm dạy thêm. Tháng 3/2025, Hà Nội có hơn 15.000 cơ sở, TP.HCM hơn 10.000 [29].
- **Giá thử:** 199 nghìn/tháng mỗi giáo viên, khoảng 0,7% tiền thu của lớp 30 em (30 em x 8 buổi x 120 nghìn = 28,8 triệu/tháng). 100 giáo viên trả tiền mới được khoảng 20 triệu/tháng, nên muốn lớn phải bán cho trung tâm.
- **Chi phí AI ước tính:** khoảng 170 đồng/lượt, tức 40 nghìn/tháng cho lớp 30 em, mỗi em 8 lượt. Cách tính: 3 phút ghi âm theo giá 0,10 USD/giờ của Soniox [30], cộng 6.000 token vào và 1.500 token ra (số giả định) theo giá Claude Haiku 5.5 [31], đổi 26.280 đồng/USD. Chưa gồm máy chủ và phí gửi tin.
- **Đối thủ trong nước:** gần nhất là VieQuizz. Họ đã có soạn bài từ ảnh, giao bài bằng link, gọi tên lỗi cả lớp, trích nguyên văn bài làm và báo cáo phụ huynh [9]. Trên trang của họ chưa thấy phần học sinh trả lời bằng giọng nói. Hỏi miệng bằng AI thì mới thấy OralAI, một dự án mã nguồn mở cho đại học [32].
- **Đối thủ nước ngoài:** Snorkl (hơn 65 ngôn ngữ, chưa rõ có tiếng Việt không) [33], SayVeritas (từ 15 USD cho 250 lượt) [34], Coraltalk (có tiếng Việt\*, nhắm đại học) [35].
- **Ràng buộc luật:**
  - AI chỉ gợi ý, giáo viên quyết. Từ 15/8/2026, AI chấm điểm làm căn cứ chính thức bị xếp vào nhóm rủi ro cao [36].
  - Thu giọng nói trẻ em phải có cha mẹ đồng ý [37]. Nên xoá ghi âm ngay sau khi chuyển thành chữ, và hỏi luật sư trước khi mở rộng.
  - Luật dạy thêm còn đổi: dự thảo của TP.HCM buộc cơ sở công khai môn học, người dạy và mức thu [38]. Chỉ bán cho cơ sở đã đăng ký.
- **Có thể chết vì:** VieQuizz thêm câu hỏi trả lời bằng giọng nói; học sinh ngại nói hoặc nhà ồn; giáo viên khen hay nhưng không trả tiền. Khi NYU Stern thử hỏi miệng bằng AI, 63-83% sinh viên thấy căng hơn thi viết [39], nên cho nói lại và không tính điểm.

## Cách thử, không cần code

**Thực tập thật**

1. Gọi 10 trường nghề tư, gặp phòng đào tạo hoặc trưởng khoa. Muốn tận dụng hạn sửa quy chế thì gọi trước 9/1/2027.
2. Hỏi: "Đợt thực tập vừa rồi, thầy cô kiểm tra xác nhận của doanh nghiệp thế nào? Có ca nào giả không?" Hỏi thêm: "Nhật ký thực tập đang lưu ở đâu, phần mềm đào tạo hiện tại có phần này không?"
3. Chạy thử một lớp bằng Google Form và Zalo.
4. **Đi tiếp** nếu ít nhất 3 trong 5 người đầu tiên kể được vụ cụ thể và 1 trường cho thử một lớp. **Bỏ** nếu gọi đủ 10 trường mà không ai cho thử.

**Trả bài bằng giọng nói**

1. Hỏi 5 giáo viên dạy thêm: "Lần gần nhất có em nộp bài đúng mà hỏi lại không giải thích được là khi nào?" Hỏi thêm: "Đang dùng VieQuizz, Azota hay Dora không, còn thiếu gì?" Đi tiếp nếu ít nhất 3 người kể được vụ cụ thể.
2. Làm tay 3 buổi với khoảng 10 em, có phụ huynh đồng ý. Các em trả lời bằng tin nhắn thoại Zalo, mình dùng công cụ AI có sẵn để viết trang tóm tắt cho giáo viên.
3. Mời giáo viên trả 199 nghìn cho tháng sau.
4. **Code** khi ít nhất 7/10 em còn trả lời ở buổi thứ ba và có ít nhất một người chuyển tiền. **Bỏ** nếu họ chỉ khen hay, hoặc thấy công cụ đang dùng đã đủ.

## Ý tưởng cũ, sau khi đọc kết quả sleepytoken

Điểm trong PAIN_POINTS.md được chấm trước khi có kết quả này và chưa sửa lại.

| Ý tưởng | Điểm | Tìm được gì | Nên làm gì |
|---|---|---|---|
| Chốt phát sinh thầu nhà | 17 | Chưa thấy công cụ Việt nào cho chủ nhà bấm duyệt ([báo cáo](research/2026-12-23/evidence-gap-tool-market-scan-contractor/REPORT.md)). Nhưng trong [10 vụ nhà ở Việt Nam](research/2026-12-23/construction-and-car-repair-complaint-ev/REPORT.md), không vụ nào được ghi nhận là cãi nhau về việc ai đã duyệt | Giữ, hỏi 5 thầu trước. 17 điểm có thể đang cao quá |
| Báo cáo kiểm tra xe cho gara | 16 | [SGARA](research/2026-12-23/vietnam-car-garage-software-photo-video/REPORT.md) đã quảng cáo báo giá kèm ảnh và duyệt qua Zalo, từ 4,8 triệu/năm. WEVIKO làm gần giống, đang thử nghiệm miễn phí | Xem demo hai bên rồi mới quyết |
| Nhật ký trẻ đặc biệt | 15 | Đã có [Luca, S-Edu và NEX Special](research/2026-12-23/special-needs-intervention-center-softwa/REPORT.md) | Hạ xuống, điểm "ít đối thủ" 4/5 không còn đúng |
| Biên bản bàn giao khi cho thuê thiết bị (mới) | 15 | Đứng đầu nhóm [ngành lân cận](research/2026-12-23/evidence-gap-opportunities-in-adjacent-i/PAIN_POINTS_ADJACENT.md), nhưng chưa đọc được toàn văn bản án làm nguồn chính | Để dành |

"67 lời than" trong báo cáo thầu và sửa chữa đều tính bằng USD, chủ yếu từ trang đánh giá Mỹ. Chúng không chứng minh được nhu cầu ở Việt Nam.

## Các ngành khác đã quét

| Ý tưởng | Điểm | Vướng ở đâu |
|---|---|---|
| Soi hợp đồng du học nghề Đức [40] | 14 | Khách dùng một lần, vướng tư vấn pháp lý |
| Rà soát sạc xe điện chung cư, hạn 15/6/2027 [41] | 13 | Cần chuyên gia phòng cháy và điện |
| Minh bạch học phí trả trước | 12 | Đau nhất, thấy ở AMES English [42] và California Fitness [43]. Nhưng phần mềm chỉ cho thấy số dư, không cứu được tiền; trung tâm yếu sẽ không tham gia |

Các ngành dưới đây chỉ đọc tóm tắt kết quả tìm kiếm, nên cần tìm lại nếu muốn làm:

| Ngành | Kết luận |
|---|---|
| Hộ kinh doanh, thuế | Rất đau, nhưng MISA, KiotViet, Sapo đã chiếm |
| Phòng trọ, homestay, spa/gym, mầm non | Đông phần mềm |
| Quỹ lớp | Loại: ban phụ huynh bị cấm thu, giữ tiền từ 15/11/2026 |
| Nông sản, hợp đồng lao động điện tử | Nhà nước đã làm nền tảng |
| Bán online, bất động sản | Luật mới, khó chen vào |
| Nha khoa | Giá mập mờ; chưa rõ ai trả tiền |
| Vận tải, ESG | Đau nhưng khó bán |
| Cưới hỏi, thú cưng, freelancer, người già, từ thiện | Bằng chứng còn mỏng |

## Chưa kiểm

- Giáo viên hay trường có chịu trả tiền không. Đây là rủi ro lớn nhất.
- Độ chính xác khi nhận giọng trẻ em và giọng vùng miền.
- Micro có chạy khi mở link web trong Zalo không. Zalo Mini App thì có hỗ trợ micro [44].
- Nghiên cứu 26.000 học sinh mới đọc qua báo Tuổi Trẻ, chưa đọc bài gốc.
- VieQuizz, Dora, THAYTRO.VN, Golden Bee mới đọc trang giới thiệu, chưa dùng thử.
- Các trường nghề đang dùng phần mềm đào tạo nào.

## Nguồn

1. Thông tư 79/2026/TT-BGDĐT, các Điều 17, 41, 43, 45: https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/9/79-bgddt.signed.pdf
2. Tuổi Trẻ, nghiên cứu hơn 26.000 học sinh Trung Quốc dùng AI: https://tuoitre.vn/hoc-sinh-dung-ai-lay-diem-cao-tren-lop-diem-thi-that-lai-lao-doc-100260714114737593.htm
3. Giáo dục Việt Nam, giáo viên Văn nói về AI: https://giaoduc.net.vn/la-giao-vien-toi-thay-ai-van-chua-the-giup-giao-vien-ngu-van-giam-tai-cong-viec-post263292.gd
4. Dân trí, học phí học thêm ở trung tâm: https://dantri.com.vn/giao-duc/siet-hoc-them-trong-truong-phu-huynh-cho-con-hoc-trung-tam-dat-gap-5-lan-20260316155044130.htm
5. VnExpress, học bạ cao hơn điểm thi 2026: https://vnexpress.net/diem-hoc-ba-cua-thi-sinh-cao-hon-toi-3-diem-so-voi-thi-tot-nghiep-5094164.html
6. VnExpress, trường lo học sinh sa sút khi siết dạy thêm: https://vnexpress.net/truong-lo-hoc-sinh-sa-sut-khi-bi-siet-day-them-5049373.html
7. Thanh Niên, dùng AI chấm chữa Ngữ văn: https://thanhnien.vn/ung-dung-ai-de-day-hoc-cham-chua-mon-ngu-van-cach-gi-nuoi-duong-cam-xuc-185261209131335116.htm
8. VnExpress, AI Hay gọi vốn: https://vnexpress.net/startup-viet-ai-hay-goi-von-tong-cong-hon-26-trieu-usd-5152920.html
9. VieQuizz, tính năng và giá: https://viequizz.com/
10. Azota: https://azota.vn/
11. AI Ngữ Văn, bảng giá: https://www.ainguvan.vn/pricing
12. THAYTRO.VN, danh sách tính năng: https://thaytro.vn/tinh-nang
13. Dora, bảng giá: https://dorabot.io/dora/bang-gia
14. THAYTRO.VN: https://thaytro.vn/
15. Klassi: https://klassi.vn
16. StuMana: https://stumana.com
17. Sổ Gia Sư: https://sogiasu.com
18. CenStu: https://censtu.com
19. mathstudy.vn: https://mathstudy.vn/
20. VietNamNet, lịch kiểm tra năng lực hành nghề bác sĩ 2027: https://vietnamnet.vn/chot-lich-ky-kiem-tra-danh-gia-nang-luc-hanh-nghe-bac-si-dau-tien-o-viet-nam-2551882.html
21. Pivie, ôn thi hành nghề Y đa khoa: https://pivie.com.vn/hanh-trinh-on-tap-toan-dien-ky-thi-danh-gia-nang-luc-hanh-nghe-kcb-ydk-2027.htm
22. Trang rao dịch vụ xin dấu thực tập (bằng chứng gian lận): https://dichvuxindau.com/
23. Trang rao dịch vụ xin dấu thực tập (bằng chứng gian lận): https://hotrovietbaocao.com/dich-vu-xin-dau-xac-nhan-thuc-tap/
24. Tuổi Trẻ 2015, mua báo cáo thực tập: https://tuoitre.vn/mua-bao-cao-thuc-tap-765273.htm
25. Đại biểu Nhân dân, số trường và người học nghề: https://daibieunhandan.vn/giao-duc-nghe-nghiep-giam-hon-38-truong-cong-lap-10446349.html
26. UEH, hệ thống quản lý thực tập của trường \*: https://internship.ueh.edu.vn/landing-page
27. Golden Bee, phần mềm quản lý giáo dục theo yêu cầu: https://goldenbeeltd.vn/phan-mem-quan-ly-giao-duc-toan-dien-quan-ly-truong-cao-dang-dai-hoc/
28. Đại Đoàn Kết, chờ chốt môn thi vào lớp 10: https://daidoanket.vn/phu-huynh-hoc-sinh-cho-doi-chot-mon-thi-vao-lop-10.html
29. Tuổi Trẻ, số cơ sở dạy thêm ở Hà Nội và TP.HCM: https://tuoitre.vn/tp-hcm-co-hon-10-000-ha-noi-hon-15-000-co-so-day-them-hoc-them-20250328134119215.htm
30. Soniox, giá nhận giọng nói: https://soniox.com/pricing
31. Claude, bảng giá API: https://platform.claude.com/docs/en/about-claude/pricing
32. OralAI trên GitHub: https://github.com/lqkhanh295/AI-Oral-Assessment-Platform
33. Snorkl, hỗ trợ ngôn ngữ: https://help.snorkl.app/en/articles/12675248-getting-feedback-in-40-languages
34. SayVeritas, bảng giá: https://www.sayveritas.com/pricing
35. Coraltalk trên Capterra \*: https://www.capterra.com/p/10036109/Coraltalk/
36. VIA, nhóm AI rủi ro cao theo QĐ 33/2026/QĐ-TTg: https://via.org.vn/Tu-15-8-2026-nhung-he-thong-AI-nao-bi-xep-vao-nhom-rui-ro-cao
37. DPO.VN, dữ liệu cá nhân của trẻ em theo luật 2025: https://dpo.vn/xu-ly-du-lieu-ca-nhan-cua-tre-em-theo-luat-2025-can-dieu-kien-gi/
38. Giáo dục Việt Nam, dự thảo dạy thêm của TP.HCM: https://giaoduc.net.vn/thanh-pho-ho-chi-minh-de-xuat-cong-khai-thoi-luong-dia-diem-va-muc-thu-day-them-hoc-them-post264582.gd
39. AI Educator Tools, dẫn báo cáo của NYU Stern về thi vấn đáp bằng AI: https://blog.aieducator.tools/posts/ai-resistant-assessment-tools
40. VnExpress, góc khuất du học nghề Đức: https://vnexpress.net/goc-khuat-du-hoc-nghe-duc-5120938.html
41. Văn Hóa, sạc xe điện ở chung cư cũ: https://baovanhoa.vn/chung-cu-cu-khong-co-cho-sac-xe-dien-an-toan-ai-chiu-trach-nhiem-cai-tao-tu-15-12.html
42. VietNamNet, AMES English đóng cửa: https://vietnamnet.vn/en/ames-english-center-closures-leave-parents-worried-over-prepaid-tuition-2582887.html
43. VnExpress, California Fitness đóng cửa: https://e.vnexpress.net/news/life/trend/california-fitness-closures-leave-members-fearing-loss-of-prepaid-fees-5139653.html
44. Zalo Mini App, API camera và micro: https://mini.zalo.me/documents/api/createCameraContext/
