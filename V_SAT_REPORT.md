# V-SAT: chi phí thật và phán quyết chung

Lập đêm 24/12/2026. Claude tính và đo, Codex phân tích riêng rồi kiểm chéo. Bản này còn chờ Codex đọc lại lần cuối.

Sản phẩm được xét: gói tự ôn Toán V-SAT 7 ngày giá 99.000đ. Kho câu hỏi có sẵn đáp án, hệ thống tự chấm, mỗi ngày 3 câu đúng chỗ yếu, cuối tuần làm bài mới và nhận báo cáo. Không còn giáo viên duyệt từng ngày như trong [V_SAT_KHA_THI.md](V_SAT_KHA_THI.md), nên các con số ở đây thay cho phần chi phí của file đó.

Mỗi con số thuộc một trong ba loại. **Đo** là chạy thử thật trong đêm. **Nguồn** là có trang gốc, đánh số ở cuối file. **Giả định** là chưa ai kiểm, cần thay bằng số thật của bạn.

## Trả lời nhanh

| Câu hỏi | Trả lời |
|---|---|
| Có nên làm không? | Nên phỏng vấn, rồi bán thử bằng tay cho 10 người. Chưa nên làm web. Chưa nên coi là thu nhập chính |
| Railway tốn bao nhiêu? | Khoảng 131.000 tới 154.000đ một tháng, dù có 10 hay 1.000 khách. Lúc thử tay: 0đ |
| Gọi API có tốn không? | Có, nhưng rất ít: khoảng 360 tới 590đ một khách với model rẻ |
| Mỗi đơn 99.000đ còn lại bao nhiêu? | Khoảng 68.500đ tiền mặt, nếu tốn 25.000đ để có một khách |
| Bán bao nhiêu thì hoà? | Khoảng 76 đơn để lấy lại tiền mặt. Khoảng 312 đơn nếu tính cả công của bạn 100.000đ một giờ |
| Tiền mất nhiều nhất ở đâu? | Tìm khách và làm kho câu hỏi, không phải máy chủ hay AI |
| Thử rồi dừng thì mất bao nhiêu? | Khoảng 0,7 triệu đồng nếu không ai mua. Khoảng 1,7 triệu và 40 giờ nếu chạy hết lượt thử tới 17/1 |

## Phán quyết

### Claude

**Phỏng vấn rồi bán thử bằng tay: nên làm. Làm web và mở Railway: chưa. Trông vào riêng V-SAT làm thu nhập chính: không.**

- Máy chủ và AI rẻ tới mức không còn là lý do để làm hay dừng.
- Ba câu hỏi chưa có lời giải mới quyết định: có ai trả 99.000đ khi đã có web ôn câu sai miễn phí không, tốn bao nhiêu để có một khách, và kho câu hỏi có sạch lỗi không.
- Điểm khác biệt rất hẹp. Chỉ ra lỗi, ôn câu sai, luyện phần yếu mỗi ngày đều đã có người làm, có nơi còn miễn phí. Chỗ còn lại là gộp cùng một kiểu lỗi qua nhiều bài, rồi dùng câu mới để cho thấy lỗi đó đã hết sau 7 ngày.
- Có sản phẩm chưa chắc có người dùng. Một web miễn phí gần giống ý tưởng này mới có khoảng 90 lượt làm bài công khai trên 89 đề.
- Lý do đáng thử: tám đợt thi một năm nên biết kết quả nhanh, và kho câu đúng/sai dùng lại được cho thi tốt nghiệp với hơn 1,2 triệu thí sinh.
- Nói thẳng: nhiều khả năng sẽ dừng ngay ở lượt thử đầu. Đây là phán đoán của Claude, không phải số đo. Vì vậy việc đầu tiên là phỏng vấn, chưa tốn đồng nào.
- Chỉ làm web khi hai nhóm khách liên tiếp đạt đủ ba điều: từ 5 trên 10 người trả tiền, ít nhất 70% người mua học đủ 5 ngày và giảm lỗi, còn ít nhất 25.000đ mỗi đơn sau mọi chi phí theo đơn.

### Codex

_Chưa có phán quyết chính thức. Đây là nhận định sơ bộ Codex viết lúc 00:39, trước khi đọc báo cáo này, chép nguyên văn:_

> Go cho discovery và paid pilot thủ công, no-go cho đầu tư web lớn ngay. Triển khai tự động hóa nhỏ khi đã có 2 cohort thanh toán và hoàn thành/giảm lỗi, nguồn đề đủ quyền và QA. API/host không phải blocker ở quy mô thử, content quality, phân loại lỗi có bằng chứng, willingness-to-pay, CAC/giờ hỗ trợ và seasonality mới là bottleneck; mức 99k có lãi ở base nếu bán đủ, chưa chứng minh bền vững. Theo hướng Toán THPT dùng chung kỹ năng khi có dữ liệu và đối thủ THPT riêng, không tự động suy rộng 92k lượt V-SAT. Đối chiếu với Claude rồi chốt một kết quả chung hoặc ghi khác biệt.

## Codex đã nói gì, kiểm lại ra sao

| Codex nói | Kiểm lại | Kết quả |
|---|---|---|
| AI tốn 5.000đ một khách | Đo: 359 tới 589đ với Haiku 5.5, 4.400đ với Sonnet 5.6 | Cao khoảng 10 lần so với model rẻ |
| Bước tìm lỗi lặp cần AI | Đo trên 12 học sinh giả lập: đếm mã lỗi thì báo 13 lỗi, đúng 12. AI báo 15, đúng 13 | Không cần AI nếu mỗi ý trong câu hỏi đã gắn sẵn mã lỗi |
| Hạ tầng 4.000đ một khách | Railway thu theo tháng. Có 10 khách thì 13.000 tới 15.000đ mỗi người, có 100 khách thì 1.300 tới 1.500đ | Sai cách tính, đây là chi phí cố định |
| Tìm khách 25.000đ | Không có nguồn. Chỉ hợp lý với kênh miễn phí | Chưa có căn cứ |
| Còn 65.000đ mỗi đơn | Sửa đầu vào thì ra 68.550đ | Gần đúng, nhưng do các sai số bù nhau và quên tiền hoàn |
| Giáo viên chỉ cần nếu muốn kiểm kho câu | Thử soạn 12 câu bằng AI: 1 câu sai đáp án | Bắt buộc có người duyệt một lần trước khi bán |
| Khả năng khác biệt 7/10 | Một đối thủ đã có AI chỉ ra kiểu lỗi trong từng câu Toán. Một web miễn phí đã có ôn câu sai và luyện phần yếu mỗi ngày | Claude chấm 3/10 |
| Ở bản tính lại: mỗi lượt gọi AI trả 350 tới 650 token | Đo: trung bình 1.900 tới 2.800, vì model suy nghĩ trước khi trả lời | Thấp 4 tới 5 lần, tổng tiền vẫn nhỏ |
| Ở bản tính lại: Railway mức giữa 378.000đ một tháng | Đo: app nhỏ và Postgres dùng khoảng 0,2 GB RAM | Cao khoảng 2,5 lần so với nhu cầu lúc đầu |
| 344.203 lượt thi, Toán 92.173, tám đợt | Khớp trang gốc [1] | Đúng |

Các phép cộng, nhân và hoà vốn trong bản phân tích của Codex đều đúng. Chỗ lệch nằm ở số đầu vào.

## Railway

**Giá [2]:** RAM 10 USD một GB một tháng, CPU 20 USD một vCPU một tháng, ổ đĩa 0,15 USD một GB, dữ liệu tải ra 0,05 USD một GB. Gói Hobby tối thiểu 5 USD một tháng và 5 USD đó trừ luôn vào phần dùng. Gói Pro tối thiểu 20 USD. Build và trang tĩnh miễn phí. Tỷ giá dùng ở đây là 26.250đ, giá bán ra của Vietcombank ngày 24/12/2026.

**Đo** bằng một app thử có đủ các bước lấy đề, nộp bài, chấm, lưu và xem báo cáo:

| Thứ đo | Kết quả |
|---|---|
| RAM lúc nghỉ | Next.js 46 MB, Node thuần 63 MB, Postgres 104 MB |
| RAM sau khi chịu tải | Next.js 74 MB, Node thuần 84 MB, Postgres 127 MB |
| CPU lúc nghỉ | 0,0075 vCPU cho cả app lẫn Postgres |
| CPU mỗi lượt làm bài | Khoảng 0,8 ms với Node thuần, khoảng 4 ms với trang Next.js |
| Dữ liệu | Một đề 9 câu nặng 9 KB, mỗi bài lưu tốn 0,6 KB |

**Hoá đơn một tháng:**

| Mức | RAM | CPU | Dùng | Phải trả | Chia cho 10 / 100 / 500 khách |
|---|---|---|---|---|---|
| Như app thử | 0,19 GB | 0,0075 | 2,15 USD | 5 USD, khoảng 131.000đ | 13.100 / 1.300 / 260đ |
| App thật, chừa rộng | 0,5 GB | 0,03 | 5,85 USD | 5,85 USD, khoảng 154.000đ | 15.400 / 1.500 / 310đ |
| Nặng, chạy hai bản app | 1,5 GB | 0,1 | 18,75 USD | 18,75 USD, khoảng 492.000đ | 49.200 / 4.900 / 980đ |

- 5.000 khách một tháng chỉ thêm khoảng 0,0005 vCPU và 3 GB tải ra. Số khách gần như không làm tăng hoá đơn, phần phải trả là RAM nền.
- Gói miễn phí cho 5 USD tiền dùng mỗi tháng, nhưng app và Postgres ngủ sau 5 tới 10 phút không có khách, chỉ chứa 0,5 GB và không gắn được tên miền riêng cho app [3]. Dựng thử thì được, bán hàng thì nên lên Hobby.
- Phải tự bật lịch sao lưu. Railway chỉ bật sẵn cho gói Pro [4].
- Lúc thử tay chưa cần Railway. Google Form, Google Sheets và Zalo là đủ.

## Gọi API

**Có tốn tiền, và tách khỏi gói Claude hay ChatGPT đang dùng.** API tính theo token và nạp tiền trước [5]. Gói Claude Max, Ultra và Team có tặng kèm tiền API hằng tháng, gói Pro thì không [6].

**Đo số token**, đã gồm phần model tự suy nghĩ:

| Lượt gọi | Vào | Ra, Haiku 5.5 mức thấp | Ra, Haiku 5.5 mặc định | Ra, Sonnet 5.6 mức thấp |
|---|---:|---:|---:|---:|
| Chẩn đoán bài 36 ý | 3.294 | 2.565 | 4.559 | 1.269 |
| Giải thích 3 câu một ngày | 1.375 | 1.926 | 3.531 | 1.154 |
| Báo cáo cuối tuần | 1.084 | 2.786 | 3.470 | 1.164 |

**Một gói** gồm 2 lần chẩn đoán, 7 ngày giải thích, 1 báo cáo, cộng 10% gọi lại:

| Model | Giá 1 triệu token vào / ra | Mỗi khách | 1.000 khách |
|---|---|---:|---:|
| Haiku 5.5, mức thấp | 0,10 / 0,50 USD [7] | 359đ | 0,36 triệu |
| Haiku 5.5, mặc định | 0,10 / 0,50 USD [7] | 589đ | 0,59 triệu |
| GPT-6 Luna, giả sử cùng số token | 0,10 / 0,50 USD [8] | 359 tới 589đ | 0,36 tới 0,59 triệu |
| DeepSeek flash giờ cao điểm, giả sử cùng số token | 0,30 / 1,20 USD [9] | 891 tới 1.442đ | 0,9 tới 1,4 triệu |
| Sonnet 5.6, mức thấp | 2 / 10 USD [7] | 4.400đ | 4,4 triệu |
| Opus 5.6, giả sử cùng số token như Sonnet | 4 / 20 USD [7] | 8.801đ | 8,8 triệu |

- Một bài chẩn đoán miễn phí tốn khoảng 42đ. Năm người thử mới có một người mua thì cũng chỉ 210đ.
- Cho hỏi đáp tự do 20 tin thì thêm khoảng 500đ với Haiku, 10.000đ với Sonnet. Đây là giả định 2.000 token vào và 1.500 ra mỗi tin. Phải đặt giới hạn số tin.
- **Cách rẻ nhất:** viết sẵn lời giải thích cho từng ý sai một lần rồi dùng lại cho mọi khách. Khi đó tiền AI theo khách gần bằng 0.
- Giá API và Railway ở đây chưa gồm thuế và phí đổi ngoại tệ của thẻ, vì hai nơi này cộng thuế tuỳ địa chỉ thanh toán [2] [5]. Cộng thêm 15% thì mỗi khách vẫn dưới 700đ với Haiku.
- Các bảng dưới dùng mức 500đ một khách.

**AI chẩn đoán có đúng không.** Thử trên 12 học sinh giả lập. Mỗi bạn mang 0 tới 3 lỗi, sai 80% khi gặp đúng lỗi đó và lỡ tay 8% ở chỗ khác:

| Cách tìm lỗi | Báo ra | Đúng | Bỏ sót |
|---|---:|---:|---:|
| Đếm mã lỗi, báo từ 2 ý sai, 0 token | 13 | 12 | 5 |
| Haiku 5.5, không cho xem mã lỗi | 15 | 13 | 4 |
| Haiku 5.5, có cho xem mã lỗi | 15 | 12 | 5 |

Mẫu này nhỏ, nên cách đếm được chạy thêm trên 20.000 học sinh giả lập để xem nên ra bài đầu tuần thế nào:

| Bài đầu tuần 36 ý | Sai 80% khi gặp lỗi, lỡ tay 8% | Sai 60%, lỡ tay 15% |
|---|---|---|
| Rải 8 kiểu lỗi, mỗi kiểu 2 tới 4 ý, báo từ 2 ý sai | Bắt được 74%, báo đúng 94% | Bắt được 49%, báo đúng 74% |
| Nhắm 3 kiểu lỗi, mỗi kiểu 6 ý, báo từ 3 ý sai | Bắt được 98%, báo đúng 99% | Bắt được 82%, báo đúng 95% |

Vậy bài đầu tuần nên **nhắm 3 kiểu lỗi, mỗi kiểu 6 ý, báo lỗi từ 3 ý sai trở lên**. Học sinh thật khó đoán hơn giả lập, nên lời báo vẫn nên là "có thể em hay sai ở", không phải lời khẳng định.

**AI giải thích có đúng Toán không.** Claude đọc lại từng kết quả của ba cấu hình trong bảng đo token:

- 36 lời giải thích khi đã có sẵn đáp án: không có lỗi Toán. Có 1 mẹo tự kiểm tra vô ích.
- 6 báo cáo cuối tuần: không sai số liệu. Nhưng 3 trong 4 báo cáo của Haiku nói một kiểu lỗi "đã giảm" khi học sinh mới gặp nó 2 lần trong mỗi bài kiểm tra, dù lời nhắc đã dặn trường hợp đó phải nói chưa đủ căn cứ. Hai báo cáo của Sonnet thì ghi rõ là chưa đủ căn cứ.

Vậy model rẻ đủ dùng để giải thích. Câu kết luận "đã giảm" hay "chưa đủ căn cứ" thì nên để hệ thống tính theo luật, AI chỉ diễn đạt lại.

## Kho câu hỏi

- Một bạn chỉ yếu một kiểu lỗi cần tới 21 câu mới của đúng kiểu đó trong 7 ngày. Kho 100 câu rải đều 12 kiểu sẽ cạn sau hai, ba ngày.
- Nên bắt đầu với **3 kiểu lỗi, khoảng 81 câu**: 63 câu luyện và 18 câu cho hai bài kiểm tra. Bản nhỏ nhất là 2 kiểu lỗi, 60 câu.
- Tiền duyệt, giả định 10 phút một câu và 120.000đ một giờ: 60 câu 1,2 triệu, 81 câu 1,6 triệu, 150 câu 3 triệu, 400 câu 8 triệu.
- Mức 120.000đ một giờ đã chừa rộng. HOCMAI và Galaxy tuyển biên tập viên Toán THPT 9 tới 12 triệu một tháng, tính ra khoảng 51.000 tới 68.000đ một giờ [32]. Nếu giáo viên lấy 200.000đ một giờ thì 150 câu tốn thêm khoảng 2,2 triệu.
- Giá thuê soạn thấy được trên một tin tuyển tháng 3/2026: 500.000đ cho bài 12 tới 30 câu THPT, tức 16.700 tới 41.700đ một câu [10]. Việc đó khác V-SAT nên chỉ để tham khảo.
- Trong đêm, AI soạn thử 12 câu, 48 ý. Kiểm lại bằng tính toán thấy 1 ý sai đáp án. Học sinh trả tiền mà gặp đáp án sai thì mất luôn niềm tin, nên phải kiểm từng câu.
- Chỉ dùng câu tự viết hoặc có giấy phép bằng văn bản. Không chép đề của trang khác, không xin học sinh chép đề thi thật.

## Đối thủ và chỗ nên nhắm

| Nơi bán | Giá thấy được | Đã có hoặc đã quảng cáo gì |
|---|---|---|
| luyenthivsat.com [11] | 39.000đ một môn, thấy ngày 23/12 | Kho đề, chấm điểm, xem lại bài |
| Thi Trên Máy Tính [12] | Có đề miễn phí, đề lẻ 15.000đ | AI tên Mầm chỉ ra kiểu lỗi trong từng câu, bản mẫu là lỗi đổi dấu. Báo cáo điểm mạnh điểm yếu. Theo dõi tiến độ miễn phí |
| Học Thông Minh [13] | 499.000đ khoá Toán V-SAT | Tự phân tích câu sai và gợi ý bài giảng tương ứng |
| Mathstudy.vn [33] | Đang miễn phí, sắp có gói trả phí | Thi tốt nghiệp, chưa có V-SAT. Bài đầu vào, mỗi ngày 30 phút ôn câu sai và phần yếu, mỗi tuần một đề. Chấm câu đúng/sai theo thang thật |
| Học liệu STEAM của Losan [34] | Miễn phí | Chấm bài, giải thích từng câu, đưa câu tương tự để làm thêm |

**Phần lớn gói này đã có người làm miễn phí.** Hai thứ chưa thấy trên các trang công khai:

- **Gộp cùng một kiểu lỗi qua nhiều bài.** Mầm gọi tên lỗi của từng câu, Mathstudy gộp theo chuyên đề. Chưa thấy nơi nào nói "trong ba bài gần nhất, em quên loại nghiệm 4 lần".
- **Đo lại đúng kiểu lỗi đó bằng câu mới sau 7 ngày**, khớp với lịch các đợt V-SAT.

Đó là chỗ nên nhắm, nhưng nó hẹp. Thi Trên Máy Tính đã có tên lỗi của từng câu nên muốn thêm phần gộp cũng không khó. Chưa ai trong hai bên mua để dùng bên trong các trang này.

**Bài học từ Mathstudy.** Web này làm kỹ, miễn phí, và nói đúng câu "Câu đã sai một lần, lần sau gặp lại vẫn sai". Đề được đăng từ cuối tháng 9/2026. Tới ngày 24/12, 89 đề Toán 12 và thi thử đang hiện có tổng cộng khoảng 90 lượt làm công khai. Vậy chỗ khó là đưa học sinh tới, không phải làm ra sản phẩm.

## Tìm khách

Chưa tìm được số liệu nào về tiền để có một khách, cho gói dưới 200.000đ bán cho học sinh lớp 12 ở Việt Nam. Bảng dưới là phép chia, không phải dự báo.

| Giá một lượt bấm quảng cáo | 1% người bấm mua | 2% mua | 5% mua |
|---|---:|---:|---:|
| 1.000đ | 100.000đ | 50.000đ | 20.000đ |
| 1.500đ | 150.000đ | 75.000đ | 30.000đ |
| 3.000đ | 300.000đ | 150.000đ | 60.000đ |
| 5.000đ | 500.000đ | 250.000đ | 100.000đ |

- Trang trong nước nêu giá bấm quảng cáo Facebook từ 600 tới 5.000đ, giá mỗi lượt đăng ký hay mua từ 20.000 tới 200.000đ, không riêng ngành giáo dục [14].
- Trước khi trừ tiền tìm khách, mỗi đơn chỉ còn khoảng 93.500đ. Quảng cáo chỉ có lãi khi bấm rẻ và từ 2% người bấm trả tiền.
- **Mùa đầu không nên chạy quảng cáo.**
- [V_SAT_KHA_THI.md](V_SAT_KHA_THI.md) giả định 20 tới 30% số người nghe lời chào sẽ mua. Tỷ lệ đó chỉ hợp lý với người đã làm bài chẩn đoán và đang định thi lại. Để so sánh, trang giới thiệu khoá học của ngành giáo dục có tỷ lệ chuyển đổi giữa bảng là 8,4% theo số liệu năm 2024, chủ yếu là đăng ký hay để lại thông tin chứ không phải trả tiền [15].

**Kế hoạch tới 8/1:**

| Phần | Nội dung |
|---|---|
| Mục tiêu | 10 người đúng đối tượng nghe giá thật, từ 5 người trả tiền |
| Đối tượng | Bạn vừa thi Toán đợt 1 ở Cần Thơ, đã hoặc sẽ đăng ký đợt 2, từng sai lại cùng một kiểu ở câu đúng/sai |
| Lời chào | "Bạn hay mất điểm vì cùng một kiểu sai. Làm 9 câu miễn phí để biết đó là kiểu nào, rồi luyện đúng kiểu đó trong 7 ngày." |
| Mốc so giá | Mỗi lượt thi Toán ở Cần Thơ tốn 170.000đ lệ phí [1]. Gói 99.000đ rẻ hơn một lần thi lại |
| Bằng chứng | Một báo cáo mẫu ẩn danh. Không hứa tăng điểm |
| Kênh | Nhóm ôn thi sau khi xin phép quản trị viên, trả lời câu hỏi trong nhóm, bạn đã làm giới thiệu bạn khác |
| Cần ghi lại | Số người xem, bấm, làm xong bài miễn phí, nghe giá, trả tiền, học đủ 5 ngày, giới thiệu. Ghi cả số giờ bỏ ra |

## Tiền

**Mỗi đơn 99.000đ:**

| Khoản | Số tiền | Loại |
|---|---:|---|
| AI | 500 | Đo, đã làm tròn |
| Cổng thanh toán | 0 | Nguồn: payOS miễn phí 600 giao dịch đầu, sau đó từ 350đ một giao dịch [16] |
| Hoàn tiền 5% | 4.950 | Giả định |
| Tìm khách | 25.000 | Giả định |
| **Còn lại, tiền mặt** | **68.550** | |
| Công hỗ trợ 5 phút | 8.333 | Giả định 100.000đ một giờ |
| **Còn lại sau công hỗ trợ** | **60.217** | |

**Chi cố định:**

| Khoản | Thử tay tới 17/1 | Cả mùa tới tháng 6 |
|---|---:|---:|
| Duyệt câu hỏi | 1.200.000 (60 câu) | 3.000.000 (150 câu) |
| AI soạn nháp và kiểm | 156.000 | 390.000 |
| Railway | 0 | 770.000 (5 tháng) |
| Tên miền .com.vn | 0 | 350.000 |
| Đăng ký hộ kinh doanh | 200.000 | 200.000 |
| Dự phòng 10% | 155.600 | 471.000 |
| **Tổng tiền mặt** | **1.711.600** | **5.181.000** |
| Công của bạn | khoảng 40 giờ | khoảng 135 giờ |

Tên miền tính theo phí nhà nước, trang bán lẻ có nơi để giá 530.000đ năm đầu [30]. Đổi lại có thể bằng 0: từ 1/1/2027, hộ kinh doanh chưa có tên miền quốc gia được miễn phí một tên miền .biz.vn trong 3 năm, công dân từ 18 tới 23 tuổi được miễn phí một tên miền .id.vn [17]. Phí đăng ký hộ kinh doanh do địa phương đặt, chưa thấy mức chính thức nên lấy số cao hơn trong hai số gặp được.

Số giờ công cũng là giả định. 40 giờ gồm 15 giờ làm kho câu và 25 giờ phỏng vấn, mời khách, chạy tay. 135 giờ gồm 37 giờ làm kho câu, 50 giờ dựng web và 48 giờ bán hàng, tức 2 giờ một tuần trong 24 tuần. Chưa kể 5 phút hỗ trợ mỗi khách.

**Chia tiền thử làm hai chặng** để mất ít nhất nếu không ai mua:

| Chặng | Chi gì | Tiền |
|---|---|---:|
| Trước khi mời | Duyệt 18 câu cho hai bài kiểm tra, đăng ký hộ kinh doanh | 667.480 |
| Khi có 3 người trả tiền | Duyệt 42 câu luyện, mất khoảng 7 giờ của giáo viên | 1.044.120 |

Phải hẹn giáo viên từ trước để kịp duyệt trong hai, ba ngày. Không kịp thì hoàn tiền cho khách.

**Hoà vốn cả mùa:**

| Tiền để có một khách | Lấy lại tiền mặt | Tính cả công 100.000đ một giờ |
|---|---:|---:|
| 0đ | 56 đơn | 220 đơn |
| 10.000đ | 63 đơn | 250 đơn |
| 25.000đ | 76 đơn | 312 đơn |
| 50.000đ | 119 đơn | 532 đơn |
| 75.000đ | 280 đơn | 1.834 đơn |

**Kịch bản**, mỗi khách tốn 25.000đ để có:

| Số đơn cả mùa | Doanh thu | Còn lại, tiền mặt | Quy ra mỗi giờ làm |
|---:|---:|---:|---:|
| 46, mức thấp của repo | 4,6 triệu | -2,0 triệu | âm |
| 100 | 9,9 triệu | 1,7 triệu | 12.000đ |
| 150 | 14,9 triệu | 5,1 triệu | 34.000đ |
| 300 | 29,7 triệu | 15,4 triệu | 96.000đ |
| 460, mức giữa của repo | 45,5 triệu | 26,4 triệu | 152.000đ |
| 2.208, mức cao của repo | 218,6 triệu | 145 triệu | 454.000đ |

Khoảng 46 tới 150 đơn là mức nên dùng để ra quyết định cho mùa đầu. 460 đơn cần khoảng 2.300 người đúng đối tượng nghe lời chào, một người làm không quảng cáo rất khó đạt.

**Dòng tiền ở mức 150 đơn**, nghìn đồng. Sâu nhất là đầu tháng 3, khi phải ứng khoảng 3,2 triệu để làm web và thêm câu hỏi:

| Tháng | Đơn | Thu | Chi theo đơn | Chi cố định | Cộng dồn cuối tháng |
|---|---:|---:|---:|---:|---:|
| 12/2026 | 2 | 198 | 61 | 1.712 | -1.574 |
| 1/2027 | 11 | 1.089 | 335 | 0 | -820 |
| 2/2027 | 8 | 792 | 244 | 169 | -441 |
| 3/2027 | 44 | 4.356 | 1.340 | 2.792 | -217 |
| 4/2027 | 30 | 2.970 | 914 | 169 | 1.670 |
| 5/2027 | 39 | 3.861 | 1.188 | 169 | 4.174 |
| 6/2027 | 16 | 1.584 | 487 | 169 | 5.102 |

**Thứ gì làm lệch kết quả nhiều nhất**, tính tại 150 đơn, mức gốc lãi 5,1 triệu:

| Thay đổi | Lãi còn |
|---|---:|
| Bán được gấp đôi | 15,4 triệu |
| Thuê trọn gói soạn câu hỏi, 80.000đ một câu | -3,9 triệu |
| Giảm giá còn 59.000đ | -0,6 triệu |
| Bán được một nửa | 0 |
| Tăng giá lên 129.000đ mà số đơn không đổi | 9,4 triệu |
| Tìm khách tốn 50.000đ | 1,4 triệu |
| Hoàn tiền 15% | 3,6 triệu |
| Railway đắt gấp đôi | 4,3 triệu |
| AI đắt gấp 10 | 4,4 triệu |

Giảm giá xuống 59.000đ thì phải bán gấp 2,2 lần mới giữ nguyên lãi, xuống 39.000đ thì gấp 6 lần. Không nên đua giá với kho đề 39.000đ.

## Bán theo đợt thi

Gói 7 ngày phải bắt đầu ít nhất 7 ngày trước ngày thi, nên khoảng bán thật ngắn hơn khoảng nghỉ giữa hai đợt. Lịch thi là của ĐH Cần Thơ [1]. Phần đơn chia theo lượt thi từng đợt năm 2026 trong [V_SAT.md](V_SAT.md), là ước lượng:

| Khoảng bán | Trước đợt | Đăng ký đóng | Phần đơn cả mùa | Ghi chú |
|---|---|---|---:|---|
| 28/12 tới 8/1 | 2, thi 15-17/1 | 5/1 | 6% | Điểm đợt 1 tới 4/1 mới có |
| 18/1 tới 19/2 | 3, thi 26-28/2 | 14/2 | 8% | Dài nhất, nhưng vướng Tết, mùng 1 là 6/2 |
| 1/3 tới 11/3 | 4, thi 18-21/3 | 6/3 | 12% | |
| 22/3 tới 31/3 | 5, thi 7-11/4 | 24/3 | 18% | Ngắn nhất |
| 12/4 tới 5/5 | 6, thi 12-16/5 | 28/4 | 26% | |
| 17/5 tới 8/6 | 7, thi 15-20/6 | 2/6 | 31% | Trùng tuần cuối ôn thi tốt nghiệp 11-12/6 [18] |

- Đợt 8 thi từ 30/6, chỉ còn 21 tới 23/6 để bán nên không tính vào.
- Ba khoảng cuối chiếm khoảng ba phần tư số đơn. Web chỉ cần xong trước giữa tháng 3. Hai đợt đầu dùng để học, không phải để kiếm tiền.
- Điểm thường có khi đăng ký đợt sau sắp đóng hoặc đã đóng. Nên mời ngay sau ngày thi, đừng đợi có điểm.

## Thuế và luật

Phần này đọc từ văn bản gốc, không thay cho luật sư hay kế toán. Chỗ nào là cách hiểu của Claude thì ghi rõ.

| Việc | Luật nói gì | Nên làm |
|---|---|---|
| Thuế | Doanh thu tới 1 tỷ đồng một năm thì không phải nộp thuế giá trị gia tăng và thu nhập cá nhân, từ 1/1/2026 [19]. Mức đó bằng khoảng 10.100 đơn | Vẫn phải gửi thông báo doanh thu, báo cơ quan thuế mọi tài khoản và ví dùng để bán hàng, và ghi sổ kế toán [23]. Có khách trả tiền trong tháng 12/2026 thì hạn là 31/1/2027. Bắt đầu bán từ tháng 1/2027 thì hai hạn là 31/7/2027 và 31/1/2028 |
| Đăng ký kinh doanh | Người làm dịch vụ thu nhập thấp được miễn, mức thấp do tỉnh đặt [24]. Chưa tìm thấy mức của Cần Thơ | Đăng ký hộ kinh doanh trước khi thu tiền cho chắc. Nộp ở cấp xã, có kết quả trong 3 ngày làm việc |
| Dạy thêm | Dạy thêm thu tiền thì phải đăng ký kinh doanh, công khai học phí và được cha mẹ đồng ý [25]. Bộ Giáo dục và Đào tạo nói dạy online cũng tính [26]. Chưa thấy nơi nào nói về gói tự học máy chấm | Đừng gọi là lớp học hay gia sư, đừng có người giảng hằng ngày. Vẫn xin phụ huynh đồng ý. Hỏi Sở Giáo dục và Đào tạo |
| Giáo viên duyệt câu hỏi | Giáo viên trường công không được quản lý, điều hành việc dạy thêm ngoài trường [25] | Chỉ thuê duyệt câu hỏi, không để đứng tên hay cùng làm chủ |
| Trang web | Web có nút đặt hàng phải được xác nhận thông báo trước khi chạy, phản hồi trong 3 ngày làm việc [27]. Web tự bán hàng dù không có nút đặt hàng vẫn phải công bố chủ web, chính sách bảo mật, cách khiếu nại, và báo cáo trước 15/2 hằng năm [31] | Lúc bán qua Zalo và Google Form thì theo Claude chưa cần. Làm khi mở web |
| Dữ liệu học sinh | Dùng công cụ đặt ở nước ngoài để xử lý dữ liệu nhận ra được một người thì phải lập hồ sơ trong 60 ngày. Dữ liệu đã khử nhận dạng thì không còn là dữ liệu cá nhân [28] | Google Form và AI chỉ nhận mã học sinh, câu hỏi và đáp án. Tên và số điện thoại để riêng, không đưa vào Form. Không ghi lại từng lần bấm hay thời gian xem trang |
| Luật AI | Danh mục rủi ro cao có ba mục về giáo dục, mục nào cũng kèm điều kiện: nội dung không kiểm soát trên quy mô lớn, chấm điểm làm căn cứ chính thức, theo dõi bằng sinh trắc học [20] | Theo Claude, gói này không thuộc mục nào. Tự ghi một trang phân loại và ghi rõ chỗ nào do AI viết |
| Bản quyền đề | Được trích dẫn hợp lý, nhưng ngoại lệ đó không áp dụng cho việc làm tuyển tập [29] | Kho câu bán lấy tiền chỉ dùng câu tự viết hoặc có giấy phép |

Việc đáng hỏi người có chuyên môn nhất là **gói tự học máy chấm có tính là dạy thêm không**. Câu trả lời quyết định có bắt buộc đăng ký và công khai như một cơ sở dạy thêm hay không. Có thể gửi Sở Giáo dục và Đào tạo câu này:

> Tôi định bán gói tự ôn Toán 7 ngày cho học sinh lớp 12. Câu hỏi soạn sẵn, máy chấm, AI giải thích lỗi và chọn 3 câu mỗi ngày, không có người dạy. Gói này có thuộc dạy thêm theo Thông tư 29/2024 không? Nếu có, mục người dạy thêm trong bản công khai ghi thế nào?

## Mở rộng sang thi tốt nghiệp

- Đề Toán tốt nghiệp có 4 câu đúng/sai, mỗi câu 4 ý, tối đa 4 trên 10 điểm. Đúng 1, 2, 3, 4 ý được 0,1, 0,25, 0,5 và 1 điểm, nên ý cuối cùng cũng đáng giá nhất như V-SAT [21].
- Hơn 1,2 triệu thí sinh thi Toán tốt nghiệp năm 2026 [22], so với 92.173 lượt Toán V-SAT.
- Kho câu đúng/sai gắn mã lỗi dùng lại được. V-SAT là chỗ thử nhanh, tốt nghiệp là thị trường lớn hơn nhiều. Đổi lại đối thủ ở đó cũng mạnh hơn.

## Khảo sát đang có

- Nội dung khớp mô hình mới. Có câu lọc, có hỏi hành vi trước khi giới thiệu gói, có lời mời nhắn tin ở cuối. Dùng được ngay.
- Nên sửa "AI phân tích kết quả để nhận diện điểm yếu" thành "hệ thống tự chấm và chỉ ra kiểu lỗi hay lặp, AI giải thích vì sao sai". Đúng với cách làm hơn.
- Có năm câu phải viết. Nếu nhiều người bỏ giữa chừng thì cho bỏ qua câu hỏi về cách ôn đang dùng và câu hỏi vì sao chọn mua hay không.
- "Sẵn sàng mua" trong khảo sát không tính là nhu cầu. Chỉ tính người đã chuyển tiền.

## Việc cần làm

| Khi nào | Việc | Dừng nếu |
|---|---|---|
| 24/12 | Xin phép quản trị viên các nhóm. Tìm một giáo viên Toán nhận duyệt 60 câu | Không tìm được người duyệt trước 2/1 |
| 25 hoặc 28/12 | Nộp hồ sơ hộ kinh doanh, có kết quả trong 3 ngày làm việc. Gửi câu hỏi về dạy thêm cho Sở Giáo dục và Đào tạo | |
| 25 tới 28/12 | Đăng khảo sát sau giờ thi, lấy 15 phản hồi hợp lệ | |
| 28/12 tới 3/1 | Phỏng vấn 3 tới 5 bạn. Cho xem Mathstudy và Mầm rồi hỏi vì sao vẫn cần thêm một gói trả tiền. Chọn 2 hoặc 3 kiểu lỗi được nhắc nhiều nhất. Soạn 60 câu, duyệt trước 18 câu cho hai bài kiểm tra | Hầu như không ai tự nhắc tới lỗi lặp lại, hoặc không ai nói được vì sao web miễn phí chưa đủ |
| 28/12 tới 8/1 | Mời 10 người đúng đối tượng, giá thật 99.000đ. Bạn nào dưới 18 tuổi thì xin phụ huynh đồng ý | 0 tới 2 người trả đủ tiền |
| Khi đủ 3 người trả tiền | Duyệt tiếp 42 câu luyện | |
| 6 tới 14/1 | Chạy tay bằng Google Form và Zalo. Ghi giờ công từng khách | |
| 18/1 tới 19/2 | Lặp lại với nhóm mới, vẫn làm tay | Dưới 5 trên 10 người mua, hoặc dưới 70% học đủ 5 ngày và giảm lỗi |
| Tháng 2 tới giữa tháng 3 | Hai nhóm đều đạt thì mới làm web nhỏ và mở Railway Hobby | |
| Cuối tháng 3 tới tháng 6 | Bán chính | |

## Chưa biết

- Bao nhiêu người thật sự thi lại Toán. Số công bố là lượt thi, không phải số người.
- Có ai chịu trả 99.000đ khi đã có kho đề 39.000đ và web ôn câu sai miễn phí không.
- Bảy ngày luyện có làm giảm lỗi lặp không.
- Trường nào còn nhận V-SAT năm 2027 và 2028.

## Cách đo và cách kiểm

- Token đo qua Claude Code với lời nhắc riêng của app, chưa đo qua API thật. Học sinh trong phép thử là giả lập. Câu hỏi dùng để đo là 9 câu, 36 ý do Claude soạn, đáp án đã kiểm bằng phần mềm tính toán.
- RAM và CPU đo trong Docker trên máy tính cá nhân, với app tối giản. App thật sẽ nặng hơn, nên các bảng tiền dùng mức chừa rộng.
- Cách tính tiền, giá, kênh bán và nghiên cứu người dùng theo skill business-analyst và user-research, cùng bản công khai của ba bộ skill small-business, marketing và finance của Anthropic.
- Bốn nghiên cứu con chạy qua đêm bằng sleepytoken: pháp lý và thuế, kho câu hỏi, tiền tìm khách, phản biện và mở rộng.

## Nguồn

1. [Lịch thi và lệ phí V-SAT 2027, ĐH Cần Thơ](https://vsat.ctu.edu.vn/blogs/lich-to-chuc-ky-thi-v-sat-nam-2027), [số lượt thi 2026, Tuổi Trẻ](https://tuoitre.vn/ky-thi-v-sat-2026-thu-hut-hon-344000-luot-thi-nam-2027-co-gi-moi-100261205113549322.htm)
2. [Giá Railway](https://docs.railway.com/pricing/plans), [cách tính hoá đơn](https://docs.railway.com/pricing/understanding-your-bill)
3. [Gói miễn phí của Railway](https://docs.railway.com/pricing/free-plan)
4. [Sao lưu trên Railway](https://docs.railway.com/volumes/backups)
5. [Nạp tiền Claude API](https://support.claude.com/en/articles/8977456-how-do-i-pay-for-my-claude-api-usage)
6. [Tiền API tặng kèm gói Max, Ultra, Team](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans)
7. [Giá Claude API](https://platform.claude.com/docs/en/about-claude/pricing)
8. [Giá OpenAI API](https://developers.openai.com/api/docs/pricing)
9. [Giá DeepSeek API](https://api-docs.deepseek.com/quick_start/pricing)
10. [Tin tuyển người soạn bài Toán, VNF, 3/2026](https://vnfoundation.org/tuyen-dung-thang-3-2026-cong-tac-vien-phat-trien-noi-dung-toan-pho-thong/)
11. [Các gói của luyenthivsat.com](https://luyenthivsat.com/packages)
12. [Mầm, Thi Trên Máy Tính](https://thitrenmaytinh.edu.vn/mam), [đề luyện thêm](https://thitrenmaytinh.edu.vn/de-luyen-them), [theo dõi tiến độ](https://thitrenmaytinh.edu.vn/tinh-nang/tien-do)
13. [Luyện thi V-SAT, Học Thông Minh](https://hocthongminh.com/luyen-thi-vsat)
14. [Giá quảng cáo Facebook, Thế Giới Di Động](https://www.thegioididong.com/hoi-dap/huong-dan-chay-quang-cao-facebook-chi-tiet-tu-a-den-z-cho-1391220), [24HMoney](https://24hmoney.vn/news/chi-phi-quang-cao-tren-facebook-cach-tinh-toi-uu-hieu-qua-c53a2802920.html)
15. [Tỷ lệ chuyển đổi trang đích ngành giáo dục, Unbounce](https://unbounce.com/conversion-benchmark-report/education-conversion-rate/)
16. [Bảng giá payOS 2026](https://payos.vn/bang-gia-payos-2026-goi-mien-phi-goi-pro-va-cach-tinh-phi-tung-giao-dich/)
17. [Miễn phí tên miền .id.vn và .biz.vn, Báo Pháp luật](https://doanhnhan.baophapluat.vn/ten-mien-vn-mien-phi-3-nam-mo-rong-co-hoi-hien-dien-so-cho-doanh-nghiep.html)
18. [Ngày thi tốt nghiệp THPT 2027, Tiền Phong](https://tienphong.vn/bo-gddt-cong-bo-thoi-gian-du-kien-thi-tot-nghiep-thpt-nam-2027-post1866130.tpo)
19. [Ngưỡng doanh thu 1 tỷ đồng, Báo Chính phủ](https://baochinhphu.vn/ho-kinh-doanh-da-nop-to-khai-thue-theo-nguong-cu-xu-ly-the-nao-102260515151747652.htm)
20. [Quyết định 33/2026/QĐ-TTg, Công báo](https://congbaocdn.chinhphu.vn/180507251028987904/2026/7/14/469951-1784024086_v1_1784024564_signed.pdf)
21. [Cấu trúc đề tốt nghiệp từ 2025, Sài Gòn Giải Phóng](https://www.sggp.org.vn/bo-gd-dt-ban-hanh-cau-truc-dinh-dang-de-thi-tot-nghiep-thpt-tu-nam-2025-post729940.html)
22. [Đề Toán tốt nghiệp 2026, Tiền Phong](https://tienphong.vn/dang-giai-de-thi-toan-thpt-2026-post1850604.tpo)
23. [Nghị định 68/2026, điều 8, 9 và 13](https://xdcs.cdnchinhphu.vn/446259493575335936/2026/3/6/68-2026-nd-cp-05032026-signed-17727673940151875228819.pdf), [Nghị định 141/2026 sửa ngưỡng](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/4/141-ndcp.signed.pdf)
24. [Nghị định 168/2025, điều 82 và 99](https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-dinh-168-2025-nd-cp-ve-dang-ky-doanh-nghiep-119250702175708554.htm)
25. [Thông tư 29/2024 về dạy thêm, bản hợp nhất](https://xdcs.cdnchinhphu.vn/446259493575335936/2026/4/28/4-vbhn-bgddt-e8350-17773418629762066469264.pdf)
26. [Dạy online là dạy thêm, Đại biểu Nhân dân](https://daibieunhandan.vn/thong-tu-29-day-online-la-day-them-phai-chiu-su-quan-ly-10359541.html)
27. [Nghị định 248/2026 về thương mại điện tử, điều 22 tới 24](https://congbaocdn.chinhphu.vn/180507251028987904/2026/7/18/469983-1784195076_v1_1784336573_signed.pdf)
28. [Luật Bảo vệ dữ liệu cá nhân 91/2025, điều 2 và 20](https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2025/6/45578/57730-1-2025971-97291-2025-qh15.pdf)
29. [Luật Sở hữu trí tuệ, bản hợp nhất, điều 25](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/10/160-vbhn-vpqh.signed.pdf)
30. [Giá tên miền bán lẻ, Sapo](https://sapo.vn/bang-gia-dang-ky-ten-mien.html)
31. [Luật Thương mại điện tử 122/2025, điều 3, 11, 15 và 16](https://congbaocdn.chinhphu.vn/180507251028987904/2026/1/27/122signed-17694826033991158478619.pdf)
32. [Tin tuyển biên tập viên Toán THPT, 123job, tháng 12/2026](https://123job.vn/t/bien-tap-vien-mon-toan)
33. [Mathstudy.vn](https://mathstudy.vn/), [lộ trình](https://mathstudy.vn/lo-trinh/), [chính sách hoàn tiền, ghi rõ chưa bán gói trả phí](https://mathstudy.vn/chinh-sach-hoan-tien/), [danh sách đề Toán 12 kèm số lượt làm](https://mathstudy.vn/toan-12/)
34. [Đề thi, Học liệu STEAM](https://hoclieusteam.com/exam)
