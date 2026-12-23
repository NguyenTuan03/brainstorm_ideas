# V-SAT: chi phí thật và phán quyết chung

Lập đêm 24/12/2026. Claude tính và đo, Codex phân tích riêng rồi kiểm chéo. Bản này còn chờ Codex đọc lại lần cuối.

Sản phẩm được xét: gói tự ôn Toán V-SAT 7 ngày giá 99.000đ. Kho câu hỏi có sẵn đáp án, hệ thống tự chấm, mỗi ngày 3 câu đúng chỗ yếu, cuối tuần làm bài mới và nhận báo cáo. Không còn giáo viên duyệt từng ngày như trong [V_SAT_KHA_THI.md](V_SAT_KHA_THI.md), nên các con số ở đây thay cho phần chi phí của file đó.

Mỗi con số thuộc một trong ba loại. **Đo** là chạy thử thật trong đêm. **Nguồn** là có trang gốc, đánh số ở cuối file. **Giả định** là chưa ai kiểm, cần thay bằng số thật của bạn.

## Trả lời nhanh

| Câu hỏi | Trả lời |
|---|---|
| Có nên làm không? | Nên phỏng vấn trước, chưa tốn đồng nào. Phỏng vấn đạt thì bán thử bằng tay. Chưa nên làm web. Không nên coi là thu nhập chính |
| Railway tốn bao nhiêu? | Khoảng 131.000 tới 154.000đ một tháng, dù có 10 hay 1.000 khách. Lúc thử tay: 0đ |
| Gọi API có tốn không? | Có, nhưng rất ít: khoảng 360 tới 590đ một khách với model rẻ |
| Mỗi đơn 99.000đ còn lại bao nhiêu? | Khoảng 93.000đ tiền mặt nếu khách đến từ nhóm, 63.000đ nếu trả hoa hồng 30%, 11.000đ nếu chạy quảng cáo |
| Mỗi đơn tốn bao nhiêu công? | Ước tính 70 phút khi làm tay, 35 phút khi có web. Hơn một nửa là công tìm khách |
| Bán bao nhiêu thì hoà? | 24 đơn là lấy lại tiền mặt khi làm tay, 38 đơn khi có web |
| Cả mùa được bao nhiêu? | 100 đơn thì còn khoảng 7,1 triệu đồng cho 162 giờ làm, tức 44.000đ một giờ |
| Chỗ khó nhất là gì? | Kéo người tới. 100 đơn cần khoảng 1.000 người làm xong bài miễn phí |
| Thử rồi dừng thì mất bao nhiêu? | 0đ nếu dừng sau phỏng vấn. Khoảng 0,7 triệu đồng nếu không ai mua. Khoảng 1,7 triệu và 40 giờ nếu chạy hết lượt thử tới 17/1 |

## Phán quyết

### Claude

**Phỏng vấn: nên, và chưa tốn đồng nào. Bán thử bằng tay: chỉ khi phỏng vấn đạt. Làm web và mở Railway: chưa. Trông vào riêng V-SAT làm thu nhập chính: không.**

- Máy chủ và AI rẻ tới mức không còn là lý do để làm hay dừng.
- Tiền mặt dễ hoà, công mới đắt. 100 đơn cần khoảng 1.000 người làm xong bài miễn phí và 162 giờ làm, để còn khoảng 7,1 triệu đồng.
- Điểm khác biệt rất hẹp, Claude chấm 2/10. Dora bán 30 ngày cũng 99.000đ, có sổ lỗi và bài cùng dạng, lại cho dùng thử đủ tính năng 7 ngày miễn phí. Chỗ còn lại là đúng dạng đề và đúng lịch V-SAT, gọi đúng tên một kiểu lỗi, rồi đo lại bằng câu mới.
- Có người ôn V-SAT thật, nhưng ít người trả tiền. Đề Toán miễn phí đông nhất của Thi Trên Máy Tính có 17.021 lượt làm, năm đề có giá cộng lại 1.839 lượt.
- Có sản phẩm tốt chưa chắc có người dùng. Mathstudy miễn phí, gần giống ý tưởng này, mới có khoảng 90 lượt làm công khai trên 89 đề.
- Vẫn đáng hỏi và đáng thử vì rẻ và nhanh: tám đợt thi một năm, mất khoảng 0,7 triệu đồng nếu không ai mua, và kho câu đúng/sai dùng lại được cho kỳ thi tốt nghiệp.
- Nói thẳng: nhiều khả năng sẽ dừng ngay ở bước phỏng vấn hoặc lượt thử đầu. Đây là phán đoán của Claude, không phải số đo.

Chỉ làm web khi hai đợt liền đều đạt đủ ba điều:

1. Trong 50 người làm xong bài miễn phí, từ 5 người trả 99.000đ.
2. Ít nhất 70% người mua học đủ 5 ngày và giảm lỗi.
3. Số người kéo được đủ để bán thêm khoảng 110 đơn trong phần còn lại của mùa. Ít hơn thì làm tay vẫn lợi hơn.

### Codex

_Chưa có phán quyết chính thức. Đây là nhận định sơ bộ Codex viết lúc 00:39, trước khi đọc báo cáo này, chép nguyên văn:_

> Go cho discovery và paid pilot thủ công, no-go cho đầu tư web lớn ngay. Triển khai tự động hóa nhỏ khi đã có 2 cohort thanh toán và hoàn thành/giảm lỗi, nguồn đề đủ quyền và QA. API/host không phải blocker ở quy mô thử, content quality, phân loại lỗi có bằng chứng, willingness-to-pay, CAC/giờ hỗ trợ và seasonality mới là bottleneck; mức 99k có lãi ở base nếu bán đủ, chưa chứng minh bền vững. Theo hướng Toán THPT dùng chung kỹ năng khi có dữ liệu và đối thủ THPT riêng, không tự động suy rộng 92k lượt V-SAT. Đối chiếu với Claude rồi chốt một kết quả chung hoặc ghi khác biệt.

## Codex đã nói gì, kiểm lại ra sao

| Codex nói | Kiểm lại | Kết quả |
|---|---|---|
| AI tốn 5.000đ một khách | Đo: 359 tới 589đ với Haiku 5.5, 4.400đ với Sonnet 5.6 | Cao khoảng 10 lần so với model rẻ |
| Bước tìm lỗi lặp cần AI | Đo trên 12 học sinh giả lập: đếm mã lỗi thì báo 13 lỗi, đúng 12. AI báo 15, đúng 13 | Không cần AI nếu mỗi ý trong câu hỏi đã gắn sẵn mã lỗi |
| Hạ tầng 4.000đ một khách | Railway thu theo tháng. Có 10 khách thì 13.000 tới 15.000đ mỗi người, có 100 khách thì 1.300 tới 1.500đ | Sai cách tính, đây là chi phí cố định |
| Tìm khách 25.000đ | Không có nguồn. Tự đăng nhóm thì gần như 0đ tiền mặt nhưng khoảng 40 phút công. Quảng cáo bấm về bài miễn phí thì khoảng 82.500đ | Chưa có căn cứ, và phải tách tiền khỏi công |
| Còn 65.000đ mỗi đơn | Giữ 25.000đ tìm khách và sửa các khoản khác thì ra 68.550đ. Số thật tuỳ kênh: từ 10.630 tới 93.130đ | Gần đúng nhờ các sai số bù nhau, chưa dùng để quyết định được |
| Giáo viên chỉ cần nếu muốn kiểm kho câu | Thử soạn 12 câu bằng AI: 1 câu sai đáp án | Bắt buộc có người duyệt một lần trước khi bán |
| Khả năng khác biệt 7/10 | Dora, Mathstudy, Losan và Mầm đã làm gần hết gói này, phần lớn miễn phí hoặc rẻ hơn | Claude chấm 2/10 |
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
- Mức 120.000đ một giờ đã chừa rộng. HOCMAI và Galaxy tuyển biên tập viên Toán THPT 9 tới 12 triệu một tháng, tính ra khoảng 51.000 tới 68.000đ một giờ [10]. Nếu giáo viên lấy 200.000đ một giờ thì 150 câu tốn thêm khoảng 2,2 triệu.
- Giá thuê soạn thấy được trên một tin tuyển tháng 3/2026: 500.000đ cho bài 12 tới 30 câu THPT, tức 16.700 tới 41.700đ một câu [11]. Việc đó khác V-SAT nên chỉ để tham khảo.
- Trong đêm, AI soạn thử 12 câu, 48 ý. Kiểm lại bằng tính toán thấy 1 ý sai đáp án. Học sinh trả tiền mà gặp đáp án sai thì mất luôn niềm tin, nên phải kiểm từng câu.
- Chỉ dùng câu tự viết hoặc có giấy phép bằng văn bản. Không chép đề của trang khác, không xin học sinh chép đề thi thật.

## Đối thủ và chỗ nên nhắm

| Nơi bán | Giá thấy được | Đã có hoặc đã quảng cáo gì |
|---|---|---|
| Dora [12] | Mỗi ngày 3 lượt miễn phí. 99.000đ cho 30 ngày, 199.000đ thì thêm đề tương tự và tổng hợp lỗi | Thi tốt nghiệp. Chụp bài là chấm, sổ lỗi "gom những bẫy bạn hay mắc", mỗi tối bài cùng dạng, cuối tuần đề mới. Dùng thử đủ tính năng 7 ngày miễn phí |
| Mathstudy.vn [13] | Đang miễn phí, sắp có gói trả phí | Thi tốt nghiệp. Bài đầu vào, mỗi ngày 30 phút ôn câu sai và phần yếu, mỗi tuần một đề. Chấm câu đúng/sai theo thang thật |
| Losan [14] | Có gói miễn phí, trả phí từ 130.000đ một tháng | Thi tốt nghiệp. Chấm bài, giải thích từng câu, đưa câu tương tự để làm thêm |
| Thi Trên Máy Tính [15] | Có đề miễn phí, đề lẻ 15.000đ | V-SAT. AI tên Mầm chỉ ra kiểu lỗi trong từng câu, bản mẫu là lỗi đổi dấu. Theo dõi tiến độ miễn phí |
| luyenthivsat.com [16] | 39.000đ một môn, thấy ngày 23/12 | V-SAT. Kho đề, chấm điểm, xem lại bài |
| Học Thông Minh [17] | 499.000đ khoá Toán V-SAT | Tự phân tích câu sai và gợi ý bài giảng tương ứng |

**Phần lớn gói này đã có người làm, miễn phí hoặc rẻ hơn.** Tính theo ngày, 99.000đ cho 7 ngày đắt hơn Dora khoảng bốn lần. Ba thứ chưa thấy nơi nào làm đủ, theo các trang công khai:

- **Đúng dạng đề và đúng lịch V-SAT.** Các trang của Dora, Mathstudy và Losan mà Claude mở đều không nhắc V-SAT. Ngược lại, các web V-SAT chủ yếu bán đề và khoá học.
- **Gọi đúng tên một kiểu lỗi và đếm qua nhiều bài**, ví dụ "trong ba bài gần nhất, em quên loại nghiệm 4 lần". Dora tổng hợp lỗi theo chủ đề thi, Mathstudy gộp theo chuyên đề, Mầm chỉ nói từng câu.
- **Đo lại đúng kiểu lỗi đó bằng câu mới.** Dora có "kiểm tra tiến bộ 2 tuần một lần" ở gói 499.000đ, nhưng không nói là đo theo kiểu lỗi.

Đó là chỗ nên nhắm, nhưng nó hẹp, và các nơi trên muốn thêm vào cũng không khó. Chưa ai trong hai bên mua để dùng bên trong các trang này.

**Nên bán tới hết đợt thi kế tiếp, đừng bán đúng 7 ngày.** Thêm một tuần chỉ tốn khoảng 500đ AI. Cùng giá 99.000đ mà dùng được ba tuần thì gần ngang Dora. Đổi lại, muốn ba tuần không trùng câu thì cần khoảng 93 câu thay vì 81.

**Người làm đề miễn phí thì đông, người trả tiền thì ít.** Trên Thi Trên Máy Tính, đề minh hoạ Toán có 17.021 lượt, năm đề 15.000đ cộng lại 1.839 lượt [18]. Dù mọi lượt đó đều đã trả tiền thì cả năm đề cũng chỉ thu khoảng 28 triệu đồng. Đây là lượt chứ không phải người, và không rõ đếm từ khi nào.

**Có sản phẩm tốt vẫn có thể không ai tới.** Mathstudy làm kỹ, miễn phí, và nói đúng câu "Câu đã sai một lần, lần sau gặp lại vẫn sai". Đề được đăng từ cuối tháng 9/2026. Tới ngày 24/12, 89 đề Toán 12 và thi thử đang hiện có tổng cộng khoảng 90 lượt làm công khai.

**AI giải thích không còn là điểm bán.** Trong 500 học sinh THPT được khảo sát ở Cần Thơ, 87,4% đã dùng ChatGPT, nhiều nhất là để giải bài tập [19].

## Tìm khách

Chưa tìm được số đo nào cho một gói dưới 200.000đ bán cho học sinh lớp 12 ở Việt Nam. Hai mốc gần nhất:

- Trên Thi Trên Máy Tính, mỗi đề có giá có số lượt làm bằng 4 tới 16% đề miễn phí cùng nhóm, trung bình 9% [18]. Giá ở đó là 15.000đ, không phải 99.000đ.
- Một nơi dạy online có 1,7% tài khoản miễn phí chuyển sang trả phí [20].

Vì vậy các bảng dưới giả định **10% người làm xong bài miễn phí sẽ trả 99.000đ**. Mức này hơi lạc quan.

**Tự đăng trong nhóm** gần như không tốn tiền mặt nhưng tốn công. Giả định 3 phút đăng và trả lời cho mỗi người làm xong bài:

| Tỷ lệ trả tiền | Google Form tự chấm, xem lại 1 phút | Chấm tay 5 phút một bài |
|---:|---:|---:|
| 20% | 20 phút cho một khách | 40 phút |
| 10% | 40 phút cho một khách | 80 phút |
| 5% | 80 phút cho một khách | 160 phút |

Vậy nên cho Google Form tự chấm và Google Sheets tự đếm mã lỗi ngay từ ngày đầu. Form chấm được cả câu dạng lưới [21], nên việc này không cần web.

**Các kênh phải trả tiền:**

| Kênh | Tiền cho một khách | Mỗi đơn còn lại | Dựa vào đâu |
|---|---:|---:|---|
| Gia sư giới thiệu, hoa hồng 30% | 29.700đ | 63.430đ | Giả định |
| Quảng cáo Facebook bấm về bài miễn phí | 82.500đ | 10.630đ | 1.500đ một lượt bấm [22], thêm 10% thuế [23], giả định 2% người bấm trả tiền |
| Quảng cáo xin thông tin rồi gọi tư vấn | 660.000đ | Lỗ | 60.000đ một người để lại thông tin, mức thấp nhất của một bên chạy quảng cáo [24], 10% trả tiền |

- Quảng cáo bấm về bài miễn phí cần khoảng 1,8% người bấm trả tiền mới hoà tiền mặt, chưa tính công.
- Với người dưới 18 tuổi, Facebook chỉ cho nhắm theo tuổi và nơi ở [25]. Không nhắm riêng được bạn đang ôn V-SAT.
- **Mùa đầu không nên chạy quảng cáo.**
- Nếu trả hoa hồng thì nhờ gia sư tự do. Giáo viên ở trường không được dạy thêm thu tiền với học sinh mình đang dạy trên lớp [26], và chưa rõ nhận hoa hồng từ các em đó có bị coi như vậy không.
- Nơi đã có sẵn người quan tâm: kênh TikTok riêng V-SAT của SCA Edu có 14.900 người theo dõi, kênh Hocaz dạy nhiều kỳ thi có 25.000 [27]. SCA bán khoá một môn 2 triệu đồng [28]. Đáng thử vài video ngắn, mỗi video chỉ ra một bẫy đúng/sai rồi dẫn về bài miễn phí.

**Vì sao nên mời người thi lại.** Ở kỳ V-ACT 2026, 109.799 trong 193.802 thí sinh thi cả hai đợt, tức 57%. Điểm trung bình của nhóm này chỉ tăng từ 696,3 lên 713,7 trên thang 1.200 [29]. Thi lại rất phổ biến, nhưng chỉ thi lại thôi thì điểm gần như giữ nguyên. V-SAT chưa công bố số tương tự.

**Kế hoạch tới 8/1:**

| Phần | Nội dung |
|---|---|
| Mục tiêu | 50 người làm xong bài miễn phí, từ 5 người trả tiền |
| Đối tượng | Bạn vừa thi Toán đợt 1 ở Cần Thơ, đã hoặc sẽ đăng ký đợt 2, từng sai lại cùng một kiểu ở câu đúng/sai |
| Lời chào | "Bạn hay mất điểm vì cùng một kiểu sai. Làm 9 câu miễn phí để biết đó là kiểu nào, rồi luyện đúng kiểu đó tới ngày thi." |
| Mốc so giá | Mỗi lượt thi Toán ở Cần Thơ tốn 170.000đ lệ phí [1]. Gói 99.000đ rẻ hơn một lần thi lại |
| Bằng chứng | Một báo cáo mẫu ẩn danh. Không hứa tăng điểm |
| Kênh | Nhóm ôn thi sau khi xin phép quản trị viên, trả lời câu hỏi trong nhóm, bạn đã làm giới thiệu bạn khác |
| Cần ghi lại | Số người xem, bấm, làm xong bài miễn phí, nghe giá, trả tiền, học đủ 5 ngày, giới thiệu. Ghi cả số phút bỏ ra cho từng việc |

## Tiền

**Mỗi đơn 99.000đ, khách đến từ nhóm:**

| Khoản | Số tiền | Loại |
|---|---:|---|
| AI cho gói 7 ngày | 500 | Đo, đã làm tròn |
| AI cho 10 bài miễn phí để có 1 người mua | 420 | Đo |
| Cổng thanh toán | 0 | Nguồn: payOS miễn phí 600 giao dịch đầu, sau đó từ 350đ một giao dịch [30] |
| Hoàn tiền 5% | 4.950 | Giả định |
| **Còn lại, tiền mặt** | **93.130** | |

**Công cho mỗi đơn.** Tất cả là giả định, phải đo lại ngay trong lượt thử:

| Việc | Làm tay | Có web |
|---|---:|---:|
| Đăng bài và trả lời 10 người để có 1 người mua | 30 phút | 30 phút |
| Xem lại 10 bài miễn phí | 10 phút | 0 |
| Gửi bài hằng ngày, báo cáo, trả lời khách | 30 phút | 5 phút |
| **Cộng** | **70 phút** | **35 phút** |

Vậy một giờ công ra khoảng 80.000đ khi làm tay và 160.000đ khi có web, chưa trừ chi cố định.

**Chi cố định:**

| Khoản | Lượt thử tới 17/1 | Cả mùa, làm tay | Cả mùa, có web |
|---|---:|---:|---:|
| Duyệt câu hỏi | 1.200.000 (60 câu) | 1.620.000 (81 câu) | 1.620.000 (81 câu) |
| AI soạn nháp và kiểm | 156.000 | 210.600 | 210.600 |
| Railway | 0 | 0 | 770.000 (5 tháng) |
| Tên miền .com.vn | 0 | 0 | 350.000 |
| Đăng ký hộ kinh doanh | 200.000 | 200.000 | 200.000 |
| Dự phòng 10% | 155.600 | 203.060 | 315.060 |
| **Tổng tiền mặt** | **1.711.600** | **2.233.660** | **3.465.660** |
| Công cố định | khoảng 40 giờ | khoảng 45 giờ | khoảng 95 giờ |

Tên miền tính theo phí nhà nước, trang bán lẻ có nơi để giá 530.000đ năm đầu [31]. Đổi lại có thể bằng 0: từ 1/1/2027, hộ kinh doanh chưa có tên miền quốc gia được miễn phí một tên miền .biz.vn trong 3 năm, công dân từ 18 tới 23 tuổi được miễn phí một tên miền .id.vn [32]. Phí đăng ký hộ kinh doanh do địa phương đặt, chưa thấy mức chính thức nên lấy số cao hơn trong hai số gặp được.

Số giờ cố định cũng là giả định: 15 phút một câu để soạn và kiểm, 25 giờ để phỏng vấn, dựng Form và chạy thử, 50 giờ để dựng web.

**Chia tiền thử làm hai chặng** để mất ít nhất nếu không ai mua:

| Chặng | Chi gì | Tiền |
|---|---|---:|
| Trước khi mời | Duyệt 18 câu cho hai bài kiểm tra, đăng ký hộ kinh doanh | 667.480 |
| Khi có 3 người trả tiền | Duyệt 42 câu luyện, mất khoảng 7 giờ của giáo viên | 1.044.120 |

Phải hẹn giáo viên từ trước để kịp duyệt trong hai, ba ngày. Không kịp thì hoàn tiền cho khách.

**Bán bao nhiêu thì lấy lại tiền mặt cả mùa:**

| Khách đến từ | Làm tay | Có web |
|---|---:|---:|
| Tự đăng nhóm | 24 đơn | 38 đơn |
| Gia sư, hoa hồng 30% | 36 đơn | 55 đơn |
| Quảng cáo Facebook | 211 đơn | 327 đơn |

Muốn trả công mình 100.000đ một giờ thì làm tay không bao giờ hoà, vì 70 phút công đã hơn số tiền còn lại của một đơn. Có web thì cần khoảng 374 đơn.

**Kịch bản cả mùa**, khách đều từ nhóm, 10% trả tiền:

| Số đơn | Người phải làm xong bài miễn phí | Doanh thu | Làm tay còn lại | Mỗi giờ | Có web còn lại | Mỗi giờ |
|---:|---:|---:|---:|---:|---:|---:|
| 46, mức thấp của repo | 460 | 4,6 triệu | 2,1 triệu | 21.000đ | 0,8 triệu | 7.000đ |
| 100 | 1.000 | 9,9 triệu | 7,1 triệu | 44.000đ | 5,8 triệu | 38.000đ |
| 150 | 1.500 | 14,9 triệu | 11,7 triệu | 53.000đ | 10,5 triệu | 57.000đ |
| 300 | 3.000 | 29,7 triệu | 25,7 triệu | 65.000đ | 24,5 triệu | 91.000đ |
| 460, mức giữa của repo | 4.600 | 45,5 triệu | 40,6 triệu | 70.000đ | 39,4 triệu | 108.000đ |

- Để so: việc biên tập câu hỏi Toán THPT đang trả khoảng 51.000 tới 68.000đ một giờ [10]. Dưới khoảng 150 đơn thì làm gói này kém hơn đi làm thuê đúng nghề đó.
- 100 đơn cần 1.000 người làm xong bài miễn phí, gấp hơn mười lần toàn bộ lượt làm công khai của Mathstudy. Đây là chỗ khó nhất của cả kế hoạch.
- Mức cao 2.208 đơn của repo cần khoảng 22.000 người, nhiều hơn cả 17.021 lượt của đề Toán miễn phí đông nhất trên Thi Trên Máy Tính. Không nên dùng mức đó để quyết định.
- **Web chỉ bõ công từ khoảng 110 tới 130 đơn.** Nó tốn thêm khoảng 1,2 triệu đồng và 50 giờ, đổi lại bớt 35 phút mỗi đơn. Phép tính này chưa kể khả năng có web thì nhiều người mua hơn.

**Dòng tiền ở mức 100 đơn, làm tay**, nghìn đồng. Sâu nhất là trong tháng 1, khi phải ứng khoảng 1,5 triệu:

| Tháng | Đơn | Thu | Chi theo đơn | Chi cố định | Cộng dồn cuối tháng |
|---|---:|---:|---:|---:|---:|
| 12/2026 | 2 | 198 | 12 | 667 | -481 |
| 1/2027 | 7 | 693 | 41 | 1.044 | -873 |
| 2/2027 | 5 | 495 | 29 | 522 | -930 |
| 3/2027 | 29 | 2.871 | 170 | 0 | 1.771 |
| 4/2027 | 21 | 2.079 | 123 | 0 | 3.727 |
| 5/2027 | 25 | 2.475 | 147 | 0 | 6.055 |
| 6/2027 | 11 | 1.089 | 65 | 0 | 7.079 |

**Thứ gì làm lệch kết quả nhiều nhất**, tính tại 100 đơn làm tay, mức gốc còn 7,1 triệu và 44.000đ một giờ:

| Thay đổi | Còn lại | Mỗi giờ |
|---|---:|---:|
| Bán được gấp đôi | 16,4 triệu | 59.000đ |
| Bán được một nửa | 2,4 triệu | 23.000đ |
| 20% người làm bài miễn phí trả tiền | 7,1 triệu | 55.000đ |
| Chỉ 5% trả tiền | 7,0 triệu | 31.000đ |
| Mọi khách đến từ quảng cáo Facebook | -1,2 triệu | âm |
| Trả hoa hồng 30% cho mọi đơn | 4,1 triệu | 33.000đ |
| Thuê trọn gói soạn câu, 80.000đ một câu | 1,7 triệu | 11.000đ |
| Kho 150 câu thay vì 81 | 5,4 triệu | 30.000đ |
| Giảm giá còn 59.000đ | 3,3 triệu | 20.000đ |
| Tăng giá lên 129.000đ, số đơn không đổi | 9,9 triệu | 61.000đ |
| Hoàn tiền 15% | 6,1 triệu | 38.000đ |
| AI đắt gấp 10 | 6,3 triệu | 39.000đ |

Dòng hoa hồng đã tính 3 giờ gặp và hỗ trợ cho mỗi gia sư, mỗi người mang về 10 đơn. Giảm giá xuống 59.000đ thì phải bán gấp 1,7 lần mới giữ nguyên lãi, xuống 39.000đ thì gấp 2,6 lần, mà mỗi đơn vẫn tốn chừng đó công. Không nên đua giá với kho đề 39.000đ.

## Bao nhiêu người thì đủ để quyết định

[V_SAT_KHA_THI.md](V_SAT_KHA_THI.md) đặt ngưỡng 5 trên 10 người được mời thì đi tiếp. Ngưỡng đó quá gắt so với chính giả định của file: nếu tỷ lệ mua thật là 20% thì chỉ có khoảng 3% cơ hội đạt. Báo cáo này đổi sang đếm trên **50 người làm xong bài miễn phí**:

| Tỷ lệ mua thật | Cơ hội có 0 tới 2 người mua | 3 tới 4 người | Từ 5 người |
|---:|---:|---:|---:|
| 3% | 81% | 17% | 2% |
| 5% | 54% | 36% | 10% |
| 10% | 11% | 32% | 57% |
| 20% | 0% | 2% | 98% |

- **0 tới 2 người mua:** dừng. Hỏi người từ chối đang dùng gì thay thế.
- **3 tới 4 người:** thử thêm 50 người, chỉ đổi một thứ.
- **Từ 5 người:** đi tiếp, vẫn làm tay.

Chưa đủ 50 người tới 8/1 thì đếm tiếp ở đợt sau, hạn cuối 19/2. Hai đợt mà không kéo nổi 50 người cũng là một câu trả lời: đăng nhóm miễn phí không đủ khách.

## Bán theo đợt thi

Gói 7 ngày phải bắt đầu ít nhất 7 ngày trước ngày thi, nên khoảng bán thật ngắn hơn khoảng nghỉ giữa hai đợt. Lịch thi là của ĐH Cần Thơ [1]. Phần đơn chia theo lượt thi từng đợt năm 2026 trong [V_SAT.md](V_SAT.md), là ước lượng:

| Khoảng bán | Trước đợt | Đăng ký đóng | Phần đơn cả mùa | Ghi chú |
|---|---|---|---:|---|
| 28/12 tới 8/1 | 2, thi 15-17/1 | 5/1 | 6% | Điểm đợt 1 tới 4/1 mới có |
| 18/1 tới 19/2 | 3, thi 26-28/2 | 14/2 | 8% | Dài nhất, nhưng vướng Tết, mùng 1 là 6/2 |
| 1/3 tới 11/3 | 4, thi 18-21/3 | 6/3 | 12% | |
| 22/3 tới 31/3 | 5, thi 7-11/4 | 24/3 | 18% | Ngắn nhất |
| 12/4 tới 5/5 | 6, thi 12-16/5 | 28/4 | 26% | |
| 17/5 tới 8/6 | 7, thi 15-20/6 | 2/6 | 31% | Trùng tuần cuối ôn thi tốt nghiệp 11-12/6 [33] |

- Đợt 8 thi từ 30/6, chỉ còn 21 tới 23/6 để bán nên không tính vào.
- Ba khoảng cuối chiếm khoảng ba phần tư số đơn. Nếu hai đợt đầu đạt thì web chỉ cần xong trước giữa tháng 3. Hai đợt đầu dùng để học, không phải để kiếm tiền.
- Điểm thường có khi đăng ký đợt sau sắp đóng hoặc đã đóng. Nên mời ngay sau ngày thi, đừng đợi có điểm.

## Thuế và luật

Phần này đọc từ văn bản gốc, không thay cho luật sư hay kế toán. Chỗ nào là cách hiểu của Claude thì ghi rõ.

| Việc | Luật nói gì | Nên làm |
|---|---|---|
| Thuế | Doanh thu tới 1 tỷ đồng một năm thì không phải nộp thuế giá trị gia tăng và thu nhập cá nhân, từ 1/1/2026 [34]. Mức đó bằng khoảng 10.100 đơn | Vẫn phải gửi thông báo doanh thu, báo cơ quan thuế mọi tài khoản và ví dùng để bán hàng, và ghi sổ kế toán [35]. Có khách trả tiền trong tháng 12/2026 thì hạn là 31/1/2027. Bắt đầu bán từ tháng 1/2027 thì hai hạn là 31/7/2027 và 31/1/2028 |
| Đăng ký kinh doanh | Người làm dịch vụ thu nhập thấp được miễn, mức thấp do tỉnh đặt [36]. Chưa tìm thấy mức của Cần Thơ | Đăng ký hộ kinh doanh trước khi thu tiền cho chắc. Nộp ở cấp xã, có kết quả trong 3 ngày làm việc |
| Dạy thêm | Dạy thêm thu tiền thì phải đăng ký kinh doanh, công khai học phí và được cha mẹ đồng ý [26]. Bộ Giáo dục và Đào tạo nói dạy online cũng tính [37]. Chưa thấy nơi nào nói về gói tự học máy chấm | Đừng gọi là lớp học hay gia sư, đừng có người giảng hằng ngày. Vẫn xin phụ huynh đồng ý. Hỏi Sở Giáo dục và Đào tạo |
| Giáo viên duyệt câu hỏi | Giáo viên trường công không được quản lý, điều hành việc dạy thêm ngoài trường [26] | Chỉ thuê duyệt câu hỏi, không để đứng tên hay cùng làm chủ |
| Trang web | Web có nút đặt hàng phải được xác nhận thông báo trước khi chạy, phản hồi trong 3 ngày làm việc [38]. Web tự bán hàng dù không có nút đặt hàng vẫn phải công bố chủ web, chính sách bảo mật, cách khiếu nại, và báo cáo trước 15/2 hằng năm [39] | Lúc bán qua Zalo và Google Form thì theo Claude chưa cần. Làm khi mở web |
| Dữ liệu học sinh | Dùng công cụ đặt ở nước ngoài để xử lý dữ liệu nhận ra được một người thì phải lập hồ sơ trong 60 ngày. Dữ liệu đã khử nhận dạng thì không còn là dữ liệu cá nhân [40] | Google Form và AI chỉ nhận mã học sinh, câu hỏi và đáp án. Tên và số điện thoại để riêng, không đưa vào Form. Không ghi lại từng lần bấm hay thời gian xem trang |
| Luật AI | Danh mục rủi ro cao có ba mục về giáo dục, mục nào cũng kèm điều kiện: nội dung không kiểm soát trên quy mô lớn, chấm điểm làm căn cứ chính thức, theo dõi bằng sinh trắc học [41] | Theo Claude, gói này không thuộc mục nào. Tự ghi một trang phân loại và ghi rõ chỗ nào do AI viết |
| Bản quyền đề | Được trích dẫn hợp lý, nhưng ngoại lệ đó không áp dụng cho việc làm tuyển tập [42] | Kho câu bán lấy tiền chỉ dùng câu tự viết hoặc có giấy phép |

Việc đáng hỏi người có chuyên môn nhất là **gói tự học máy chấm có tính là dạy thêm không**. Câu trả lời quyết định có bắt buộc đăng ký và công khai như một cơ sở dạy thêm hay không. Có thể gửi Sở Giáo dục và Đào tạo câu này:

> Tôi định bán gói tự ôn Toán 7 ngày cho học sinh lớp 12. Câu hỏi soạn sẵn, máy chấm, AI giải thích lỗi và chọn 3 câu mỗi ngày, không có người dạy. Gói này có thuộc dạy thêm theo Thông tư 29/2024 không? Nếu có, mục người dạy thêm trong bản công khai ghi thế nào?

## Mở rộng sang thi tốt nghiệp

- Đề Toán tốt nghiệp có 4 câu đúng/sai, mỗi câu 4 ý, tối đa 4 trên 10 điểm. Đúng 1, 2, 3, 4 ý được 0,1, 0,25, 0,5 và 1 điểm, nên ý cuối cùng cũng đáng giá nhất như V-SAT [43].
- Năm 2026 có 1.192.437 thí sinh thi Toán tốt nghiệp [44], gấp 13 lần 92.173 lượt Toán V-SAT.
- Kho câu đúng/sai gắn mã lỗi dùng lại được. Câu ghép hợp của V-SAT thì không, vì đề Toán tốt nghiệp chỉ có câu nhiều lựa chọn, đúng/sai và trả lời ngắn [44].
- Đối thủ ở đó mạnh hơn. Dora, Mathstudy và Losan đều nhắm kỳ này. HOCMAI bán phòng luyện Toán 800.000đ, Tuyensinh247 bán trọn một môn 1.299.000đ [45].

Vậy thi tốt nghiệp là đích sau này, không phải phao cứu nếu V-SAT không bán được.

**Nếu lượt thử không đạt**, kho câu vẫn còn hai lối dùng, cả hai đều chưa ai kiểm:

- **Bán cho gia sư** bộ câu gắn mã lỗi và bảng tự đếm lỗi. Một gia sư dùng cho nhiều học sinh nên đỡ công tìm khách. Mốc giá có sẵn: Azota 149.000đ một tháng, VieQuizz từ 49.000đ một tháng [46], Dora 100.000đ một học sinh cho 30 ngày [12]. Ngay trong đợt phỏng vấn, hỏi thêm 5 gia sư xem có chịu trả thử 149.000đ không.
- **Gói nước rút câu đúng/sai cho thi tốt nghiệp**, bán từ tháng 4 bằng kho câu có sẵn.

## Khảo sát đang có

- Nội dung khớp mô hình mới. Có câu lọc, có hỏi hành vi trước khi giới thiệu gói, có lời mời nhắn tin ở cuối. Dùng được ngay.
- Nên sửa "AI phân tích kết quả để nhận diện điểm yếu" thành "hệ thống tự chấm và chỉ ra kiểu lỗi hay lặp, AI giải thích vì sao sai". Đúng với cách làm hơn.
- Có năm câu phải viết. Nếu nhiều người bỏ giữa chừng thì cho bỏ qua câu hỏi về cách ôn đang dùng và câu hỏi vì sao chọn mua hay không.
- "Sẵn sàng mua" trong khảo sát không tính là nhu cầu. Chỉ tính người đã chuyển tiền.

## Việc cần làm

| Khi nào | Việc | Dừng nếu |
|---|---|---|
| 24/12 | Xin phép quản trị viên các nhóm. Tìm một giáo viên Toán nhận duyệt 60 câu. Gửi câu hỏi về dạy thêm cho Sở Giáo dục và Đào tạo | Không tìm được người duyệt trước 2/1 |
| 25 tới 28/12 | Đăng khảo sát sau giờ thi, lấy 15 phản hồi hợp lệ. Phỏng vấn 5 bạn trong số đó. Cho xem Dora, Mathstudy và Mầm rồi hỏi vì sao vẫn cần thêm một gói trả tiền | Dưới 3 bạn tự nhắc tới lỗi lặp lại, hoặc dưới 3 bạn nói được vì sao các nơi đó chưa đủ |
| 28 tới 31/12 | Phỏng vấn đạt thì mới nộp hồ sơ hộ kinh doanh, có kết quả trong 3 ngày làm việc. Chọn 2 hoặc 3 kiểu lỗi được nhắc nhiều nhất. Soạn 60 câu, duyệt trước 18 câu cho hai bài kiểm tra | |
| Tới 8/1 | Đăng bài miễn phí 9 câu bằng Google Form tự chấm. Ai làm xong thì báo kiểu lỗi và mời mua giá thật. Bạn nào dưới 18 tuổi thì xin phụ huynh đồng ý | 0 tới 2 trên 50 người trả đủ tiền |
| Khi đủ 3 người trả tiền | Duyệt tiếp 42 câu luyện | |
| 6 tới 14/1 | Chạy tay bằng Google Form và Zalo. Ghi số phút cho từng khách | |
| 18/1 tới 19/2 | Lặp lại với 50 người mới, vẫn làm tay | Dưới 5 trên 50 người trả tiền, hoặc dưới 70% người mua học đủ 5 ngày và giảm lỗi |
| Tháng 2 tới giữa tháng 3 | Hai đợt đều đạt và đủ người để bán thêm khoảng 110 đơn thì mới làm web nhỏ và mở Railway Hobby | |
| Cuối tháng 3 tới tháng 6 | Bán chính | |

## Chưa biết

- Có ai chịu trả 99.000đ khi Dora bán 30 ngày cùng giá, kho đề V-SAT trọn môn 39.000đ, và web ôn câu sai thì miễn phí không.
- Một người làm xong bài miễn phí có thật chỉ tốn 3 phút đăng và trả lời không. Con số này quyết định mỗi giờ làm được bao nhiêu.
- Bao nhiêu người thật sự thi lại Toán V-SAT. Số công bố là lượt thi, không phải số người.
- Bảy ngày luyện có làm giảm lỗi lặp không.
- Trường nào còn nhận V-SAT năm 2027 và 2028. HUTECH và UEF dự kiến bỏ [47], xem danh sách trong [V_SAT.md](V_SAT.md) và kiểm lại sau ngày 31/12.

## Cách đo và cách kiểm

- Token đo qua Claude Code với lời nhắc riêng của app, chưa đo qua API thật. Học sinh trong phép thử là giả lập. Câu hỏi dùng để đo là 9 câu, 36 ý do Claude soạn, đáp án đã kiểm bằng phần mềm tính toán.
- RAM và CPU đo trong Docker trên máy tính cá nhân, với app tối giản. App thật sẽ nặng hơn, nên các bảng tiền dùng mức chừa rộng.
- Số lượt làm đề và số người theo dõi đọc trên trang công khai khoảng 1 giờ sáng 24/12/2026, sẽ thay đổi.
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
10. [Tin tuyển biên tập viên Toán THPT, 123job, tháng 12/2026](https://123job.vn/t/bien-tap-vien-mon-toan)
11. [Tin tuyển người soạn bài Toán, VNF, 3/2026](https://vnfoundation.org/tuyen-dung-thang-3-2026-cong-tac-vien-phat-trien-noi-dung-toan-pho-thong/)
12. [Bảng giá Dora](https://dorabot.io/dora/bang-gia), [Dora cho cấp 3](https://dorabot.io/dora/cap-3)
13. [Mathstudy.vn](https://mathstudy.vn/), [lộ trình](https://mathstudy.vn/lo-trinh/), [chính sách hoàn tiền, ghi rõ chưa bán gói trả phí](https://mathstudy.vn/chinh-sach-hoan-tien/), [danh sách đề Toán 12 kèm số lượt làm](https://mathstudy.vn/toan-12/)
14. [Giá Losan](https://losan.ai/pricing), [bài về câu đúng/sai](https://losan.ai/blog/cau-dung-sai-trong-de-thi-tot-nghiep-thpt-tinh-diem-the-nao-vi-sao-dung-3-y-chi-duoc-nua-diem-2k9-thi-2027), [đề thi trên Học liệu STEAM của Losan](https://hoclieusteam.com/exam)
15. [Mầm, Thi Trên Máy Tính](https://thitrenmaytinh.edu.vn/mam), [đề luyện thêm](https://thitrenmaytinh.edu.vn/de-luyen-them), [theo dõi tiến độ](https://thitrenmaytinh.edu.vn/tinh-nang/tien-do)
16. [Các gói của luyenthivsat.com](https://luyenthivsat.com/packages)
17. [Luyện thi V-SAT, Học Thông Minh](https://hocthongminh.com/luyen-thi-vsat)
18. Lượt làm đề trên Thi Trên Máy Tính: [Toán](https://thitrenmaytinh.edu.vn/de-thi-vsat/toan), [Tiếng Anh](https://thitrenmaytinh.edu.vn/de-thi-vsat/tieng-anh)
19. [Khảo sát học sinh THPT Cần Thơ dùng ChatGPT, Tạp chí Thiết bị Giáo dục](https://vjol.info.vn/index.php/tctbgd/article/view/126705)
20. [Tỷ lệ chuyển sang trả phí, Khánh Hùng Academy tự công bố](https://khanhhung.academy/nghien-cuu/nhu-cau-hoc-va-day-online-viet-nam-2026/)
21. [Google Form tự chấm bài](https://support.google.com/docs/answer/7032287?hl=en)
22. [Giá quảng cáo Facebook, Thế Giới Di Động](https://www.thegioididong.com/hoi-dap/huong-dan-chay-quang-cao-facebook-chi-tiet-tu-a-den-z-cho-1391220), [24HMoney](https://24hmoney.vn/news/chi-phi-quang-cao-tren-facebook-cach-tinh-toi-uu-hieu-qua-c53a2802920.html)
23. [Thuế trên hoá đơn quảng cáo của Meta, SEODO](https://seodo.vn/chi-phi-quang-cao-facebook/)
24. [Giá quảng cáo ngành giáo dục, QC MKT ước tính](https://huynhquoccuong.com/fb-ads/huong-dan-chay-quang-cao-facebook-giao-duc.html)
25. [Meta giới hạn quảng cáo với người dưới 18 tuổi](https://about.fb.com/news/2023/01/age-appropriate-ads-for-teens/)
26. [Thông tư 29/2024 về dạy thêm, bản hợp nhất](https://xdcs.cdnchinhphu.vn/446259493575335936/2026/4/28/4-vbhn-bgddt-e8350-17773418629762066469264.pdf)
27. TikTok [V-SAT của SCA Edu](https://www.tiktok.com/@kythivsat), [Hocaz](https://www.tiktok.com/@hocaz.vn)
28. [Học phí khoá V-SAT 2027, SCA Edu](https://hsca.edu.vn/tin-tuc/khoa-luyen-thi-v-sat-danh-gia-dau-vao-dai-hoc-tren-may-tinh-nam-2027)
29. [Số người thi hai đợt V-ACT 2026, Tiền Phong](https://svvn.tienphong.vn/ky-thi-danh-gia-nang-luc-dhqg-tp-hcm-nam-2027-co-gi-moi-post1898171.tpo)
30. [Bảng giá payOS 2026](https://payos.vn/bang-gia-payos-2026-goi-mien-phi-goi-pro-va-cach-tinh-phi-tung-giao-dich/)
31. [Giá tên miền bán lẻ, Sapo](https://sapo.vn/bang-gia-dang-ky-ten-mien.html)
32. [Miễn phí tên miền .id.vn và .biz.vn, Báo Pháp luật](https://doanhnhan.baophapluat.vn/ten-mien-vn-mien-phi-3-nam-mo-rong-co-hoi-hien-dien-so-cho-doanh-nghiep.html)
33. [Ngày thi tốt nghiệp THPT 2027, Tiền Phong](https://tienphong.vn/bo-gddt-cong-bo-thoi-gian-du-kien-thi-tot-nghiep-thpt-nam-2027-post1866130.tpo)
34. [Ngưỡng doanh thu 1 tỷ đồng, Báo Chính phủ](https://baochinhphu.vn/ho-kinh-doanh-da-nop-to-khai-thue-theo-nguong-cu-xu-ly-the-nao-102260515151747652.htm)
35. [Nghị định 68/2026, điều 8, 9 và 13](https://xdcs.cdnchinhphu.vn/446259493575335936/2026/3/6/68-2026-nd-cp-05032026-signed-17727673940151875228819.pdf), [Nghị định 141/2026 sửa ngưỡng](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/4/141-ndcp.signed.pdf)
36. [Nghị định 168/2025, điều 82 và 99](https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-dinh-168-2025-nd-cp-ve-dang-ky-doanh-nghiep-119250702175708554.htm)
37. [Dạy online là dạy thêm, Đại biểu Nhân dân](https://daibieunhandan.vn/thong-tu-29-day-online-la-day-them-phai-chiu-su-quan-ly-10359541.html)
38. [Nghị định 248/2026 về thương mại điện tử, điều 22 tới 24](https://congbaocdn.chinhphu.vn/180507251028987904/2026/7/18/469983-1784195076_v1_1784336573_signed.pdf)
39. [Luật Thương mại điện tử 122/2025, điều 3, 11, 15 và 16](https://congbaocdn.chinhphu.vn/180507251028987904/2026/1/27/122signed-17694826033991158478619.pdf)
40. [Luật Bảo vệ dữ liệu cá nhân 91/2025, điều 2 và 20](https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2025/6/45578/57730-1-2025971-97291-2025-qh15.pdf)
41. [Quyết định 33/2026/QĐ-TTg, Công báo](https://congbaocdn.chinhphu.vn/180507251028987904/2026/7/14/469951-1784024086_v1_1784024564_signed.pdf)
42. [Luật Sở hữu trí tuệ, bản hợp nhất, điều 25](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/10/160-vbhn-vpqh.signed.pdf)
43. [Cấu trúc đề tốt nghiệp từ 2025, Sài Gòn Giải Phóng](https://www.sggp.org.vn/bo-gd-dt-ban-hanh-cau-truc-dinh-dang-de-thi-tot-nghiep-thpt-tu-nam-2025-post729940.html)
44. Thi Toán tốt nghiệp 2026: [số thí sinh, Đại biểu Nhân dân](https://daibieunhandan.vn/pho-diem-thi-tot-nghiep-thpt-2026-khong-con-mua-diem-10-nhieu-diem-duoi-trung-binh-10422151.html), [cấu trúc đề, VnExpress](https://vnexpress.net/pho-diem-mon-toan-thi-tot-nghiep-thpt-2026-5091050.html)
45. [Phòng luyện Toán, HOCMAI](https://hocmai.vn/khoa-hoc-truc-tuyen/1290/phong-luyen-tn-thpt-mon-toan.html), [combo một môn, Tuyensinh247](https://tuyensinh247.com/lo-trinh-sun-2027-luyen-thi-tnthpt-dgnl-dgtd-r778.html)
46. [Giá Azota](https://azota.vn/bao-gia/), [giá VieQuizz](https://viequizz.com/)
47. [HUTECH và UEF dự kiến bỏ V-SAT, Đời sống và Pháp luật](https://doisongphapluat.com.vn/tuyen-sinh-dai-hoc-2027-nhieu-truong-bo-xet-diem-v-sat-dieu-chinh-nguong-diem-va-to-hop-a739757.html)
