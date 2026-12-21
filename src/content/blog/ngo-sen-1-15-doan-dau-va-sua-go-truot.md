---
title: "Ngó Sen 1.15.0-1 bật sẵn Đoán dấu và tự sửa chữ gõ trượt phím"
description: "Version 1.15.0-1 bật sẵn Đoán dấu, tự sửa chữ gõ trượt phím, thêm Cứu dấu cả câu và Gợi ý chữ. Gói fcitx5-ngosen và ibus-ngosen đã vào Debian."
pubDate: 2026-12-08
updatedDate: 2026-12-21
outdated: "Từ version 1.15.3-1, Đoán dấu tắt sẵn; bật lại ở trang “Đoán chữ”. Phần sửa chữ gõ trượt phím nay là công tắc riêng “Sửa chữ gõ sai”: bật sẵn khi cài mới, còn khi cập nhật thì bật nếu trước đó bạn để Đoán dấu bật. Khi bật Đoán dấu, ở đa số app chữ không dấu chỉ được thêm dấu lúc bấm Space hoặc phím ngay sau đó. Từ version 1.17.1-1, Sửa chữ gõ sai chỉ còn một công tắc, bật thì dùng mức mạnh nhất. Gợi ý chữ chạy khi bật Đoán dấu, “Sửa chữ gõ sai” hoặc “Học từ chữ bạn gõ”. Từ version 1.18.0-1, “Theo từng app” là tab thứ hai của trang “Chế độ”. Từ version 1.19.0-1, Sửa chữ gõ sai xét cả chữ vừa gõ trước khi cắt phần cuối và xét sửa cả chữ trượt phím đầu. Dấu cách chỉ tách những chữ hay đi cùng nhau. Đoán dấu cũng xét cách giữ nguyên chữ không dấu, như “hear it” giữ nguyên. Từ version 1.20.0-1, Ngó Sen bỏ Gợi ý chữ và Cứu dấu cả câu, còn Sửa chữ gõ sai tắt sẵn khi cài mới. Đoán dấu nằm trong “Cài đặt Ngó Sen › Nâng cao › Sửa chữ”, còn trang “Theo từng app” mở bằng nút “Mở danh sách app…” ở “Cài đặt Ngó Sen › Nâng cao › App chọn riêng”."
---

Với mình, version 1.15 là một cột mốc. Trong những việc gõ hằng ngày, Ngó Sen nay hầu như đã gõ tốt trên Linux,
dùng như một bộ gõ tiếng Việt thực thụ.

Video bên dưới ghi lại bốn thay đổi của version 1.15.0-1. Mình thấy hữu ích nhất là phần tự sửa chữ khi gõ sai
hoặc trượt phím.

Video quay trên Linux Mint 22.1 Cinnamon với version 1.15.0-1, gõ trong xed, chế độ Gõ Sen, kiểu gõ Telex.

<figure class="clip">
  <video controls preload="metadata" playsinline width="1080" height="1080" poster="/video/ngo-sen-1-15.jpg">
    <source src="/video/ngo-sen-1-15.mp4" type="video/mp4" />
  </video>
  <figcaption>Video 56 giây, không có tiếng. Mỗi cảnh ghi các phím đã gõ ở dải trên cùng.</figcaption>
</figure>

## Đoán dấu bật sẵn

Từ version 1.15, Đoán dấu bật sẵn ở mức sửa “Thận trọng”; muốn tắt thì vào trang “Đoán chữ” trong cửa sổ cài
đặt. Trong video, gõ `Em an com chua?` ra “Em ăn cơm chưa?”, gõ `Mai minh di Da Lat nhe` ra “Mai mình đi Đà Lạt
nhé”.

Khi gõ không dấu, Ngó Sen thêm dấu dựa vào các chữ xung quanh. Chữ đầu câu gõ không dấu thường được giữ nguyên,
vì chưa có chữ nào đứng trước để đoán: `toi di hoc` ra “toi đi học”. Câu đã có chữ bạn tự gõ dấu thì chữ không dấu mà vẫn
đúng chính tả được giữ: trong “tôi thay pin”, chữ “thay” vẫn là “thay”. Ở hầu hết app, bấm Backspace ngay sau dấu
cách sẽ lấy lại đúng chữ đã gõ.

Ngó Sen biết 15.170 tên người và nơi chốn từ Wikidata, nên `Ha Noi` ra “Hà Nội”. Test trên 3.125 tên không dấu,
tỉ lệ đúng trọn tên tăng từ 86,8% lên 97,0%. Đoán dấu còn học từ chữ bạn gõ, có nút “Xem” và “Quên hết…”. Bảng đoán
dấu có sẵn trong gói cài, không cần mạng.

Dòng giải thích trong cửa sổ cài đặt cũng ghi rõ: Đoán dấu hợp với gõ hằng ngày, đừng kỳ vọng nhiều khi bỏ dấu cả
câu hay thử những câu lắt léo khó đoán.

## Tự sửa chữ gõ trượt phím

Đây là tính năng mình thích nhất ở version này. Trong video, gõ `Em yeeu tieegns vieetj` ra “Em yêu tiếng việt”:
`tieegns` bị đảo phím và được sửa khi gõ xong “việt”. Gõ `Em cam on moji nguoiwff` ra “Em cảm ơn mọi người”, dù
`nguoiwff` thừa một phím `f`.

Ngó Sen sửa được chữ gõ nhầm phím bên cạnh, đảo hai phím, gõ đúp hoặc thừa một phím. Sau chữ “mọi”, các cách gõ
`mguoifw`, `nguoiwff` và `nguwowpif` đều có thể ra “người”. Mỗi từ chỉ được sửa một lỗi trượt, và chỉ khi Ngó Sen
đủ chắc.

Từ chưa đủ chắc được xét lại khi gõ xong từ kế tiếp, như `tieegns` thành “tiếng” khi gõ xong “việt”. Cách này chỉ
chạy ở app cho bộ gõ đọc chữ quanh con trỏ. Ngó Sen cũng sửa được chữ có một phím gõ lệch hai chỗ, như `retne`
thành “trên”. Test trên 2.000 câu ở ô gõ thường, tỉ lệ sửa đúng lỗi này tăng từ 46% lên 93%, không chữ nào bị sửa
sai.

Gõ đúp chữ cái cuối rồi bấm Space, như `khoongg`, cũng ra “không”. Bấm Backspace ngay sau dấu cách thì lấy lại
đúng chữ đã gõ. Nếu bạn bấm Backspace ngay sau một chữ sai, xoá rồi gõ lại đúng theo cùng một cách hai lần liền, như
sửa `cvais` thành “cái”, Đoán dấu sẽ học và lần sau tự sửa.

## Cứu dấu cả câu

Trong video, bôi đen `di an pho nhe` rồi bấm `w`, cả câu thành “đi ăn phở nhé”.

Bôi đen một câu gõ không dấu, từ hai từ trở lên, trên cùng một dòng và tối đa 300 ký tự, rồi bấm `w` với Telex
hoặc `7` hay `8` với VNI. Cứu dấu cả câu chạy ở chế độ Gõ Sen với bảng mã Unicode, trong app báo chữ quanh con trỏ, và
vẫn dùng được khi tắt Đoán dấu. Từ nào chưa chắc thì khung hỏi từng từ, tối đa ba cách viết: bấm `←` hoặc `→` để
đổi, Enter để giữ và sang từ tiếp theo.

## Gợi ý chữ

Gợi ý chữ tắt sẵn. Muốn bật cho app nào thì trong app đó bấm `` ` `` rồi `g`; Đoán dấu phải đang bật. Trong video,
sau khi bật cho xed và gõ `xin ch`, khung gợi ý có “chào”, bấm `;` ra “xin chào”.

Khung dưới con trỏ có tối đa năm gợi ý: `;` lấy ô đầu, Tab lấy ô thứ hai. Khung cũng gợi ý cụm hai chữ, như `cong`
gợi “công ty”.

Gõ trên bàn phím máy tính khác gõ trên bàn phím cảm ứng, nên các bạn đừng kỳ vọng nhiều vào Gợi ý chữ. Ai dùng và
thấy có ích thì [mở issue](https://github.com/ngosen/ngosen/issues) báo lỗi hoặc góp ý để gợi ý đúng hơn.

## Vài thay đổi khác

- Chữ viết tắt khi chat tự bung khi bấm Space hay dấu câu: `ko` thành “không”, `dc` thành “được”, `cviec` thành
  “công việc”. Bấm Backspace ngay sau dấu cách để lấy lại chữ đã gõ. Chữ tắt không bung trong ô mật khẩu, và mặc
  định không bung trong terminal.
- Công tắc “Biết ca dao, tục ngữ và thơ xưa”, tắt sẵn, dùng khoảng 41.000 câu từ Wikiquote, Wiktionary và
  Wikisource. Khi bật, gõ `hai duong la ngon` ra “hải đường lả ngọn”.
- Trang mới “Theo từng app” trong cửa sổ cài đặt liệt kê app có chế độ gõ riêng, Emoji, Teencode hay Gợi ý chữ.

Danh sách đầy đủ ở [trang Các release](/ban-phat-hanh/#ban-1.15.0-1).

## Ngó Sen trên Debian

Tới ngày 08/12/2026:

- [fcitx5-ngosen](https://packages.debian.org/testing/fcitx5-ngosen) có trong Debian testing, ở version 1.9.2.
  Version 1.14.6 đã vào Debian unstable và đang chờ sang testing.
- [ibus-ngosen](https://packages.debian.org/sid/ibus-ngosen), bản IBus, vào Debian unstable ngày 06/12/2026 và
  đang chờ sang testing.

Ubuntu lấy gói từ Debian, nên mình mong Ngó Sen sẽ có trong Ubuntu 27.04, nhưng chưa chắc. Bản trong kho Debian cũ
hơn bản mới nhất, nên cách cài mình khuyên vẫn là lệnh trên [trang Cài đặt](/cai-dat/).

Mong các bạn tiếp tục [báo lỗi và góp ý](https://github.com/ngosen/ngosen/issues) để bộ gõ hoàn thiện hơn. Mã nguồn
Ngó Sen ở [github.com/ngosen/ngosen](https://github.com/ngosen/ngosen).
