export const REPO = 'https://github.com/ngosen/ngosen';
// Pull requests up to 1.0.0-1 live in the old fork, archived when the project left the
// fcitx5-lotus fork network; the new repository numbers its pull requests from #1 again.
export const ARCHIVE_REPO = 'https://github.com/ngosen/ngosen-fork-archive';
// Link preview image. Bump the query after re-rendering it: Facebook, Zalo and Telegram cache
// previews by image URL.
export const OG_IMAGE = '/og.png?v=5';
// The project's Facebook Page; it posts new versions and blog posts.
export const FACEBOOK = 'https://www.facebook.com/profile.php?id=61595753582618';
export const INSTALL_COMMAND =
  'curl -fsSL https://raw.githubusercontent.com/ngosen/ngosen/main/install.sh | bash';
// The IBus edition lives in its own repository;
// install.sh defaults to fcitx5 and can install IBus with --ibus.
export const IBUS_REPO = 'https://github.com/ngosen/ibus-ngosen';
// Ngó Sen for Windows; wingosen is only the repository name.
export const WIN_REPO = 'https://github.com/ngosen/wingosen';
export const ANDROID_REPO = 'https://github.com/ngosen/angosen';
export const UNINSTALL_COMMAND = `${INSTALL_COMMAND} -s -- --uninstall`;

export interface Change {
  claim: string;
  source: string;
  pr: number;
  // Repository this pr number refers to, when it differs from the release's.
  repo?: string;
}

// User-visible changes per release, newest first, picked from CHANGELOG.md.
// Internal refactors ("người dùng không thấy gì khác") stay in the changelog only.
export const RELEASES: {
  version: string;
  date: string;
  summary: string;
  changes: Change[];
  // Repository the pr numbers refer to; defaults to REPO.
  prRepo?: string;
}[] = [
  {
    version: '1.23.7-1',
    date: '02/01/2027',
    summary: 'Chrome trên GNOME không còn làm mất dấu ở ô tự vẽ lại; Firefox, Konsole và kitty không còn nháy chữ. Gõ nhanh trong Firefox vẫn được sửa chữ.',
    changes: [
      {
        claim: 'Gõ Sen trong Chrome trên GNOME: ô tự vẽ lại sau mỗi phím không còn làm mất dấu của chữ đang gõ.',
        source: 'Trước đây `tieengs` ra `tiêngs`.',
        pr: 1828,
      },
      {
        claim: 'Gõ Sen trong Konsole và kitty trên GNOME: bỏ dấu không còn nháy chữ. Ngó Sen vừa sửa một chữ mà bạn không muốn, bấm Backspace là trả lại chữ đã gõ.',
        source: '',
        pr: 1823,
      },
      {
        claim: 'Gõ Sen trong app báo chữ chậm như Firefox, khi bật “Đoán dấu” hoặc “Sửa lỗi trượt phím”: gõ nhanh vẫn được sửa chữ, và Backspace vẫn lấy lại được chữ đã gõ.',
        source: '',
        pr: 1833,
      },
      {
        claim: 'Gõ Sen trong Chrome trên GNOME: mở trang từ thanh địa chỉ, như Claude, rồi gõ ngay vào ô có sẵn con trỏ không còn nháy ở mọi dấu.',
        source: '',
        pr: 1827,
      },
      {
        claim: 'Gõ Sen trong Firefox trên GNOME, khi cài gói bằng tay mà chưa thiết lập sau khi cài: bỏ dấu không còn nháy chữ, và gõ nhanh giữa câu không còn sai chữ.',
        source: '',
        pr: 1822,
      },
      {
        claim: 'Cuối trang “Theo từng app” có lại ba công tắc “Hiển thị Teencode”, “Hiển thị Vim mode” và “Hiển thị Ký hiệu LaTeX”: bật thì menu phím dấu huyền ở mọi app có thêm mục đó để chọn.',
        source: 'Vẫn tắt sẵn.',
        pr: 1831,
      },
    ],
  },
  {
    version: '1.23.6-1',
    date: '01/01/2027',
    summary: 'Khi bỏ dấu trên Facebook bằng Chrome trên GNOME, chữ không còn nháy liên tục. Bạn có thể tắt tiếng Việt riêng cho từng chương trình trong terminal.',
    changes: [
      {
        claim: 'Menu mở bằng phím dấu huyền trong terminal có thêm mục “Tắt tiếng Việt trong nvim” (`p`), theo tên chương trình đang gõ.',
        source: 'Chương trình khác và dấu nhắc lệnh trong cùng cửa sổ vẫn gõ tiếng Việt. Xem thêm #1812 và #1816.',
        pr: 1811,
      },
      {
        claim: 'Gõ Sen trong ô viết trên trang web như Facebook, mở bằng Chrome trên GNOME: bỏ dấu không còn nháy chữ liên tục, chỉ còn có thể nháy ở lần đầu trong ô.',
        source: '',
        pr: 1798,
      },
      {
        claim: 'Terminal, khi bật “Cả trong terminal, kèm sửa phím gõ nhầm”: tên tệp có chữ tắt ở cuối như `foo.ko` nay giữ nguyên.',
        source: 'Trước đây ra `foo.không`.',
        pr: 1806,
      },
      {
        claim: 'Terminal, khi bật “Cả trong terminal, kèm sửa phím gõ nhầm”: kiểu gõ VNI nay cũng sửa được hai chữ cái gõ đảo chỗ ở chữ có dấu, như `kha1ch hnag2` ra `khách hàng`.',
        source: '',
        pr: 1808,
      },
    ],
  },
  {
    version: '1.23.5-1',
    date: '31/12/2026',
    summary: 'Giữ đúng chữ khi gõ địa chỉ như barre.com; xoá lùi về chữ trước trong terminal trên GNOME lại sửa tiếp được sau khi gõ ở app khác.',
    changes: [
      {
        claim: 'Kiểu gõ Telex: gõ `barre.com` trong thanh địa chỉ hoặc tên tệp như `barre.txt` trong terminal nay giữ nguyên.',
        source: 'Version 1.23.4 làm mất một chữ `r`.',
        pr: 1794,
      },
      {
        claim: 'Gõ Sen trong terminal trên GNOME: vừa gõ ở app khác như Chrome rồi sang terminal, xoá lùi về chữ trước nay sửa tiếp được chữ đó, `banf b` xoá hai lần rồi gõ `s` ra `bán`.',
        source: 'Trước đây ra `bàns`.',
        pr: 1796,
      },
    ],
  },
  {
    version: '1.23.4-1',
    date: '31/12/2026',
    summary: 'Bỏ dấu trong thanh địa chỉ Chrome, Brave trên GNOME phần lớn hiện ngay; giữ dấu khi gõ số sau chữ vừa xoá lùi về; sửa lỗi thừa chữ trong kitty và Konsole.',
    changes: [
      {
        claim: 'Tắt được việc tự bỏ phím thừa và thêm space khi bấm Space, với mọi từ, như `víd` ra `ví`, ở “Nâng cao → Sửa chữ → Tự bỏ phím thừa và thêm space”.',
        source: 'Mặc định vẫn bật.',
        pr: 1777,
      },
      {
        claim: 'Kiểu gõ Telex: gõ đúp phím dấu để bỏ dấu trong từ tiếng Anh nay ra đúng từ thường dùng.',
        source: 'Gõ `casse` ra `case`, `bussy` ra `busy`, trước đây vẫn ra `casse`, `bussy`.',
        pr: 1775,
      },
      {
        claim: 'Gõ Sen trong Sublime Text cài bằng Snap hoặc Flatpak trên GNOME: xoá lùi về chữ trước nay sửa tiếp được chữ đó, `banf b` xoá hai lần rồi gõ `s` ra `bán`.',
        source: '',
        pr: 1779,
      },
      {
        claim: 'Gõ Sen trong kitty và Konsole trên GNOME: quay lại từ `được`, gõ nhầm `f` rồi bấm Backspace nay ra lại `được`.',
        source: 'Trước đây ra `duơcfđược`.',
        pr: 1783,
      },
      {
        claim: 'Trong terminal và các app không báo chữ cho bộ gõ: quay lại từ bằng Backspace rồi gõ số nay giữ nguyên dấu, cả VNI và Telex.',
        source: 'Từ `việt` gõ tiếp `2026` ra `việt2026`, trước đây ra `viêt2026`. Xem thêm #1788.',
        pr: 1784,
      },
      {
        claim: 'Terminal: vừa chuyển sang cửa sổ terminal là xoá lùi về chữ trước rồi sửa dấu được ngay, kể cả khi vừa dùng Vim ở terminal khác.',
        source: '',
        pr: 1786,
      },
      {
        claim: '“Sửa lỗi trượt phím”: quay lại từ `được`, gõ nhầm `f`, bấm Space rồi Backspace, gõ `j` nay luôn ra lại `được`.',
        source: 'Trước đây trong app như Sublime Text có lúc ra `duocfj`.',
        pr: 1785,
      },
      {
        claim: 'Gõ Sen trong thanh địa chỉ Chrome, Brave trên GNOME: bỏ dấu nay phần lớn hiện ngay.',
        source: 'Trước đây lần nào chữ cũng bị thiếu một thoáng.',
        pr: 1792,
      },
      {
        claim: '“Chữ của tôi”: tệp chữ bị sửa tay sai cách nay được giữ nguyên và báo rõ sai ở đâu.',
        source: 'Trước đây lần thêm chữ kế tiếp xoá mất các chữ cũ.',
        pr: 1787,
      },
      {
        claim: '“Test một app” không còn báo sai khi chữ cuối còn gạch chân, và khi app gõ đúng thì báo lỗi không còn kèm chữ ở ô khác.',
        source: '',
        pr: 1787,
      },
      {
        claim: 'Phím chuyển `Ctrl+Shift`: giữ Ctrl rồi bấm Shift nhiều lần để chuyển Anh/Việt qua lại, không cần nhả Ctrl.',
        source: '',
        pr: 1791,
      },
      {
        claim: 'Hai mục dễ nhầm trong cài đặt có tên mới: “Sửa lỗi trượt phím” (trước là Sửa chữ gõ sai) và “Giữ nguyên từ không phải tiếng Việt” (trước là Tự khôi phục từ gõ sai).',
        source: 'Cài đặt của bạn giữ nguyên.',
        pr: 1770,
      },
    ],
  },
  {
    version: '1.23.3-1',
    date: '29/12/2026',
    summary: 'Sửa tiếp được chữ trước sau khi xoá lùi trong terminal, và trong VS Code, Sublime Text trên GNOME Wayland; sửa lại được dấu khi lỡ bỏ nhầm.',
    changes: [
      {
        claim: '“Sửa chữ gõ sai” trong Minecraft Java: bấm Backspace ngay sau khi chữ được sửa không còn xoá lố một chữ.',
        source: 'Chỉ gặp khi bật đoán dấu trong terminal.',
        pr: 1741,
      },
      {
        claim: 'Gõ Sen trong Sublime Text trên GNOME Wayland: lỡ gõ thêm rồi xoá lùi về chữ trước thì nay sửa tiếp được, như trên X11.',
        source: '',
        pr: 1746,
      },
      {
        claim: 'Gõ Sen trong VS Code trên GNOME Wayland: lỡ gõ thêm rồi xoá lùi về chữ trước thì nay sửa tiếp được, như trong Sublime Text.',
        source: '',
        pr: 1749,
      },
      {
        claim: 'Gõ Sen trong terminal, ở dấu nhắc lệnh và khung chat của Claude Code, Codex: lỡ gõ thêm rồi xoá lùi về chữ trước thì nay sửa tiếp được: `banf b`, xoá hai lần, gõ `s` ra `bán`.',
        source: 'Có trên X11 và GNOME Wayland khi bật extension; Vim vẫn như cũ.',
        pr: 1754,
      },
      {
        claim: 'Gõ mật khẩu trong “GNOME Terminal” trên GNOME Wayland, như khi chạy `sudo`, nay luôn giữ nguyên phím đã gõ như ở terminal khác.',
        source: 'Trước đây `vieetj` thành `việt`.',
        pr: 1754,
      },
      {
        claim: 'Gõ Sen: khung `Ngó Sen (Telex)` không còn nằm lại trên màn hình khi bạn bấm chuột vào ô chữ ngay sau khi chuyển từ bộ gõ khác sang.',
        source: '',
        pr: 1757,
      },
      {
        claim: 'Gõ Sen trên GNOME Wayland: xoá lùi về chữ trước rồi sửa tiếp trong kitty, Ptyxis, Konsole nay chạy cả khi tắt extension, trừ trên GNOME 50.0–50.3 và Ubuntu 24.04.',
        source: '',
        pr: 1760,
      },
      {
        claim: 'Gõ Sen trên GNOME Wayland có màn hình cảm ứng: chạm sang chỗ khác rồi gõ tiếp nay không còn sửa nhầm chữ ở chỗ mới.',
        source: 'Cần đăng nhập lại sau khi cập nhật.',
        pr: 1759,
      },
      {
        claim: 'Telex và VNI, bấm Backspace ngay sau dấu cách để sửa dấu: lỡ bỏ nhầm dấu thì nay bỏ lại được.',
        source: 'Trước đây `được` sửa thành dấu huyền rồi sửa lại dấu nặng ra `duơcfj`. Xem thêm #1767.',
        pr: 1764,
      },
      {
        claim: 'Gõ Sen trên KDE Plasma 6 (Wayland): lỡ gõ thêm rồi xoá lùi về chữ trước thì nay sửa tiếp được trong terminal như Konsole, kitty.',
        source: 'Cần đăng nhập lại sau khi cập nhật; máy có màn hình cảm ứng hoặc bút vẽ thì chưa có.',
        pr: 1763,
      },
      {
        claim: 'Xoá lùi về chữ trước rồi gõ phím dấu nay đổi được dấu cả khi tắt “Cứu dấu”: `banf b`, xoá hai lần, gõ `s` ra `bán`.',
        source: 'Cảm ơn @os-hoanghv.',
        pr: 1766,
      },
    ],
  },
  {
    version: '1.23.2-1',
    date: '28/12/2026',
    summary: 'Sửa lỗi Gõ Sen trên X11 và trong Ghostty, lỗi gõ đường dẫn trong Nautilus, lỗi gõ dấu trong Minecraft Java, lỗi Backspace trong terminal và hai lỗi gõ tắt.',
    changes: [
      {
        claim: '“Sửa chữ gõ sai” trong terminal như kitty, Konsole: bấm Backspace ngay sau khi bị sửa nay trả lại chữ đã gõ, như trong trình duyệt.',
        source: 'Gõ `odc` ra `doc`, Backspace ra lại `odc`. kitty và Konsole trên GNOME Wayland thì chưa có.',
        pr: 1717,
      },
      {
        claim: 'Gõ Sen gõ đúng trong Ghostty khi Ghostty nối thẳng với fcitx5 (`GTK_IM_MODULE=fcitx`).',
        source: 'Trước đây chữ có dấu ra lẫn phím thô, như `tie61ngếng`.',
        pr: 1719,
      },
      {
        claim: 'Khi tắt “Tự khôi phục từ gõ sai”, từ gõ tắt có phím dấu như `tysm` nay bung ngay.',
        source: 'Trước đây ra `tým` và phải gõ `tyssm` mới bung. Chữ tiếng Việt vẫn gõ như cũ, `as` vẫn ra `á`.',
        pr: 1723,
      },
      {
        claim: 'Tên riêng và chữ tiếng Anh trong nội dung gõ tắt nay giữ nguyên khi bung.',
        source: 'Trước đây khi bật “Sửa chữ gõ sai”, chữ như `tbong` có thể bị đổi thành `trong`.',
        pr: 1725,
      },
      {
        claim: 'Gõ Sen trên X11: lỡ gõ thêm rồi xoá lùi về chữ trước thì nay sửa tiếp được cả trong Teams, VS Code, Sublime Text: `banf b`, xoá hai lần, gõ `s` ra `bán`.',
        source: '',
        pr: 1729,
      },
      {
        claim: 'Gõ đường dẫn trong thanh địa chỉ của Nautilus nay giữ nguyên như đã gõ.',
        source: 'Trước đây `/us` ra `/uú`.',
        pr: 1732,
      },
      {
        claim: 'Gõ Sen trong Minecraft Java trên X11 nay gõ đúng dấu.',
        source: 'Trước đây `trowif` ra `trơời`.',
        pr: 1736,
      },
    ],
  },
  {
    version: '1.23.1-1',
    date: '28/12/2026',
    summary: 'Sửa lỗi gõ tắt trên trang web, nhất là mẫu nhiều dòng và từ gõ tắt bắt đầu bằng #.',
    changes: [
      {
        claim: 'Mẫu gõ tắt nhiều dòng nay ra đủ dòng sau chữ đã có trong ô chat Messenger và các trang dùng cùng khung soạn (Lexical).',
        source: 'Trước đây chỉ còn dòng đầu. Chrome trên X11 vẫn còn lỗi này. Xem thêm #1711 và #1712.',
        pr: 1706,
      },
      {
        claim: 'Từ gõ tắt có ký hiệu như `#dc` nay bung được ngay đầu một ô vừa bấm vào.',
        source: 'Trước đây có lúc phải bấm Enter hoặc phím cách trước.',
        pr: 1705,
      },
      {
        claim: 'Từ gõ tắt bắt đầu bằng ký hiệu như `#dc` nay bung được trong Google Docs trên Chrome chạy Wayland.',
        source: 'Trước đây chỉ bung được trên X11.',
        pr: 1708,
      },
      {
        claim: 'Trong Tiptap và Quill trên Chrome chạy Wayland, chữ gõ ngay sau mẫu nhiều dòng nay hiện đúng chỗ.',
        source: 'Trước đây chữ gõ tiếp chèn vào giữa mẫu. Chrome trên X11 vẫn còn lỗi này.',
        pr: 1706,
      },
      {
        claim: 'Mẫu nhiều dòng trong ô soạn thảo của trang web trên Firefox nay xuống dòng đúng.',
        source: 'Trước đây các dòng có thể dính thành một.',
        pr: 1706,
      },
      {
        claim: 'Với Telex, gõ thêm một `e` để bỏ dấu mũ trong từ tiếng Anh nay ra đúng từ: `keeep` ra `keep`.',
        source: 'Trước đây ra `kêep`.',
        pr: 1709,
      },
      {
        claim: 'Trên NixOS, lệnh cài hoặc gỡ nay chỉ tới mục NixOS trong README, nơi có cách tải bản build sẵn.',
        source: '',
        pr: 1704,
      },
    ],
  },
  {
    version: '1.23.0-1',
    date: '27/12/2026',
    summary:
      'Lưu được mẫu tin nhắn nhiều dòng trong gõ tắt và dùng chữ tắt bắt đầu bằng # hoặc ;. Với Telex, gõ riêng “is”, “if” nay ra “í”, “ì”, kể cả khi cập nhật từ version trước.',
    changes: [
      {
        claim: 'Gõ tắt lưu được mẫu tin nhắn nhiều dòng, tối đa 2.000 ký tự mỗi mẫu.',
        source: 'Ở trang “Gõ nhanh”, mở trang soạn bằng “Soạn mẫu nhiều dòng…” hoặc dán cả đoạn vào ô “Thay bằng”. Xem thêm #1677.',
        pr: 1675,
      },
      {
        claim: 'Chữ tắt có thể bắt đầu bằng `#` hoặc `;`, như `#dc`, `;tk`, kể cả khi nhập từ file hoặc khôi phục bản sao lưu.',
        source: 'Dòng `#hn:Hà Nội` trong file nay được đọc là chữ tắt `#hn`.',
        pr: 1698,
      },
      {
        claim: 'Gõ riêng `is`, `if` bằng Telex nay ra `í`, `ì`. Sau từ tiếng Anh hay tên như `he is`, `Windows is`, cả cụm vẫn giữ nguyên.',
        source: 'Muốn ưu tiên tiếng Anh, bật “Ưu tiên từ tiếng Anh trùng phím” trong “Nâng cao”. Xem thêm #1686, #1689, #1695 và #1696.',
        pr: 1694,
      },
      {
        claim: 'Gõ riêng `now`, `see`, `tree`, `seen` bằng Telex ra `nơ`, `sê`, `trê`, `sên`.',
        source: 'Sau một từ tiếng Anh, như `right now`, chữ vẫn giữ nguyên. Khi gõ riêng, gõ `noww` để ra `now`.',
        pr: 1686,
      },
      {
        claim: 'Gõ `didn\'t`, `isn\'t`, `hasn\'t`, `there\'s`, `this\'ll`, `must\'ve` và `off` nay giữ đúng chữ đã gõ.',
        source: '',
        pr: 1672,
      },
      {
        claim: 'Trong terminal, gõ tắt nhiều dòng giữ nguyên chữ đã gõ để terminal không chạy từng dòng như lệnh. Gõ tắt một dòng vẫn bung như cũ.',
        source: '',
        pr: 1673,
      },
      {
        claim: 'Gõ tắt hoặc chuyển mã đoạn trên 4.000 byte (cỡ 3.000 chữ cái) không còn làm Chrome trên Wayland tắt đột ngột.',
        source: 'Ngó Sen gửi chữ thành nhiều phần. Trên KDE và GNOME, nếu vùng bôi đen quá dài, Ngó Sen báo để bạn chuyển từng phần. Xem thêm #1685 và #1688.',
        pr: 1671,
      },
      {
        claim: 'Trên NixOS, máy có thể tải gói build sẵn từ `ngosen.cachix.org`.',
        source: 'Cách bật nằm trong mục NixOS của README.',
        pr: 1700,
      },
      {
        claim: 'Ngó Sen dùng danh sách từ tiếng Anh tự lập để giảm lỗi đặt nhầm dấu. Gõ `Arizona` nay giữ nguyên.',
        source: 'Trước đây `Arizona` ra `Aiona`.',
        pr: 1668,
      },
      {
        claim: 'Mẫu nhiều dòng không bung chen vào khi đang soạn gõ tắt trong cửa sổ cài đặt. Gõ tắt một dòng vẫn bung.',
        source: '',
        pr: 1678,
      },
      {
        claim: 'Gõ `bếp gas á` và `đồng crypto há` nay ra đúng chữ có dấu.',
        source: '',
        pr: 1679,
      },
      {
        claim: 'Xuất và nhập danh sách gõ tắt trong “Gõ nhanh” giữ đủ các dòng của mẫu, kể cả với file EVKey.',
        source: '',
        pr: 1673,
      },
      {
        claim: 'Nhập được file gõ tắt `.tsv` của Ngó Sen cho Windows có mẫu dài hoặc có emoji.',
        source: '',
        pr: 1681,
      },
      {
        claim: 'Cài và cập nhật trên NixOS nhanh hơn vì máy không còn phải build và chạy bộ test của Ngó Sen.',
        source: '',
        pr: 1667,
      },
      {
        claim: 'Trên NixOS, Ngó Sen nhận ra fcitx5 và IBus đang chạy. Trang “Kiểm tra máy” báo đúng khi IBus đang giữ phiên gõ.',
        source: '',
        pr: 1701,
      },
      {
        claim: 'Khôi phục bản sao lưu của Ngó Sen cho Windows giữ riêng “Tự viết hoa đầu câu” và “Tự viết hoa đầu dòng” nếu bản Windows đã tách hai mục.',
        source: '',
        pr: 1669,
      },
      {
        claim: 'Khôi phục bản sao lưu của Ngó Sen cho Windows giữ “Ưu tiên từ tiếng Anh trùng phím” và “Sửa lỗi hỏi, ngã”.',
        source: 'Xem thêm #1693.',
        pr: 1691,
      },
      {
        claim: 'Nếu chuyển sang ô khác khi đang chuyển mã đoạn dài, Ngó Sen báo để bạn quay lại cuối đoạn và bấm phím chuyển mã để chèn nốt.',
        source: '',
        pr: 1683,
      },
    ],
  },
  {
    version: '1.22.0-1',
    date: '25/12/2026',
    summary:
      'Bạn có thể chọn khi nào từng từ gõ tắt bung. Xoá dấu cách rồi gõ tiếp để sửa chữ trước như khi gõ liền. “Tự viết hoa đầu câu” và “Tự viết hoa đầu dòng” nay là hai mục riêng. Nếu đã bật viết hoa tự động, cả hai vẫn bật.',
    changes: [
      {
        claim: 'Mỗi từ gõ tắt có mục “Dùng khi” với ba lựa chọn “Cả hai”, “Gõ tiếng Việt” và “Gõ tiếng Anh”.',
        source: 'Ở trang “Gõ nhanh”. “Gõ tiếng Anh” là khi bạn đã tắt tiếng Việt bằng phím chuyển Anh/Việt. Từ gõ tắt cũ dùng “Cả hai”. Từ cũ có ký hiệu vẫn dùng “Gõ tiếng Việt”.',
        pr: 1649,
      },
      {
        claim: 'Xoá dấu cách rồi gõ tiếp để sửa chữ trước như khi gõ liền. Gõ `ddaay`, bấm Space, Backspace rồi gõ `s` ra `đấy`.',
        source: 'Từ tiếng Anh vẫn nhận thêm chữ cái, như `down` thành `downs`.',
        pr: 1632,
      },
      {
        claim: '“Tự viết hoa đầu câu” và “Tự viết hoa đầu dòng” nay là hai mục riêng. Chữ đầu giữ nguyên khi app báo đó là ô email.',
        source: 'Ở “Gõ nhanh › Dấu câu và viết hoa”. Cài mới thì cả hai tắt. Nếu đã bật viết hoa tự động thì cả hai vẫn bật.',
        pr: 1658,
      },
      {
        claim: 'Gõ `w` (Telex) hoặc `7` (VNI) để đổi vần `ông`, `ôc` thành `ưng`, `ưc` và giữ dấu thanh.',
        source: 'Gõ Telex `coongw` ra `cưng`. Dùng được cả khi vừa xoá dấu cách sau chữ.',
        pr: 1637,
      },
      {
        claim: 'Gõ tắt không bung trong ô mật khẩu.',
        source: 'Ô mật khẩu giữ nguyên nội dung bạn gõ dù đang bật hay tắt tiếng Việt.',
        pr: 1647,
      },
      {
        claim: 'Trang “Gõ nhanh” nhập được file `evkmacro.txt` do EVKey 6.2.1 tự lưu.',
        source: 'Cửa sổ báo rõ dòng nào bị bỏ qua vì nội dung gõ tắt có nhiều dòng.',
        pr: 1662,
      },
      {
        claim: 'Từ gõ tắt mới có ký hiệu như `>=` có thể bung cả khi tắt tiếng Việt.',
        source: 'Từ có ký hiệu vẫn không bung trong terminal.',
        pr: 1645,
      },
      {
        claim: 'Xoá lùi qua nhiều dấu cách hoặc cả chữ phía sau rồi gõ tiếp vẫn sửa được nguyên âm và `đ` của chữ trước.',
        source: 'App cần cho Ngó Sen đọc chữ trong ô. Chẳng hạn, xoá `cung ban` về `cung` rồi gõ `w` ra `cưng`.',
        pr: 1644,
      },
      {
        claim: 'Khi tắt tiếng Việt, chữ như `usa` giữ nguyên nếu không có gõ tắt áp dụng. Nếu đã đặt gõ tắt cho `usa`, chữ này bung được như các từ khác.',
        source: 'Phím `s` trong `usa` không còn cản gõ tắt khi tiếng Việt đã tắt.',
        pr: 1639,
      },
      {
        claim: 'Ví dụ của “Phím chốt chữ” nay chỉ cách lấy chữ Việt từ một từ tiếng Anh trùng phím Telex.',
        source: 'Gõ `is` rồi bấm và thả Ctrl để ra `í`.',
        pr: 1646,
      },
    ],
  },
  {
    version: '1.21.0-1',
    date: '24/12/2026',
    summary:
      'Sửa lỗi gõ nhầm dấu hỏi và dấu ngã khi bấm dấu cách. Giữ nguyên từ và tên tiếng Anh thường gặp. Cửa sổ cài đặt có chú thích ngắn hơn và hai trang “Theo từng app”, “Chữ đã học”. Sửa lỗi gõ trong game chạy qua Wine hoặc Proton và trong kitty trên X11.',
    changes: [
      {
        claim: '“Sửa lỗi hỏi, ngã” đổi `chổ` thành `chỗ` khi bấm dấu cách. Bấm Backspace ngay sau đó để lấy lại chữ đã gõ.',
        source: 'Bật sẵn khi cài mới hoặc cập nhật, tắt được ở “Cài đặt Ngó Sen › Gõ chữ › Sửa lỗi gõ”. Chữ ngay trước Enter chưa được sửa ở phần lớn app. Trong Firefox trên KDE Wayland, Backspace có lúc không trả lại chữ đã gõ.',
        pr: 1602,
      },
      {
        claim: 'Các từ tiếng Anh thường gặp như `is`, `now`, `virus` giữ nguyên. Tên như `Russia`, `Larry`, `Mississippi` giữ đủ chữ đúp. Tên viết hoa giữa câu như `Mary` và `Luis` cũng giữ nguyên.',
        source: 'Bấm Backspace để xoá chữ cái cuối rồi gõ lại phím đó để lấy “í” từ `is` hoặc “nơ” từ `now`. Làm vậy với `Mary` thì vẫn ra `Mary`. `this` đứng ngay sau một từ tiếng Anh thì giữ nguyên, như `I think this`. Ở đầu dòng, `this` vẫn ra “thí” vì đây cũng là từ tiếng Việt. Gồm #1573, #1581, #1587, #1601.',
        pr: 1622,
      },
      {
        claim: 'Trang “Theo từng app” nay ở cột trái. Click “Thêm app…” để chọn app đang mở hoặc đã dùng từ lúc fcitx5 khởi động. Bạn có thể đặt riêng “Chế độ gõ”, “Kiểu gõ”, “Bảng mã”, “Teencode”, “Vim mode” hoặc “Ký hiệu LaTeX”.',
        source: '“Phím tắt menu chế độ gõ” và “Phím chuyển áp dụng cho” ở nhóm “Phím” cuối trang. Menu chế độ gõ hiện các mục đã bật cho app hoặc đã chọn hiển thị từ version trước. Dòng Teencode chỉ hiện khi bật “Tự khôi phục từ gõ sai”. Gồm #1586, #1589, #1590, #1606.',
        pr: 1597,
      },
      {
        claim: 'Gõ Sen sửa lỗi lặp chữ trong game chạy qua Wine hoặc Proton, như `đônồng` khi gõ `đồng` trong Play Together.',
        source: 'Chưa test lại game chạy qua Wine hoặc Proton với gói 1.21.0-1.',
        pr: 1584,
      },
      {
        claim: 'kitty trên X11 nay gõ được tiếng Việt. Sau khi cập nhật, đăng xuất rồi đăng nhập lại.',
        source: 'Đã test với gói Arch trên CachyOS trong phiên X11.',
        pr: 1608,
      },
      {
        claim: '“Chữ đã học” có trang riêng để xem, quên, lưu và nhập chữ đã học. Ô “Gõ thử” chuyển xuống cuối trang “Gõ chữ”.',
        source: 'Mở từ nhóm “Học” trên trang “Gõ chữ”.',
        pr: 1599,
      },
      {
        claim: 'Chú thích trong cửa sổ cài đặt ngắn hơn. Ví dụ gõ có dòng riêng, như `xem phmi → xem phim`. Bấm “Tìm hiểu thêm” để xem chi tiết.',
        source: 'Ví dụ ở một số mục đổi theo kiểu gõ, như `nhanh + 1 → nhánh` với VNI. Ô tìm kiếm nhận cả tên quen dùng như Telex, VNI, Unicode và macro. Gồm #1595, #1613.',
        pr: 1610,
      },
      {
        claim: 'Gõ Sen không còn tự chuyển sang gạch chân trong ô soạn thảo như của voz.vn. Trên Chrome ở GNOME, ô soạn thảo của voz.vn ít mất đuôi chữ hơn.',
        source: 'Chưa test lại voz.vn với gói 1.21.0-1. Gồm ngosen/ibus-ngosen#300.',
        pr: 1585,
      },
      {
        claim: 'Danh sách chính tả tiếng Việt bỏ nhiều chữ sai như `phầm`. Từ điển bạn tự sửa được giữ nguyên.',
        source: 'Chữ sai hay gặp vẫn giữ dấu đã gõ, trừ khi “Sửa chữ gõ sai” đổi thành chữ đúng. Gồm #1592, #1611.',
        pr: 1616,
      },
      {
        claim: 'Khi bật Teencode, các từ như `wifi`, `was`, `axit` và từ không dấu bạn thêm vào từ điển tuỳ chỉnh được giữ nguyên. Gõ `goyf` nay ra `gòy`.',
        source: 'Nếu dùng Ctrl làm phím chốt chữ, gõ `was`, bấm rồi thả Ctrl, sau đó bấm dấu cách để ra `wá`. Gồm #1600, #1614, #1617, #1619, #1620.',
        pr: 1618,
      },
      {
        claim: '“Nâng cao” còn bốn nhóm gập lại và nhóm “Khác”. Cửa sổ cài đặt dùng tên “Sơ đồ phím”, “Gạch chân” và gõ tắt.',
        source: '“Chế độ gõ” và “Bảng mã” nằm chung trong “Chế độ và bảng mã”. Hai nút mở từ điển và sơ đồ phím nằm trong “Từ điển và sơ đồ phím”. “Hai gạch nối ra gạch dài” ở “Khác”. Ô tìm kiếm vẫn nhận các tên cũ. Gồm #1590, #1594, #1606.',
        pr: 1605,
      },
      {
        claim: 'Danh sách “Kiểu gõ” còn Telex, VNI, Telex + VNI và Custom.',
        source: 'Ai đang dùng VIQR, Telex + VNI + VIQR, Microsoft layout hoặc VNI Bàn phím tiếng Pháp vẫn giữ được kiểu gõ đó.',
        pr: 1583,
      },
      {
        claim: 'Gõ Sen trong thanh địa chỉ của Helium, Naver Whale và Yandex Browser trên X11 nay ra đúng dấu, như `tiếng` thay cho `tieếng`.',
        source: 'Chưa test lại ba trình duyệt này với gói 1.21.0-1.',
        pr: 1580,
      },
      {
        claim: 'Trong LibreOffice Writer trên GNOME, Backspace ngay sau dấu cách lấy lại chữ đã gõ. Chẳng hạn `chổ` đổi thành `chỗ` khi bấm dấu cách, rồi trở lại `chổ` khi bấm Backspace.',
        source: '',
        pr: 1612,
      },
    ],
  },
  {
    version: '1.20.2-1',
    date: '23/12/2026',
    summary:
      'Sửa lỗi chữ bung thành phím khi bật Teencode và lỗi gõ tắt có ký hiệu trong Sublime Text và Excel Online. Gõ Sen trong app Windows chạy qua Wine hoặc Proton trên Wayland ít bị sai dấu hơn.',
    changes: [
      {
        claim: 'Trong app bật Teencode, chữ vừa đổi dấu ở cuối từ không còn bung thành phím khi bấm dấu cách, như `gofr` ra `gỏ`.',
        source: '',
        pr: 1568,
      },
      {
        claim: 'Gõ tắt có ký hiệu như `g.h` hay `>=` nay bung khi bấm dấu cách trong Sublime Text và ngay sau một chữ vừa bung trong Excel Online trên Chrome.',
        source: 'Chưa test lại thay đổi này với gói 1.20.2-1.',
        pr: 1397,
      },
      {
        claim: 'Gõ Sen trong app Windows chạy qua Wine hoặc Proton trên Wayland ít bị sai dấu hơn, như `tiêến` khi gõ `tiếng`.',
        source: 'Đã test trong Notepad trên Ubuntu 26.04 GNOME Wayland. Chưa test game chạy qua Proton. Wine trên KDE cũng chưa được test.',
        pr: 276,
        repo: IBUS_REPO,
      },
      {
        claim: 'Gói cài đặt kèm giấy phép và nguồn danh sách từ tiếng Việt, tiếng Anh. README ghi nguồn danh sách từ tiếng Việt.',
        source: '',
        pr: 1571,
      },
    ],
  },
  {
    version: '1.20.1-1',
    date: '22/12/2026',
    summary:
      'Sửa lỗi rối chữ khi gõ nhanh trong WordCraft trên Wayland, sửa trang Học, dòng trạng thái và khôi phục tệp sao lưu. Arch có thêm gói AUR dựng sẵn.',
    changes: [
      {
        claim: 'Gõ Sen trong WordCraft trên phiên Wayland không còn rối chữ khi gõ nhanh (như `huơướng` thay vì `hướng`), kể cả khi extension GNOME của Ngó Sen đang tắt.',
        source: '',
        pr: 1565,
      },
      {
        claim: 'Trang Học nay hiện cả chữ hiếm đã học có sẵn trong từ điển chuẩn, như `phuongnam`, để quên riêng từng chữ.',
        source: '',
        pr: 1562,
      },
      {
        claim: 'Dòng trạng thái đầu trang Gõ chữ nay báo khi Ngó Sen chưa có trong nhóm bộ gõ đang dùng của fcitx5, kèm cách thêm.',
        source: '',
        pr: 1562,
      },
      {
        claim: 'Khôi phục tệp sao lưu Linux hoặc Windows có phần chữ đã học bị hỏng nay báo lỗi ngay và không thay đổi gì. Khôi phục tệp cũ nay báo rõ khi bỏ qua phần gợi ý emoji, gợi ý chữ đã bỏ.',
        source: '',
        pr: 1562,
      },
      {
        claim: 'Khôi phục tệp sao lưu từ Ngó Sen cho Windows 1.4 trở đi giữ “Sửa chữ gõ sai” và “Bung chữ viết tắt khi chat” ở trạng thái tắt nếu bạn chưa từng bật.',
        source: '',
        pr: 1563,
      },
      {
        claim: 'Arch có gói AUR mới `fcitx5-ngosen-bin` tải thẳng gói đã dựng sẵn của release. Gói `fcitx5-ngosen` tự build trên máy nay build nhanh hơn.',
        source: '',
        pr: 1564,
      },
    ],
  },
  {
    version: '1.20.0-1',
    date: '22/12/2026',
    summary:
      'Gom lại các mục trong cửa sổ cài đặt, cố định menu khay và menu `. Bỏ Gợi ý emoji, Gợi ý chữ và Cứu dấu cả câu. Một số tuỳ chọn tắt sẵn khi cài mới, gõ tắt mặc định bung cả khi gõ tiếng Anh.',
    changes: [
      {
        claim: 'Cửa sổ cài đặt trên KDE và GNOME gọn lại. Trang “Gõ chữ” gom các mục hay dùng, các mục ít dùng nằm trong nhóm thu gọn ở trang “Nâng cao”. “Chuyển mã” có trang riêng. Các cài đặt đã chọn được giữ lại, trừ những mục đã bỏ.',
        source: '',
        pr: 1537,
      },
      {
        claim: 'Menu khay có 6 mục cố định, gồm chuyển Anh/Việt, “Kiểu gõ”, “Bảng mã”, “Gõ tắt”, “Lưu nhật ký gõ” và “Cài đặt”. Các mục còn lại nằm trong cửa sổ cài đặt. Bỏ nhóm “Hiện trong menu khay”, mục nào từng ẩn trong 6 mục này sẽ hiện lại.',
        source: '',
        pr: 1534,
      },
      {
        claim: 'Menu ` có phím và thứ tự cố định. Bấm 1 để chọn Gõ Sen, q để chọn Gạch chân, e để chọn Tắt. Teencode, Vim mode và Ký hiệu LaTeX dùng các phím t, v và l. Bỏ mục “Phím chuyển sang cách gõ kế tiếp”.',
        source: '',
        pr: 1535,
      },
      {
        claim: 'Bỏ “Gợi ý emoji” và mã mặt cười Yahoo. Có thể dùng gõ tắt hoặc bảng emoji của KDE, GNOME. Tệp sao lưu cũ vẫn khôi phục được.',
        source: '',
        pr: 1532,
      },
      {
        claim: 'Bỏ “Gợi ý chữ” cùng hai mục “Gợi ý cụm chữ” và “Biết ca dao, tục ngữ và thơ xưa”.',
        source: '',
        pr: 1531,
      },
      {
        claim: 'Bỏ thêm dấu cho cả câu trong Cứu dấu. Bôi đen nhiều chữ rồi bấm phím dấu nay gõ đè lên phần bôi đen, có thể bấm Ctrl+Z để lấy lại. Cứu dấu từng chữ vẫn dùng được.',
        source: '',
        pr: 1530,
      },
      {
        claim: 'Khi cài mới, “Sửa chữ gõ sai”, “Tự viết hoa đầu câu và đầu dòng” (#1523), “Bung chữ viết tắt khi chat” (#1528), “Hiển thị Teencode”, “Hiển thị Vim mode” và “Hiển thị Ký hiệu LaTeX” (#1535) đều tắt sẵn. Máy cập nhật từ version cũ giữ lựa chọn trước đó.',
        source: '',
        pr: 1556,
      },
      {
        claim: 'Gõ tắt mặc định bung cả khi chuyển sang gõ tiếng Anh, trừ terminal, trình soạn code như VS Code và app chọn “Tắt” trong menu `. Bỏ mục “Cho phép gõ tắt trong chế độ "Tắt"”, máy cập nhật từ version cũ giữ lựa chọn trước đó.',
        source: '',
        pr: 1546,
      },
      {
        claim: 'Nút “Khôi phục…” nhận cả tệp sao lưu Ngó Sen cho Windows, mang sang cài đặt, gõ tắt, chữ của tôi và chữ đã học. Chữ của tôi được thêm vào từ điển đang có.',
        source: '',
        pr: 1524,
      },
      {
        claim: 'Những chữ viết tắt khi chat đã tắt được lưu trong tệp sao lưu và khôi phục lại, kể cả từ tệp sao lưu Ngó Sen cho Windows. Bấm “Hoàn tác” để lấy lại danh sách cũ.',
        source: '',
        pr: 1529,
      },
      {
        claim: 'Bảng gõ tắt nằm ngay đầu trang “Gõ nhanh”. Khi chưa bật bung chữ viết tắt khi chat, bấm “Viết tắt chat có sẵn…” để chọn từng chữ muốn dùng. Một số mục cài đặt có thêm ví dụ và hướng dẫn tại chỗ.',
        source: '',
        pr: 1538,
      },
      {
        claim: 'Trang “Có gì mới & mẹo” có thêm 4 thẻ giới thiệu cửa sổ cài đặt mới, các mục gợi ý đã bỏ, hai menu cố định và cách khôi phục tệp sao lưu Ngó Sen cho Windows. Thông báo mở trang hiện một lần sau khi cập nhật lên version 1.20.',
        source: '',
        pr: 1560,
      },
      {
        claim: 'Bỏ mục “Đoán cả trong terminal”. Đoán dấu và Sửa chữ gõ sai mặc định tắt trong terminal, máy cập nhật từ version cũ giữ lựa chọn trước đó.',
        source: '',
        pr: 1546,
      },
      {
        claim: 'Bỏ bốn mục “Bỏ dấu kiểu mới (oà, uý)”, “Gõ tự do”, “Gõ tắt chữ hoa” và “Gõ thô sau dấu / đầu từ (lệnh, đường dẫn)” khỏi cửa sổ cài đặt. Giá trị đã chọn được giữ lại, có thể chỉnh tiếp trong file `~/.config/fcitx5/conf/ngosen.conf` rồi nạp lại cấu hình.',
        source: '',
        pr: 1536,
      },
      {
        claim: 'Bỏ mục “Backspace xoá dấu thanh”. Backspace nay luôn xoá cả chữ cái. Muốn bỏ dấu thanh thì gõ `z` với Telex hoặc `0` với VNI.',
        source: '',
        pr: 1536,
      },
      {
        claim: '“Phím chốt chữ” đổi thành ô “Nhấp Ctrl để giữ nguyên chữ”. Ai đã chọn Shift hoặc Alt vẫn dùng phím đã chọn.',
        source: '',
        pr: 1536,
      },
      {
        claim: 'Bỏ “Phím dấu kết thúc chữ” trong nhóm “Gõ ngắn”, nay cần bấm dấu cách giữa các chữ. Hai mục “Âm cuối một phím” và “Phụ âm đầu một phím” vẫn dùng được.',
        source: '',
        pr: 1520,
      },
      {
        claim: 'Khi bật “Sửa chữ gõ sai”, Ngó Sen thôi sửa chữ không dấu chưa biết sau 2 lần gõ xong để yên (trước đây 3 lần). Có thể xoá chữ lỡ học nhầm trong danh sách chữ đã học.',
        source: '',
        pr: 1550,
      },
      {
        claim: 'Sửa lỗi Gõ Sen trên GNOME bị lặp chữ trong Chrome, sót phím dấu trong VS Code và mất dấu khi chuyển ô bằng Tab trong Firefox.',
        source: '',
        pr: 1519,
      },
      {
        claim: 'Sửa lỗi chữ gợi ý trong hai ô nhập gõ tắt bị cắt khi cửa sổ cài đặt KDE quá nhỏ.',
        source: '',
        pr: 1554,
      },
      {
        claim: 'Sửa lỗi bảng gõ tắt trong cửa sổ GNOME nhảy về đầu khi bật hoặc tắt từng chữ viết tắt khi chat có sẵn.',
        source: '',
        pr: 1553,
      },
      {
        claim: 'Chữ không dấu đã gõ một lần không còn bị quên khi chuyển qua app không học chữ.',
        source: '',
        pr: 1552,
      },
      {
        claim: 'Trong chế độ Gõ Sen, Đoán dấu không còn học chữ trong terminal của trình soạn code như VS Code.',
        source: '',
        pr: 1549,
      },
      {
        claim: 'Sửa lỗi Cứu chữ trên GNOME lấy nhầm chữ đã gõ ở app trước.',
        source: '',
        pr: 1549,
      },
      {
        claim: '39 cụm chữ viết liền không dấu như `khoahoc` nay được học như chữ mới khi bật Sửa chữ gõ sai và học chữ.',
        source: '',
        pr: 1548,
      },
      {
        claim: 'Khi bật Đoán dấu, chữ có dấu được giữ nguyên khi đưa con trỏ về cuối chữ để gõ tiếp.',
        source: '',
        pr: 1522,
      },
      {
        claim: 'Khi bật “Phím [ ] ra ơ ư”, gõ hai lần cùng một dấu ngoặc nay ra dấu ngoặc đó, ví dụ `t[[` ra `t[`.',
        source: '',
        pr: 1521,
      },
      {
        claim: 'Khi bật Gõ ngắn, gõ `fairb` rồi bấm Backspace nay ra lại `phải`. Số cân như `ca1kg`, chữ gõ tắt và chữ tự thêm vào từ điển không còn bị đổi nhầm.',
        source: '',
        pr: 1517,
      },
      {
        claim: 'Đoán dấu giữ nguyên chữ không dấu bạn đã thêm vào từ điển.',
        source: '',
        pr: 1518,
      },
      {
        claim: 'Khi tắt Đoán dấu và bật Sửa chữ gõ sai, Ngó Sen không còn tự thêm dấu khi sửa chữ gõ sai.',
        source: '',
        pr: 1526,
      },
      {
        claim: 'Chữ bạn tự thêm vào từ điển không còn bị mất phím đầu khi gõ sau một chữ có dấu.',
        source: '',
        pr: 1525,
      },
      {
        claim: 'Bỏ 8 tuỳ chọn thời gian chờ và cách xoá chữ trong `ngosen.conf`, Ngó Sen dùng giá trị mặc định cho các mục này.',
        source: '',
        pr: 1533,
      },
    ],
  },
  {
    version: '1.19.0-1',
    date: '20/12/2026',
    summary:
      'Thêm Gõ ngắn cho Telex và VNI, gom các tuỳ chọn bớt phím vào trang “Gõ nhanh”. Cải thiện Sửa chữ gõ sai, tách từ dính liền, Đoán dấu và giữ từ kỹ thuật. Sửa lỗi tự viết hoa trong cửa sổ cài đặt, Ký hiệu LaTeX và gõ tắt khi tắt tiếng Việt.',
    changes: [
      {
        claim: 'Nhóm “Gõ ngắn” ở trang “Gõ nhanh” có ba mục tắt sẵn cho Telex và VNI, gồm “Âm cuối một phím” (g thay ng, h thay nh, k thay ch), “Phím dấu kết thúc chữ” (chỉ hợp khi gõ dấu ở cuối chữ) và “Phụ âm đầu một phím” (z thay đ, f thay ph, j thay gi, q thay qu). Gõ `khoog` hoặc `kho6g` ra `không`, `cosnhaf` hoặc `co1nha2` ra `có nhà`, `zuowcj` hoặc `zuo7c5` ra `được`. Gõ đủ chữ vẫn đúng, `zalo` và `facebook` giữ nguyên, nhưng `log` ra `long`, `fair` ra `phải` riêng với Telex, còn VNI có `log2` ra `lòng` và `co2a` ra `cò a`. Trang ghi số phím bớt được theo từng mục và tổng các mục đang bật, ước tính khoảng 16% khi bật cả ba cùng “Gõ w ra ư” và gõ dấu ở cuối chữ trên văn bản mẫu.',
        source: '',
        pr: 1500,
      },
      {
        claim: 'Cửa sổ cài đặt có thêm trang “Gõ nhanh”, gom các nhóm “Phím gõ”, “Gõ ngắn” và “Dấu câu và viết hoa”, có nút mở bảng gõ tắt và ô gõ thử. Hai mục “Gõ thô sau dấu / đầu từ (lệnh, đường dẫn)” và “Phím chốt chữ” chuyển về nhóm “Sửa chữ” trên trang “Gõ chữ”. Mọi cài đặt đã chọn giữ nguyên.',
        source: '',
        pr: 1496,
      },
      {
        claim: '“Sửa chữ gõ sai” xét cả chữ vừa gõ và các chữ xung quanh trước khi cắt phần cuối chữ, nên `vowj choodng` ra `vợ chồng`, `anh khoodng` ra `anh không`. Khi chưa rõ bạn định gõ chữ nào hoặc khi tắt Sửa chữ gõ sai, chữ giữ nguyên như đang hiện, ví dụ `choodng` đứng riêng ra `chôdng`. Gõ thừa phím cuối như `dduowjcd` vẫn ra `được`, `coongty` vẫn ra `công ty`. Đã test `vowj choodng` trong Firefox, Chrome và LibreOffice Writer trên Ubuntu 24.04 GNOME (X11).',
        source: '',
        pr: 1488,
      },
      {
        claim: 'Ngó Sen chỉ tách những chữ hay đi cùng nhau, nên `thuwe` ra `thư`, `coongsuaats` ra `công suất`, `duwjans` ra `dự án`. Cặp chữ ít gặp vẫn có thể dính hoặc mất chữ cuối, như `lafbanj` ra `làbanj`, `ddoongy` ra `đông`. Bấm Backspace ngay sau khi tách để trả lại chữ lúc chưa tách. Đã test `coongsuaats` trong Firefox, Chrome và LibreOffice Writer trên Ubuntu 24.04 GNOME (X11).',
        source: '',
        pr: 1490,
      },
      {
        claim: 'Ngó Sen xét sửa chữ trượt phím đầu có phụ âm đầu không có trong tiếng Việt, ngoài danh sách giữ chữ tiếng Anh và tên riêng, như `frong` ra `trong`, `tloi` ra `tôi`. Khi tắt Đoán dấu, Ngó Sen chỉ sửa theo phím gõ gần đúng, không tự thêm dấu (`ddax frong` vẫn ra `đã frong`). Chữ tự thêm vào từ điển, chữ không có nguyên âm như `gg`, `kts` và các chữ `vl`, `cbi`, `csi`, `gru`, `shi`, `shu`, `prô` giữ nguyên, nhưng vài chữ như `gro` có thể bị đổi, bấm Backspace ngay để trả lại. Chưa test trong app thật.',
        source: '',
        pr: 1492,
      },
      {
        claim: 'Khi bật Đoán dấu, Ngó Sen xét các chữ xung quanh để giữ từ không dấu khi phù hợp, như `hear it` giữ nguyên, còn `toi it khi di` vẫn ra `ít`. Trên bộ câu thử của bàn phím Android có chen tiếng Anh, 277 chữ được giữ đúng và 14 chữ bị hỏng. Chưa test trong app thật trên Linux.',
        source: '',
        pr: 1485,
      },
      {
        claim: 'Khi gõ Telex hoặc bật Sửa chữ gõ sai, Ngó Sen giữ nguyên 43 từ kỹ thuật, gồm lệnh Linux, từ lập trình và tên ký hiệu LaTeX. Những từ trùng cách gõ chữ Việt như `conf` và `tar` vẫn ra `còn` và `tả`. Đã test `docx const passwd` trong Firefox, Chrome và LibreOffice Writer trên Ubuntu 24.04 GNOME (X11).',
        source: '',
        pr: 1494,
      },
      {
        claim: 'Khi bật Tự viết hoa, ô nhập chữ và ô tìm kiếm trong cửa sổ cài đặt GTK giữ nguyên chữ bạn gõ, trừ ô “Gõ vào đây để thử”. Gõ tắt đã lưu thành `Kg` không tự đổi lại, cửa sổ Qt chạy qua IBus vẫn có thể bị viết hoa. Ngó Sen cũng ngừng tự viết hoa ở ô của app khác khi app báo ô đó không muốn tự viết hoa. Đã test GTK trên Ubuntu 24.04 GNOME (X11), chưa test Qt, KDE hay Wayland.',
        source: '',
        pr: 1482,
      },
      {
        claim: 'Khi bật Ký hiệu LaTeX, lệnh `\\alpha` đổi thành `α` cả sau Delete, Backspace hoặc Ctrl+A trong ô trống mà Ngó Sen đọc được chữ. Đã test trong Firefox trên Ubuntu 24.04 GNOME (X11). Khi đặt phím mở menu chế độ là v, dòng gõ chữ v nay ghi “[f] Gõ v”, bấm f để gõ v.',
        source: '',
        pr: 1482,
      },
      {
        claim: 'Khi dời phím dấu qua dấu cách về chữ trước, Ngó Sen giữ đủ chữ cái của tên riêng hay từ tiếng Anh trong danh sách giữ nguyên. Gõ `truowc sitka` ra `trước sitka`, `hieeu samadhi` ra `hiếu samadhi`, kể cả ở ô chỉ sửa khi bấm Space. Chỉ áp dụng ở ô báo lại chữ cho Ngó Sen, như Firefox và LibreOffice Writer (đã test trên Ubuntu 24.04 GNOME X11). Chrome trên X11 và terminal không báo chữ nên giữ nguyên như gõ.',
        source: '',
        pr: 1507,
      },
      {
        claim: 'Khi tắt tiếng Việt mà bật “Gõ tắt trong chế độ "Tắt"”, Ngó Sen thay hết chữ đã gõ khi bung gõ tắt, còn chữ ngoài bảng gõ tắt như `tienf` giữ nguyên. Trong Firefox, gõ tắt bung khi ô báo đúng chữ đang gõ ngay trước con trỏ (#1510). Đặt gõ tắt `không` thành `X`, gõ `khoong` rồi Space ra `X` trong Firefox, Chrome và LibreOffice Writer khi test trên Ubuntu 24.04 GNOME (X11).',
        source: '',
        pr: 1506,
      },
      {
        claim: 'Sửa chữ gõ sai dùng đúng kiểu bỏ dấu đã chọn, ví dụ tắt “Bỏ dấu kiểu mới (oà, uý)” thì gõ `tooi kjoer` ra `tôi khỏe`. Dấu bạn tự gõ vẫn được giữ nguyên.',
        source: '',
        pr: 1493,
      },
      {
        claim: 'Khi bật Sửa chữ gõ sai, chữ có phụ âm đầu không có trong tiếng Việt như `frong` được giữ nguyên khi bấm Space nếu đã thêm vào “Từ điển tuỳ chỉnh”.',
        source: '',
        pr: 1495,
      },
      {
        claim: 'Khi Sửa chữ gõ sai đổi `tbong` thành `thong` và bạn bấm Backspace trả lại hai lần, Ngó Sen nhớ giữ nguyên `tbong`. Nay bấm “Quên” ở danh sách chữ mới đã học thì gõ `tbong` lại ra `thong` như trước khi học. Chưa test trong app thật.',
        source: '',
        pr: 1502,
      },
      {
        claim: 'Ô tìm cài đặt trong cửa sổ GTK bỏ qua dòng mẹo ở đầu trang “Gõ chữ”, nên bấm Enter không còn nhảy tới mẹo có tên cài đặt đang tìm.',
        source: '',
        pr: 1503,
      },
    ],
  },
  {
    version: '1.18.1-1',
    date: '18/12/2026',
    summary:
      'Ký hiệu LaTeX dùng được trong VS Code và Obsidian sau Space hoặc Enter trong cùng ô. Sửa lỗi đổi ký hiệu LaTeX trong LibreOffice Writer và bỏ khung trống có đường viền mờ ở đầu mỗi trang cài đặt GTK.',
    changes: [
      {
        claim: 'Khi bật “Ký hiệu LaTeX” trong app không cho Ngó Sen đọc chữ trong ô như VS Code và Obsidian, gõ lệnh ngay sau Space hoặc Enter vừa bấm trong cùng ô rồi bấm Space để đổi thành ký hiệu. Gõ `ab \\alpha` rồi bấm Space ra `ab α`. Ở đầu ô, ngay sau khi click chuột hoặc với dạng `$...$`, lệnh vẫn giữ nguyên. Dạng `$...$` chỉ đổi ở ô mà Ngó Sen đọc được chữ, vì editor có thể tự chèn dấu `$` đóng. Đã test trên Ubuntu 24.04 GNOME (X11) với VS Code và Obsidian, còn Firefox vẫn đổi như trước. Chưa test trên KDE hay Wayland.',
        source: '',
        pr: 1479,
      },
      {
        claim: 'Khi bật “Ký hiệu LaTeX” trong LibreOffice Writer, gõ `ab \\alpha` rồi bấm Space nay ra `Ab α` (Writer tự viết hoa), còn `$\\leq$` ra `≤`. Đã test trên Ubuntu 24.04 GNOME (X11) với LibreOffice 24.2, đổi được 4/4 lệnh (trước đây 0/4). Chưa test trên KDE hay Wayland.',
        source: '',
        pr: 1480,
      },
      {
        claim: 'Cửa sổ cài đặt GTK bỏ khung trống và khoảng trống thừa phía trên dòng Mẹo ở mỗi trang. Đường viền mờ của khung được ghi nhận trên Ubuntu 26.04 (GNOME 50). Trên Ubuntu 24.04 (GNOME 46), khoảng trống thừa đã hết, còn đường viền vốn không thấy trên máy test.',
        source: '',
        pr: 1477,
      },
    ],
  },
  {
    version: '1.18.0-1',
    date: '17/12/2026',
    summary:
      'Thêm Ký hiệu LaTeX bật riêng theo từng app, chấm cam trên biểu tượng khay khi gõ bằng bảng mã cũ và bốn chữ viết tắt khi chat. Trang “Chế độ” gom phím tắt và lựa chọn theo app, tự viết hoa bật sẵn khi mới cài. Gõ tắt có ký hiệu dùng lại được sau Space hoặc Enter trong một số app như VS Code. Sửa lỗi thêm dấu trong Firefox ESR trên X11 và LibreOffice Calc.',
    changes: [
      {
        claim: '“Ký hiệu LaTeX” tắt sẵn, bấm phím \\` rồi `l` để bật cho app đang dùng. Với bảng mã Unicode, gõ `\\alpha` ở đầu chữ rồi Space ra `α`, `$\\leq$` ra `≤`, `\\mathcal{H}` ra `ℋ`, có phân biệt hoa thường (`\\Gamma` ra `Γ`). Công thức gồm nhiều lệnh giữ nguyên. Chỉ dùng được ở ô mà Ngó Sen đọc được chữ, nên app như VS Code, terminal và ô mật khẩu giữ nguyên chữ gõ. Đã test `\\alpha` trong xed và GNOME Text Editor.',
        source: '',
        pr: 1449,
      },
      {
        claim: 'Khi gõ tiếng Việt bằng bảng mã cũ như TCVN3 hay VNI, biểu tượng khay có chấm cam nhỏ ở góc dưới bên phải. Với tiếng Anh hay Unicode tổ hợp, khay hiện biểu tượng thường; nếu đã chọn ảnh riêng, khay hiện ảnh đó.',
        source: '',
        pr: 1462,
      },
      {
        claim: 'Trang “Chế độ” thay chỗ “Theo từng app” ở cột bên trái, “Theo từng app” là tab thứ hai. Tab đầu có “Phím tắt menu chế độ gõ”, “Phím chuyển sang cách gõ kế tiếp” và hai danh sách “Cách gõ”, “Bật thêm theo app”. Mỗi mục bật thêm ghi tên app đã bật, hoặc số lượng nếu có nhiều hơn ba app. Nếu mục vắng trong menu do tuỳ chọn tương ứng đang tắt, có tên tuỳ chọn và nút “Mở cài đặt”. Mới test tự động và qua ảnh chụp màn hình, chưa test trên desktop thật.',
        source: '',
        pr: 1459,
      },
      {
        claim: '“Tự viết hoa đầu câu và đầu dòng” bật sẵn khi mới cài, viết hoa ở đầu ô trống, sau Enter và sau dấu . ! ? có dấu cách theo sau. Người đang dùng giữ thiết lập cũ. Có thể tắt tạm bằng “Tự viết hoa” trong menu khay.',
        source: '',
        pr: 1453,
      },
      {
        claim: 'Khi bật “Bung chữ viết tắt khi chat”, `onl` ra `online`, `đh` ra `đại học` (Telex gõ `ddh`), `ktx` ra `ký túc xá` và `stk` ra `số tài khoản`. Chữ `ĐH` viết hoa luôn giữ nguyên.',
        source: '',
        pr: 1452,
      },
      {
        claim: 'Trong app không cho Ngó Sen đọc chữ trong ô như VS Code, teams-for-linux, Sublime Text và Zed, gõ tắt có ký hiệu (`g.h`, `>=`) bung khi gõ ngay sau Space hoặc Enter vừa bấm trong cùng ô, rồi bấm Space. Ở đầu ô, sau Backspace, Tab, click chuột hoặc chuyển ô, chữ vẫn giữ nguyên. Nếu app dời con trỏ mà Ngó Sen không biết, Space có thể xoá nhầm vài chữ. Nếu editor chèn gợi ý khi gõ dấu chấm trong `g.h`, Space có thể xoá mất một hai chữ cuối của gợi ý, còn gõ tắt toàn ký hiệu như `>=` vẫn bung bình thường.',
        source: '',
        pr: 1465,
      },
      {
        claim: 'Firefox ESR trên X11 không còn làm Ngó Sen ngừng thêm dấu sau vài chữ (`tooi` vẫn ra `tôi`). Khi Firefox báo chữ trễ, chỉ cách xoá trong ô đó bị ảnh hưởng, sang ô khác Ngó Sen lại thay chữ tại chỗ. Nếu Firefox thực sự bỏ sót một lần xoá, Ngó Sen vẫn dùng Backspace trong cả Firefox. Mới test trên lõi gõ và phát lại ca báo lỗi, chưa test trong Firefox thật.',
        source: '',
        pr: 1467,
      },
      {
        claim: 'Khi LibreOffice Calc hiện gợi ý Nhập tự động, gõ `Too` vào cột có chữ `Total` vẫn ra `Tô`, các chữ sau cũng có dấu bình thường. Đã test trên Calc với KDE Plasma và GNOME (đều Wayland), chưa test trên Writer.',
        source: '',
        pr: 1439,
      },
      {
        claim: 'Logo cửa sổ cài đặt và menu app đổi thành hình chữ V gọn như biểu tượng màu trên khay, hai đầu ngó ửng hồng nhẹ.',
        source: '',
        pr: 1458,
      },
      {
        claim: 'Menu chế độ luôn xếp Gõ Sen, Gạch chân và Tắt lên đầu, rồi tới các mục bật thêm theo app. Chỉ kéo thả được trong cùng danh sách, Ngó Sen giữ thứ tự đã chọn trong từng nhóm.',
        source: '',
        pr: 1456,
      },
      {
        claim: 'Trong tab “Chế độ”, khi focus ở ô bật/tắt hoặc nút đặt phím, bấm Alt+↑ hoặc Alt+↓ để dời mục đó trong cùng danh sách. Trong cửa sổ GTK, click chuột phải hoặc bấm phím Menu trên một hàng để chọn “Lên trên” hay “Xuống dưới”. Mới test tự động, chưa test trên desktop thật.',
        source: '',
        pr: 1461,
      },
      {
        claim: 'Khi bật tự viết hoa, lệnh gõ trong terminal vẫn giữ nguyên, như `ls`, Enter rồi `cd` vẫn ra `cd`. Mới test trên lõi gõ với GNOME Terminal, Konsole và kitty giả lập, chưa test trong app thật.',
        source: '',
        pr: 1453,
      },
      {
        claim: 'Nút đặt phím cho một chế độ trong cửa sổ cài đặt Qt tự rộng ra để hiện đủ lời nhắc theo ngôn ngữ đang dùng.',
        source: '',
        pr: 1463,
      },
      {
        claim: 'Sửa chữ gõ sai giữ nguyên thêm 53 tên phần mềm, hãng và giấy tờ như `zalo`, `cccd`, `ibus`, `kde`, cùng chữ chat `kk`. Nếu gõ trượt đúng một chữ trong danh sách, như `ibus` khi định gõ `búi`, chữ đó cũng giữ nguyên. Mới test trên lõi gõ.',
        source: '',
        pr: 1457,
      },
      {
        claim: 'Sửa chữ gõ sai giữ chữ chat trong danh sách kể cả khi bật Đoán dấu, chẳng hạn `ddm`, `vcl` và `miaj` lần lượt ra `đm`, `vcl` và `mịa`. Mới test trên lõi gõ và app giả lập.',
        source: '',
        pr: 1446,
      },
      {
        claim: 'Sau khi bấm Backspace để hoàn tác việc dời phím dấu qua Space, Ngó Sen giữ nguyên chữ bắt đầu bằng phím vừa trả về. Gõ `truowc`, Space, `s`, Backspace rồi `ddi` ra `truowc sddi`. Mới test trên lõi gõ và app giả lập.',
        source: '',
        pr: 1441,
      },
      {
        claim: 'Khi tắt Đoán dấu, Sửa chữ gõ sai giữ nguyên chữ chỉ thiếu dấu thanh. Phím dấu bấm trượt sau Space vẫn thêm dấu cho chữ trước, nên `hieeu rooif` ra `hiểu rồi`. Đã test trên lõi gõ, app giả lập, xed và GNOME Text Editor.',
        source: '',
        pr: 1437,
      },
      {
        claim: 'Khi bật Sửa chữ gõ sai, `cooAn` rồi Space lại ra `cô An`, không còn đổi chữ hoa đầu tên riêng thành phím dấu bấm trượt. Đã test trên lõi gõ, xed và GNOME Text Editor.',
        source: '',
        pr: 1431,
      },
    ],
  },
  {
    version: '1.17.1-1',
    date: '16/12/2026',
    summary:
      'Gọn lại các tuỳ chọn Sửa chữ gõ sai, viết hoa, Emoji và Đoán chữ. Gợi ý chữ dùng được khi chỉ bật Học từ chữ bạn gõ, Cứu chữ vẫn gợi ý dấu khi tắt Đoán dấu, miễn là bật Sửa chữ gõ sai hoặc Học từ chữ bạn gõ. Gõ tắt nhận phím trộn chữ, số và ký hiệu, sửa lỗi mất chữ khi gõ Telex và lỗi sửa dấu trong một số app.',
    changes: [
      {
        claim: '“Sửa chữ gõ sai” chỉ còn một công tắc, khi bật luôn sửa ở mức mạnh nhất, như `tooi chweir` ra `tôi chửi` và Telex `ngay rhyws` ra `ngay thứ`. Mức đã chọn trước đây hết tác dụng. Khi test 113 chữ tiếng Anh, chữ kỹ thuật và tên app gõ sau `xem` ở ô giả lập, chữ bị đổi nhầm thêm là `env` thành `ven`. Ở đa số app, Backspace ngay sau Space lấy lại chữ đã gõ.',
        source: '',
        pr: 1421,
      },
      {
        claim: 'Hai công tắc viết hoa gộp thành “Tự viết hoa đầu câu và đầu dòng”, viết hoa sau dấu . ! ? và dấu cách, sau Enter, ở đầu dòng và đầu ô trống. Menu khay có một ô “Tự viết hoa”; người đã bật riêng viết hoa đầu văn bản vẫn được viết hoa sau cập nhật.',
        source: '',
        pr: 1426,
      },
      {
        claim: 'Mục “Vẫn gõ dd ra đ khi tự khôi phục” đã bỏ, tự khôi phục luôn giữ `đ`.',
        source: '',
        pr: 1426,
      },
      {
        claim: 'Emoji luôn dùng phím ; chọn emoji đầu, Tab chọn emoji thứ hai, phím số chọn các emoji sau, mỗi từ hiện tối đa năm emoji. Hai mục “Phím chọn emoji” và “Số emoji hiện ra” đã bỏ. Với VNI, phím số dùng để bỏ dấu nên chọn các emoji sau bằng chuột.',
        source: '',
        pr: 1427,
      },
      {
        claim: 'Ở trang “Đoán chữ”, chữ được trả về như đã gõ hai lần thì được giữ nguyên. Không còn tuỳ chọn số lần trả về.',
        source: '',
        pr: 1428,
      },
      {
        claim: '“Gợi ý cụm chữ” thành một công tắc bật sẵn, gợi cụm hai chữ. Ai đã tắt thì vẫn tắt.',
        source: '',
        pr: 1428,
      },
      {
        claim: 'Khi tắt Đoán dấu nhưng vẫn bật Sửa chữ gõ sai hoặc Học từ chữ bạn gõ, Cứu chữ vẫn gợi ý dấu cho chữ không dấu (`di hoc` → `đi học`), bấm Enter để nhận. Trong terminal, Cứu chữ chỉ gợi ý dấu khi bật “Đoán cả trong terminal”.',
        source: '',
        pr: 1420,
      },
      {
        claim: 'Công tắc “Biết ca dao, tục ngữ và thơ xưa” vẫn hiện khi tắt Đoán dấu nếu bật Sửa chữ gõ sai hoặc Học từ chữ bạn gõ. Ô gợi ý vẫn đưa phần còn lại của câu ca dao gõ có dấu, chữ đã gõ giữ nguyên.',
        source: '',
        pr: 1420,
      },
      {
        claim: 'Gợi ý chữ hiểu cả chữ phía trước gõ không dấu khi tắt Đoán dấu, như `toi di` rồi `h` gợi `học`. Chữ đã gõ trên màn hình vẫn giữ nguyên.',
        source: '',
        pr: 1425,
      },
      {
        claim: 'Gợi ý chữ và gợi ý cụm chữ dùng được khi tắt cả Đoán dấu lẫn Sửa chữ gõ sai, miễn là bật “Học từ chữ bạn gõ”.',
        source: '',
        pr: 1413,
      },
      {
        claim: 'Phím gõ tắt có thể trộn ký hiệu với chữ không dấu và số, như `g.h` ra `GitHub`, `l.a` ra `L.A` và `G.H` ra `GITHUB`. Gõ ở đầu chữ rồi bấm Space trong app mà Ngó Sen đọc được chữ trong ô; terminal và ô mật khẩu giữ nguyên. Cụm có chữ bị Telex đổi khi gõ hoặc phần trước ký hiệu đã là một gõ tắt thì không bung cả cụm.',
        source: '',
        pr: 1411,
      },
      {
        claim: 'Khi bật Đoán dấu và tắt Sửa chữ gõ sai, bấm Space sau chữ như `vscode` hay `shopee` nhanh hơn, chữ vẫn ra như cũ. Mới đo trên lõi gõ.',
        source: '',
        pr: 1424,
      },
      {
        claim: 'Bấm Space sau chữ lạ như tên lệnh hay tên miền nhanh hơn khi bật Sửa chữ gõ sai, chữ vẫn ra như cũ. Mới đo trên lõi gõ.',
        source: '',
        pr: 1392,
      },
      {
        claim: 'Khi bật Sửa chữ gõ sai, nếu ngừng gõ một lúc trước khi bấm Space sau chữ lạ như `localhost`, dấu cách được xử lý nhanh hơn. Mới đo trên lõi gõ với app giả lập, chưa đo trong app thật.',
        source: '',
        pr: 1398,
      },
      {
        claim: 'Gõ `huowang` rồi bấm Space ra `huơ ang` ở nơi Đoán dấu không sửa chữ gõ sai. Đã test trên lõi gõ, app giả lập, xed và GNOME Text Editor khi tắt cả Đoán dấu, Sửa chữ gõ sai và Học từ chữ bạn gõ.',
        source: '',
        pr: 1430,
      },
      {
        claim: 'Ở ô mà Ngó Sen xoá được chữ bằng Backspace, gõ `bowvow` rồi Space lại ra `bơ vơ`, `taamtw` ra `tâm tư` và `ddovo` ra `đo vo`, không còn mất chữ cái. Một số chữ trượt phím dấu mà phím sau chỉ thêm hay đổi dấu như `buwdowc` (ý là `bước`) không còn được sửa theo cách này. Đã test `bowvow` trong xed và GNOME Text Editor, các trường hợp còn lại mới test trên lõi gõ.',
        source: '',
        pr: 1423,
      },
      {
        claim: 'Trong herdr-app trên Hyprland, Gõ Sen thôi chờ app báo chữ mới nếu app liên tiếp báo lại chữ cũ. Một hai lần sửa dấu đầu trong ô vẫn có thể khựng, gõ nhanh ở chữ thứ hai vẫn có thể ra chữ thô. Mới test trên lõi gõ với app giả lập, chưa test trong herdr-app.',
        source: '',
        pr: 1419,
      },
      {
        claim: 'Ở trang “Gõ tắt” của cửa sổ Qt, bấm Enter trong ô “Từ đầy đủ” kiểm tra phím gõ tắt giống nút “Thêm”, tránh lưu phím không hợp lệ như `g:h` rồi đọc sai khi nhập lại danh sách.',
        source: '',
        pr: 1415,
      },
      {
        claim: 'Nếu app bôi đen gợi ý ngay sau chữ vừa gõ và Ngó Sen đọc được chữ trong ô, Enter chọn gợi ý của app thay vì bung gõ tắt, như chọn `github.com` trên thanh địa chỉ Helium. Trong ô chat không có gợi ý, Enter vẫn bung gõ tắt.',
        source: '',
        pr: 1407,
      },
      {
        claim: 'Telex giữ đủ chữ cái trong khoảng 1.200 chữ tiếng Anh trong danh sách, như `cassis` và `ruffianisms`. Gõ `iss` nay ra `iss`; muốn gõ `is` hay `us`, gõ `i` hay `u`, bấm rồi thả Ctrl, gõ `s`. Phím thêm dấu thanh vẫn như cũ, `bas` ra `bá`. Khi bật Sửa chữ gõ sai, vài chữ hiếm như `coss` vẫn có thể bị đổi thành `có`.',
        source: '',
        pr: 1401,
      },
      {
        claim: 'Gõ tắt bằng ký hiệu như `>=` bung lại sau khi xoá chữ bằng Backspace, kể cả khi vừa xoá trắng ô, nếu app kịp báo chữ trong ô sau mỗi phím.',
        source: '',
        pr: 1405,
      },
      {
        claim: 'Nếu app báo có dấu ngoặc đóng hay dấu nháy ngay sau con trỏ, gõ đúng dấu đó thì gõ tắt giữ nguyên chữ gõ, tránh xoá nhầm dấu ngoặc app tự thêm.',
        source: '',
        pr: 1409,
      },
      {
        claim: 'Gõ Sen trong rusty-teams và Zed trên X11 hiện chữ có dấu nhanh hơn, hầu như hết chớp khi sửa dấu. Đã đo trên máy ảo Ubuntu 24.04 (X11); trên Wayland hai app giữ cách gõ cũ.',
        source: '',
        pr: 1418,
      },
    ],
  },
  {
    version: '1.17.0-1',
    date: '14/12/2026',
    summary:
      'Khi bật Sửa chữ gõ sai và gõ Telex, Ngó Sen sửa dấu cách bấm sớm hoặc trễ một phím sau khi bạn gõ xong chữ sau: “truowc sddi” ra “trước đi”, “lamfv ieecj” ra “làm việc”. Trang Gõ tắt nhận ký hiệu trên bàn phím, như “>=” ra “≥”, trong những app Ngó Sen đọc được chữ trong ô. Từ điển thêm 135 chữ hay gặp khi chat, như “gòi”, “chời” và “zậy”. Khi tắt cả Đoán dấu lẫn Sửa chữ gõ sai, Ngó Sen vẫn học chữ có dấu bạn gõ nhưng không đổi chữ nào.',
    changes: [
      {
        claim: 'Khi gõ Telex, “Sửa chữ gõ sai” sửa được dấu cách bấm lệch một phím. Bấm cách sớm làm phím dấu lọt sang chữ sau: `truowc sddi` thành `trước đi`, `nguoif wddi` thành `người đi`. Bấm trễ làm phím đầu của chữ sau dính vào chữ trước: `lamfv ieecj` thành `làm việc`. Chữ đổi khi gõ xong chữ sau, và chỉ khi dời phím làm cả hai thành chữ; gõ không dấu như `biet sao` vẫn giữ nguyên. Bấm Backspace ngay sau đó thì cả hai chữ về như đã gõ. Việc sửa này chỉ chạy ở ô báo chữ kịp lúc; ô đi qua IBus thì giữ nguyên chữ đã gõ.',
        source: '',
        pr: 1363,
      },
      {
        claim: 'Trên Wayland, phím dấu hoặc phụ âm cuối gõ ngay sau dấu cách về chữ trước liền, không chờ chữ sau: `dduowc j` thành `được `. Phím mở đầu một chữ viết tắt khi chat (`s`, `c`, `m`, `n`, `t` với bảng có sẵn) vẫn chờ chữ sau. Trên X11 và GNOME, phím cũng chờ chữ sau. Bấm Backspace ngay sau đó thì phím về chỗ đã gõ.',
        source: '',
        pr: 1365,
      },
      {
        claim: 'Chữ trước dấu cách còn thiếu dấu mà chữ sau bắt đầu bằng phím dấu hoặc phụ âm cuối thì cả hai chữ đều được sửa: `hieeu rooif` thành `hiểu rồi`, `truowc sao` thành `trước sao`, không còn ra `hiểu ồi` hay `trước ao`.',
        source: '',
        pr: 1368,
      },
      {
        claim: 'Gõ tắt đặt được bằng ký hiệu trên bàn phím, như `>=` thành `≥`, `+-` thành `±`, `!=` thành `≠`, cả khi thêm từ tệp. Gõ tắt ký hiệu chỉ đổi khi đứng đầu chữ và có dấu cách ngay sau, ở những app Ngó Sen đọc được chữ trong ô (hầu hết app). Gõ `a>=b` liền chữ, gõ trong terminal hay ô mật khẩu thì vẫn giữ nguyên.',
        source: '',
        pr: 1384,
      },
      {
        claim: 'Từ điển thêm 135 chữ hay gặp khi chat mà trước đây gõ ra nguyên phím: kiểu nói (`gòi`, `chời`, `hèng`, `mềnh`, `ngừi`, `moá`), teencode (`zị`, `zậy`, `pạn`, `kím`) và vài chữ lóng (`sịp`, `zú`, `chừi`).',
        source: '',
        pr: 1376,
      },
      {
        claim: 'Công tắc “Học từ chữ bạn gõ” nay chạy riêng: tắt cả Đoán dấu lẫn Sửa chữ gõ sai thì Ngó Sen vẫn học chữ có dấu bạn gõ, chỉ không đổi chữ nào và không tự thay chữ đã học. Ai chưa từng nhận thông báo học chữ sẽ được báo một lần khi bắt đầu học. Muốn thôi thì tắt công tắc này ở trang “Đoán chữ”.',
        source: '',
        pr: 1375,
      },
      {
        claim: 'Ở trang “Gõ tắt”, từ viết tắt hoặc chỉ gồm chữ và số, hoặc chỉ gồm ký hiệu như `>=`, không có dấu cách hay dấu hai chấm, và không bắt đầu bằng `#` hoặc `;`.',
        source: '',
        pr: 1385,
      },
      {
        claim: 'Gõ Sen trong Firefox không còn làm hỏng chữ khi bấm dồn hai phím: ở khung trả lời của voz.vn, gõ `bieenr` nhanh từng ra `bển n` thay vì `biển`. Firefox có thể xoá chữ trước khi phím vừa gõ tới ô, nên Ngó Sen nay dùng Backspace thay vì xoá theo bản chữ Firefox báo trễ.',
        source: '',
        pr: 1366,
      },
      {
        claim: 'Gõ `xinhj` ra `xịnh` ngay từ lần đầu, không còn trả về phím như trước khi chữ này vào từ điển.',
        source: '',
        pr: 1377,
      },
      {
        claim: 'Chữ gõ phím dấu sớm mà bảng sửa lỗi lại coi là chữ có thật, như `cso`, nay được sửa thành `có` (cả `Cso` đầu câu thành `Có`); chữ tiếng Anh như `bro` và chữ viết hoa toàn bộ như `CSO` vẫn giữ nguyên.',
        source: '',
        pr: 1387,
      },
      {
        claim: 'Chạm nhầm phím cạnh phím dấu giữa chữ, như `huowang` (a thay cho s), nay ra `hướng` thay vì tách thành `huơ ang`.',
        source: '',
        pr: 1381,
      },
      {
        claim: 'Khi Đoán dấu không thêm dấu, chữ gõ lệch được sửa giữ lại dấu mà chính các phím gõ ra: `ueng` chạm sát `r` thành `ủng` (không còn ra `ung`), `khoong` gõ lệch thành `không` thay vì `khong`.',
        source: '',
        pr: 1361,
      },
      {
        claim: 'Gõ `duaanr` ra `duẩn` (như Lê Duẩn), không còn trả về phím vì từ điển thiếu chữ này.',
        source: '',
        pr: 1380,
      },
      {
        claim: '`ngosen-check`, `ngosen-save-log`, `ngosen-toggle` và cửa sổ cài đặt nay chạy bằng Python của hệ thống, không còn lỗi `No module named \'dbus\'` khi máy có Python khác (như của Homebrew) đứng trước trong `PATH`.',
        source: '',
        pr: 1382,
      },
      {
        claim: 'Bản IBus: trong Hylki trên GNOME, gõ `ddaafu` nay ra `đầu` ngay cả khi chữ ký bên dưới con trỏ có chữ `d`.',
        source: '',
        pr: 248,
        repo: IBUS_REPO,
      },
      {
        claim: 'README và trang Gợi ý chữ trong cửa sổ cài đặt ghi đúng là Gợi ý chữ chạy khi bật Đoán dấu hoặc “Sửa chữ gõ sai”, thay vì chỉ ghi “cần bật Đoán dấu”.',
        source: '',
        pr: 1353,
      },
    ],
  },
  {
    version: '1.16.0-1',
    date: '13/12/2026',
    summary:
      'Trang “Gõ tắt” thêm và lưu danh sách dùng chung với Unikey, EVKey và ibus-bamboo. Chữ viết tắt khi chat có thêm 13 chữ và nằm chung bảng với gõ tắt của bạn, có thể bật hoặc tắt từng chữ. Gõ tắt bằng chữ thường giữ chữ hoa đã lưu. Dấu chấm và dấu phẩy cũng có thể bỏ phím thừa hoặc tách từ như Space. Gợi ý chữ chạy lại khi tắt Đoán dấu mà vẫn bật “Sửa chữ gõ sai”.',
    changes: [
      {
        claim: 'Trang “Gõ tắt” có “Thêm từ tệp…” và “Lưu ra tệp…” (GTK ghi “Thêm…” và “Lưu…”). Danh sách dùng chung với Unikey, EVKey và ibus-bamboo (`ukmacro.txt`, `evkmacro.txt`). Nếu file ghi nghĩa khác, Ngó Sen giữ nghĩa của bạn trừ khi bạn chọn “Dùng nghĩa trong tệp”. Bấm “Hoàn tác” để trả bảng về như trước.',
        source: '',
        pr: 1321,
      },
      {
        claim: 'Trang “Gõ tắt” gộp chữ viết tắt khi chat và gõ tắt của bạn vào một bảng. Cột “Bung” bật hoặc tắt từng chữ. Cột “Nguồn” ghi “Của bạn” hoặc “Có sẵn”. Lọc bằng “Hiện:” để xem tất cả, chữ của bạn, chữ có sẵn hoặc chữ đang tắt. Khi gõ tắt đang bật, mục có sẵn hiện mờ nếu trùng gõ tắt của bạn.',
        source: '',
        pr: 1315,
      },
      {
        claim: 'Có thêm 13 chữ viết tắt khi chat gồm `bth`, `bthg` (bình thường), `klq` (không liên quan), `lsao` (làm sao), `mqh` (mối quan hệ), `ntin` (nhắn tin), `nvay` (như vậy), `qhe` (quan hệ), `qtrong` (quan trọng), `sdung` (sử dụng), `vde` (vấn đề), `đky` (đăng ký) và `mxh` (mạng xã hội).',
        source: '',
        pr: 1316,
      },
      {
        claim: 'Bấm Backspace ngay sau dấu cách để lấy lại chữ viết tắt vừa gõ cho lần đó. Lần sau chữ vẫn bung nếu “Bung” còn bật. Muốn giữ nguyên chữ như đã gõ, tắt “Bung” cho chữ đó ở trang “Gõ tắt”. Chữ đã để nguyên từ trước vẫn giữ, và “Quên hết…” ở trang “Đoán chữ” không còn xoá danh sách này.',
        source: '',
        pr: 1313,
      },
      {
        claim: 'Gõ tắt bằng chữ thường nay giữ chữ hoa đã lưu. Ví dụ, gõ `blackpink` ra `BLACKPINK` và gõ `vn` ra `Việt Nam` nếu bạn lưu như vậy.',
        source: '',
        pr: 1340,
      },
      {
        claim: 'Dấu câu cũng có thể bỏ phím thừa hoặc tách từ như Space. Gõ `đượcd,` ra `được,` và `côngty.` ra `công ty.`. Quy tắc này bỏ qua terminal và thanh địa chỉ. Ở chế độ Gạch chân, Enter cũng sửa như vậy. Bấm Backspace ngay sau dấu câu chỉ xoá dấu đó.',
        source: '',
        pr: 1322,
      },
      {
        claim: 'Gợi ý chữ (phím `g` trong menu “\\`”) chạy lại khi tắt Đoán dấu mà vẫn bật “Sửa chữ gõ sai”.',
        source: '',
        pr: 1331,
      },
      {
        claim: 'Ở chế độ Gõ Sen, Enter cũng bỏ phím thừa hoặc tách từ. Ví dụ, gõ `đượcd` rồi bấm Enter ra `được`. Quy tắc này bỏ qua app nhận chữ qua D-Bus hoặc IBus, terminal, thanh địa chỉ và ô vừa đổi focus khi đang sửa chữ.',
        source: '',
        pr: 1327,
      },
      {
        claim: 'Có thể sửa chữ trượt hai hoặc ba phím sang phím bên cạnh, như `rhyws` ra `thứ` (thử nghiệm). Chỉ dùng với Telex và mặc định tắt. Bật “Sửa cả chữ trượt 2–3 phím” ở trang “Đoán chữ”. Ở phần lớn app, bấm Backspace ngay sau khi chữ bị sửa để lấy lại chữ đã gõ.',
        source: '',
        pr: 1328,
      },
      {
        claim: 'Khi tắt “Bung” cho `đky` trong “Gõ tắt”, gõ Telex `ddky` nay ra `đky`.',
        source: '',
        pr: 1334,
      },
      {
        claim: 'Ở chế độ Gõ Sen, bung chữ viết tắt hoặc gõ tắt ngay trước Enter trong LibreOffice Calc không còn làm xuống hai ô. Trong game SDL trên X11, chữ viết tắt cần xoá chữ đã gõ thì không bung khi bấm Enter, để game vẫn nhận được Enter.',
        source: '',
        pr: 1324,
      },
      {
        claim: 'Trên GNOME Wayland, gõ trong trình soạn thảo Froala trên Chrome rồi sang app khác, chế độ Gõ Sen không còn gạch chân mọi chữ ở app đó tới khi khởi động lại Ngó Sen. Lỗi này từng làm Backspace ngay sau dấu cách không mở lại chữ trong Konsole, Ptyxis, và làm Writer mất một dấu cách.',
        source: '',
        pr: 1318,
      },
      {
        claim: 'README trỏ tới `docs/ngosen.conf.example` để tra các khoá trong `~/.config/fcitx5/conf/ngosen.conf`, kèm giá trị mặc định và các giá trị có thể chọn.',
        source: '',
        pr: 1343,
      },
      {
        claim: 'Nếu máy thiếu `fcitx5-configtool`, README có hướng dẫn và mẫu để thêm Ngó Sen vào danh sách bộ gõ trong `~/.config/fcitx5/profile`.',
        source: '',
        pr: 1341,
      },
    ],
  },
  {
    version: '1.15.3-1',
    date: '11/12/2026',
    summary:
      'Đoán dấu nay tắt sẵn. Công tắc mới “Sửa chữ gõ sai” bật sẵn khi cài mới và sửa được lỗi như “xem phmi” thành “xem phim”. Lệnh cài có tuỳ chọn bỏ qua cửa sổ cài đặt. Trên GNOME, lệnh cài và trang “Kiểm tra máy” sửa lỗi app Qt và X11 còn dùng IBus. Trang “Đoán chữ” cho tìm và quên từng chữ mới đã học.',
    changes: [
      {
        claim: 'Đoán dấu nay tắt sẵn vì có thể đổi cả chữ cố ý gõ không dấu, như “mac” thành “mạc”. Khi cập nhật, Ngó Sen tắt Đoán dấu cả khi bạn đã bật. Công tắc mới “Sửa chữ gõ sai” sửa được lỗi trượt phím như “xem phmi” thành “xem phim”; nó bật sẵn khi cài mới, còn khi cập nhật thì bật nếu trước đó bạn để Đoán dấu bật.',
        source: '',
        pr: 1278,
      },
      {
        claim: 'Gói cài chỉ gợi ý Qt hoặc GTK cho cửa sổ cài đặt. Lệnh cài mặc định vẫn cài cửa sổ này. Thêm `--no-settings-window` nếu muốn chỉnh bằng file. Trên Arch, các gói của cửa sổ cài đặt và `fcitx5-configtool` là tuỳ chọn khi cài trực tiếp từ AUR.',
        source: '',
        pr: 1296,
      },
      {
        claim: 'Khi bật Đoán dấu, ở đa số app, chữ không dấu chỉ được thêm dấu lúc bấm Space hoặc ở phím ngay sau đó. Chữ có dấu vẫn có thể được sửa theo các chữ sau. Gõ tiếp thì chữ giữ nguyên. Tên gõ đủ như Hàn Quốc vẫn được thêm dấu.',
        source: '',
        pr: 1300,
      },
      {
        claim: 'Trên GNOME, lệnh cài và nút thiết lập ở trang “Kiểm tra máy” nay đặt fcitx cho app Qt và X11 ngay trong phiên đang chạy.',
        source: '',
        pr: 1291,
      },
      {
        claim: 'Trên GNOME 48 trở lên, extension GNOME Shell của Ngó Sen giữ chữ đang gạch chân khi bạn click sang cửa sổ khác. Chữ được điền khi bạn quay lại đúng cửa sổ đó.',
        source: '',
        pr: 1286,
      },
      {
        claim: 'Trong Firefox trên GNOME Wayland, ở chế độ preedit, bấm Backspace ngay sau Space nay mở lại chữ vừa gõ.',
        source: '',
        pr: 1293,
      },
      {
        claim: 'Trang “Đoán chữ” có mục “Chữ mới đã học”, liệt kê những chữ đã học mà bảng chữ không có (tên riêng, chữ nước ngoài, chữ gõ trượt bị học nhầm), để tìm và quên từng chữ cùng các cụm chứa chữ đó. Mục “Chữ của tôi” cho thêm chữ hoặc cụm chữ giữ lâu dài. Có thể lưu chữ đã học ra file hoặc thêm từ file.',
        source: '',
        pr: 1299,
      },
      {
        claim: '“Sửa chữ gõ sai” giữ nguyên chữ tiếng Anh như “scar”, “bite” và “going”, trừ khi bàn phím cảm ứng báo bạn định bấm phím khác. Với VNI, Ngó Sen tạm giữ nguyên chữ chưa biết khi bạn gõ kèm số để thêm dấu.',
        source: '',
        pr: 1281,
      },
      {
        claim: 'Nếu app Qt hoặc X11 trên GNOME vẫn dùng IBus sau khi từng cài Ngó Sen, bấm “Đặt lại” ở trang “Kiểm tra máy”, rồi đăng xuất và đăng nhập lại.',
        source: '',
        pr: 1294,
      },
      {
        claim: 'Khi bật học, Ngó Sen học cả chữ gõ trượt mà bạn xoá hết trước khi bấm Space. Xoá “chweir” rồi gõ lại “chửi” hai lần thì lần sau gõ “chweir” ra “chửi”. Chỉ học khi chữ gõ lại cách phím đã gõ một hai lần trượt. Việc học bỏ qua terminal và lượt sửa có Ctrl+Backspace ngay sau chữ gõ lại.',
        source: '',
        pr: 1287,
      },
      {
        claim: '“Xuất sao lưu” có thêm ô “Kèm chữ Đoán dấu đã học”, mặc định bỏ trống. File sao lưu nay chỉ bạn đọc được.',
        source: '',
        pr: 1299,
      },
      {
        claim: 'Trên máy thiếu cả Qt lẫn GTK, mở Cài đặt từ khay sẽ báo đường dẫn file cấu hình và lệnh cài Qt để mở cửa sổ cài đặt.',
        source: '',
        pr: 1295,
      },
      {
        claim: 'Trên GNOME có bản sửa lỗi mất chữ của Mutter, chữ đang gạch chân chỉ được điền một lần khi quay lại cửa sổ.',
        source: '',
        pr: 1302,
      },
      {
        claim: 'Ở mức “Mạnh”, “Sửa chữ gõ sai” nay sửa cả chữ thừa một phím nằm cạnh phím đúng, như “chweir” thành “chửi”.',
        source: '',
        pr: 1283,
      },
      {
        claim: 'Ngó Sen bỏ qua khi học chữ gõ trượt mà bỏ dấu đi sẽ trùng chữ tiếng Anh, như “ápps”. Chữ đã học nhầm từ trước vẫn còn cho tới khi bạn quên nó.',
        source: '',
        pr: 1280,
      },
    ],
  },
  {
    version: '1.15.2-1',
    date: '10/12/2026',
    summary:
      'Có thể chọn emoji bằng một phím. Khi bật học, Đoán dấu nhớ các lượt sửa chữ và những chữ cần giữ nguyên qua lần khởi động lại. Gõ “ae@gmail.com” ra đúng như đã gõ. Cửa sổ cài đặt giữ dữ liệu khi fcitx5 chưa trả lời. Ở kiểu icon màu, icon tiếng Anh là chữ E vẽ bằng mầm ngó sen, còn icon tiếng Việt có chót mầm ửng hồng đào.',
    changes: [
      {
        claim: 'Bấm “;” lấy emoji đầu, Tab lấy ô thứ hai, phím số lấy các ô sau. Khi chỉ có một emoji, “;” và Tab đều chọn ô đó. Backspace ngay sau khi chọn lấy lại chữ. Trang “Emoji” có “Phím chọn emoji”, gồm cách “Tab mở danh sách, rồi bấm số” cho VNI, và “Số emoji hiện ra”.',
        source: '',
        pr: 1252,
      },
      {
        claim: 'Khi bật học, trả chữ đã đổi về đúng như gõ đủ số lần bằng Backspace hoặc Ctrl thì Đoán dấu giữ nguyên chữ đó ở mọi ô, kể cả sau khi khởi động lại. Bấm “Quên hết…” để xoá danh sách này.',
        source: '',
        pr: 1256,
      },
      {
        claim: '“Giữ chữ như đã gõ khi trả về” có ba mức “Một lần”, “Hai lần” và “Ba lần”, mặc định “Hai lần”. Khi cập nhật, “Một lần” giữ nguyên, “Ba lần” chuyển sang “Hai lần”, còn “Năm lần” và “Không bao giờ” chuyển sang “Ba lần”.',
        source: '',
        pr: 1258,
      },
      {
        claim: 'Khi bật học, Đoán dấu tính cả lượt bạn bấm Backspace vào chữ sai rồi chọn chữ đúng trong khung gợi ý. Ngó Sen học sau hai lượt sửa liền và nhớ lượt đầu qua lần khởi động lại.',
        source: '',
        pr: 1268,
      },
      {
        claim: 'Nhật ký gõ nay ghi lý do khi Ngó Sen chuyển sang gõ không dấu: app làm sai một lần xoá, một chữ được giữ nguyên như gõ, hoặc tiếng Việt vừa bị tắt bằng phím tắt hay menu. Nhờ vậy nhật ký bạn gửi lên cho biết vì sao bị mất dấu, kể cả khi lúc đó không bật nhật ký fcitx5.',
        source: '',
        pr: 1263,
      },
      {
        claim: 'Gõ `ae@gmail.com`, `ko_x` hay `ko/x` nay ra đúng như gõ. Chữ tắt có sẵn khi chat chỉ bung sau Space, Enter hoặc một trong các dấu `, . ! ? ; : ( ) ] } " \' * ~ |`. Chữ tắt tự thêm vẫn bung sau mọi dấu.',
        source: '',
        pr: 1267,
      },
      {
        claim: 'Khi fcitx5 chưa trả lời, cửa sổ cài đặt báo lỗi đọc và giữ nguyên gõ tắt, keymap tuỳ chỉnh và từ khoá emoji. Các trang “Gõ chữ”, “Đoán chữ” và “Emoji” chỉ báo “Chưa bật ở app nào.” khi đọc được danh sách app trống.',
        source: '',
        pr: 1262,
      },
      {
        claim: 'Sau lỗi đọc gõ tắt, keymap hoặc từ khoá emoji, cửa sổ cài đặt tự đọc lại khi fcitx5 trả lời, lúc bạn click vào cửa sổ hoặc sau một lần lưu. Trong lúc chờ, nút “Xuất…” của từ khoá emoji giữ nguyên file đã chọn.',
        source: '',
        pr: 1266,
      },
      {
        claim: 'Ở kiểu icon màu, icon trên khay khi tắt tiếng Việt nay là chữ E xanh và kem vẽ bằng mầm ngó sen.',
        source: '',
        pr: 1274,
      },
      {
        claim: 'Ở kiểu icon màu, hai chót mầm trên icon tiếng Việt nay ửng hồng đào, giống icon cửa sổ cài đặt.',
        source: '',
        pr: 1275,
      },
      {
        claim: 'Trang “Emoji” có công tắc “Từ khoá có sẵn” và nút “Bật hết” và “Tắt hết” cho từng emoji. Công tắc tắt sẵn khi cài mới và giữ bật khi cập nhật.',
        source: '',
        pr: 1252,
      },
      {
        claim: 'Bấm Backspace ngay sau khi Đoán dấu đổi chữ nay lấy lại chữ đã gõ cả khi có số theo sau, như “chặt1” về “chat1”; lần test phát hành chưa thấy được việc này trong xed và Firefox. Khi bật học, lượt trả lại này cũng được tính vào số lần cần để giữ nguyên chữ.',
        source: '',
        pr: 1257,
      },
      {
        claim: 'Nếu bạn đã bấm Backspace trả “không” về “ko” hai lần liền trong một app, Ngó Sen giữ “ko” cả khi gõ ở app khác, kể cả khi có lượt lưu file thất bại.',
        source: '',
        pr: 1264,
      },
      {
        claim: 'App đi qua IBus, như Firefox Flatpak, dùng chung tên và lựa chọn theo app với khi đi đường khác. Luật đã lưu dưới tên cũ vẫn có hiệu lực. Trang “Theo từng app” gộp hai tên thành một app.',
        source: '',
        pr: 1261,
      },
      {
        claim: 'Trang “Theo từng app” hiện ngôn ngữ đã nhớ cho từng app cả khi fcitx5 còn chạy Ngó Sen cũ hơn version 1.13.',
        source: '',
        pr: 1262,
      },
      {
        claim: 'Ngó Sen giữ lại các lựa chọn theo từng app nếu máy hết chỗ trống hoặc fcitx5 bị tắt ngang lúc lưu.',
        source: '',
        pr: 1259,
      },
      {
        claim: 'Gõ “gieefgs” rồi bấm Space ra “giếng”. Bấm Backspace lấy lại “giềgs” rồi bấm Space lần nữa thì chữ vẫn là “giềgs”.',
        source: '',
        pr: 1240,
      },
      {
        claim: 'Trong Gõ Sen với Telex, nếu “mess” hiện đúng như gõ, bấm Backspace còn “mes” rồi gõ “c” nay ra “mesc”.',
        source: '',
        pr: 1245,
      },
      {
        claim: 'Với Telex, gõ “isS”, bấm Backspace rồi gõ “h” nay ra “ih”, như khi gõ “iss”.',
        source: '',
        pr: 1235,
      },
      {
        claim: 'Với Telex, gõ tắt nay bung khi bấm Enter, hoặc Tab ở chế độ Preedit, cả với chữ tắt mà Telex sẽ thêm dấu khi gõ. Ví dụ, nếu đặt “rose” thành “X”, gõ “rose” rồi bấm Enter sẽ ra “X”.',
        source: '',
        pr: 1246,
      },
      {
        claim: 'Đoán dấu không còn học lại chữ đang gõ dở lúc bấm “Quên hết…”.',
        source: '',
        pr: 1234,
      },
      {
        claim: 'Nếu bấm “Quên hết…” khi khung gợi ý đang hiện, phím “;” hoặc phím số bấm tiếp theo nay gõ ra trong ô.',
        source: '',
        pr: 1260,
      },
      {
        claim: 'Ngó Sen nhớ terminal trong trang dùng xterm.js cả khi app chuyển từ đường IBus sang đường khác, nên gõ đúng ngay từ những chữ đầu.',
        source: '',
        pr: 1265,
      },
    ],
  },
  {
    version: '1.15.1-1',
    date: '08/12/2026',
    summary:
      'Ngó Sen nay nhận cú click trong app X11 trên máy big-endian (s390x). Extension GNOME Shell có phần cần thiết để bản IBus đã sửa engine gõ đúng trong LibreOffice giao diện X11 trên GNOME Wayland. Gõ Sen với Telex sửa lỗi chữ “s” đã xoá hiện lại khi gõ tiếp.',
    changes: [
      {
        claim: 'Trên máy big-endian (s390x), Ngó Sen nay nhận cú click trong app X11. Click ra ngoài nay đóng menu “\\`”, và gõ tiếp sau khi click sang chỗ khác không còn xoá nhầm chữ.',
        source: '',
        pr: 1225,
      },
      {
        claim: 'Extension GNOME Shell của `fcitx5-ngosen` 1.15.1 nay cho bản IBus nhờ bấm Backspace. Để hết lỗi gõ “chungs” ra “Chunúng” trong LibreOffice giao diện X11 trên GNOME Wayland, cần cả extension này và engine IBus đã sửa. Bản `ibus-ngosen` 1.6.5 chưa dùng tính năng này.',
        source: '',
        pr: 1229,
      },
      {
        claim: 'Trong Gõ Sen với Telex, nếu gõ “iss” hiện “í” rồi “is”, bấm Backspace còn “i” rồi gõ “h” nay ra “ih”.',
        source: '',
        pr: 1232,
      },
    ],
  },
  {
    version: '1.15.0-1',
    date: '08/12/2026',
    summary:
      'Đoán dấu nay bật sẵn ở mức “Thận trọng”, tự thêm dấu, sửa phím gõ nhầm và học từ chữ bạn gõ. Ở hầu hết app, bấm Backspace ngay sau dấu cách để lấy lại đúng chữ đã gõ. Bấm “`” rồi “g” để bật Gợi ý chữ cho từng app. Vì gõ trên bàn phím máy tính khác gõ trên bàn phím cảm ứng, đừng kỳ vọng nhiều vào Gợi ý chữ, và nếu thích dùng và thấy có ích, bạn có thể mở issue báo lỗi hoặc góp ý để gợi ý đúng hơn. Đoán dấu biết thêm tên người, nơi chốn và có công tắc “Biết ca dao, tục ngữ và thơ xưa”. Chữ viết tắt khi chat tự bung, như “ko” thành “không”. Trong Gõ Sen, bôi đen một câu không dấu rồi bấm phím Cứu dấu để thêm dấu cả câu. Trang “Theo từng app” gom các lựa chọn đã đặt riêng cho mỗi app.',
    changes: [
      {
        claim: 'Đoán dấu bật sẵn ở mức sửa “Thận trọng”. Lần đầu, Ngó Sen báo rằng ở hầu hết app, bấm Backspace ngay sau dấu cách sẽ lấy lại đúng chữ đã gõ. Có thể tắt ở trang “Đoán chữ”.',
        source: '',
        pr: 1213,
      },
      {
        claim: 'Trang “Đoán chữ” có phần thêm dấu và sửa phím gõ nhầm với ba mức sửa. Gõ “toi di hoc” ra “toi đi học”, gõ “tôi khong biet” ra “tôi không biết”. Nếu câu đã có chữ bạn tự gõ dấu, chữ không dấu hợp lệ như “thay” trong “tôi thay pin” được giữ nguyên. Việc học bật sẵn, có thông báo một lần và có nút “Xem”, “Quên hết”. Ngó Sen không học chữ bung ra từ gõ tắt. Muốn dùng Đoán dấu trong terminal thì bật “Đoán cả trong terminal”. Gói cài có sẵn bảng đoán dấu 12 MB, dùng được khi không có mạng.',
        source: 'Gồm #1062, #1068, #1153, #1172.',
        pr: 1034,
      },
      {
        claim: 'Gợi ý chữ cần bật Đoán dấu và được bật riêng cho từng app bằng “\\`” rồi “g”. Khung dưới con trỏ xếp tối đa năm gợi ý trên một hàng. Bấm “;” lấy ô đầu, Tab lấy ô thứ hai, “1”, “2”, “3” lấy ba ô sau, hoặc click vào chữ. Phím số chỉ chọn sau khi đã gõ ít nhất hai chữ cái và không chọn nếu kiểu gõ dùng phím đó để bỏ dấu. Bấm nhanh Ctrl trước để gõ số. Bấm Backspace ngay sau khi chọn để lấy lại chữ đã gõ, trừ Firefox trên KDE Wayland: ở đó Backspace chỉ xoá dấu cách. Dấu câu như “.”, “,”, “!”, “?” hay “)” thay dấu cách có sẵn sau chữ chọn, còn Space không thêm dấu cách thứ hai. Khung không hiện trong terminal, ô mật khẩu và thanh địa chỉ. Trang “Theo từng app” liệt kê các app đã bật để tắt từng app. Khung ưu tiên chữ bạn hay gõ trong cùng cụm, lọc chữ viết sai và chỉ hiện một cách viết trong 19 cặp như “lý” và “lí”. Bấm “Quên hết” để khung quên chữ đã học. Gõ trên bàn phím máy tính khác gõ trên bàn phím cảm ứng nên đừng kỳ vọng nhiều vào Gợi ý chữ; nếu thích dùng và thấy có ích, bạn có thể mở issue báo lỗi hoặc góp ý để gợi ý đúng hơn.',
        source: 'Gồm #1073, #1076, #1077, #1078, #1079, #1080, #1092, #1095, #1099, #1116, #1117, #1119, #1122, #1124, #1133.',
        pr: 1072,
      },
      {
        claim: 'Mục “Gợi ý cụm chữ” ở trang “Đoán chữ” thay cho “Số gợi ý”. Mặc định gợi ý cụm 2 chữ, như “cong” gợi “công ty” và “cộng hoà”. Chọn “3 chữ (thử nghiệm)” để thêm chữ thứ ba khi đủ chắc, hoặc chọn “Tắt” để bỏ gợi ý cụm. Khung luôn có tối đa năm ô.',
        source: '',
        pr: 1209,
      },
      {
        claim: 'Trên GNOME, khung gợi ý chữ hiện cả trong Chrome, Chromium và app Electron như VS Code.',
        source: '',
        pr: 1177,
      },
      {
        claim: 'Chữ viết tắt khi chat mặc định tự bung, như “ko” thành “không”, “dc” thành “được” và “cviec” thành “công việc”. Lần đầu bung có thông báo. Bấm Backspace ngay sau dấu cách để lấy lại chữ đã gõ. Nếu lấy lại hai lần liền, Ngó Sen sẽ giữ nguyên chữ tắt đó cho đến khi bấm “Bung lại”. Trang “Gõ tắt” có danh sách chữ tắt và công tắc “Bung chữ viết tắt khi chat”. Mặc định chữ tắt không bung trong terminal, ô mật khẩu, ô địa chỉ và ở kiểu Gạch chân trong app không gửi surrounding text. Trong VS Code và các editor cùng họ, chữ tắt bung ở ô soạn thảo, còn Gõ Sen nhận ra terminal gắn sẵn từ chữ thứ hai.',
        source: 'Gồm #1040, #1042, #1043, #1045, #1046, #1048, #1049, #1051.',
        pr: 1039,
      },
      {
        claim: 'Cứu dấu thêm dấu cho cả câu đang bôi đen. Bôi đen “toi go phim” rồi bấm “w” với Telex, hoặc “7” hay “8” với VNI, để ra “tôi gõ phím”. Dùng được với phần bôi đen từ hai từ trở lên trên cùng một dòng, tối đa 300 ký tự, ở kiểu Gõ Sen với bảng mã Unicode và app có surrounding text. Tắt Đoán dấu vẫn dùng được.',
        source: '',
        pr: 1150,
      },
      {
        claim: 'Cứu dấu cả câu hiện tối đa ba cách viết cho từng từ chưa chắc, kèm các từ bên cạnh và vị trí trong danh sách cần chọn. Nếu chỉ thêm dấu, Ngó Sen điền trước cách đoán tốt nhất. Bấm “←” hoặc “→” để đổi cách viết, Enter để giữ và sang từ tiếp theo, hoặc click vào cách viết muốn chọn. Sau một trong các thao tác đó, gõ tiếp sẽ bắt đầu từ mới sau câu. Tab, Esc hoặc phím Cứu dấu vừa dùng sẽ thay phần bôi đen bằng ký tự của phím đó.',
        source: '',
        pr: 1151,
      },
      {
        claim: 'Trang “Theo từng app” liệt kê app có chế độ gõ riêng, Emoji, Teencode, “Gợi ý chữ” hoặc ngôn ngữ đã nhớ khi đặt “Phím chuyển áp dụng cho” thành “Từng app”. Có thể bỏ từng mục rồi bấm “Hoàn tác” để khôi phục. Vim mode chỉ hiển thị trên trang này. Muốn thêm app thì dùng menu chế độ trong app.',
        source: '',
        pr: 1163,
      },
      {
        claim: 'Công tắc “Cả trong terminal, kèm sửa phím gõ nhầm” sửa chữ đảo hai phím hoặc thừa một phím khi bấm dấu cách và Ngó Sen đủ chắc, như “xin hcaof” thành “xin chào”. Dùng với bảng mã Unicode, kể cả khi tắt Đoán dấu. Ngó Sen chỉ đặt dấu bạn đã gõ và giữ nguyên phím gõ đôi. Bấm Backspace ngay sau dấu cách để lấy lại chữ đã gõ. Test lại 30.935 dòng lệnh của tldr-pages, không chữ nào bị sửa.',
        source: 'Gồm #1194, #1198.',
        pr: 1193,
      },
      {
        claim: 'Trong Gõ Sen, có thể bật bung chữ viết tắt ở trang “Gõ tắt” cho các terminal mà Ngó Sen nhận ra ở dấu nhắc mật khẩu. Công tắc tắt sẵn và không áp dụng cho terminal trong VS Code hay trình duyệt. Khi bật, cả chữ trong lệnh cũng có thể bung, như “cd ko” thành “cd không”.',
        source: '',
        pr: 1173,
      },
      {
        claim: 'Trong terminal, chữ viết tắt chỉ bung khi gõ dấu cách. Dấu chấm, “/”, “|” và Enter giữ nguyên chữ tắt. Những chữ trùng tên lệnh như “dc”, “vd”, “ns” cũng được giữ nguyên.',
        source: '',
        pr: 1184,
      },
      {
        claim: 'Trong terminal, nếu đã bật Đoán dấu, học và “Cả trong terminal, kèm sửa phím gõ nhầm”, Ngó Sen học từ chữ có dấu bạn xoá bằng Backspace rồi gõ lại. Sửa “cvaif” thành “cái” hai lần thì lần sau tự ra “cái”. Chữ gõ lại không dấu, như tên lệnh, không được học.',
        source: '',
        pr: 1196,
      },
      {
        claim: 'Ngó Sen sửa được cả chữ có một phím gõ lệch hai chỗ, như “retne” thành “trên”. Test trên 2.000 câu, tỉ lệ sửa đúng lỗi này tăng từ 46% lên 93% ở ô gõ thường và từ 30% lên 43% trong terminal, không chữ nào bị sửa sai. Test lại 30.935 dòng lệnh của tldr-pages, không chữ nào bị đổi.',
        source: '',
        pr: 1208,
      },
      {
        claim: 'Công tắc “Biết ca dao, tục ngữ và thơ xưa” ở trang “Đoán chữ” mặc định tắt. Bật lên để Đoán dấu thêm dấu khi khớp từ bốn chữ liền nhau trong khoảng 41.000 câu từ Wikiquote, Wiktionary và Wikisource. Danh sách giữ các dòng thơ 4–8 chữ. Khi bật, Ngó Sen dùng thêm khoảng 8 MB bộ nhớ.',
        source: 'Gồm #1204.',
        pr: 1192,
      },
      {
        claim: 'Khi bật gợi ý chữ và “Biết ca dao, tục ngữ và thơ xưa”, gõ xong bốn chữ khớp thì khung gợi ý phần còn lại, như “mot con sau lam” gợi “rầu nồi canh”. Có thể chọn trong tối đa ba dị bản, như “thái sơn” và “ngất trời” sau “cong cha nhu nui”. Sau chín cụm thường gặp trong văn thường, như “có thể thay đổi”, khung chờ gõ thêm chữ mới hiện gợi ý.',
        source: 'Gồm #1203, #1207.',
        pr: 1197,
      },
      {
        claim: 'Đoán dấu biết 15.170 tên người và nơi chốn từ Wikidata. Tên từ hai chữ trở lên gõ giữa câu được thêm dấu khi viết hoa từng chữ. Test trên 3.125 tên không dấu, tỉ lệ đúng trọn tên tăng từ 86,8% lên 97,0%. Danh sách dùng thêm khoảng 2 MB bộ nhớ.',
        source: '',
        pr: 1189,
      },
      {
        claim: 'Đoán dấu thêm dấu cả cho tên có trong danh sách khi gõ ở đầu câu, như “Ha Noi” ra “Hà Nội”.',
        source: '',
        pr: 1190,
      },
      {
        claim: 'Khung gợi ý có thể đưa tên riêng từ chữ đầu câu gõ không dấu, như “viet” gợi “Việt Nam”, khi chữ tiếp theo gần như chắc chắn. Sau một chữ viết hoa, chữ gợi ý ghép với nó thành tên riêng cũng được viết hoa.',
        source: '',
        pr: 1191,
      },
      {
        claim: 'Gõ xong một chữ và dấu cách, hoặc vừa chọn một chữ, khung có thể gợi ý ngay chữ hay đi sau. Bấm “;” hoặc Tab để lấy, Esc để ẩn. Phím số lúc này vẫn gõ ra số.',
        source: '',
        pr: 1188,
      },
      {
        claim: 'Gõ chữ đầu câu không dấu, khung có thể gợi ý chữ đó có dấu, như “viet” gợi “Việt” và “toi” gợi “tôi”. Ngó Sen nhớ chữ bạn chọn.',
        source: '',
        pr: 1183,
      },
      {
        claim: 'Đoán dấu học khi bạn bấm Backspace ngay sau một chữ sai rồi xoá và gõ lại đúng theo cùng một cách hai lần liền, như sửa “cvais” thành “cái”. Chỉ học khi chữ cũ không phải chữ tiếng Việt hay tiếng Anh và hai chữ khác nhau một hai chữ cái. Cách này không áp dụng ở ô địa chỉ. Bấm Backspace ngay sau lần thay để thôi thay. Danh sách còn sau khi khởi động lại fcitx5 và được xoá khi bấm “Quên hết”.',
        source: 'Gồm #1181.',
        pr: 1171,
      },
      {
        claim: 'Trang “Đoán chữ” có nút “Xem chữ được thay” để xem danh sách và nút “Thôi thay” cho từng chữ.',
        source: '',
        pr: 1182,
      },
      {
        claim: 'Bảng đoán dấu còn 6.815 chữ có dấu, trước đây có 30.812. Ngó Sen không tự thêm những chữ gõ sai hoặc viết tắt đã bỏ khỏi bảng, như “đuờng” và “đc”, và giữ được một số chữ như “andre”. Tỉ lệ đoán đúng gần như trước trên Wikipedia và diễn đàn, giảm khoảng 0,4 điểm phần trăm trên một tập bình luận mạng xã hội có nhiều chữ tắt.',
        source: '',
        pr: 1137,
      },
      {
        claim: 'Đoán dấu sửa được chữ gõ nhầm phím bên cạnh, đảo hai phím, gõ đúp hoặc thừa một phím. Chẳng hạn, sau “mọi”, các cách gõ “mguoifw”, “nguoiwff” và “nguwowpif” có thể ra “người”. Mỗi từ chỉ sửa một lỗi trượt phím khi đủ chắc. Bấm Backspace ngay sau khi sửa để lấy lại chữ đã gõ.',
        source: '',
        pr: 1036,
      },
      {
        claim: 'Từ gõ trượt chưa đủ chắc được xét lại khi gõ xong từ kế tiếp, như “tieegns” thành “tiếng” sau khi gõ xong “việt”. Cách này chỉ chạy ở app có surrounding text. Bấm Backspace ngay sau từ kế tiếp để lấy lại chữ đã gõ. Lấy lại đủ ba lần thì từ đó được giữ nguyên về sau.',
        source: 'Gồm #1038, #1054.',
        pr: 1037,
      },
      {
        claim: 'Sau ba lần gõ một chữ không dấu chưa biết rồi gõ tiếp, Ngó Sen có thể nhớ chữ đó và giữ nguyên, như “gemini”. Chỉ học chữ dài 2 đến 10 chữ cái, ngoài terminal và ô mật khẩu. Nút “Xem” hiện chữ đã học, nút “Quên hết” xoá được.',
        source: '',
        pr: 1047,
      },
      {
        claim: 'Nếu Ctrl là phím chốt chữ và app báo surrounding text kịp, bấm nhanh Ctrl ngay sau dấu cách để lấy lại các chữ Đoán dấu đã đổi trong câu. Bấm lần nữa để lấy lại cách Đoán dấu đã chọn. Với câu gõ toàn không dấu, lần bấm đầu chỉ trả lại chữ bị sửa lỗi gõ. Nếu không có chữ nào bị sửa lỗi gõ thì bỏ dấu Ngó Sen đã thêm.',
        source: 'Gồm #1064.',
        pr: 1060,
      },
      {
        claim: 'Bấm Backspace ngay sau dấu cách để lấy lại chữ trước khi Đoán dấu thêm dấu, như “còn” về “con”. Nếu chữ vừa gõ làm Ngó Sen sửa chữ đứng trước thì Backspace trả lại chữ đứng trước.',
        source: '',
        pr: 1071,
      },
      {
        claim: 'Chữ đã học mà không có trong bảng đoán dấu, như “gemini”, có thể bị quên dần dù có dấu hay không. Chữ vẫn hay gõ được học lại nên giữ lâu hơn chữ gõ nhầm. Chữ có sẵn trong bảng không bị quên theo cách này.',
        source: '',
        pr: 1095,
      },
      {
        claim: 'Khi bấm Backspace ngay sau dấu cách để mở lại một chữ, Ngó Sen chờ tới lúc bạn gõ xong mới học. Nhờ vậy chữ gõ nhầm được mở lại để sửa không bị học ngay lúc mở.',
        source: '',
        pr: 1097,
      },
      {
        claim: 'Đoán dấu học cả chữ được tự thêm dấu mà bạn giữ lại, như gõ “di” ra “đi”. Ngó Sen chờ tới dấu chấm hoặc Enter của đợt gõ kế tiếp để bạn còn sửa. Chữ đã tự sửa lỗi gõ hoặc đã được bạn sửa lại trong lúc chờ sẽ không được học theo cách này. Trên tập tin nhắn chat dùng để test, khi mô phỏng gõ không dấu và giữ lại một phần tư số chữ đoán sai, tỉ lệ phím tiết kiệm tăng khoảng 1,5 điểm phần trăm và tỉ lệ chữ đoán đúng tăng khoảng 1,2 điểm phần trăm so với chỉ học chữ đã sửa.',
        source: '',
        pr: 1099,
      },
      {
        claim: 'Đoán dấu học chữ bạn chọn từ khung gợi ý như chữ bạn tự gõ có dấu, kể cả khi chữ chọn không có dấu. Nếu bấm Backspace để lấy lại chữ đã gõ hoặc rời ô ngay sau khi chọn, chữ đó không được học. Test trên tin nhắn chat chưa dùng để chỉnh, khi mô phỏng chọn một nửa số lần có thể, tỉ lệ chữ đoán đúng tăng khoảng 0,5 điểm phần trăm khi gõ không dấu và 1,2 điểm phần trăm khi gõ Telex. Tỉ lệ phím tiết kiệm tăng khoảng 0,5 đến 0,6 điểm phần trăm.',
        source: '',
        pr: 1127,
      },
      {
        claim: 'Đoán dấu giữ nguyên chữ không dấu ở đầu câu hoặc ngay sau khi click sang chỗ khác, như “toi đi học”. Chữ đầu gõ trượt vẫn có thể được sửa và tên riêng có trong danh sách vẫn có thể được thêm dấu.',
        source: '',
        pr: 1074,
      },
      {
        claim: 'Ngó Sen sửa được nhiều chữ đảo hai phím liền nhau hơn, kể cả chữ đầu câu, như “lmaf” ra “làm” và “toi tahyas” ra “toi thấy”. Phím thừa ở xa phím đúng ít được coi là gõ trượt hơn. Bấm Backspace ngay sau khi sửa để lấy lại chữ đã gõ.',
        source: '',
        pr: 1086,
      },
      {
        claim: 'Ở mức sửa “vừa”, chữ thừa một phím nằm cạnh phím đúng có thể được sửa khi gõ xong từ kế tiếp, nếu từ đó giúp xác định chữ muốn gõ. Ví dụ “tôi cvais này” thành “tôi cái này”. Phím gõ đúp và phím dấu “s”, “f”, “r”, “x”, “j”, “w” không tính.',
        source: '',
        pr: 1087,
      },
      {
        claim: 'Khi các chữ đứng trước cho thấy rõ bạn đang gõ tiếng Anh, Đoán dấu giữ tiếng Anh ngay trong lúc gõ. Sau “viết”, gõ “test” sẽ hiện “tes”, “test” mà không cần chờ Space.',
        source: '',
        pr: 1089,
      },
      {
        claim: 'Khung gợi ý ưu tiên chữ mới dùng, tính theo số chữ đã gõ kể từ lần dùng gần nhất. Bấm “Quên hết” để xoá cả thông tin này. Trên tập tin nhắn chat dùng để test, tỉ lệ phím tiết kiệm tăng khoảng 0,9 điểm phần trăm.',
        source: '',
        pr: 1129,
      },
      {
        claim: 'Danh sách app đã bật Teencode ở “Gõ chữ”, Gợi ý chữ ở “Đoán chữ” và Emoji ở “Emoji” thu gọn thành một dòng. Dòng này hiện tên khi có tối đa 3 app, hiện số lượng nếu có nhiều hơn, hoặc hiện “Chưa bật ở app nào.” Click “Xem”, hoặc click vào dòng ở bản GTK, để mở “Theo từng app”.',
        source: '',
        pr: 1164,
      },
      {
        claim: 'Công tắc “Cứu dấu” chuyển từ nhóm “Sửa chữ” ở trang “Gõ chữ” sang nhóm “Cứu dấu” ở cuối trang “Đoán chữ”. Cứu dấu dùng được cả khi tắt Đoán dấu. Cửa sổ cài đặt bỏ công tắc “Cứu chữ”. Cứu chữ bật sẵn, trừ khi bạn đã tắt từ trước.',
        source: '',
        pr: 1142,
      },
      {
        claim: 'Cửa sổ cài đặt ẩn các mục phụ thuộc vào công tắc đang tắt và hiện lại đúng giá trị đã chọn khi bật công tắc. Chẳng hạn, tắt “Bật gõ tắt” thì các ô định dạng giờ, ngày được ẩn. Ô tìm kiếm vẫn tìm được mục đang ẩn và đưa tới công tắc cần bật. Ở trang “Phím tắt”, phím của chế độ đã bỏ khỏi menu vẫn hiện mờ.',
        source: '',
        pr: 1159,
      },
      {
        claim: 'Ở trang “Giao diện”, mục “Hiện trong menu khay” thu gọn thành một dòng đếm số mục đang bật, như “6/7 mục”. Click vào dòng để xem các ô chọn. Khi mở một kết quả tìm kiếm trong nhóm này, nhóm tự mở.',
        source: '',
        pr: 1160,
      },
      {
        claim: '“Chuyển mã” chuyển vào tab thứ ba của trang “Phím”, sau “Phím tắt” và “Keymap”. Tab có phím tắt chuyển mã, các bảng mã và ô dán văn bản. Thẻ “Chuyển mã chữ bôi đen” ở trang “Có gì mới & mẹo” có nút “Mở cài đặt” đi thẳng tới phím tắt chuyển mã.',
        source: '',
        pr: 1166,
      },
      {
        claim: 'Icon khay khi tắt tiếng Việt nay là lát ngó sen màu xanh và kem. Hai trạng thái gõ Anh/Việt vẫn có hình khác nhau.',
        source: '',
        pr: 1170,
      },
      {
        claim: 'Trong Firefox trên X11, Đoán dấu thêm dấu khi gõ cả câu không dấu, như “toi di hoc” ra “toi đi học”. Bấm Backspace ngay sau dấu cách lại lấy được chữ đã gõ.',
        source: '',
        pr: 1217,
      },
      {
        claim: 'Sửa 17 lỗi chép ca dao và thơ trong danh sách Đoán dấu. Gõ “hai duong la ngon” nay ra “hải đường lả ngọn” và khung gợi ý “đông lân”. Số cụm bốn chữ bị chặn vì có hai cách đọc giảm từ 98 xuống 77.',
        source: '',
        pr: 1212,
      },
      {
        claim: 'Gõ trọn một chữ thông dụng thì khung không còn gợi chữ dài hơn mà hiếm hơn cả nghìn lần, như “nhân” gợi “nhâng”. Chữ dài hơn hay dùng vẫn hiện, như “dân” gợi “dâng” và “xin” gợi “xinh”.',
        source: '',
        pr: 1186,
      },
      {
        claim: 'Khi gõ riêng “test”, “best” hay “here” bằng Telex, Đoán dấu giữ tiếng Anh nếu bảng đoán dấu cho thấy cách đó hay gặp hơn. Trước đây phải chắc tới 99% mới giữ, nên “test” có thể ra “tét”. Có chữ Việt đứng trước thì vẫn xét theo câu tiếng Việt, như “cái rét này”.',
        source: '',
        pr: 1180,
      },
      {
        claim: 'Gõ đúp chữ cái cuối rồi bấm Space, như “khoongg” hay “nguwowfii”, nay ra “không” và “người”. Gõ chữ cái từ ba lần trở lên, như “khônggg”, thì giữ nguyên. Bấm Backspace ngay sau Space để lấy lại chữ đã gõ.',
        source: '',
        pr: 1138,
      },
      {
        claim: 'Bấm Enter ngay sau chữ cuối, như khi gửi tin nhắn, vẫn cho Đoán dấu thêm dấu cho chữ đó và sửa chữ đứng trước nếu cần. Trên Messenger, câu “được bao nhiêu” không còn gửi thành “được bảo nhiêu” vì bỏ qua bước này.',
        source: '',
        pr: 1058,
      },
      {
        claim: 'Xoá lùi vào chữ trước để sửa rồi gõ tiếp thì phần gõ thêm được giữ như đã gõ. Sửa “dấy” thành “dấu” không còn ra “dấừ”.',
        source: '',
        pr: 1059,
      },
      {
        claim: 'Ngó Sen nhận ra xfce4-terminal như Konsole. Ở dấu nhắc mật khẩu, phím vào đúng như gõ, và Backspace xoá đúng chữ có dấu tách rời.',
        source: '',
        pr: 1034,
      },
      {
        claim: 'Trong Gõ Sen, bấm nhanh phím chốt chữ, mặc định là Ctrl, để đóng hẳn khung gợi ý chữ. Tab và phím số bấm ngay sau đó không còn bị nuốt.',
        source: '',
        pr: 1125,
      },
      {
        claim: 'Trong app bật Teencode, chữ gõ tắt tự đặt vẫn bung khi bấm dấu cách hay dấu câu dù trùng cách gõ một chữ Teencode. Chẳng hạn, chữ gõ tắt “was” với Telex không còn bị đổi thành “wá”.',
        source: '',
        pr: 1141,
      },
      {
        claim: 'Nếu cửa sổ cài đặt không đọc được danh sách app đã bật Teencode, Gợi ý chữ hoặc emoji, bấm “Tắt” cạnh tên app sẽ báo lỗi và giữ danh sách. “Sao lưu” báo lỗi nếu không đọc được bảng cần lưu. “Khôi phục” chỉ chạy khi lưu được trạng thái cũ để “Hoàn tác”. Nếu đã tắt emoji trong app, bấm “Tắt” cho app đó không còn hiện nút “Hoàn tác” để bật lại.',
        source: '',
        pr: 1158,
      },
      {
        claim: '“Đưa về mặc định” bỏ chế độ gõ riêng và tắt Teencode, “Gợi ý chữ” ở các app đã bật riêng. Hộp xác nhận ghi rõ Vim mode từng app vẫn được giữ. Trong cửa sổ Qt trên KDE, nút dùng được cả khi chỉ các lựa chọn riêng này khác mặc định. Bấm “Hoàn tác” ngay sau đó để khôi phục.',
        source: '',
        pr: 1161,
      },
    ],
  },
  {
    version: '1.14.8-1',
    date: '07/12/2026',
    summary:
      'Gõ Sen trong LibreOffice chạy giao diện X11 trên GNOME Wayland không còn để sót chữ cũ khi thêm dấu. Trên GNOME Wayland, Firefox và các trình duyệt dựa trên Firefox mặc định dùng Gạch chân khi extension Ngó Sen đang tắt.',
    changes: [
      {
        claim: 'Gõ Sen trong LibreOffice chạy giao diện X11 với VCL “gen” trên GNOME Wayland không còn để sót chữ cũ khi thêm dấu, như “chungs” ra “Chunúng”. Đăng nhập lại sau khi cập nhật để GNOME nạp extension mới.',
        source: '',
        pr: 1167,
      },
      {
        claim: 'Trên GNOME Wayland, Firefox và các trình duyệt dựa trên Firefox mặc định dùng Gạch chân khi extension Ngó Sen tắt. Bật extension thì mặc định trở về Gõ Sen. Kiểu gõ đã chọn riêng trong menu chế độ vẫn được giữ.',
        source: '',
        pr: 1178,
      },
    ],
  },
  {
    version: '1.14.7-1',
    date: '04/12/2026',
    summary:
      'Fedora và openSUSE cập nhật được khi fcitx5 5.1.25 và Ngó Sen từng có chung file “default/vi_VN”. Gạch chân không còn chốt chữ giữa chừng khi bấm một số phím lúc Caps Lock hoặc Num Lock đang bật. Gõ Sen nhận ra terminal xterm.js trong trường hợp này và chuyển sang Gạch chân ở ô Froala trên Chrome khi ô liên tục rời focus. Trên GNOME Wayland, “Kiểm tra máy” có nút bật extension Ngó Sen. Trên KDE Plasma, menu khay và thông báo hiện đúng icon Ngó Sen khi dùng bộ icon như Papirus.',
    changes: [
      {
        claim: 'Trên GNOME 46 đến 51 chạy Wayland, trang “Kiểm tra máy” gợi ý và có nút bật extension Ngó Sen nếu extension đang tắt. Extension giúp Gõ Sen bắt đầu từ mới sau khi click, như trong Firefox và Chromium.',
        source: '',
        pr: 1143,
      },
      {
        claim: 'Trên Fedora và openSUSE, cập nhật máy không còn dừng vì file “/usr/share/fcitx5/default/vi_VN” trùng giữa fcitx5 5.1.25 và fcitx5-ngosen. Ai cài trực tiếp bằng gói RPM cần tự thêm Ngó Sen trong “Fcitx5 Configuration”.',
        source: '',
        pr: 1140,
      },
      {
        claim: 'Các gói Ngó Sen dùng bamboo-core của distro nay yêu cầu bamboo-core 0.6, từ 0.6.1 trở lên, để tránh lỗi gõ lại sau Backspace với 0.5. Chẳng hạn, gõ “tieesng”, xoá hai chữ cái rồi gõ “nf” có thể ra “tiếnf” thay vì “tiền” trên 0.5.',
        source: '',
        pr: 1146,
      },
      {
        claim: 'Trên KDE Plasma với bộ icon có sẵn icon fcitx, như Papirus, menu ở khay và thông báo nay hiện đúng icon Ngó Sen.',
        source: '',
        pr: 1152,
      },
      {
        claim: 'Ở kiểu Gạch chân (Preedit) khi bật gợi ý emoji, bấm nhanh phím chốt chữ, mặc định là Ctrl, hoặc Alt sẽ đóng hẳn gợi ý hay bảng emoji. Tab và phím số bấm ngay sau đó không còn chèn emoji đã ẩn hoặc bị nuốt.',
        source: '',
        pr: 1126,
      },
      {
        claim: 'Ở kiểu Gạch chân (Preedit), bấm Shift khi Num Lock hoặc Caps Lock đang bật không còn chốt chữ giữa chừng. Bấm Caps Lock, Num Lock hay AltGr cũng không chốt chữ, dù đèn khoá đang bật hay tắt. Gõ “vieet”, bấm Caps Lock rồi gõ “j” nay ra “việt”.',
        source: '',
        pr: 1128,
      },
      {
        claim: 'Gõ Sen theo dõi chữ gõ khi bật Num Lock hoặc Caps Lock, nên nhận ra terminal xterm.js như trong VS Code và các app Electron, tránh lặp chữ kiểu “đây” thành “đaây”. Trên GNOME, việc này cũng tránh lỗi chữ mới vào trang web đang bận trước khi chữ cũ được xoá, như “ngữ” thành “ngưx”. Bấm Delete ở ô trống rồi gõ không còn làm ô thường bị nhận nhầm là terminal.',
        source: '',
        pr: 1132,
      },
      {
        claim: 'Trong ô Froala trên Chrome, như loại ô voz.vn dùng, Ngó Sen chuyển sang Gạch chân nếu ô rời focus hai lần cho mỗi chữ bị xoá. Gõ nhanh sau khi chuyển không còn đảo hay tách chữ. Một hai chữ đầu sau khi click vào ô vẫn có thể sai trước khi kịp chuyển.',
        source: '',
        pr: 1134,
      },
    ],
  },
  {
    version: '1.14.6-1',
    date: '03/12/2026',
    summary:
      'Trong Lark trên Brave, chọn tên để tag rồi gõ tiếp không còn làm mất thẻ tag. Arch Linux cập nhật được khi fcitx5 và Ngó Sen từng có chung file “default/vi_VN”. Trên GNOME Wayland, extension Ngó Sen gửi thông báo click chuột cho từng chương trình đăng ký nhận, kể cả IBus. README có thêm cách bật gợi ý ở thanh địa chỉ Firefox khi gõ Gạch chân.',
    changes: [
      {
        claim: 'Trong Lark trên Brave, chọn tên từ danh sách gợi ý để tag rồi gõ tiếp không còn xoá mất thẻ tag, như lỗi “@Anh Thư xử” thành “ãnh ử”.',
        source: '',
        pr: 1114,
      },
      {
        claim: 'Trên GNOME Wayland, extension Ngó Sen gửi thông báo click chuột cho từng chương trình đăng ký nhận, kể cả IBus. Chương trình đăng ký lại mỗi 30 giây. Tắt hoặc khởi động lại fcitx5 không làm chương trình khác mất thông báo. Thông báo không kèm vị trí chuột. Click trong app X11 qua Xwayland không bị tính hai lần nếu X server đã báo.',
        source: '',
        pr: 1107,
      },
      {
        claim: 'Trên Arch Linux, cập nhật máy không còn dừng vì file “/usr/share/fcitx5/default/vi_VN” trùng giữa fcitx5 và fcitx5-ngosen. Khi fcitx5 đã có file này, ai cài Ngó Sen trực tiếp bằng gói cần tự thêm bộ gõ trong “Fcitx5 Configuration”.',
        source: '',
        pr: 1120,
      },
      {
        claim: 'README có thêm hướng dẫn bật gợi ý trên thanh địa chỉ Firefox khi gõ Gạch chân (Preedit).',
        source: '',
        pr: 1108,
      },
    ],
  },
  {
    version: '1.14.5-1',
    date: '02/12/2026',
    summary:
      'Gõ Sen sửa dấu nhanh hơn trong Firefox, ô chat Messenger và ô bình luận Facebook. Chữ sửa dở thường hiện khoảng 15–30 ms thay vì 40–50 ms. VS Code trên GNOME hết chờ khoảng 100 ms khi sửa chữ bằng Backspace. WPS Office chỉ chờ lâu ở lần sửa dấu đầu sau khi copy hoặc xoá đoạn bôi đen. Google Docs và Lark vẫn chờ 40 ms. Gõ Sen cũng ít lỗi hơn trong Firefox và các trang Chromium trên GNOME, cũng như LibreOffice Writer trên X11. Extension Ngó Sen chạy được trên GNOME 51 và thanh trên cùng hiện được chữ “vi” hoặc “en” khi dùng Input Method Panel.',
    changes: [
      {
        claim: 'Lệnh cài một dòng tự bật extension Ngó Sen trên GNOME 46 đến 51 để Gõ Sen nhận ra click chuột và nhớ chế độ gõ theo app. Nếu bạn đã tắt extension, lệnh giữ lựa chọn đó, trừ trên GNOME 50.0–50.3, nơi thiếu extension có thể làm mất phím.',
        source: '',
        pr: 1066,
      },
      {
        claim: 'Trong app đi qua GNOME Shell, khi Gõ Sen gửi Backspace để sửa chữ, chữ đã sửa hiện ngay khi app báo đã xoá. Đo trong Firefox qua GNOME Shell, chữ sửa dở hiện khoảng 16 ms thay vì 41 ms.',
        source: '',
        pr: 1075,
      },
      {
        claim: 'Trong ô chat Messenger và ô bình luận Facebook, Gõ Sen hiện chữ đã sửa ngay khi trang xoá xong. Trước đây phải chờ thêm 40 ms, hoặc 60 ms với chữ đầu tin nhắn.',
        source: '',
        pr: 1083,
      },
      {
        claim: 'Trên GNOME, trong các trang Chromium, Gõ Sen hiện chữ đã sửa ngay khi trang báo đã xoá. Chữ sửa dở hiện khoảng 22 ms thay vì 41 ms ở ô chat Messenger và 29 ms thay vì 41 ms ở ô bình luận Facebook. Google Docs và Lark vẫn chờ 40 ms vì không báo đã xoá.',
        source: '',
        pr: 1084,
      },
      {
        claim: 'Trong Firefox bản snap, khi Gõ Sen gửi Backspace để sửa chữ, chữ đã sửa thường hiện sau khoảng 15 ms thay vì chờ tới 50 ms. Nếu trang xử lý Backspace muộn hơn 15 ms và chữ bị lỗi, ô đó quay lại chờ 50 ms cho đến khi click sang ô khác.',
        source: '',
        pr: 1088,
      },
      {
        claim: 'Sau khi bấm Backspace giữa chữ, nếu app đã báo xoá, Gõ Sen sửa ngay phần còn lại để chữ sửa dở hiện trong thời gian ngắn hơn.',
        source: '',
        pr: 1091,
      },
      {
        claim: 'Trong WPS Office, sau khi copy hoặc xoá đoạn bôi đen, Gõ Sen chỉ chờ khoảng 100 ms ở lần sửa dấu đầu tiên. Các lần sau trở lại khoảng 16 ms. Đo trên KDE Plasma với WPS 11.1.0.11723, sau khi WPS rời focus theo cách gây lỗi, trước đây có 11/11 lần sửa dấu mất 99–103 ms. Nay chỉ lần đầu chờ lâu.',
        source: '',
        pr: 1094,
      },
      {
        claim: 'Trang cài file “.deb” trong App Center của Ubuntu hiện tên “NgoSen” thay cho “Ng? Sen”.',
        source: '',
        pr: 1057,
      },
      {
        claim: 'Trên GNOME, khi bật Input Method Panel và đặt “Prefer Text Icon” trong fcitx5, thanh trên cùng hiện “vi” hoặc “en” thay cho ô trống.',
        source: '',
        pr: 1103,
      },
      {
        claim: 'Gõ Sen trong Firefox trên GNOME bắt đầu từ mới ở chỗ con trỏ sau khi click sang dòng hay ô khác, nên phím dấu không còn sửa nhầm chữ ở chỗ mới.',
        source: 'Gồm #1067.',
        pr: 1061,
      },
      {
        claim: 'Gõ Sen trong Firefox trên GNOME không còn thỉnh thoảng để phím dấu ra phím thô, như “vieetj” ra “viêtj” hay “chaamj” ra “châmj”.',
        source: 'Gồm #1065.',
        pr: 1061,
      },
      {
        claim: 'Trong Firefox qua GNOME Shell, khi trang đang bận, gõ thêm chữ ngay sau khi sửa dấu không còn khiến phím dấu tiếp theo ra phím thô, như “vieetj” ra “viêtj”.',
        source: '',
        pr: 1082,
      },
      {
        claim: 'Trên GNOME Wayland, khi bật extension Ngó Sen, click rồi gõ phím dấu trong Gõ Sen không còn đôi khi sửa nhầm chữ vừa gõ trước cú click. Extension báo cú click mà không gửi vị trí con trỏ và ngừng theo dõi chuột sau 30 giây kể từ phím cuối.',
        source: '',
        pr: 1063,
      },
      {
        claim: 'Extension Ngó Sen chạy được trên GNOME 51. Trước đây GNOME 51 coi extension là lỗi thời và không nạp.',
        source: '',
        pr: 1063,
      },
      {
        claim: 'Trong VS Code qua GNOME Shell, khi bật extension Ngó Sen và gõ kiểu Gõ Sen, chữ sửa bằng Backspace hiện ngay khi app báo đã xoá. Trước đây phải chờ khoảng 100 ms.',
        source: '',
        pr: 1081,
      },
      {
        claim: 'Gõ Sen trong các trang Chromium qua GNOME Shell không còn thỉnh thoảng mất dấu thanh khi gõ nhanh ngay sau Backspace giữa chữ. Gõ “qua”, bấm Backspace rồi gõ “a”, “s” sẽ ra “quá”. Test trên máy ảo có 0/60 câu sai, trước đây có 4/60.',
        source: '',
        pr: 1093,
      },
      {
        claim: 'Trong LibreOffice, gặp ở Writer trên Linux Mint X11, lỗi gõ nhanh làm hiện phím thô như “Tieengs vieetj” không còn lan sang mọi cửa sổ. Chuyển tài liệu hoặc rời focus rồi quay lại là gõ được tiếng Việt.',
        source: '',
        pr: 1098,
      },
      {
        claim: 'Trong LibreOffice Writer trên X11, khi Writer chưa kịp hiện chữ vừa gõ, Gõ Sen chờ trước khi sửa, thường khoảng 130–200 ms và tối đa 700 ms. Test 24 câu trên máy ảo Linux Mint 22.1 X11 có 6 câu sai và không câu nào ra phím thô. Trước đây có 16 câu sai, trong đó 8 câu ra phím thô. Gõ rất nhanh và bấm Backspace nhiều lần vẫn có thể ra sai chữ.',
        source: '',
        pr: 1101,
      },
    ],
  },
  {
    version: '1.14.4-1',
    date: '27/11/2026',
    summary:
      'Trên KDE Plasma Wayland, WPS Office gõ được tiếng Việt mà không cần tự đặt “QT_IM_MODULE=fcitx”, kể cả khi cài Ngó Sen từ kho gói hay AUR hoặc cài WPS sau.',
    changes: [
      {
        claim: 'Trên KDE Plasma Wayland, mỗi lần đăng nhập, Ngó Sen cho lối tắt WPS Office, cả bản Flatpak, chạy với fcitx5. WPS gõ được tiếng Việt mà không cần tự đặt “QT_IM_MODULE=fcitx”, kể cả khi cài Ngó Sen từ kho gói hay AUR hoặc cài WPS sau.',
        source: '',
        pr: 1032,
      },
    ],
  },
  {
    version: '1.14.3-1',
    date: '26/11/2026',
    summary:
      'Gõ Sen trong ô soạn thảo của Chrome trên GNOME, như ô viết bài voz.vn, không còn thỉnh thoảng mất chữ vừa sửa dấu. Trong WPS Office 12 qua IBus, thêm dấu không còn để sót chữ cũ và dấu vừa thêm trong bảng tính không còn hay mất.',
    changes: [
      {
        claim: 'Gõ Sen trong ô soạn thảo của Chrome trên GNOME, như ô viết bài voz.vn, chờ ô lấy lại focus ổn định rồi mới gửi chữ đã sửa. Chữ vừa sửa dấu không còn thỉnh thoảng mất, như “người” ra “ời”.',
        source: '',
        pr: 1025,
      },
      {
        claim: 'Trong WPS Office 12 qua IBus, Gõ Sen nhận ra WPS theo tên cửa sổ. Thêm dấu không còn để sót chữ cũ như “tiếng” ra “tieêngếng”, và dấu vừa thêm trong bảng tính không còn hay mất như “thử” ra “thu”.',
        source: '',
        pr: 1027,
      },
    ],
  },
  {
    version: '1.14.2-1',
    date: '26/11/2026',
    summary:
      'Gõ Sen sửa các lỗi mất chữ, dính chữ cũ và ra phím thô trong Antigravity, ô soạn thảo của Chrome trên GNOME và một số ô gõ trên Sway, Hyprland. Chữ có dấu hiện sớm hơn trong ô viết bài voz.vn và khi bắt đầu gõ ở ô soạn thảo trống trên web. Trên KDE Wayland, “Kiểm tra máy” có nút bật lại bàn phím ảo của KDE. Chạy lại lệnh cài cũng bật lại được. Lệnh “ngosen-check --settings” in các cài đặt đang dùng. bamboo-core 0.6.1 sửa cách đặt dấu khi gõ, như “cuow” ra “cươ”.',
    changes: [
      {
        claim: 'Lệnh “ngosen-check --settings” in các cài đặt đang dùng, gồm kiểu gõ và các công tắc emoji, Teencode, Vim mode đã đặt riêng cho từng app. Lệnh chỉ in số lượng mục gõ tắt và từ điển, không in nội dung hay sửa cấu hình.',
        source: '',
        pr: 984,
      },
      {
        claim: 'Hai trang hướng dẫn cho AI, “docs/ai-guide.md” và “docs/ai-help.md”, có thêm cách đổi kiểu gõ, đổi bảng mã, phân biệt bản IBus và xử lý các lỗi gõ thường gặp.',
        source: '',
        pr: 991,
      },
      {
        claim: 'bamboo-core từ 0.6.0 lên 0.6.1. Với kiểu bỏ dấu mặc định, gõ “tieesng” hiện ngay “tiế” rồi ra “tiến”, không còn thoáng hiện “tíê”. Gõ “cuow” ra “cươ” thay cho “cuơ”, còn “ruowifo” ra “ruồi”.',
        source: '',
        pr: 1009,
      },
      {
        claim: 'Gõ Sen trong editor của Antigravity không còn khựng khoảng 0,2 giây khi sửa chữ lúc máy bận. Những chữ như “ddaay” và “dduowcj” không còn bị giữ ở dạng phím thô mà ra “đây” và “được”.',
        source: '',
        pr: 987,
      },
      {
        claim: 'Gõ Sen trong editor của Antigravity trên GNOME không còn dính phần chữ cũ với phần vừa sửa khi máy bận, như “tiêngếng”, “viêtệt” hay “đuoược”.',
        source: '',
        pr: 990,
      },
      {
        claim: 'Trang “Có gì mới & mẹo” trong cửa sổ cài đặt ghi đúng cách gõ từ version 1.14.1. Emoji tắt sẵn, bấm “\\`” rồi “w” để bật cho từng app, bấm Tab trước khi chọn bằng số. Ví dụ gõ kéo dài “afaaa” ra “àaaa”.',
        source: '',
        pr: 992,
      },
      {
        claim: 'Trang “Kiểm tra máy” trên KDE Wayland báo khi bàn phím ảo của KDE đang tắt và có nút bật lại. Có thể dùng nút ngay cả khi chưa gõ được chữ nào.',
        source: '',
        pr: 982,
      },
      {
        claim: 'Chạy lại lệnh cài trên KDE bật lại bàn phím ảo của KDE nếu nó đang tắt, chẳng hạn do bấm Win+Ctrl+O trên WildOS, để gõ được tiếng Việt trở lại.',
        source: '',
        pr: 1001,
      },
      {
        claim: 'Trong ô soạn thảo có định dạng của Chrome trên GNOME, như ô viết bài voz.vn, Gõ Sen nhớ từ vừa gõ khi ô lấy lại focus sau dấu cách. Gõ “toan”, bấm dấu cách, xoá dấu cách rồi gõ “s” nay ra “toán”.',
        source: '',
        pr: 1004,
      },
      {
        claim: 'Gõ nhanh trong ô viết bài voz.vn trên Chrome qua IBus của GNOME không còn mất chữ hay ra phím thô như “trươngf” và “vieetj”. Gõ Sen chờ ô lấy lại focus và xoá xong mới gửi chữ đã sửa.',
        source: '',
        pr: 1004,
      },
      {
        claim: 'Trên Hyprland, trong ô tự lấy lại focus như ô soạn bài voz.vn, chữ có dấu đầu tiên sau khi bấm Backspace không còn dính chữ cũ, như “dd” ra “dđ”.',
        source: '',
        pr: 996,
      },
      {
        claim: 'Trong ô soạn bài voz.vn, Gõ Sen hiện chữ có dấu sớm hơn khoảng 40 ms mỗi lần sửa, hoặc 60 ms ở từ đầu tiên.',
        source: '',
        pr: 995,
      },
      {
        claim: 'Trong ô soạn thảo trống trên web, như ô bình luận hay ô soạn bài, chữ có dấu đầu tiên hiện sớm hơn khoảng 60 ms. Phần chờ thêm chỉ áp dụng cho ô có dáng ô chat Messenger.',
        source: '',
        pr: 999,
      },
      {
        claim: 'Trên Sway, trong VS Code và các trang web không gửi surrounding text, Gõ Sen không còn thỉnh thoảng làm mất chữ có dấu, như “đây l” hay “đư không”. Mỗi lần sửa dấu ở các ô này chậm hơn khoảng 25 ms.',
        source: '',
        pr: 997,
      },
      {
        claim: 'Trong ô nhập trống của Chromium trên Sway, chữ có dấu đầu tiên không còn thỉnh thoảng mất một phần, như “đây” ra “ây”.',
        source: '',
        pr: 998,
      },
    ],
  },
  {
    version: '1.14.1-1',
    date: '24/11/2026',
    summary:
      'Trên voz.vn với Brave, KDE Wayland, gõ nhanh và sửa dấu không còn làm chữ chen giữa từ, mất chữ hoặc xoá lố; gõ đè chữ bôi đen không còn ra phím thô, và phím gõ lúc ô vừa xoá trống không còn chạy lên trước. Firefox không còn mất chữ khi gõ ngay trước một link; bản Flatpak trên GNOME Wayland không còn mất dấu thanh khi gõ nhanh sau một lần sửa. Với bảng mã Unicode tổ hợp, terminal bash/fish không còn mất chữ trước dấu thanh như “nhiều” thành “nhều”. Telex gõ “booots” ra đúng “boots”; gõ kéo dài nay chỉ giữ dấu ở chữ đầu, như “afaaa” ra “àaaa” thay vì “àààà”, giống UniKey. Emoji nay tắt sẵn ở mọi app, bật từng app bằng “`” rồi “w”; cửa sổ cài đặt có danh sách “App đã bật emoji”. Danh sách emoji tự ẩn sau 4 giây để yên, và số gõ khi danh sách vừa hiện được nhập như thường, phải bấm Tab trước mới chọn bằng số. “Lưu nhật ký gõ” nay giữ khoảng nửa phút gõ gần nhất trong trình duyệt thay vì 7 giây, giúp giữ đủ log khi báo lỗi. Có thêm trang hướng dẫn để hỏi AI cách dùng Ngó Sen, từ menu phím “`” đến các tính năng và cài đặt.',
    changes: [
      {
        claim: 'Thêm trang hướng dẫn để hỏi AI cách dùng Ngó Sen, từ menu phím “\\`” đến các tính năng và cài đặt; trang tìm lỗi gõ cũng dặn AI không đọc mã nguồn để tìm cách sửa và có link sang hướng dẫn mới.',
        source: 'Trang nằm ở “docs/ai-guide.md” trong repo Ngó Sen.',
        pr: 983,
      },
      {
        claim: 'Gợi ý emoji nay tắt sẵn ở mọi app; bấm “\\`” rồi “w” để bật cho từng app muốn dùng, như Teencode. Danh sách app đã tắt emoji trước đây không còn dùng; trong cửa sổ cài đặt, mục Emoji nay liệt kê “App đã bật emoji”.',
        source: '',
        pr: 969,
      },
      {
        claim: 'Danh sách gợi ý emoji tự ẩn khi để yên 4 giây không bấm phím nào.',
        source: '',
        pr: 973,
      },
      {
        claim: 'Gõ kéo dài chữ nay chỉ giữ dấu ở chữ đầu, các chữ lặp sau để trơn cho dễ đọc: “afaaa” ra “àaaa” thay vì “àààà”, như UniKey.',
        source: 'Gồm #980.',
        pr: 852,
      },
      {
        claim: 'Telex: phím dấu gõ ngay sau một phím lặp để bỏ dấu không còn làm hiện lại chữ đã bỏ (“booots” ra “boots” thay vì “booots”, “roooms” ra “rooms”).',
        source: '',
        pr: 976,
      },
      {
        claim: '“Lưu nhật ký gõ” nay giữ khoảng nửa phút gõ gần nhất trong trình duyệt thay vì 7 giây, để lỗi vẫn còn trong nhật ký gõ khi lưu ngay sau đó.',
        source: '',
        pr: 953,
      },
      {
        claim: 'Gõ Sen: chữ đầu tiên có gợi ý emoji sau khi bật máy không còn sai trong terminal VS Code chạy X11 (“chào” ra “chaà”); bảng xem trước emoji nay hiện sau khi chữ đã vào app.',
        source: '',
        pr: 960,
      },
      {
        claim: 'Gõ Sen trên voz.vn (Brave, KDE Wayland): chữ gõ nhanh ngay sau phím dấu không còn chen vào giữa từ (“ngyà” ra “ngày”, “ngfươi” ra “người”).',
        source: '',
        pr: 964,
      },
      {
        claim: 'Gõ Sen trên voz.vn (Brave, KDE Wayland): gõ đè lên chữ đang bôi đen (Ctrl+A rồi gõ) không còn ra phím thô (“nguowfi” ra “người”).',
        source: '',
        pr: 967,
      },
      {
        claim: 'Gõ Sen trên voz.vn (Brave, KDE Wayland): từ đầu bài mà sửa dấu phải xoá hết chữ trong ô không còn mất chữ (“đồng” ra “òng”).',
        source: '',
        pr: 971,
      },
      {
        claim: 'Gõ Sen trên voz.vn (Brave, KDE Wayland): phím bấm đúng lúc ô vừa bị xoá trống không còn chạy lên trước chữ (“đồng” ra “ođòng”).',
        source: '',
        pr: 972,
      },
      {
        claim: 'Gõ Sen trên voz.vn (Brave, KDE Wayland): khi trang làm rơi một chữ gõ lúc phím trước chưa nhả, lần sửa dấu sau không còn xoá lố thêm một chữ (“đi đâu” ra “đi âu”, “học” ra “ọc”).',
        source: '',
        pr: 977,
      },
      {
        claim: 'Gõ Sen trong Antigravity khi máy bận (màn hình 4K, CPU nặng): từ đang gõ không còn bị bắt đầu lại giữa chừng (“tiếng” ra “tieengs”).',
        source: '',
        pr: 974,
      },
      {
        claim: 'Gõ Sen trong Gnumeric (KDE Wayland): bỏ dấu cho chữ đầu tiên của ô không còn sai (“oo” ra “oô” hoặc “o”, “ee” ra “eê”) và ít phải chờ hơn.',
        source: '',
        pr: 978,
      },
      {
        claim: 'Gõ Sen với bảng mã “Unicode tổ hợp”: gõ trong terminal chạy bash hay fish không còn mất chữ trước dấu thanh (“nhiều” ra “nhều”). Trong terminal, từ đang gõ hiện ở dạng dựng sẵn, gõ xong từ mới đổi sang dạng tổ hợp; trình soạn thảo vẫn giữ dạng tổ hợp như trước.',
        source: '',
        pr: 952,
      },
      {
        claim: 'Gợi ý emoji: số gõ ngay sau khi danh sách emoji hiện ra nay được gõ ra như thường; bấm Tab trước rồi mới chọn emoji bằng số, như sau một từ.',
        source: '',
        pr: 968,
      },
      {
        claim: 'Bấm Ctrl+Shift chậm vẫn đổi được Anh/Việt: giữ tới một giây vẫn tính. Trước đây trên fcitx5 bản mới, nhả phím sau quá 1/4 giây là Ctrl+Shift không có tác dụng.',
        source: '',
        pr: 966,
      },
      {
        claim: 'Gõ Sen trong Firefox: gõ ngay trước một đường link (như link file đính kèm khi sửa comment trên GitHub) không còn mất chữ trước dấu (“Gõ” ra “õ”, “tiếng” ra “tếng”).',
        source: '',
        pr: 970,
      },
      {
        claim: 'Gõ Sen trong Firefox Flatpak trên GNOME Wayland: gõ nhanh không còn mất dấu thanh ngay sau một lần sửa chữ (“được” ra “đưc”).',
        source: '',
        pr: 975,
      },
    ],
  },
  {
    version: '1.14.0-1',
    date: '22/11/2026',
    summary:
      'Khay có thể hiện chữ “vi” / “en” hoặc ảnh tự chọn thay cho biểu tượng. Gõ Preedit: bôi đen một từ đã gõ rồi gõ phím dấu thì đổi được dấu, như Gõ Sen. Nhờ AI tìm lỗi gõ nay có trang hướng dẫn riêng cho AI và lệnh “ngosen-check”. Bỏ ô “Kiểm tra chính tả”, và cài lần đầu trên KDE không còn đổi bàn phím về English. Gợi ý emoji không còn bật lên khi gõ chữ cái đơn, con số hay chữ tắt như “t”, “ng”, “vs”.',
    changes: [
      {
        claim: 'Khay có thể hiện chữ “vi” / “en” thay cho biểu tượng, theo màu đã chọn trong “Màu biểu tượng”. Chọn ở mục “Khay hiện”, mục này thay cho ô “Sử dụng biểu tượng trạng thái Ngó Sen”; chữ “V” / “E” một màu cũ nay là lựa chọn “V / E”, chữ “E” có thêm một lỗ ngó.',
        source: 'Ai đã tắt ô “Sử dụng biểu tượng trạng thái Ngó Sen” thì chọn lại “V / E” sau khi cập nhật.',
        pr: 908,
      },
      {
        claim: 'Khay có thể hiện ảnh tự chọn, một ảnh khi gõ tiếng Việt và một ảnh khi gõ tiếng Anh: chọn “Ảnh tự chọn” ở mục “Khay hiện” rồi chọn ảnh SVG hoặc PNG. Ngôn ngữ chưa có ảnh vẫn hiện biểu tượng màu.',
        source: 'Các mức của “Màu biểu tượng” nay ghi rõ “Hợp panel sáng” và “Hợp panel tối”. Gồm #912, #917.',
        pr: 911,
      },
      {
        claim: 'Gõ Preedit: bôi đen một từ đã gõ rồi gõ phím dấu thì từ hiện lại trong chữ tạm với dấu mới (bôi đen “tiềng”, gõ “s” ra “tiếng”), như Gõ Sen đã làm. Gõ lại phím dấu đó để giữ phím như đã gõ. Chạy ở app GTK 4 và Chromium; app khác vẫn thay từ bằng phím như trước.',
        source: '',
        pr: 921,
      },
      {
        claim: 'Trang hướng dẫn cho AI: nhờ AI tìm lỗi gõ thì gửi nó trang này. AI làm theo trang Kiểm tra máy và nhật ký gõ, để bạn tự bấm nút sửa, và nhắc bạn đọc kỹ trước khi dán thông tin máy.',
        source: 'Trang nằm ở “docs/ai-help.md” trong repo Ngó Sen.',
        pr: 931,
      },
      {
        claim: 'Lệnh “ngosen-check” in kết quả Kiểm tra máy ra terminal, kèm cách sửa từng bước, để AI chạy lệnh được đọc. Lệnh không đổi gì trên máy, không ghi tên app (trừ khi thêm “--include-apps”) và không ghi chữ đã gõ.',
        source: '',
        pr: 933,
      },
      {
        claim: 'Bỏ ô “Kiểm tra chính tả” khỏi cửa sổ cài đặt và menu khay, vì nó chỉ có tác dụng khi “Tự khôi phục từ gõ sai” đang bật: nay Tự khôi phục luôn so với từ điển.',
        source: 'Ai từng tắt ô này để giữ dấu cho chữ kiểu chat như “zậy”, “kạ”, hãy bật chế độ Teencode cho app đó (phím “\\`”), hoặc thêm chữ muốn giữ vào Từ điển tuỳ chỉnh. Issue #112.',
        pr: 925,
      },
      {
        claim: 'Cài lần đầu trên KDE không còn đổi bàn phím về English sau mỗi lần khởi động lại: lệnh cài giữ layout đang đặt trong System Settings (như bàn phím Nhật), hoặc layout của hệ thống nếu chưa đặt.',
        source: '',
        pr: 942,
      },
      {
        claim: 'Gợi ý emoji: chữ cái đơn, con số và chữ tắt khi chat không còn gợi ý emoji theo từ khoá tiếng Anh, như gõ “t” không còn hiện 🦖, “2” không còn hiện 2️⃣, “ng”, “vs” không còn hiện 🆖, 🆚.',
        source: '',
        pr: 945,
      },
      {
        claim: 'Trên KDE, chữ “vi” / “en” và “V” / “E” ở khay được vẽ lại theo đúng lưới điểm ảnh của khay: nét mảnh và sắc như các biểu tượng bên cạnh, thay vì đậm và nhoè.',
        source: '',
        pr: 946,
      },
      {
        claim: 'Bật Vim mode trong một cửa sổ không báo tên app rồi đóng nó thì cửa sổ mở sau không còn có thể bị bật Vim mode theo.',
        source: '',
        pr: 949,
      },
    ],
  },
  {
    version: '1.13.2-1',
    date: '22/11/2026',
    summary:
      'Trên GNOME với fcitx5 từ 5.1.22 (Fedora 44, 45, Arch, Debian testing), Firefox không còn khựng khi sửa dấu, máy bận ít mất phần chữ vừa sửa hơn hẳn, và một lần sửa sai không còn làm cả app chuyển sang xoá bằng Backspace. Firefox bản snap không còn xoá mất chữ khi click về một từ đã gõ rồi gõ phím dấu. Terminal của Orca IDE không còn lặp chữ; terminal trong các app khác chưa có tên trong danh sách (như các IDE mới) được tự nhận ra sau vài từ đầu và nhớ cả sau khi khởi động lại, còn quay lại terminal của VS Code hay các app đó từ cửa sổ khác không còn ra chữ sai. Chuyển mã trong ô như VS Code không còn lấy chữ đang bôi đen ở app khác; trang Emoji sửa vài lỗi với từ tiếng Anh trùng chữ Việt.',
    changes: [
      {
        claim: 'Gõ Sen trên GNOME với fcitx5 từ 5.1.22 (Fedora 44, 45, Arch, Debian testing): Firefox không còn khựng khi sửa dấu hai lần trong một chữ, và khi máy bận, Chrome cùng các app khác ít bị mất phần chữ vừa sửa hơn hẳn (kiểu “người” thành “ngưi”).',
        source: '',
        pr: 920,
      },
      {
        claim: 'Gõ Sen trên GNOME với fcitx5 từ 5.1.22: một lần sửa sai lúc máy bận không còn làm cả app chuyển sang xoá bằng Backspace tới khi đăng xuất; chỉ ô đang gõ bị ảnh hưởng, như trước đây.',
        source: '',
        pr: 922,
      },
      {
        claim: 'Gõ Sen: trong Firefox bản snap, click về một từ đã gõ rồi gõ phím dấu không còn xoá mất chữ ở chỗ click; phím được giữ nguyên như đã gõ.',
        source: '',
        pr: 919,
      },
      {
        claim: 'Gõ Sen trong terminal của Orca IDE không còn lặp chữ (kiểu “ddaay laf” ra “đđây lđây là”), không cần chuyển app sang Preedit nữa.',
        source: '',
        pr: 927,
      },
      {
        claim: 'Gõ Sen tự nhận ra terminal xterm.js trong app chưa có tên trong danh sách (như các IDE mới, trừ trình duyệt): lần đầu có thể sai vài từ, từ đó về sau gõ đúng ngay cả sau khi khởi động lại, và ô chat cùng cửa sổ không bị ảnh hưởng.',
        source: 'Danh sách app đã nhận ra nằm trong “~/.config/fcitx5/conf/ngosen-web-terminal-apps.conf”; xoá file này để Ngó Sen học lại. Gồm #938.',
        pr: 930,
      },
      {
        claim: 'Gõ Sen trong terminal của VS Code, Cursor, Antigravity và các IDE Electron khác: chuyển sang cửa sổ khác rồi quay lại terminal, gõ nhanh không còn ra chữ sai (kiểu “tieengs” ra “tià ếng”).',
        source: '',
        pr: 936,
      },
      {
        claim: 'Chuyển mã: ở ô không báo chữ quanh con trỏ (như VS Code), phím chuyển mã không còn lấy chữ đang bôi đen ở app khác rồi gõ vào ô.',
        source: '',
        pr: 916,
      },
      {
        claim: 'Trang Emoji: từ tiếng Anh trùng chữ Việt như “can”, “me”, “pho” nay hiện tắt, đúng như khi gõ, và bật lên thì gợi ý được. Từ khoá chỉ khác chữ hoa, chữ thường không còn bị gộp làm một.',
        source: 'File từ emoji hỏng không còn làm đóng cửa sổ cài đặt. Ví dụ cách dùng nay theo lúc gợi ý đang chọn: cuối câu hay sau mỗi từ.',
        pr: 915,
      },
    ],
  },
  {
    version: '1.13.1-1',
    date: '20/11/2026',
    summary:
      'Trên KDE Plasma Wayland, WPS Office gõ được tiếng Việt. Bấm Backspace khi đang gõ dở chữ kéo dài hay chữ teencode không còn mất dấu. Nhập từ gợi ý emoji không còn hỏng cả tệp vì một từ có ký tự lạ.',
    changes: [
      {
        claim: 'KDE Plasma (Wayland): WPS Office gõ được tiếng Việt. Lệnh cài đặt “QT_IM_MODULE=fcitx” riêng cho WPS, cả bản Flatpak lẫn bản cài từ package; các app khác giữ nguyên.',
        source: 'Ai đã cài thì chạy lại lệnh cài rồi mở lại WPS. Chưa thử WPS trên KDE với gói 1.13.1-1.',
        pr: 897,
      },
      {
        claim: 'Bấm Backspace khi đang gõ dở chữ kéo dài có dấu gõ sau cùng, như “chaiiif” ra “chàiii”, nay chỉ xoá một chữ i, không còn mất luôn dấu thành “chaiii”. Chữ teencode cũng vậy: “fải” xoá còn “fả”.',
        source: 'Gồm #902, #906.',
        pr: 898,
      },
      {
        claim: 'Nhập file từ gợi ý emoji có một từ chứa ký tự NUL nay bỏ qua từ đó, không còn hỏng cả lần nhập.',
        source: 'Gồm #903.',
        pr: 899,
      },
    ],
  },
  {
    version: '1.13.0-1',
    date: '20/11/2026',
    summary:
      'Phím chuyển Anh/Việt nay chuyển mọi app cùng lúc như UniKey, cài mới bật sẵn tiếng Việt. Gợi ý emoji mặc định hiện ở cuối câu, bấm số để chọn khi gõ Telex, hiện ngay trong ô trên GNOME không có extension Input Method Panel, nhận cả từ tiếng Anh, và trang Emoji xuất, nhập được từ gợi ý. Gõ kéo dài chữ: “afaaa” ra “àààà”. Teencode bật riêng cho từng app. Lệnh “ngosen-toggle” để gán phím tắt của desktop. Cài được từ AUR. Bản IBus không còn ra chữ đôi trong terminal dùng xterm.js; Gõ Sen không còn nuốt chữ khi gõ nhanh trong terminal xterm.js của các trình soạn code Electron. Kiểm tra máy báo thêm bảng mã không phải Unicode và bàn phím đứng trước Ngó Sen.',
    changes: [
      {
        claim: 'Phím chuyển Anh/Việt nay mặc định chuyển mọi app cùng lúc như UniKey, kể cả khi cập nhật. Cài mới bật sẵn tiếng Việt; người dùng cũ giữ trạng thái đang dùng.',
        source: 'App đặt Tắt trong menu “\\`” vẫn gõ tiếng Anh; bấm phím chuyển tại đó mở menu để chọn Gõ Sen hoặc Gạch chân. Muốn mỗi app nhớ riêng như trước, chọn “Từng app” ở “Phím chuyển áp dụng cho”, ngay dưới phím chuyển trên trang Phím tắt.',
        pr: 825,
      },
      {
        claim: 'Gợi ý emoji nay mặc định hiện “Ở cuối câu”: gõ “.” “!” “?” hay dừng tay một chút thì danh sách hiện emoji của mọi từ khoá trong câu, emoji chọn được thêm sau dấu câu (“vui quá! 😂”). Muốn như trước thì chọn “Sau mỗi từ” ở tuỳ chọn “Gợi ý emoji”.',
        source: 'Trên ô nổi của fcitx5, gợi ý cuối câu hiện suốt lúc gõ, từ từ khoá đầu tiên tới hết câu; Esc ẩn emoji tới hết câu (#849, #854, #859, #862, #863). Gồm #110, #845.',
        pr: 834,
      },
      {
        claim: 'Gõ Telex: khi bảng emoji cuối câu chọn được, bảng đánh số “1.😂 2.🤣” và bấm số là chèn luôn, không cần Tab. Khi danh sách đã đánh số, phím mũi tên dời ô đang chọn, Enter, Space hoặc Tab lấy emoji đang chọn.',
        source: 'Kiểu gõ dùng phím số để bỏ dấu (VNI, Telex + VNI) vẫn bấm Tab trước. “giá 3.5” hay “bước 1.” không còn bị coi là hết câu. Ô nổi của fcitx5 mặc định vẽ chữ to hơn (Sans 13 thay Sans 10); ai đã tự đặt font thì giữ nguyên (#827).',
        pr: 851,
      },
      {
        claim: 'Trên GNOME không có extension Input Method Panel, Chrome và các app GNOME chuyển phím hộ nay hiện gợi ý emoji ngay trong ô, gạch chân, sau khi dừng gõ chừng nửa giây; Tab rồi số để chọn.',
        source: 'Gợi ý lấy emoji của mọi từ trong câu (“con mèo cười quá” → “Tab: 😂 🤣 😄 🐈 🐱”), emoji thêm vào chỗ con trỏ. Gồm #110.',
        pr: 821,
      },
      {
        claim: 'Gợi ý emoji nhận cả từ tiếng Anh theo danh sách của Unicode: “cat” 🐈, “star” ⭐, “thumbs up” 👍.',
        source: 'Từ quá chung (“man”, “hand”, “face”) và từ trùng chữ Việt như “can”, “me” thì không gợi ý. Trang Emoji hiện từ tiếng Anh cạnh từ tiếng Việt; tuỳ chọn “Từ khoá tiếng Anh” mặc định bật, tắt đi là gỡ hết. Gồm #110.',
        pr: 830,
      },
      {
        claim: 'Trang Emoji có nút “Xuất…” và “Nhập…” để chia sẻ từ gợi ý emoji: Xuất lưu các từ mình đã bật ra một file nhỏ, Nhập thêm từ của file vào mà giữ nguyên từ của mình.',
        source: 'Từ mình đã tắt vẫn tắt. “Khôi phục bản sao lưu” không nhận file này để khỏi xoá mất từ đang có. Gồm #110.',
        pr: 832,
      },
      {
        claim: 'Gõ kéo dài chữ: giữ phím chữ cái cuối của một từ có dấu thì chữ đó lặp lại cùng dấu, “afaaa” ra “àààà”, “ddusngggg” ra “đúngggg”. Gõ dấu sau cùng cũng được: “aaaaf” ra “àààà”.',
        source: 'Từ tiếng Anh gõ kéo dài như “besttt” hay “thereee” vẫn giữ nguyên. Gồm #871.',
        pr: 852,
      },
      {
        claim: 'Teencode, bật riêng cho từng app bằng phím “t” trong menu “\\`”, mặc định tắt: chữ viết kiểu teencode như “zậy”, “fải”, “đag”, “nhưg” giữ dấu thay vì trả về phím đã gõ.',
        source: 'Gõ thanh sau “g”, “k”, “h” vẫn được (“nhuwgx” ra “nhữg”); giữ cả chữ kéo dài (“nhaaa”) và viết tắt ghép (“cgái”, “bthường”) (#833). Trang Gõ trong cửa sổ cài đặt có mục Teencode với danh sách app đang bật, mỗi app có nút tắt; bản sao lưu cài đặt giữ cả danh sách này (#844). Gồm #701, #843.',
        pr: 829,
      },
      {
        claim: 'Lệnh “ngosen-toggle” để gán cho phím tắt của desktop: chuyển Anh/Việt như Ctrl + Shift, kể cả khi không có ô nhập nào đang focus.',
        source: 'Nếu ô đang focus dùng bộ gõ fcitx5 khác thì chuyển sang Ngó Sen; lỗi thì hiện thông báo desktop. Chưa tự gán phím tắt.',
        pr: 828,
      },
      {
        claim: 'Arch và các distro dựa trên Arch cài được từ AUR: “yay -S fcitx5-ngosen”, bản IBus “yay -S ibus-ngosen”.',
        source: 'Mỗi version mới tự lên AUR khi phát hành.',
        pr: 873,
      },
      {
        claim: 'Trang Kiểm tra máy nhắc khi Bảng mã không phải Unicode, kèm cách đổi lại, và báo khi danh sách bộ gõ của fcitx5 còn một bàn phím khác đứng trước Ngó Sen, khiến Ctrl+Shift không đổi Anh/Việt trong cửa sổ mới mở.',
        source: 'Nút “Xoá” bỏ bàn phím thừa và có thể hoàn tác. Bản báo lỗi copy ra ghi cả bảng mã và các bộ gõ trong danh sách (#872, #875).',
        pr: 839,
      },
      {
        claim: 'Bản IBus: trong terminal dùng xterm.js, app reset ô đúng lúc vừa gõ một chữ không còn làm chữ đó ra đôi (“dd” ra “đđ”).',
        source: '',
        pr: 878,
      },
      {
        claim: 'Trong terminal dùng xterm.js của các trình soạn code Electron (như Antigravity, VS Code, Cursor), Gõ Sen không còn khựng chờ hay nuốt chữ khi gõ nhanh: “xin chaof nhieefu” ra “xin chào nhiều” thay vì “xin chàoiều”.',
        source: 'Khung chat hay ô soạn code cùng cửa sổ không còn nháy preedit ở cuối từ; mới thử trên Antigravity ở KDE Wayland. Gồm #867.',
        pr: 880,
      },
      {
        claim: 'Bấm chuột sang chỗ khác trong ô gõ thì danh sách emoji của từ cũ đóng lại, không còn bấm vào nó mà chèn emoji ở chỗ con trỏ mới.',
        source: '',
        pr: 848,
      },
    ],
  },
  {
    version: '1.12.2-1',
    date: '18/11/2026',
    summary:
      'Gõ lại dấu thanh sau phụ âm cuối nay ra đúng chữ, một số từ tiếng Anh như “aface” không còn bị cắt. Trên GNOME, gõ nhanh ngay sau khi mở Firefox, xoá bằng Backspace rồi gõ tiếp không còn lộn chữ. Brave trên Fedora GNOME không còn mất dấu hay lộn chữ. Gõ Sen trong terminal dùng xterm.js nay đúng từ đầu sau khi fcitx5 khởi động, kể cả VaultID trên GNOME; trên KDE, hai phím đầu quá nhanh vẫn có thể làm mất chữ đầu. Menu chọn chế độ gõ đóng ngay khi click ra ngoài, kể cả click vào ô đang gõ trên KDE; nơi click không đóng được menu vẫn tự tắt sau 5 giây.',
    changes: [
      {
        claim: 'Gõ lại dấu thanh sau phụ âm cuối nay ra đúng chữ: “mooxtj” ra “một”, “toorts” ra “tốt”, “ddacxs” ra “đác”, thay vì “mỗ”, “tổ”, “đac” như từ bản 1.11.0.',
        source: 'Một số từ tiếng Anh ít gặp như “aface” cũng không còn bị cắt thành “ầ”.',
        pr: 835,
      },
      {
        claim: 'Trên GNOME, gõ nhanh ngay sau khi mở Firefox, xoá vài chữ bằng Backspace rồi gõ tiếp không còn thỉnh thoảng ra chữ lộn (“nam tiếig” thay vì “nam tiếng”).',
        source: '',
        pr: 831,
      },
      {
        claim: 'Trên Fedora GNOME, gõ trong Brave (như ô bình luận voz) không còn mất dấu hay lộn chữ: “oonr” ra “ổn” thay vì “ônr”, “thuwowngf” ra “thường” thay vì “thươngf”.',
        source: '',
        pr: 842,
      },
      {
        claim: 'Trong terminal dùng xterm.js, Gõ Sen gõ “ddaay laf tieengs vieetj” → “đây là tiếng việt” đúng từ từ đầu sau khi fcitx5 khởi động.',
        source: 'Đã test trên Firefox và Epiphany ở GNOME, VaultID ở Fedora 45 GNOME 51, Firefox ở KDE Wayland khi gõ bình thường. Trên KDE, gõ hai phím đầu quá nhanh (cách nhau khoảng 50 ms, như “dd”) vẫn có thể mất chữ đầu của từ đầu tiên. Gồm #816, #846, #853.',
        pr: 864,
      },
      {
        claim: 'Menu chọn chế độ gõ (mở bằng “\\`”) nay đóng ngay khi click chuột ra ngoài, thay vì chờ tới phím kế tiếp; trên KDE, click vào ô đang gõ trong Firefox, gnome-text-editor hay Dolphin cũng đóng menu.',
        source: 'Click lên một mục trong menu vẫn chọn mục đó. Ở nơi click không đóng được menu, như Konsole, menu để yên vẫn tự tắt sau 5 giây như trước (#850). Gồm #840.',
        pr: 836,
      },
    ],
  },
  {
    version: '1.12.1-1',
    date: '17/11/2026',
    summary:
      'Trong Firefox, gõ mã Yahoo như “:)”, “=))” nay hiện gợi ý emoji. Trên GNOME, hai lần Backspace liền ngay sau khi mở Firefox không còn mất một lần, và với fcitx5 5.1.23 chỉ còn hỏng chữ đầu tiên của phiên thay vì chữ đầu sau mỗi lần bấm sang ô khác. Menu chọn chế độ gõ đóng lại khi bấm phím không có trong menu hoặc sau 5 giây. Trong Firefox, Backspace ngay sau Space đã sửa “nhưg” thành “nhưng” trả lại “nhưg”. Khôi phục tệp sao lưu sửa tay không còn bỏ qua giá trị “true”, “false” hay số.',
    changes: [
      {
        claim: 'Trong Firefox, gõ mặt cười kiểu Yahoo như “:)”, “:))”, “=))”, “:x” nay hiện gợi ý emoji như khi gõ chữ, thay vì không ra gì.',
        source: '',
        pr: 819,
      },
      {
        claim: 'Trên GNOME, gõ nhanh ngay sau khi mở Firefox, nhấn Backspace hai lần liền không còn mất một lần (“nam tieesng”, xoá “ng” rồi gõ lại ra “nam tiiếng”).',
        source: '',
        pr: 815,
      },
      {
        claim: 'Khi menu chọn chế độ gõ (mở bằng “\\`”) đang hiện, bấm một phím không có trong menu nay đóng menu và gõ ra phím đó, thay vì menu đứng yên và phím bị nuốt. Không bấm gì thì menu tự tắt sau 5 giây.',
        source: 'Gồm #817.',
        pr: 814,
      },
      {
        claim: 'Trên GNOME với fcitx5 5.1.23, Ngó Sen nay nhớ cách xoá bằng Backspace tới hết phiên, nên chỉ hỏng chữ đầu tiên thay vì hỏng chữ đầu sau mỗi lần bấm chuột sang ô khác trong app như VaultID.',
        source: 'Gồm #816.',
        pr: 818,
      },
      {
        claim: 'Trong Firefox trên GNOME, gõ “nhưg” rồi Space ra “nhưng”, nhấn Backspace ngay sau đó nay trả lại đúng “nhưg” thay vì chỉ xoá dấu cách.',
        source: '',
        pr: 813,
      },
      {
        claim: 'Khôi phục từ tệp sao lưu sửa tay có giá trị viết “true”, “false” hay số không còn báo xong mà bỏ qua các mục đó.',
        source: 'Giá trị là danh sách thì cửa sổ báo tệp hỏng trước khi ghi gì. Tệp do Ngó Sen tự xuất vẫn khôi phục như trước. Chỉ thử bằng unit test, chưa thử với fcitx5 thật.',
        pr: 805,
      },
    ],
  },
  {
    version: '1.12.0-1',
    date: '16/11/2026',
    summary:
      'Gợi ý emoji khi gõ: gõ xong “cười”, “con mèo”, “haha” hay mã Yahoo Messenger như “=))” là emoji hiện cạnh con trỏ, bấm Tab để chọn; trang Emoji mới trong cửa sổ cài đặt liệt kê mọi emoji kèm từ gợi ý, và chế độ Chọn Emoji cũ được thay bằng tính năng này. Cửa sổ cài đặt tự mở trang Kiểm tra máy khi còn bước làm không gõ được tiếng Việt, khi đã đăng nhập lại mà thiết lập vẫn chưa có tác dụng, và sau lần cài đầu bằng lệnh cài một dòng.',
    changes: [
      {
        claim: 'Gợi ý emoji khi gõ: gõ xong “cười”, “con mèo”, “cảm ơn”, “haha” hay “:)” là hiện “Tab: 😂 …” cạnh con trỏ. Bấm Tab để đánh số (kèm dòng nhắc phím), rồi 1–5 chọn một emoji; Tab, Space hoặc Enter lấy emoji đầu, Esc giữ nguyên chữ.',
        source: 'Chữ thường giữ lại và emoji thêm vào sau; “haha” và “:)” được thay bằng emoji. Gõ không dấu như “cuoi” vẫn ra, còn “cho”, “meo” thì không, vì đó đã là chữ tiếng Việt. Cờ hiện khi tên nước viết hoa (“Việt Nam”, “Pháp”). Hiện với giao diện fcitx5 mặc định và extension Input Method Panel trên GNOME; không hiện ở ô mật khẩu, terminal, thanh địa chỉ. Tuỳ chọn “Gợi ý emoji khi gõ” nằm trong nhóm Gõ nhanh, mặc định bật. Gồm #110. Gõ thử trên Linux Mint 22.1 với gói của PR phát hành: “cuwowif” rồi Tab Tab ra “cười 😂”, “hahaha” rồi Tab Tab ra “😂”, đúng 8/8 trên Firefox và Chromium; chưa thử với extension Input Method Panel trên GNOME.',
        pr: 788,
      },
      {
        claim: 'Phím “w” trong menu “\\`” nay bật/tắt gợi ý emoji cho app đang dùng, giống Vim mode; chế độ gõ của app giữ nguyên.',
        source: 'Gồm #110.',
        pr: 791,
      },
      {
        claim: 'Gợi ý emoji thêm khoảng 460 từ lấy theo tên emoji, như “máy bay” ✈️, “xe máy” 🏍️, “cơm” 🍚, “bóng đá” ⚽, và 86 mã Yahoo Messenger như “=))”, “:x”, “:">”, “@};-”, bấm Tab là mã thành emoji.',
        source: 'Tuỳ chọn “Mã emoji Yahoo Messenger” mặc định bật. Gồm #110.',
        pr: 792,
      },
      {
        claim: 'Tuỳ chọn “Khi chọn emoji”: “Đặt sau từ” (“cười 😂”, như trước) hoặc “Thay luôn từ” (“😂”); “máy bay” được thay cả hai chữ.',
        source: '“haha” và “:)” thì luôn được thay. Gồm #110.',
        pr: 793,
      },
      {
        claim: 'Trang Emoji mới trong cửa sổ cài đặt: các tuỳ chọn emoji, danh sách app đã tắt emoji kèm nút bật lại, và bảng mọi emoji kèm từ gợi ý. Bấm một từ để tắt hay bật, thêm từ của riêng mình, “Như cũ” để trả về từ có sẵn; tìm theo từ, lọc theo nhóm.',
        source: 'Gồm #110. Các thao tác trên trang Emoji chưa được thử trên gói 1.12.0-1.',
        pr: 795,
      },
      {
        claim: 'Cửa sổ cài đặt mở thẳng trang Kiểm tra máy lần đầu mở, và khi còn bước làm không gõ được tiếng Việt (fcitx5 không chạy, chưa thêm Ngó Sen, fcitx5 chạy từ trước lúc cài Ngó Sen, app chưa nhận bộ gõ…): báo ngay lần phát hiện, rồi nhắc lại sau 3, 6, 12… lần mở cho tới khi sửa xong.',
        source: 'Cảnh báo vàng khác thì không tự mở.',
        pr: 798,
      },
      {
        claim: 'Trang Kiểm tra máy báo đỏ “Đã đăng nhập lại nhưng thiết lập vẫn chưa có tác dụng” khi bước chờ đăng nhập lại vẫn còn sau khi đã đăng xuất rồi đăng nhập lại (hoặc khởi động lại máy), và tự mở trang để nhắc gửi kết quả cho Ngó Sen.',
        source: '',
        pr: 801,
      },
      {
        claim: 'Lần cài đầu bằng lệnh cài một dòng, cửa sổ cài đặt tự mở trang Kiểm tra máy để xem còn bước nào chưa xong: mở ngay nếu fcitx5 đang chạy, không thì mở một lần ở lần đăng nhập sau.',
        source: 'Cập nhật thì không mở. Cài mới và lệnh cài chưa được thử trên gói 1.12.0-1.',
        pr: 802,
      },
      {
        claim: 'Bỏ nhãn “(thử nghiệm)” sau ba tuỳ chọn “Tự viết hoa đầu câu”, “Hai dấu cách thành dấu chấm” và “Tự viết hoa chữ đầu văn bản và đầu dòng” trên trang Gõ chữ trong cửa sổ cài đặt.',
        source: 'Mặc định giữ nguyên.',
        pr: 796,
      },
      {
        claim: 'Chế độ Chọn Emoji (gõ tên tiếng Anh rồi chọn emoji) được thay bằng gợi ý emoji khi gõ. Ai đang dùng chế độ này, chung hay riêng cho một app, được chuyển sang Gõ Sen.',
        source: 'Ngó Sen không còn cần addon emoji của fcitx5. Gồm #110.',
        pr: 791,
      },
    ],
  },
  {
    version: '1.11.2-1',
    date: '16/11/2026',
    summary:
      'Chữ không phải tiếng Việt mà vẫn đúng luật đánh vần, như “rose”, “Sose”, nay hiện đúng phím đã gõ ngay lúc gõ; Backspace sau chữ như vậy chỉ xoá phím cuối, và nhấn Ctrl đổi chữ qua lại giữa phím đã gõ và chữ có dấu. Trong Firefox trên Linux Mint, chữ gõ ngay sau khi mở Firefox không còn thỉnh thoảng mất chữ “n” tự thêm. Trên GNOME dùng IBus, nhấn Backspace trong lúc chờ app báo chữ không còn làm mất dấu hay đặt dấu nhầm từ, ô chat Lark không còn ra “Viĩnh” khi gõ “Vinxh”, và trên GNOME 50.0–50.3 phím Backspace gõ sau khi GNOME làm mất Backspace của Ngó Sen không còn tới thẳng Firefox.',
    changes: [
      {
        claim: 'Gõ chữ không phải tiếng Việt mà vẫn đúng luật đánh vần, như “rose”, “case”, “Sose”, nay hiện đúng phím đã gõ ngay khi không còn từ nào trong từ điển bắt đầu như vậy, thay vì hiện “roé”, “caé”, “Soé” tới khi nhấn Space; gõ “roses”, “cases” không còn mất chữ “s” thứ hai.',
        source: 'Backspace sau chữ như vậy chỉ xoá phím cuối (“Sose” rồi Backspace ra “Sos”), và gõ tắt vẫn chạy khi phím dấu lặp lại trả về đúng từ khoá. 16 từ tiếng Anh thông dụng nay ra đúng, như “moses”, “pierre”, “poisson”. Muốn giữ dấu cho chữ đang hiện đúng phím, như “tunx” thành “tũn”, thì nhấn Ctrl; nhấn tiếp thì đổi qua lại giữa phím đã gõ và chữ có dấu.',
        pr: 764,
      },
      {
        claim: 'Trong Firefox trên Linux Mint, chữ đầu tiên gõ ngay sau khi mở Firefox không còn thỉnh thoảng mất chữ “n” tự thêm, như “cuxg” ra “cũg” thay vì “cũng”.',
        source: 'Nhấn Ctrl hai lần sau “tunx” nay cũng trở lại “tunx” như trên Ubuntu. Đã thử trên máy ảo Linux Mint 22.1: 10 lần mở Firefox rồi gõ “cuxg khoog”, cả 10 lần ra “cũng không” (bản trước 1/10 ra “cũg”), và “tunx” Ctrl Ctrl đúng 2/2.',
        pr: 804,
      },
      {
        claim: 'Trên fcitx5 của Ubuntu, Mint và Fedora, nhấn Ctrl sau chữ đang hiện đúng phím đã gõ, như “tunx”, nay đổi ngay thành “tũn”; trước đây thường không đổi, và nhấn Ctrl lần hai có khi bỏ luôn lần đổi đầu.',
        source: 'Các việc bộ gõ hẹn làm ngay, như đổi dấu sau Enter, cũng không còn trễ tới 250 ms. Đã thử Firefox và Chrome/Chromium trên máy ảo Ubuntu 24.04 và Linux Mint 22.1: nhấn Ctrl một lần và hai lần, đúng 16/16.',
        pr: 799,
      },
      {
        claim: 'Trong Firefox, nhấn Ctrl hai lần sau chữ đang hiện đúng phím đã gõ, như “tunx”, nay đổi thành “tũn” rồi trở lại “tunx” như trong Chrome, thay vì giữ “tũn”.',
        source: 'Đã thử Firefox trên máy ảo Ubuntu 24.04 và Linux Mint 22.1, mỗi máy 2/2.',
        pr: 800,
      },
      {
        claim: 'Trên GNOME 50.0–50.3, khi GNOME làm mất các phím Backspace Ngó Sen gửi, phím Backspace gõ sau đó không còn bị extension chuyển thẳng tới app mà Ngó Sen không biết: trong Firefox, “thuwcx” rồi Backspace, “j” không còn ra “tực”.',
        source: 'Đã thử Firefox trên Ubuntu 26.04 GNOME 50.1.',
        pr: 789,
      },
      {
        claim: 'Trên GNOME dùng IBus, trong app báo chữ chậm, nhấn Backspace trong lúc chờ không còn làm mất dấu hay đặt dấu nhầm từ: “thuwcx” rồi Backspace, “j” ra “thực”, không còn thành “thuực”; trong ô chat Lark, gõ “Vinxh” không còn ra “Viĩnh”.',
        source: 'Gồm #787, #790. Chỉ thử với app giả trong unit test, chưa thử app thật.',
        pr: 785,
      },
    ],
  },
  {
    version: '1.11.1-1',
    date: '15/11/2026',
    summary:
      'Nhấn Space sau từ kéo dài khi chat nay giữ nguyên chữ đang hiện, như “ừaaa”, “ờaaa”, “khônggg”. Sửa lỗi mất chữ kéo dài sau khi máy bận và giảm mất chữ khi máy rất bận trên GNOME trong app như ô chat Antigravity; sửa lỗi chữ mới đến trước Backspace trong Firefox trên Linux Mint bằng cách xoá qua surrounding text. Sửa lỗi gõ sai ngay khi mở Firefox bản snap trên Ubuntu bằng cách chờ chữ đã gửi hiện lên rồi xoá qua surrounding text, đồng thời không để một lần kiểm tra sai làm các window mở sau chuyển sang xoá bằng Backspace. Trong Chromium trên X11, lệnh hoặc đường dẫn bắt đầu bằng “/” không còn bị đổi dấu sau khi xoá hết ô bằng Ctrl+A rồi Backspace. Trong Luckysheet trên Chrome ở GNOME, chuyển cell rồi gõ từ mới không còn bị giữ nguyên phím Telex vì bộ gõ tưởng vẫn đang gõ tiếp từ cũ. Trang Kiểm tra máy không còn báo gói do distro đóng gói là “không nhận version mới”; lệnh cài trên Debian và distro dựa trên Debian báo trước khi thay gói của distro bằng gói Ngó Sen, README hướng dẫn quay lại gói của distro và link cập nhật mở đúng mục. Trang cài đặt Qt và GTK nay báo cần khởi động lại fcitx5 khi Ngó Sen đang chạy là bản cũ hơn cửa sổ cài đặt.',
    changes: [
      {
        claim: 'Nhấn Space sau từ kéo dài khi chat nay giữ nguyên chữ đang hiện: Telex “uwfaaa” giữ “ừaaa” thay vì thành “ừa â”, “owfaaa” giữ “ờaaa”, “muwaaaa” giữ “mưaaaa”, “khoonggg” giữ “khônggg”.',
        source: 'Sửa lỗi từ version 1.11.0-1 (#757), áp dụng cả với VNI “u72aaa”. Chỉ giữ khi phần gõ thêm có ít nhất hai chữ cái giống nhau và từ đang hiện kết thúc bằng ít nhất ba chữ cái ấy; “đượcd”, “đượcc” vẫn thành “được”, còn “cáioo” vẫn tách thành “cái ô”.',
        pr: 768,
      },
      {
        claim: 'Trên GNOME, sau vài giây máy bận, gõ trong app như ô chat Antigravity không còn mất chữ mãi tới khi bấm sang chỗ khác hoặc khởi động lại fcitx5.',
        source: 'Gồm #362.',
        pr: 767,
      },
      {
        claim: 'Trên GNOME khi máy rất bận, gõ trong app như ô chat Antigravity ít mất chữ hơn.',
        source: 'Thử trên máy ảo bị dồn vào một lõi, chữ sai giảm từ 62/255 xuống 5/255. Gồm #362.',
        pr: 773,
      },
      {
        claim: 'Trong ô soạn thảo rich text (contenteditable) trên Firefox ở Linux Mint 22.1 (Cinnamon, X11), Gõ Sen không còn làm hỏng từ cuối: gõ “tienf nguyenx luanj ” giờ ra “tiền nguyễn luận”, không còn thành “tiền nguyễn luạnậ”.',
        source: 'Thử trên Mint 22.1 với Firefox 157, mỗi bản 40 lần: lỗi này xảy ra 2/40 lần ở version 1.10.1 và 0/40 lần sau khi sửa; một lần khác vẫn mất dấu thanh do Firefox báo sai vị trí con trỏ.',
        pr: 766,
      },
      {
        claim: 'Trong Firefox bản snap trên Ubuntu, Gõ Sen không còn gõ sai ngay sau khi mở Firefox: gõ “sose2026” giờ ra “sose2026”, không còn thành “soése026” hay “sóse2026”.',
        source: 'Gồm #770, #778, #781. Thử cả các bản sửa trên Ubuntu 24.04 với Firefox snap 159, 20 lần mở Firefox mới: đúng 20/20, nhưng đợt này Firefox không khởi động chậm lần nào.',
        pr: 780,
      },
      {
        claim: 'Trong Chromium trên X11, Gõ Sen không còn đổi “/cost” thành “/cót” khi gõ sau khi xoá hết ô bằng Ctrl+A rồi Backspace.',
        source: 'Thử trên Linux Mint 22.1 Cinnamon với Chromium 154, mỗi bản 10 lần: trước sai 9/10, nay đúng 10/10.',
        pr: 775,
      },
      {
        claim: 'Trong Luckysheet trên Chrome ở GNOME, gõ “tieengs” trong một cell, click sang cell khác rồi gõ “vieetj”, Gõ Sen không còn ra “vieetj” thay vì “việt”.',
        source: 'Thử trên Ubuntu 24.04 với Chrome 156, 5 lần: trước đúng 0/5, nay 5/5. Chưa che: nếu gõ phím dấu trước khi trang kịp báo cell mới, từ vẫn giữ nguyên như đã gõ.',
        pr: 782,
      },
      {
        claim: 'Lệnh cài một dòng trên Debian và distro dựa trên Debian nay báo trước khi thay gói “fcitx5-ngosen” của distro bằng gói Ngó Sen: từ đó apt chỉ lấy version mới từ Ngó Sen.',
        source: 'README có thêm mục “Gói của distro” chỉ cách quay lại gói của distro, và link “cập nhật bằng trình quản lý gói” trong lệnh cài và trang Kiểm tra nay mở đúng mục trong README thay vì đầu trang.',
        pr: 776,
      },
      {
        claim: 'Gói Ngó Sen do distro đóng gói (như gói trong kho Debian) không còn bị trang Kiểm tra máy báo “không nhận version mới” và chỉ cách thêm repo Ngó Sen.',
        source: 'Distro tự đưa version mới qua cập nhật hệ thống.',
        pr: 774,
      },
      {
        claim: 'Cập nhật package có cài đặt mới mà chưa khởi động lại fcitx5 thì trang cài đặt trong cửa sổ Qt và GTK (như trang Chuyển mã của 1.11.0) chỉ hiện tiêu đề, không nói vì sao; nay trang báo Ngó Sen đang chạy là bản cũ hơn cửa sổ cài đặt và cần khởi động lại fcitx5.',
        source: '',
        pr: 777,
      },
    ],
  },
  {
    version: '1.11.0-1',
    date: '14/11/2026',
    summary:
      'Chuyển mã chữ bôi đen bằng phím tắt tự đặt trong trang Chuyển mã mới. Gõ thêm phím thừa vẫn giữ dấu; nhấn Space tách “côngty” thành “công ty” hoặc bỏ phím thừa ở “đượcd”, đổi “nhưg”, “khôg”, “đúg” thành “nhưng”, “không”, “đúng”. Menu khay có mục Tiếng Việt luôn hiện ở đầu, nhớ lựa chọn cho từng app; fcitx5 dùng ít RAM hơn khoảng 3 MB.',
    changes: [
      {
        claim: 'Chuyển mã chữ bôi đen bằng phím tắt: bôi đen đoạn chữ gõ bằng TCVN3, VNI… rồi bấm phím, chữ được đổi sang bảng mã đã chọn, có thể đổi chữ hoa, chữ thường hoặc bỏ dấu.',
        source: 'Phím tắt chưa đặt sẵn, đặt ở trang Chuyển mã mới trong cửa sổ cài đặt; trang này còn có hai ô để dán chữ vào và chuyển ngay tại chỗ. Bấm phím khi chưa bôi đen gì thì chỉ hiện thông báo. Gồm #750, #751; chỉ kiểm bằng test tự động và lúc làm tính năng.',
        pr: 748,
      },
      {
        claim: 'Gõ thêm phím không ghép được vào từ tiếng Việt nay giữ dấu: Telex “dduowjcd” hoặc VNI “d9u7o7c5d” ra “đượcd” thay vì trả về phím thô; Backspace xoá “d”, còn “được”.',
        source: 'Phím còn là đầu từ tiếng Anh hoặc từ quen dùng như axit, photoshop, lastname vẫn hiện như gõ; không áp dụng cho từ viết toàn chữ hoa.',
        pr: 756,
      },
      {
        claim: 'Nhấn Space sau từ có phím thừa tách thành hai từ nếu phần thừa là từ tiếng Việt (“côngty” → “công ty”), hoặc bỏ phần thừa (“đượcd” → “được”). Gõ “ng” bằng “g” sau phần từ đã có dấu, như “nhưg”, “khôg”, “đúg”, rồi Space ra “nhưng”, “không”, “đúng”.',
        source: 'Backspace ngay sau đó khôi phục đúng nội dung đã gõ. Từ thường viết liền như “lênin”, “mômen” giữ nguyên. Chỉ áp dụng khi nhấn Space, không áp dụng với Enter, dấu câu, ô mật khẩu, bảng mã không phải Unicode hoặc Preedit khi app không cung cấp văn bản quanh con trỏ. Gồm #760; gõ thử trên Ubuntu 24.04 (Firefox, Chrome) và Linux Mint 22.1 (Firefox, Chromium), đúng 12/12 trên mỗi máy.',
        pr: 757,
      },
      {
        claim: 'Menu khay fcitx5 có mục “✔ Tiếng Việt” / “✖ Tiếng Việt” luôn hiện ở đầu, để chuyển ngôn ngữ khi không dùng được Ctrl+Shift; lựa chọn được nhớ cho từng app qua các lần khởi động lại.',
        source: 'Chỉ kiểm bằng test tự động và lúc làm tính năng.',
        pr: 749,
      },
      {
        claim: 'Danh sách từ tiếng Anh và từ điển tiếng Việt cất gọn hơn, giúp fcitx5 dùng ít RAM hơn khoảng 3 MB; cách gõ không đổi.',
        source: 'Danh sách tiếng Anh từ 2,8 MB xuống 1,1 MB, từ điển tiếng Việt từ 1,4 MB xuống 0,2 MB.',
        pr: 754,
      },
      {
        claim: 'Firefox trên GNOME: Gõ Sen không còn xoá mất chữ cái trước từ hay đảo thứ tự chữ khi gõ nhanh rồi bấm Backspace: “tieesng”, hai Backspace, “ng” ra “tiếng”. Gõ ngay sau Alt+Tab chuyển window, “nguwx” ra “ngữ” thay vì giữ nguyên phím.',
        source: 'Gồm #741, #743, #759, #761. Bản sửa lỗi Alt+Tab được thử trên máy ảo Ubuntu 24.04 GNOME 46 và Ubuntu 26.04 GNOME 50, tắt extension Ngó Sen: đúng 20/20 lần, trước khi sửa 0/20.',
        pr: 739,
      },
      {
        claim: 'Firefox trên GNOME khi tắt extension Ngó Sen: Gõ Sen đo tốc độ trang web hiện chữ để chỉnh khoảng chờ khi thêm dấu thanh, nên chữ cũ gần như không còn chớp trên trang nhàn; khi nhận ra con trỏ bị lệch thì giữ nguyên phím vừa gõ thay vì xoá mất chữ.',
        source: 'Khoảng chờ từ khoảng 15 ms tới khoảng 75 ms; thử trên trang bận ra đúng dấu 20/20 lần, version 1.10.1 đúng 16/20. Gồm #745.',
        pr: 747,
      },
      {
        claim: 'Bảng tính web: Gõ Sen không còn bỏ sót dấu thanh trong Univer trên Chrome ở GNOME, và không còn bỏ sót chữ đầu sau khi chuyển cell trong Handsontable, jspreadsheet, AG Grid trên Chromium ở X11, Handsontable và AG Grid trên Firefox ở KDE Plasma: “ddaay” ra “đây”.',
        source: 'Gồm #735, #755.',
        pr: 732,
      },
      {
        claim: 'Gõ Telex phím dấu thanh sau phụ âm cuối ở từ có vần ngoài quy tắc thông thường nay đặt dấu lên nguyên âm nếu từ có trong từ điển: “peks”, “tehr” rồi Space, dấu câu hoặc Enter ra “pék”, “tẻh”.',
        source: 'Đúng ở cả Gõ Sen lẫn Preedit; trong lúc gõ vẫn hiện nguyên phím đã gõ.',
        pr: 753,
      },
    ],
  },
  {
    version: '1.10.1-1',
    date: '12/11/2026',
    summary:
      'Cửa sổ cài đặt hiện logo cạnh tên và có trang Giới thiệu như bản fcitx5. Dùng lõi Ngó Sen `ngosen-1.18.0-1`.',
    changes: [
      {
        claim: 'Trên GNOME, Gõ Sen không còn làm từ đang gõ chớp ở dạng chưa đổi dấu hoặc chữ khoảng 30 ms mỗi lần sửa từ: thay đổi hiện ngay trong Chromium, Chrome, VS Code, Thunderbird, GNOME Text Editor, LibreOffice Writer và các app khác.',
        source: 'Lỗi có từ version 1.8. Firefox và các trình duyệt dựa trên Firefox (Zen, LibreWolf…) vẫn giữ khoảng chờ ngắn để tránh lệch con trỏ. Đo trên build của PR, không đo lại trên gói 1.10.1-1.',
        pr: 720,
      },
      {
        claim: 'Bảng tính web mở trình sửa cell ngay từ phím đầu như Handsontable, jspreadsheet và AG Grid trên Chrome và Firefox ở GNOME: Gõ Sen không còn bỏ sót phím đầu sau khi chuyển cell bằng Enter, Tab hoặc Down, “ddaay” ra “đây”.',
        source: 'Đo trên build của PR, không đo lại trên gói 1.10.1-1.',
        pr: 730,
      },
      {
        claim: 'Lark Base trên Chrome ở GNOME: Gõ Sen không còn làm ô lưu mất dấu dù lúc gõ chữ trông vẫn đúng; “tieengs”, “ddaay”, “laf” rồi Enter hoặc click sang ô khác lưu “tiếng”, “đây”, “là”.',
        source: 'Đo trên build của PR; Lark chưa được test lại trên gói 1.10.1-1.',
        pr: 728,
      },
      {
        claim: 'Preedit trên KDE Plasma Wayland: chữ đang gạch chân trong ô tìm kiếm của Dolphin (Ctrl+F) không còn bị mất khi app làm mới ô tìm kiếm, gõ chậm “tôi là ai” ra đủ chữ.',
        source: 'Gồm #717. KDE chưa được test lại trên gói 1.10.1-1.',
        pr: 722,
      },
      {
        claim: 'Cửa sổ cài đặt Qt trên Fedora 44 và các distro có PyQt6 6.11 thoát bình thường khi đóng, không còn crash khiến hệ thống báo lỗi core dump.',
        source: 'Kiểm từ mã nguồn trên Fedora 44 (PyQt6 6.11), mở rồi đóng 10 lần: trước khi sửa crash 10/10, sau khi sửa 0/10. Gồm #729.',
        pr: 731,
      },
    ],
  },
  {
    version: '1.10.0-1',
    date: '12/11/2026',
    summary:
      'Bật được Ký hiệu LaTeX theo từng app, cửa sổ cài đặt có trang Chế độ, và thanh trên cùng hiện `V•` khi gõ bằng bảng mã cũ. Dùng lõi Ngó Sen `ngosen-1.18.0-1`.',
    changes: [
      {
        claim: 'Menu chế độ có thêm dòng “[v] Vim mode”, bật hoặc tắt riêng cho từng app, dùng với cả Gõ Sen và Preedit: sau Esc hoặc Ctrl+[, lệnh Vim đi qua nguyên vẹn; từ đầu tiên gõ sau lệnh vào insert mode (i, a, o, ciw…) có dấu ngay, không còn nguyên như “tieengs”.',
        source: 'Cho nvim/vim trong terminal, Claude Code, Antigravity, plugin Vim của Obsidian và của JetBrains IDE. Trong terminal, gõ vim hay nvim ở shell rồi Enter thì Ngó Sen tự nhận ra dù tắt Vim mode; mở Vim từ lịch sử shell, qua alias hoặc git commit thì cần bật Vim mode. Chưa xử lý Esc được đổi thành chữ như jk. Chỉ kiểm bằng test tự động.',
        pr: 302,
      },
      {
        claim: 'Từ bắt đầu bằng / ở đầu dòng hoặc ngay sau dấu cách giữ nguyên từng phím, ở cả Gõ Sen và Preedit: “/cost” không còn thành “/cót”, “cd /usr/share” không còn thành “cd /ủ/share”, kể cả trong Firefox.',
        source: 'Dùng cho lệnh chat (Claude Code, Slack, Discord) và đường dẫn trong terminal. Tuỳ chọn “Gõ thô sau dấu / đầu từ (lệnh, đường dẫn)” nằm trong nhóm Gõ nhanh ở trang Gõ chữ, mặc định bật. Gõ thử trên Ubuntu 24.04 (Firefox, Chrome) và Linux Mint 22.1 (Firefox, Chromium); terminal chưa được test lại trên gói 1.10.0-1.',
        pr: 312,
      },
      {
        claim: 'Gõ Telex quên mũ hoặc móc ở những vần luôn có chúng vẫn ra chữ đúng khi chốt bằng dấu cách, dấu câu hoặc Enter: “tienf” ra tiền, “viecj” ra việc, “Nguyenx” ra Nguyễn, “ruouj” ra rượu.',
        source: 'Áp dụng cho 25 vần như iên, uyên, ênh, uân, ưu, ươp, khi chữ có trong từ điển. Tám từ tiếng Anh như “hues”, “yens”, “techs” vẫn giữ nguyên, nên huế và yến vẫn phải gõ đủ. VNI và VIQR chưa có. Lỗi đã biết: trong ô soạn thảo kiểu trang web của Firefox trên X11, chữ quên mũ đôi khi ra sai; textarea và Chromium đúng.',
        pr: 696,
      },
      {
        claim: 'Tên riêng có trong từ điển nhưng mở đầu bằng phụ âm ghép tiếng Việt không có, như plông, drăng, Hrê, gõ được; từ điển có thêm 44 âm tiết trong tên xã, phường và dân tộc, như Đakrông, Mnông, kmăl.',
        source: 'Từ tiếng Anh thông dụng vẫn được ưu tiên: “draw” vẫn là draw, gõ tiếp “drawng” mới thành drăng. Cần bật kiểm tra chính tả bằng từ điển (mặc định bật). Gồm #708; “ddakroong mnoong” được gõ thử trên Ubuntu 24.04 và Linux Mint 22.1.',
        pr: 706,
      },
      {
        claim: 'Terminal hỏi password ẩn chữ thì Ngó Sen tự ngừng gõ tiếng Việt: giữ nguyên phím, không ghi nhật ký gõ; xong tự bật lại, không cần cài đặt.',
        source: 'Riêng sudo trên Linux Mint hiện dấu * chưa nhận ra, cần bấm phím chuyển Anh/Việt. Terminal chưa được test lại trên gói 1.10.0-1.',
        pr: 106,
      },
      {
        claim: 'Tuỳ chọn “Cỡ biểu tượng khay” ở trang Giao diện: chọn Lớn thì biểu tượng ngó sen to hơn trong ô của nó trên khay, ví dụ trên KDE cao 20 px thay vì 16 px. Icon kiểu trơn (V, E, mặt cười) nay cao bằng ô ngó sen.',
        source: 'Cỡ Lớn chỉ áp dụng khi bật “Sử dụng biểu tượng trạng thái Ngó Sen”; trên GNOME không đổi vì biểu tượng đã đầy ô, còn icon kiểu trơn cần đăng xuất rồi đăng nhập lại mới thấy. Gồm #671.',
        pr: 675,
      },
      {
        claim: 'Lệnh cài một dòng tự thêm repo APT trên Debian, Ubuntu và các distro dựa trên chúng, để nhận version mới khi cập nhật hệ thống; trang Kiểm tra máy hiện version đang chạy và repo đã bật hay chưa.',
        source: 'Máy đã cài bằng lệnh này trước đây có thể chạy lại để thêm repo. Repo APT, pacman, zypper có thêm gói wl-ngosen cho niri, Sway, Hyprland (#702). Lệnh cài chưa được test lại trên gói 1.10.0-1.',
        pr: 654,
      },
      {
        claim: 'Gõ thừa chữ d sau một chữ có đ (kiểu “dduowjcd”) rồi bấm Backspace không còn mất nét của đ: ra “được”, không còn ra “dược”.',
        source: 'Gõ thử trên Ubuntu 24.04 (Firefox, Chrome) và Linux Mint 22.1 (Firefox, Chromium).',
        pr: 712,
      },
      {
        claim: 'Bảng tính Lark trên Chrome: chữ đầu tiên gõ ngay sau khi chuyển ô không còn bị quên, gõ “caau” ra “câu”.',
        source: 'Lark chưa được test lại trên gói 1.10.0-1.',
        pr: 704,
      },
    ],
  },
  {
    version: '1.9.3-1',
    date: '11/11/2026',
    summary:
      'Bảng tính Lark trên Brave/Chrome không còn mất chữ khi chuyển ô nhanh và không còn lặp chữ đầu trên GNOME Wayland, KDE Plasma Wayland. Lệnh cài nhận ra niri. Chữ Telex sai chính tả như “moot” giữ nguyên phím đã gõ.',
    changes: [
      {
        claim: 'Bảng tính Lark trên Brave/Chrome (X11): gõ Gõ Sen rồi chuyển ô nhanh bằng mũi tên hoặc Tab không còn mất chữ, kiểu gõ “laf” chỉ còn “l” và các ô sau trống.',
        source: 'Lark chưa được test lại trên gói 1.9.3-1.',
        pr: 681,
      },
      {
        claim: 'Bảng tính Lark trên Brave/Chrome (GNOME Wayland) và Chromium/Chrome (KDE Plasma Wayland): chữ đầu tiên gõ bằng Gõ Sen trong bảng không còn bị lặp, kiểu “tieengs” ra “tieêngếng”.',
        source: 'Gồm #697. Lark chưa được test lại trên gói 1.9.3-1.',
        pr: 686,
      },
      {
        claim: 'Gõ Telex các chữ sai chính tả như “moot”, “tienr” rồi bấm cách giữ nguyên phím đã gõ, không còn ra “môt”, “tiẻn”.',
        source: 'Gõ thử trên Ubuntu 24.04 (GNOME 46 Wayland) trong Firefox và Chrome.',
        pr: 693,
      },
      {
        claim: 'Lệnh cài nhận ra niri như Sway và Hyprland: thêm Ngó Sen, bật fcitx5 và in dòng để fcitx5 tự chạy khi đăng nhập.',
        source: 'niri và lệnh cài chưa được test lại trên gói 1.9.3-1.',
        pr: 689,
      },
      {
        claim: 'Gói cài (.deb, .rpm, Arch) tự kéo theo thư viện SVG của Qt, nên cửa sổ cài đặt bản Qt hiện đủ logo và biểu tượng; gói .deb và openSUSE còn kéo theo libxcb-xfixes, nên Cứu dấu trên chữ bôi đen trong app X11 không còn tự tắt.',
        source: 'Gói dùng để gõ thử được dựng trước khi gộp thay đổi này.',
        pr: 695,
      },
      {
        claim: 'Bản IBus (ibus-ngosen): bấm Enter ngay sau chữ đang gạch chân ra đúng chữ như bấm dấu cách, có đổi dấu sau phụ âm cuối (“mootxj” ra “một”) và bung gõ tắt; bản fcitx5 không đổi.',
        source: 'Gõ thử bằng build của ibus-ngosen#133 trên Ubuntu 26.04 (GNOME 50.1): đúng 6/6, bản trước sai 6/6.',
        pr: 692,
      },
    ],
  },
  {
    version: '1.9.2-1',
    date: '11/11/2026',
    summary:
      'Xfce mặc định mở cửa sổ cài đặt GTK. Icon khay kiểu trơn chuyển sang màu đen khi panel sáng trên GNOME 51 và deepin; icon Ngó Sen hiện trong swaybar.',
    changes: [
      {
        claim: 'Xfce mặc định mở cửa sổ cài đặt GTK và cài thư viện GTK như GNOME và Cinnamon; lựa chọn Qt hoặc GTK đã lưu vẫn được giữ.',
        source: 'Build PR được test trên MX Linux 25.3 (Xfce X11); Xfce chưa được test lại trên gói 1.9.2-1.',
        pr: 670,
      },
      {
        claim: 'GNOME 51 không dùng theme riêng: khi chọn giao diện sáng, icon khay kiểu trơn đổi sang màu đen, không còn trắng gần như không thấy trên thanh trên cùng sáng.',
        source: 'Đo bằng ảnh chụp trên CachyOS và Fedora 45 (GNOME 51). GNOME 43 thanh luôn tối; GNOME 44–50 chưa đo nên giữ cách cũ.',
        pr: 672,
      },
      {
        claim: 'deepin: khi dùng giao diện sáng, icon khay kiểu trơn màu đen cho hợp thanh dock sáng, không còn trắng khó thấy.',
        source: 'Giao diện tự động vẫn dùng icon trắng. Lệnh đọc theme chạy đúng trên deepin 25; chính Ngó Sen chưa chạy thử trên deepin vì glibc của deepin cũ hơn máy dựng.',
        pr: 673,
      },
      {
        claim: 'Sway: icon Ngó Sen hiện trong swaybar, trước đây swaybar vẽ hình “không tìm thấy icon”.',
        source: 'Kiểm tra trên CachyOS Sway 1.12; waybar vẫn hiện icon như trước, Hyprland không đổi.',
        pr: 674,
      },
    ],
  },
  {
    version: '1.9.1-1',
    date: '10/11/2026',
    summary:
      'Cửa sổ cài đặt nay theo bản fcitx5, với ít mục hơn và công tắc Gợi ý cụm chữ. Trong chế độ Gạch chân, bấm Backspace sau dấu cách cuối chữ không còn làm lặp chữ trong Firefox và Writer. Dùng lõi Ngó Sen `ngosen-1.17.1-1`.',
    changes: [
      {
        claim: 'Lệnh cài lần đầu trên GNOME, hoặc Xfce, Cinnamon, MATE dùng X11 ở Debian, Ubuntu, Linux Mint, hỏi chọn bản fcitx5 hay bản IBus khi có gói IBus; bấm Enter chọn fcitx5.',
        source: 'Dùng --ibus hoặc --fcitx5 để chọn thẳng; cập nhật giữ bản đang có. Chuyển bản được gõ thử trên Ubuntu 26.04 (GNOME 50): cả hai bản đều ra “việt nam”. Lệnh cài được test tự động trong container Ubuntu 24.04, Ubuntu 26.04, Fedora 44; chưa test lại trên gói 1.9.1-1.',
        pr: 653,
      },
      {
        claim: 'Menu mở bằng phím ` bỏ dòng “Chế độ gõ mặc định”; cửa sổ cài đặt cũng bỏ ô “Hiển thị chế độ gõ mặc định” và phím tắt của nó.',
        source: 'Muốn app dùng lại cài đặt chung và phím chuyển Anh/Việt, chọn lại chế độ vốn có của app, thường là Gõ Sen; chọn Tắt vẫn được nhớ riêng. Chỉ kiểm bằng test tự động, chưa gõ thử trong app thật.',
        pr: 659,
      },
      {
        claim: 'Ở Gõ Sen, chữ đầu tin nhắn có dấu trong Messenger trên Chromium không còn sai hoặc mất chữ.',
        source: 'Chỉ kiểm bằng test tự động, chưa gõ thử trong Messenger thật; Messenger chưa được test lại trên gói 1.9.1-1.',
        pr: 663,
      },
      {
        claim: 'Trên GNOME tắt extension, đóng một cửa sổ trong màn tổng quan không còn làm ô tìm kiếm mang chế độ gõ và cài đặt riêng của app phía sau.',
        source: 'Build PR được gõ thử trên Ubuntu 24.04 (GNOME 46, fcitx5 5.1.7, tắt extension): đóng Text Editor rồi gõ “tieengs”, ô tìm kiếm giữ đúng chế độ riêng 3/3 lượt; 1.9.0-1 mang chế độ của Files 3/3 lượt.',
        pr: 644,
      },
      {
        claim: 'Bật gõ tắt: từ không phải tiếng Việt liền số trả lại đúng phím ngay khi tới chữ số; Tab, Esc cũng giữ “Sose2026”. Ở Gõ Sen, gõ “Sose2026”, dấu cách rồi Backspace hai lần không còn làm rối chữ.',
        source: 'Từ tiếng Việt liền số như “tôi2” vẫn giữ nguyên. Gồm #613; chỉ kiểm bằng test tự động, chưa gõ thử trong app thật.',
        pr: 643,
      },
      {
        claim: 'Cứu dấu, Cứu chữ và viết hoa đầu dòng chạy lại trong cửa sổ ẩn danh của Chrome, Chromium và trình duyệt cùng nhân trên KDE và các desktop Wayland khác.',
        source: 'GNOME không bị lỗi này; chữ trong cửa sổ ẩn danh vẫn không ghi vào nhật ký gõ. Build PR được test trên Arch Linux (KDE Plasma Wayland, Chromium 154): Cứu dấu ra “nhánh” 3/3 lượt, 1.9.0-1 đúng 0/3.',
        pr: 647,
      },
      {
        claim: 'Ở Gõ Sen, gõ phần đầu không phải tiếng Việt liền số rồi phần tiếng Việt như “thuwcx2tooi2”, sau đó Backspace lùi vào phần đầu giữ đúng chữ đang hiện.',
        source: 'Build PR hoặc nhánh patch được test với GTK4, Firefox, Chrome trên Ubuntu 26.04 (GNOME 50 Wayland) và GTK4, Firefox 157, Chromium 156 trên MX Linux 25.3 (Xfce X11), mỗi app 2 lượt đều đúng; 1.9.0-1 sai ở các bước đã đoán trước.',
        pr: 646,
      },
      {
        claim: 'Ở Preedit, gõ “tôi2”, dấu cách rồi Backspace hai lần giữ đúng “tôi”, không còn mất dấu thành “toi”.',
        source: 'Chỉ kiểm bằng test tự động, chưa gõ thử trong app thật.',
        pr: 661,
      },
      {
        claim: 'Khôi phục sao lưu của bản IBus không còn xoá các app đã chọn riêng tiếng Việt hay tiếng Anh trên máy.',
        source: 'Sao lưu cũ của bản fcitx5 vẫn khôi phục như trước. Chỉ kiểm bằng test tự động, chưa gõ thử trong app thật.',
        pr: 648,
      },
      {
        claim: 'Lệnh cài báo rõ khi thay bản IBus: gỡ gói cho mọi tài khoản, cài đặt không tự chép sang. Debian, Ubuntu và Fedora thay gói trong cùng lần cài; cài lỗi thì bản IBus vẫn còn.',
        source: 'openSUSE và Arch in lệnh gỡ rồi dừng. Cài xong, nguồn nhập “Tiếng Việt (Ngó Sen)” của bản IBus được bỏ khỏi tài khoản chạy lệnh. Chỉ kiểm bằng test tự động, chưa gõ thử trong app thật.',
        pr: 649,
      },
      {
        claim: 'Ở Gõ Sen, Backspace khi từ đang hiện nguyên phím gõ không còn làm rối chữ gõ tiếp: “thuwcx”, Backspace rồi “j” thành “thực”.',
        source: 'Đầu từ tiếng Anh như “perl”, “are” vẫn giữ nguyên phím, cả khi Backspace ở Preedit. Build PR trên Fedora 44 (KDE Plasma Wayland, fcitx5 5.1.23): kitty 9/9, Konsole 9/9, thanh địa chỉ Firefox 158 1/1. Trên gói 1.9.1-1, câu “thuwcx” đúng 12/12 trên Mint, 12/12 trên CachyOS, 16/16 trên Ubuntu.',
        pr: 651,
      },
      {
        claim: 'Trên GNOME dùng bản IBus mà vẫn cài fcitx5, extension Ngó Sen không còn tự bật fcitx5 lúc đăng nhập, làm mất nguồn nhập và gõ ra chữ không dấu.',
        source: 'Build PR trên Ubuntu 26.04 (GNOME 50.1, fcitx5 5.1.19), bản IBus 1.2.1: đăng nhập lại giữ nguồn nhập, gõ ra “việt nam”; bản cũ ra “vieetj nam”. Bản fcitx5 vẫn nhận tên app, kể cả cửa sổ không có file .desktop và sau khi mở khoá màn hình.',
        pr: 656,
      },
    ],
  },
  {
    version: '1.9.0-1',
    date: '08/11/2026',
    summary:
      'Gõ tắt dùng được ký hiệu trên bàn phím như `>=` để gõ `≥`, và công tắc Học từ chữ bạn gõ nay chạy riêng. Trong Hylki, `đầu` và `ạ` không còn mất dấu. Dùng lõi Ngó Sen `ngosen-1.17.0-1`.',
    changes: [
      {
        claim: 'GNOME Wayland với fcitx5 cũ hơn 5.1.22 (Ubuntu 24.04, 26.04): tắt extension vẫn giữ chế độ gõ và cài đặt riêng theo từng app; Ngó Sen lấy tên app từ gói xdg-desktop-portal-gnome.',
        source: 'App không có file .desktop vẫn cần extension. Ô tìm kiếm trong màn tổng quan GNOME được nhận ra ở mọi version fcitx5, kể cả khi tắt extension.',
        pr: 621,
      },
      {
        claim: 'GNOME 46 đến 49 và từ 50.4 với fcitx5 cũ hơn 5.1.22: lệnh cài không còn tự bật extension Ngó Sen khi máy có gói xdg-desktop-portal-gnome; máy đã bật thì để nguyên.',
        source: 'Lệnh cài vẫn tự bật extension trên GNOME 50.0 đến 50.3 hoặc khi máy không có gói này. Trang Kiểm tra máy báo khi portal chưa cho Ngó Sen biết tên app và gợi ý bật extension. Lệnh cài và trang Kiểm tra máy chưa được test lại trên gói 1.9.0-1.',
        pr: 629,
      },
      {
        claim: 'Gõ Sen hiện chữ ngay khi thêm dấu trong kitty, Ptyxis, GNOME Terminal, foot, Ghostty trên Hyprland và trong xterm; trên GNOME, trong Ptyxis, GNOME Console và GNOME Terminal.',
        source: 'Trên GNOME đúng cả khi bật hay tắt extension Ngó Sen (#630). Terminal chưa được test lại trên gói 1.9.0-1.',
        pr: 620,
      },
      {
        claim: 'Gõ Sen nhanh trong Firefox trên Hyprland và Sway bớt khựng: khi app báo chữ chậm, phím thêm dấu sửa luôn phần chữ chưa gửi, không phải xoá bằng Backspace rồi gõ lại.',
        source: 'Gồm #607: trên Hyprland, Sway và KDE Plasma, Ngó Sen quay lại chờ chữ của Firefox khi app phản hồi kịp trở lại. Sway, Hyprland chưa được test lại trên gói 1.9.0-1.',
        pr: 623,
      },
      {
        claim: 'Bật “Hai gạch nối thành gạch dài” thì gõ -- trong terminal hay ô địa chỉ vẫn giữ nguyên, nên “git push --force” không còn thành “git push —force”.',
        source: 'Ô địa chỉ của Firefox và terminal không tự báo mình là terminal (như terminal trong VS Code) chưa nhận ra được.',
        pr: 625,
      },
      {
        claim: 'GNOME: Ngó Sen nhận ra Firefox cài từ gói Fedora, Mullvad Browser cài từ gói và các bản Flatpak của Firefox và trình duyệt dựa trên Firefox, để chữ gõ trong thanh địa chỉ không lẫn với autofill.',
        source: 'Fedora chưa được test lại trên gói 1.9.0-1.',
        pr: 634,
      },
    ],
  },
  {
    version: '1.8.3-1',
    date: '08/11/2026',
    summary:
      'Khi bật gõ tắt, gõ từ không phải tiếng Việt liền chữ số hết bị thêm dấu. Đổi dấu sau phụ âm cuối vẫn ra đúng chữ tiếng Việt khi chốt từ.',
    changes: [
      {
        claim: 'Khi bật gõ tắt, gõ từ không phải tiếng Việt liền chữ số không còn bị thêm dấu: “Sose2026” giữ nguyên, không thành “Sóe2026”.',
        source: 'Từ tiếng Việt liền số như “tôi2” vẫn giữ nguyên.',
        pr: 614,
      },
      {
        claim: 'Đổi dấu sau phụ âm cuối không còn làm chữ trả về phím đã gõ: Telex “dduoxwcj” hay VNI “d9uo37c5” thành “được” khi gõ dấu cách, dấu câu hoặc Enter.',
        source: 'Đúng ở cả Gõ Sen lẫn Preedit; lúc đang gõ vẫn hiện nguyên phím. Từ tiếng Anh như “parts”, “texts” vẫn giữ nguyên; muốn giữ phím đã gõ thì bấm phím chốt chữ (mặc định Ctrl) trước dấu cách.',
        pr: 622,
      },
    ],
  },
  {
    version: '1.8.2-1',
    date: '07/11/2026',
    summary:
      'Cứu chữ hết xoá nhầm chữ khi click sang chỗ khác ngay sau phím chuyển Anh/Việt. Gõ tắt khi đang tiếng Anh hết thành “vnviệt nam” ở ô không cho đọc chữ.',
    changes: [
      {
        claim: 'Cứu chữ không còn xoá nhầm chữ khi click sang chỗ khác ngay sau phím chuyển Anh/Việt: bấm Enter hay Esc lúc đó giữ nguyên chữ trong ô.',
        source: 'Lời mời gõ lại bị bỏ khi app báo con trỏ đã dời đi. Bản sửa được kiểm bằng test của lõi, chưa gõ thử trong app thật.',
        pr: 605,
      },
      {
        claim: 'Gõ tắt khi đang tiếng Anh không còn chèn cụm chữ đầy đủ sau chữ tắt (thành “vnviệt nam”) ở ô không cho đọc chữ quanh con trỏ; chữ tắt được giữ nguyên.',
        source: 'Bản sửa được kiểm bằng test của lõi, chưa gõ thử trong app thật.',
        pr: 604,
      },
    ],
  },
  {
    version: '1.8.1-1',
    date: '07/11/2026',
    summary:
      'Gõ Sen hết nuốt hoặc đảo thứ tự phím điều hướng và phím tắt Ctrl bấm ngay sau một chữ; riêng app Wayland trên GNOME vẫn nhận Ctrl+phím thành chữ.',
    changes: [
      {
        claim: 'Gõ Sen không còn nuốt hoặc đảo thứ tự phím mũi tên, Home, End, Delete, Esc và phím tắt Ctrl bấm ngay sau một chữ.',
        source: 'Riêng app Wayland trên GNOME vẫn nhận Ctrl+phím thành chữ: trên máy test Debian 12 (GNOME 43 Wayland), Ctrl+A trong Chromium vẫn ra chữ “a”.',
        pr: 591,
      },
    ],
  },
  {
    version: '1.8.0-1',
    date: '07/11/2026',
    summary:
      'Thêm gõ tắt từ tệp của Unikey, EVKey hoặc ibus-bamboo; công tắc giữ nguyên từng chữ viết tắt khi chat; thử nghiệm sửa cả chữ trượt 2–3 phím. Trong Hylki chữ không còn mất dấu. Dùng lõi Ngó Sen `ngosen-1.16.0-1`.',
    changes: [
      {
        claim: 'Cửa sổ cài đặt Qt và GTK có trang “Kiểm tra máy”: hiện các bước cài đặt, số việc còn cần sửa và nút sửa từng việc hoặc “Sửa cả N việc”.',
        source: 'Ô gõ thử, test app kèm nhật ký gõ, danh sách app kết nối với fcitx5 và gửi kết quả qua Facebook, GitHub hoặc chép kết quả nằm cùng trang, thay hộp “Kiểm tra máy tôi…” và nút “Báo lỗi” ở trang Giới thiệu. Trang kiểm tra fcitx5 có tự chạy khi đăng nhập không, có nút đặt tự chạy, đặt biến môi trường, chọn Fcitx 5 làm Virtual Keyboard trên KDE và chạy im-config trên X11 (#563); trên GNOME báo khi thiếu extension Input Method Panel và có nút Cài (#507, #508). Trang Kiểm tra máy chưa được test lại trên gói 1.8.0-1.',
        pr: 463,
      },
      {
        claim: 'Gõ Sen trên GNOME khi tắt extension: một app làm rơi lệnh xoá, như gợi ý tự điền của thanh địa chỉ Chrome, không còn khiến mọi app gõ ra chữ thô như “vieetj” tới khi fcitx5 khởi động lại; nay chỉ ô đó bị ảnh hưởng, tới khi đổi focus.',
        source: 'Thanh địa chỉ Chrome có gợi ý tự điền nay ra đúng tiếng Việt (#543). Firefox ít sai chữ hơn hẳn khi gõ nhanh; VS Code hết sai chữ đầu (#541).',
        pr: 586,
      },
      {
        claim: 'Gõ Sen trên GNOME khi bật extension: gõ nhanh tới mức hai phím đè nhau không còn mất chữ, như “người” ra “ời”; bấm Backspace ngay sau khi gõ dấu không còn xoá nhầm chữ.',
        source: 'Áp dụng cho Antigravity và các app khác đi qua IBus (#581, #584).',
        pr: 581,
      },
      {
        claim: 'GNOME 46–50 với fcitx5 cũ hơn 5.1.22 (Ubuntu 24.04, 26.04): extension đi kèm gói nay báo tên app cho Ngó Sen, để mỗi app nhớ riêng chế độ gõ và Anh/Việt.',
        source: '`install.sh` tự bật extension. Nâng gói bằng apt, dnf thì chưa tự bật; trang Kiểm tra máy gợi ý và có nút bật, sau đó cần đăng xuất, đăng nhập lại.',
        pr: 510,
      },
      {
        claim: 'Gõ Sen trong Firefox trên KDE không còn mất dấu khi chèn chữ vào giữa câu trong web editor như Slate, CKEditor; trên Hyprland và Sway, Firefox không còn mất chữ vừa gõ khi gõ nhanh lúc phản hồi chậm.',
        source: 'Gồm #580, #582 và #583. KDE, Sway, Hyprland chưa được test lại trên gói 1.8.0-1.',
        pr: 582,
      },
      {
        claim: 'Khi bật tự khôi phục (mặc định), gõ issue, sorry, coffee không còn mất chữ thành isue, sory, cofee.',
        source: 'Gõ đúp để bỏ dấu vẫn như cũ: tesst ra test, iss ra is, off ra of.',
        pr: 534,
      },
      {
        claim: 'Cài được Ngó Sen bằng lệnh một dòng trên Fedora 45; release có thêm gói cho x86_64 và aarch64.',
        source: 'Gói Fedora 45 chỉ được build và qua test lúc build, chưa ai gõ thử trên máy thật. Nếu release chưa có gói dựng sẵn cho bản Fedora mới, lệnh báo rõ và hướng dẫn cài từ mã nguồn (#558).',
        pr: 556,
      },
      {
        claim: 'Lệnh cài trên Sway và Hyprland nay bật fcitx5 để gõ ngay, in dòng config cho lần đăng nhập sau và đặt biến để app Qt 5 gõ được tiếng Việt từ lần đăng nhập sau.',
        source: 'Biến cho app Qt 5 có tác dụng khi vào desktop từ màn hình đăng nhập (#566). Chưa test lại trên gói 1.8.0-1.',
        pr: 557,
      },
      {
        claim: 'Cửa sổ cài đặt: trang Gõ chữ chia lại nhóm theo công dụng; ô bị tuỳ chọn khác chặn được làm mờ và có giải thích; lăn chuột trên ô chọn không còn đổi và tự lưu giá trị.',
        source: 'Cài đặt đã lưu giữ nguyên (#519). Gồm giải thích ô bị chặn (#520, #521) và lăn chuột (#522).',
        pr: 519,
      },
      {
        claim: 'Cửa sổ cài đặt: bỏ nút “Tắt” khỏi Chế độ gõ; máy từng chọn “Tắt” nay hiện Gõ Sen, dùng phím chuyển Anh/Việt để gõ tiếng Anh.',
        source: 'Bản Qt đổi nút “Mặc định” thành “Đưa về mặc định…” (#525).',
        pr: 528,
      },
      {
        claim: 'Ô tìm kiếm của GNOME không còn Cứu chữ và Cứu dấu, vì GNOME nhận Tab và Esc trước Ngó Sen nên không trả lại được chữ đã đổi.',
        source: 'Cần fcitx5 5.1.22 trở lên hoặc extension của Ngó Sen báo tên app. Trình duyệt và app soạn thảo vẫn có cả hai.',
        pr: 513,
      },
    ],
  },
  {
    version: '1.7.6-1',
    date: '02/11/2026',
    summary:
      'Google Docs, Slides trên Chrome, Edge, Brave, Opera, Vivaldi ở X11 hết lặp chữ khi thêm dấu. GNOME hết mất dấu khi gõ nhanh ở ô chỉ xoá qua surrounding text. Cứu dấu đổi được dấu chữ bôi đen trong WPS Office ở X11. Trên GNOME, lệnh cài luôn thêm extension Input Method Panel.',
    changes: [
      {
        claim: 'Gõ Sen trong Google Docs và Google Slides trên Chrome, Edge, Brave, Opera, Vivaldi trên X11: thêm dấu không còn ra chữ lặp như “trenên” thay vì “trên”, “dauâuấu” thay vì “dấu”.',
        source: 'Gồm #523 và #527. Google Docs, Google Slides chưa được test lại trên gói 1.7.6-1.',
        pr: 523,
      },
      {
        claim: 'Gõ Sen trên GNOME: trong ô chỉ cho Ngó Sen xoá qua surrounding text, gõ nhanh hơn app phản hồi (như khi máy bận) không còn làm mất lần thêm dấu, như “vieetj” ra “vieêệt” thay vì “việt”.',
        source: 'Ngó Sen chờ app theo kịp, tối đa 100 ms, rồi mới xoá.',
        pr: 501,
      },
      {
        claim: 'Cứu dấu trong WPS Office trên X11: bôi đen “chuyển” rồi gõ j nay ra “chuyện” thay vì bị thay bằng “j”.',
        source: 'Cách click ngay sau chữ rồi gõ phím dấu vẫn chưa dùng được trong WPS. WPS chưa được test lại trên gói 1.7.6-1.',
        pr: 505,
      },
      {
        claim: 'GNOME: lệnh cài nay luôn thêm extension Input Method Panel, kể cả khi đã có khay như Ubuntu, để menu chế độ hiện được trong ô tìm kiếm của GNOME; Kiểm tra máy báo khi thiếu extension này.',
        source: 'Menu khay ghi rõ “Kiểu gõ (Telex)”, “Bảng mã (Unicode)” và đánh dấu lựa chọn đang dùng (#506, #507). Lệnh cài chưa được test lại trên gói 1.7.6-1.',
        pr: 506,
      },
    ],
  },
  {
    version: '1.7.5-1',
    date: '01/11/2026',
    summary:
      'Phím chuyển Anh/Việt nay chỉ đổi app đang gõ, mỗi app nhớ riêng lựa chọn. Enter nay bung gõ tắt trong Preedit và Gõ Sen; Gõ Sen không còn mất Enter, Shift+Enter, Tab bấm ngay lúc đang thêm dấu. Gõ Sen xoá qua surrounding text ở thêm nhiều app trên KDE, Sway và X11, và ít mất dấu hơn trên GNOME.',
    changes: [
      {
        claim: 'Phím chuyển Anh/Việt (Ctrl+Shift) nay chỉ đổi app đang gõ, và mỗi app nhớ riêng Anh hay Việt qua lần đăng xuất. App chưa bấm lần nào theo lần bấm gần nhất.',
        source: 'Nút “Mặc định”, sao lưu và hoàn tác trong cửa sổ cài đặt bao luôn phần nhớ này. App đã chọn Preedit qua menu chế độ không còn chuyển sang Gõ Sen sau khi bấm phím chuyển hai lần. PR này chỉ có test tự động. Trên gói 1.7.5-1, app mở lần đầu theo lần bấm phím chuyển gần nhất; nhóm fcitx5 có hai bộ gõ chưa được test.',
        pr: 469,
      },
      {
        claim: 'Preedit và Gõ Sen: bấm Enter ngay sau từ gõ tắt nay bung từ trước khi Enter tới app, ví dụ gõ “dc” rồi Enter trong ô chat sẽ gửi “được”.',
        source: 'Đo trên build của PR: máy ảo Ubuntu 24.04, GNOME 46 Wayland, fcitx5 5.1.7, Chrome, trang chat, đúng 10/10 lượt ở cả Preedit và Gõ Sen (1.7.4: 0/10).',
        pr: 476,
      },
      {
        claim: 'Gõ Sen: Enter, Shift+Enter, Tab và Shift+Tab bấm ngay sau từ đang được thêm dấu không còn bị mất hay chen vào giữa chữ.',
        source: 'Gồm Enter trong Google Docs trên Firefox, GNOME (#487), Enter và Shift+Enter trong app GTK, Qt (#488), Shift+Enter trong Google Docs và Tab, Shift+Tab (#489). Trên gói 1.7.5-1, Chromium snap trên Ubuntu 26.04: gõ “nhes”, Enter, “a” với 30 ms giữa các phím ra “nhé”, xuống dòng, “a”, đúng 4/4 lượt; Google Docs chưa test trên gói này.',
        pr: 487,
      },
      {
        claim: 'Gõ Sen trên KDE (Wayland), Sway, Hyprland và app X11 dùng mô-đun fcitx5 (GTK3, Qt) nay nhờ app xoá thẳng chữ cũ trong ô khi thêm dấu, như trên GNOME, để Backspace tới muộn không xoá mất chữ mới khi app chậm.',
        source: 'Ô chưa cho biết chữ bên trong, thanh địa chỉ và khi lệnh xoá làm ô trống trên Wayland vẫn dùng Backspace như trước. Trên gói 1.7.5-1: CachyOS KDE, GNOME Text Editor, Kate và Chromium đúng 4/4, xoá qua surrounding text; Linux Mint 22 X11, xed đúng 4/4.',
        pr: 477,
      },
      {
        claim: 'Gõ Sen trên GNOME: khi Ngó Sen phải xoá bằng Backspace, như ở Google Docs và Firefox, dấu vừa gõ không còn lâu lâu bị mất hay chen vào giữa chữ (“chư”, “dâuấ”).',
        source: 'Ngó Sen chờ ít nhất 40 ms sau Backspace thay vì 15 ms. Đo trên build của PR: Google Docs, Firefox 158, Ubuntu 26.04 GNOME 50.1, gõ 40 ms/phím: đúng 60/60 khi chờ 40 ms sau Backspace, 13/20 khi chờ 15 ms.',
        pr: 481,
      },
      {
        claim: 'Gõ Sen trên GNOME: gõ hai phím dấu sát nhau (như w và f trong “nguowfi”) không còn ra “ngời”.',
        source: 'Chỉ được chứng minh bằng test tự động, chưa tái hiện trên máy thật.',
        pr: 490,
      },
      {
        claim: 'Gõ Sen trên Debian 12 và các bản dựa trên nó (fcitx5 cũ hơn 5.1.7): gõ nhanh trong app xoá chữ bằng Backspace, như Google Docs và Firefox, không còn có thể làm fcitx5 crash.',
        source: 'Chỉ có test tự động; chưa test trên máy Debian 12 thật.',
        pr: 493,
      },
      {
        claim: '`install.sh` cài được trên Ultramarine Linux và các bản dựng từ Fedora 43, 44 khác; trên Fedora Silverblue, Kinoite, Bazzite thì in sẵn lệnh `rpm-ostree` để cài tay thay vì hỏng giữa chừng.',
        source: 'Thử trong container Ultramarine 44 (#491) và container Fedora 44 giả lập máy ostree (#494); chưa test trên desktop Ultramarine, Silverblue, Bazzite thật.',
        pr: 491,
      },
      {
        claim: 'Cửa sổ cài đặt, trang Giao diện: ba mục menu Bảng mã, Gõ tắt chữ hoa và Tự viết hoa nay có icon trên GNOME, Ubuntu và các theme thiếu icon đó, cả trong menu khay.',
        source: 'Menu khay được xem trên máy ảo Ubuntu 26.04 GNOME, dùng Yaru và AppIndicator (#486). Cửa sổ cài đặt chỉ có test tự động, chưa test trên desktop Ubuntu thật.',
        pr: 484,
      },
    ],
  },
  {
    version: '1.7.4-1',
    date: '31/10/2026',
    summary:
      'Sửa Preedit trên GNOME mất Enter khi giữ phím, mất chữ đang gõ khi click trong Alacritty và app XIM khác trên X11. Trên GNOME 50.0–50.3 không có extension chuyển phím, sửa Gõ Sen ra chữ lặp trong kitty và Preedit mất Enter.',
    changes: [
      {
        claim: 'Preedit trên GNOME: bấm Enter sau chữ đang gạch chân không còn bị mất khi giữ phím lâu một chút như gõ bình thường; Enter nay đi lúc nhả phím.',
        source: 'Đo trên build của PR, Ubuntu 26.04 GNOME 50.1, có extension chuyển phím, Chrome, trang chat: trước khi sửa, giữ Enter 80/120/200 ms gửi 0/30 lượt ở mỗi mức; sau khi sửa, giữ 10/120/300 ms đều gửi 30/30.',
        pr: 465,
      },
      {
        claim: 'Ở chế độ Preedit, click trong Alacritty và app XIM khác không còn làm mất chữ đang gõ dở.',
        source: 'Lỗi được đo trước khi sửa trên Ubuntu 24.04 GNOME Xorg với bản IBus; có test tự động. Chưa test bản fcitx5 với Alacritty.',
        pr: 466,
      },
      {
        claim: 'GNOME 50.0–50.3 khi không có extension chuyển phím: Gõ Sen trong kitty không còn ra chữ lặp kiểu “tieêngếng” mà chuyển sang gạch chân; Enter sau chữ gạch chân ở Preedit không còn bị mất.',
        source: 'Đo trên build của PR, Ubuntu 26.04 GNOME 50.1, tắt extension: câu 14 chữ trong kitty, 1.7.3 sai 12/14 chữ, bản sửa sai 0/14; Preedit trong Chrome giữ Enter 10 và 120 ms: ở mỗi mức, 1.7.3 gửi 0/30 lượt, bản sửa 30/30. Khi GNOME lỗi mà không có extension, ô chat Gemini có thể phải bấm Enter hai lần.',
        pr: 467,
      },
    ],
  },
  {
    version: '1.7.3-1',
    date: '30/10/2026',
    summary:
      'Sửa lõi gõ dùng chung để Ngó Sen cho GNOME (bản IBus) chuẩn bị gõ thẳng trong app X11: trên X11, Ngó Sen nhận ra Firefox, Chrome và LibreOffice khi chúng nối qua mô-đun IBus GTK, và phần nhận cú bấm chuột nằm trong lõi dùng chung.',
    changes: [
      {
        claim: 'Trên X11, Firefox (kể cả bản snap), Chrome và LibreOffice khi nối qua mô-đun IBus GTK được Ngó Sen nhận đúng tên app và xử lý như khi nối thẳng với fcitx5.',
        source: 'Đã test trên Linux Mint 22 (fcitx5 5.1.7): xed, Chromium, Firefox và LibreOffice Writer qua cổng IBus đều đúng 4/4; fcitx5 5.1.7 nhận tên app rỗng nên trên máy này không có gì thay đổi.',
        pr: 458,
      },
    ],
  },
  {
    version: '1.7.2-1',
    date: '30/10/2026',
    summary:
      'Sửa Gõ Sen quên chữ đang gõ trong VS Code trên GNOME, và sửa lỗi gõ “tieesng” ra “tiêsng” trong app Qt trên GNOME ở bản IBus dùng chung lõi gõ.',
    changes: [
      {
        claim: 'Sửa Gõ Sen quên chữ đang gõ trong VS Code trên GNOME, khi VS Code báo con trỏ nhảy về đầu dòng rồi quay lại cuối chữ mà chữ không đổi.',
        source: 'Kiểm tra bằng test tự động. VS Code snap chưa test được trên máy ảo vì công cụ test không đưa được phím từ VS Code tới fcitx5.',
        pr: 453,
      },
      {
        claim: 'Sửa lỗi gõ “tieesng” ra “tiêsng” trong app Qt trên GNOME, khi app báo lại chữ cũ ngay sau một lần thay chữ. Sửa này chỉ thay đổi hoạt động của bản IBus.',
        source: 'Kiểm tra bằng test tự động; không test trên gói 1.7.2 vì gói fcitx5 không đổi hoạt động.',
        pr: 452,
      },
    ],
  },
  {
    version: '1.7.1-1',
    date: '30/10/2026',
    summary:
      'Sửa chữ gõ sai thành công tắc riêng, bật sẵn; Đoán dấu tắt sẵn. Chọn emoji bằng một phím. Trên GNOME 48 trở lên chữ còn gạch chân không còn mất khi bấm sang cửa sổ khác. Dùng lõi Ngó Sen `ngosen-1.15.3-1`.',
    changes: [
      {
        claim: 'Trên GNOME, Gõ Sen dùng surrounding text khi app báo đúng chữ đang gõ, tránh Backspace tới muộn làm hỏng chữ.',
        source: 'Nếu app bỏ qua lệnh xoá, Ngó Sen sửa chữ thừa bằng Backspace và dùng Backspace tới hết phiên; nếu không có cách xoá khác thì gõ thô để lỗi không chồng lên nhau. KDE và các desktop Wayland khác chưa đổi (#446). Đã test trên Ubuntu 26.04 (GNOME Wayland): Firefox snap, GNOME Text Editor và Chromium snap đều đúng 4/4 lượt.',
        pr: 443,
      },
      {
        claim: 'Sửa Gõ Sen làm hỏng chữ như “tiíiếng” khi app dùng surrounding text báo chữ chậm hơn phím gõ (LibreOffice, ô GTK4).',
        source: 'Chưa test trên gói 1.7.1.',
        pr: 441,
      },
      {
        claim: 'Gõ Sen không còn dừng vài mili giây sau mỗi lần xoá và commit trong app xoá chữ qua surrounding text như LibreOffice và ô GTK4.',
        source: 'Chưa test trên gói 1.7.1.',
        pr: 438,
      },
      {
        claim: 'Kiểm tra máy cảnh báo khi GNOME 50.0–50.3 chạy mà không bật bản sửa forward-keys (Enter sau chữ Preedit và Backspace của Gõ Sen bị mất), kèm lệnh bật lại.',
        source: 'Báo lỗi có thêm version GNOME Shell và trạng thái bản sửa. Chưa test trên gói 1.7.1.',
        pr: 440,
      },
      {
        claim: 'Kiểm tra máy không còn báo “IBus đang chạy song song” khi IBus đó chỉ phục vụ chương trình khác (như IBus xpra tự bật).',
        source: 'Chỉ báo khi IBus thật sự giành bộ gõ của phiên đang dùng. Chưa test trên gói 1.7.1.',
        pr: 442,
      },
      {
        claim: 'Trên GNOME với fcitx5 cũ (Ubuntu 26.04, Debian), chế độ gõ chọn ở menu `,` hay bằng phím đổi chế độ chỉ áp cho mọi app tới khi đăng xuất, không còn bị lưu mãi.',
        source: 'Đăng nhập lại thì về chế độ mặc định trong cửa sổ cài đặt; luật cũ còn trong máy được bỏ qua. Chưa test trên gói 1.7.1.',
        pr: 444,
      },
      {
        claim: 'Nhật ký gõ lưu ra file giữ mỗi sự kiện trên đúng một dòng, kể cả ở phím Enter hay khi app báo chữ có xuống dòng.',
        source: 'Chưa test trên gói 1.7.1.',
        pr: 445,
      },
    ],
  },
  {
    version: '1.7.0-1',
    date: '29/10/2026',
    summary:
      'Gõ không dấu cũng ra chữ có dấu (Đoán dấu, mặc định bật), bung chữ viết tắt khi chat, gợi ý chữ bật cho từng app, và cửa sổ cài đặt có trang Theo từng app. LibreOffice giao diện X11 trên GNOME Wayland không còn để lại chữ cũ khi đổi dấu. Dùng lõi Ngó Sen `ngosen-1.15.1-1`.',
    changes: [
      {
        claim: 'Cửa sổ cài đặt có thêm bản GTK giống app GNOME, dùng libadwaita 1.5 trở lên, bên cạnh bản Qt như cũ.',
        source: 'GNOME và Cinnamon (Linux Mint) mở GTK nếu đủ libadwaita; desktop khác mở Qt. Chỉ có thư viện bản nào thì mở bản đó (#396). Đã test trên Linux Mint 22 (Cinnamon X11) và Ubuntu 26.04 (GNOME Wayland): cửa sổ cài đặt mở bản GTK.',
        pr: 386,
      },
      {
        claim: 'Trang Giao diện: bản Qt có nút “Đổi sang bản GTK…”, bản GTK có nút “Đổi sang bản Qt…”.',
        source: 'Có sẵn bản kia thì cửa sổ mở lại ngay bằng bản đó. Chưa có thì báo cần cài gói nào, tải về khoảng bao nhiêu, rồi cho chọn cài ngay (hỏi mật khẩu) hoặc chép lệnh để tự chạy (#407).',
        pr: 393,
      },
      {
        claim: 'Sau khi cập nhật lên version có tính năng mới, một thông báo ở góc màn hình hiện một lần; bấm “Xem” thì mở cửa sổ cài đặt ở trang “Có gì mới & mẹo”.',
        source: 'Version chỉ sửa lỗi và cài mới không báo. Trang có Cứu chữ, Cứu dấu, phím chuyển Anh/Việt với nút “Mở cài đặt” dẫn tới đúng ô, và 12 mẹo gõ; trang Gõ chữ hiện một mẹo ngẫu nhiên mỗi lần mở cửa sổ (#409, #433). Đã test trên Linux Mint 22: cập nhật từ 1.6.3-1, thông báo “Ngó Sen có gì mới?” hiện câu của version 1.7, bấm “Xem” mở trang “Có gì mới & mẹo”.',
        pr: 331,
      },
      {
        claim: 'Ngó Sen cho GNOME (IBus): `install.sh --ibus` trên Xfce, Cinnamon, MATE (X11, có im-config như Ubuntu, Debian, Linux Mint) tự đặt IBus làm bộ gõ, thêm Ngó Sen và phím chuyển Ctrl+Space.',
        source: 'Không còn phải làm tay. Cài bản fcitx5 khi tài khoản đang dùng bản IBus thì lệnh hỏi lại rồi gỡ bản IBus. Đã test trên Ubuntu 26.04: máy đang dùng bản IBus, lệnh cài bản fcitx5 hỏi lại, gỡ bản IBus rồi cài 1.7.0-1.',
        pr: 341,
      },
      {
        claim: 'openSUSE Tumbleweed có Ngó Sen cho GNOME (bản IBus): `install.sh --ibus` cài được, và repo zypper có thêm gói `ibus-ngosen`.',
        source: 'Gói `ibus-ngosen` có trong repo zypper từ version đầu tiên có package openSUSE.',
        pr: 389,
      },
      {
        claim: 'Ở chế độ gạch chân, Backspace ngay sau khi gõ xong một chữ sẽ mở lại chữ đó để sửa dấu (`việt ` + Backspace + `s` → `viết`), như Gõ Sen.',
        source: 'Cần app báo surrounding text; terminal thì Backspace như cũ. Chưa test trên gói 1.7.0.',
        pr: 344,
      },
      {
        claim: 'Hộp “Kiểm tra máy tôi…” có nút “Nhắn qua Facebook…”: chép sẵn thông tin máy và mở khung chat với trang Facebook Ngó Sen.',
        source: 'Dán thông tin vào tin nhắn để báo lỗi, không cần tài khoản GitHub. Chưa test trên gói 1.7.0.',
        pr: 374,
      },
      {
        claim: 'Lệnh cài hỏi “Tiếp tục? [y/N]” thay cho “Tiếp tục? [c/K]”, như đa số lệnh Linux.',
        source: 'Gõ y, yes hoặc c để đồng ý; bấm Enter không gõ gì vẫn là không (#398). Cài bản fcitx5 trên GNOME, lệnh nói rõ trước câu hỏi sẽ đổi gì cho tài khoản và cách trả lại bằng `--uninstall`, rồi giới thiệu Ngó Sen cho GNOME (#400, #410).',
        pr: 398,
      },
      {
        claim: 'Cửa sổ cài đặt dùng xanh men của Ngó Sen cho ô đã đánh dấu, trang đang chọn ở thanh bên, focus và vùng chọn, thay cho màu nhấn của desktop.',
        source: 'Màu này dùng cho cả giao diện sáng và tối; sắc xanh ở giao diện tối đậm hơn trước một chút để chữ dễ đọc hơn.',
        pr: 352,
      },
      {
        claim: '`install.sh` trên GNOME và Cinnamon (Linux Mint) ở Debian, Ubuntu, Linux Mint, Fedora và openSUSE cài thư viện cửa sổ cài đặt GTK, không tải Qt.',
        source: 'Khoảng 20 MB trên Ubuntu 24.04 GNOME và Mint 22.1. Debian 12 (libadwaita quá cũ), KDE và desktop khác vẫn dùng Qt. Arch/CachyOS vẫn cài Qt. Máy đã cài Ngó Sen vẫn giữ bộ Qt, không bị gỡ.',
        pr: 387,
      },
      {
        claim: 'KDE Wayland: cài hoặc nâng cấp xong, Ngó Sen vẫn nhớ chế độ riêng từng app mà không cần đăng nhập lại.',
        source: 'fcitx5 được KDE bật lại như lúc đăng nhập, nên Ngó Sen vẫn biết đang gõ trong app nào. Chưa test trên gói 1.7.0.',
        pr: 428,
      },
      {
        claim: 'WPS Office trên deepin: Gõ Sen không còn để lại chữ cũ khi WPS kết nối với fcitx5 theo đường D-Bus.',
        source: '“thucws” ra “thức” thay vì “thucưcức”. Chưa test trên gói 1.7.0.',
        pr: 430,
      },
      {
        claim: 'deepin-editor mặc định dùng chế độ gạch chân, để gõ nhanh không còn đảo chữ, mất hoặc lặp dấu.',
        source: 'Vẫn giữ chế độ đã chọn cho app qua menu, không đổi các app khác.',
        pr: 421,
      },
      {
        claim: 'Chuyển sang Ngó Sen cho GNOME bằng `install.sh --ibus`: đăng nhập lại là đang ở Ngó Sen, Firefox không còn gõ ra chữ thô và chữ đầu tiên không còn ra không dấu.',
        source: 'Trước đây máy có thể vẫn giữ biến bộ gõ của fcitx5 tới lần khởi động lại (#425).',
        pr: 420,
      },
      {
        claim: 'Người cài gói rồi tự thêm Ngó Sen trong Fcitx5 Configuration không còn bị mất bàn phím tiếng Anh và đổi sang Ctrl+Space sau lần khởi động fcitx5 kế tiếp.',
        source: 'Máy mới giữ Ctrl+Shift.',
        pr: 419,
      },
      {
        claim: 'Cửa sổ cài đặt: bấm “Mặc định” nay báo trước phím chuyển Anh/Việt sẽ về Ctrl+Shift nếu đang dùng phím khác.',
        source: 'Kể cả phím vừa đổi, trong cả cửa sổ Qt và GTK.',
        pr: 414,
      },
      {
        claim: 'Cửa sổ cài đặt: lưu từ điển riêng không còn xoá chữ bắt đầu bằng dấu # khỏi file; bấm “Khôi phục…” với file sao lưu bị hỏng nay báo lỗi và không thay đổi gì.',
        source: 'Trước đây khôi phục file hỏng có thể làm trống file từ điển riêng và ghi một phần cài đặt (#382). Cửa sổ cài đặt cũng mở được khi `ngosen.conf` có byte không phải UTF-8 (#415).',
        pr: 367,
      },
      {
        claim: 'Không còn gói cho Ubuntu 22.04 (và Linux Mint 21 dựa trên nó); cần Ubuntu 24.04 hoặc Linux Mint 22 trở lên.',
        source: 'Version cuối cho Ubuntu 22.04 là 1.6.4. Lệnh cài một dòng báo rõ điều này; máy đã thêm repo APT của Ngó Sen thì nên gỡ dòng repo đó, vì `apt update` sẽ báo lỗi thiếu `jammy`.',
        pr: 332,
      },
    ],
  },
  {
    version: '1.6.4-1',
    date: '28/10/2026',
    summary:
      'Version sửa lỗi: Antigravity trên GNOME không còn mất dấu khi gõ nhanh, Cứu dấu chạy trên Chrome, Chromium và Brave ở X11, phím tắt Super không còn bị gõ thành chữ ở Gạch chân, cửa sổ cài đặt và Hoàn tác được sửa. Lệnh cài chạy được trên deepin, LMDE, Devuan, Parrot và Artix.',
    changes: [
      {
        claim: 'Antigravity trên GNOME: Gõ Sen không còn mất dấu khi gõ nhanh trong vùng soạn thảo.',
        source: 'Đã test trên Ubuntu 26.04 (GNOME Wayland) với Antigravity 2.6.0: gõ 18 từ không nghỉ giữa các phím trong chat và editor đều ra đúng, đọc từ log gõ (#362).',
        pr: 395,
      },
      {
        claim: 'Cứu dấu chạy trên Chrome, Chromium và Brave ở phiên X11: bôi đen `nhanh` (bấm đúp hoặc Shift+mũi tên) rồi gõ `s` ra `nhánh`.',
        source: 'Chỉ ở Gõ Sen; Tab hoặc Esc vẫn trả lại phím đã gõ (#360). Đã test trên MX Linux 25 (Xfce X11) với Chromium: ra `nhánh` ở 2/3 lượt; ở lượt đầu, ngay sau khi mở Chromium, phím `d` đầu tiên bị mất trước khi ô chữ nối với fcitx5.',
        pr: 390,
      },
      {
        claim: 'Gạch chân: phím tắt Super + chữ (như Super+Q chuyển workspace) không còn bị gõ thành `q`, `ư`; nay đi thẳng tới desktop và app như Ctrl, Alt, giữ lại chữ đang gõ dở.',
        source: 'Chưa test trên gói 1.6.4 (#391).',
        pr: 392,
      },
      {
        claim: 'Cửa sổ cài đặt không còn lỗi không mở được khi file từ điển riêng có chữ không phải UTF-8.',
        source: 'Trang Từ điển báo không đọc trọn được file. Chưa test trên gói 1.6.4.',
        pr: 376,
      },
      {
        claim: 'Cửa sổ cài đặt: “Hoàn tác” chỉ trả lại đúng thay đổi vừa lưu.',
        source: 'Không còn làm mất kiểu gõ đã nhớ cho app khi chọn từ menu Ngó Sen trong lúc cửa sổ đang mở. Chưa test trên gói 1.6.4.',
        pr: 383,
      },
      {
        claim: '`install.sh` trên máy để tiếng Việt cài đủ im-config và module gõ fcitx5 cho app GTK, Qt trên Debian, Ubuntu, Mint, MX.',
        source: 'Trước đây lệnh bỏ sót các gói này khi máy để tiếng Việt; nay cài đủ ở mọi ngôn ngữ.',
        pr: 388,
      },
      {
        claim: '`install.sh` không còn dừng giữa chừng khi máy có một nguồn apt khác đang lỗi.',
        source: 'Ví dụ Zorin OS có nguồn `github.io` hỏng; nay lệnh báo nguồn lỗi rồi vẫn cài tiếp.',
        pr: 399,
      },
      {
        claim: '`install.sh` cài được trên deepin 23 và 25. Gói `.deb` không còn đòi `python3-qtpy`.',
        source: 'Cửa sổ cài đặt chạy thẳng với PyQt6. Lệnh cài kèm `whiptail` để im-config không dừng giữa chừng trên deepin và Kali mới cài (#408). Đã test trên deepin 25.2 (DDE X11, máy mới cài): lệnh cài chạy xong không lỗi và thêm Ngó Sen vào danh sách bộ gõ.',
        pr: 397,
      },
      {
        claim: '`install.sh` cài được trên LMDE, Devuan, Parrot và Artix.',
        source: 'Trước đây lệnh báo không hỗ trợ dù gói Debian, Arch dùng được.',
        pr: 403,
      },
    ],
  },
  {
    version: '1.6.3-1',
    date: '27/10/2026',
    summary:
      'Version sửa lỗi: gõ đúng trong editor và ô chat của Antigravity trên GNOME; Cứu dấu ở Gõ Sen chạy cả khi backspace về chữ trước hoặc bấm chuột vào giữa chữ.',
    changes: [
      {
        claim: 'Antigravity trên GNOME: gõ trong vùng soạn thảo không còn để nguyên chữ thô (`vieetj`), và ô chat không còn mất hay rối chữ khi gõ nhanh.',
        source: 'Đã test trên Ubuntu 26.04 (GNOME Wayland) với Antigravity 2.6.0: 18 từ trong editor và ô chat đều ra đúng. Lỗi mất chữ trong ô chat không hiện ra trên máy ảo, nên phần sửa này chỉ được đối chiếu với log gõ của người báo lỗi (#362).',
        pr: 365,
      },
      {
        claim: 'Sửa lỗi Cứu dấu khi backspace về chữ trước (`sưa oke|` → backspace 4 lần → `sưa|` + `s` → `sứa`) hoặc bấm chuột vào giữa chữ (`nh|anh` + `s` → `nhánh`).',
        source: 'Chỉ ở Gõ Sen; Tab hoặc Esc vẫn trả lại phím đã gõ (#358). Đã test trên Ubuntu 26.04 trong GNOME Text Editor, Firefox và editor của Antigravity 2.6.0.',
        pr: 370,
      },
    ],
  },
  {
    version: '1.6.2-1',
    date: '27/10/2026',
    summary:
      'Cứu dấu nhanh hơn ở Gõ Sen: bấm chuột ngay sau chữ đã gõ rồi gõ phím dấu, không cần bôi đen. Lệnh cài có thêm --ibus để cài Ngó Sen cho GNOME, bản chạy trên IBus có sẵn của GNOME. Lệnh gỡ chỉ tắt những gì lệnh cài đã bật.',
    changes: [
      {
        claim: 'Cứu dấu không cần bôi đen: bấm chuột ngay sau chữ đã gõ rồi gõ phím dấu là chữ đổi dấu (`nhanh|` + `s` → `nhánh`).',
        source: 'Tab hoặc Esc trả lại chữ đã gõ. Bấm vào giữa chữ thì phím gõ như thường. Chỉ ở Gõ Sen (#118). Không được test lại trên gói 1.6.2.',
        pr: 327,
      },
      {
        claim: '`install.sh --ibus` cài Ngó Sen cho GNOME (bản IBus) và thêm vào nguồn nhập của GNOME.',
        source: 'Tài khoản đang dùng bản fcitx5 thì lệnh hỏi lại trước khi chuyển; `--ibus --uninstall` gỡ bản IBus mà không đụng bản fcitx5 (#334). Đã test trên Ubuntu 26.04: chuyển sang Ngó Sen cho GNOME 1.0.0, đăng nhập lại, chọn Ngó Sen trên thanh trên cùng, `vieetj nam` ra `việt nam` trong ô chữ GTK 4; gỡ bản IBus thì bản fcitx5 vẫn còn.',
        pr: 330,
      },
      {
        claim: 'Repo APT và pacman của Ngó Sen có thêm gói `ibus-ngosen` (Ngó Sen cho GNOME).',
        source: 'Cùng key và cùng dòng repo với gói fcitx5.',
        pr: 333,
      },
      {
        claim: '`install.sh --uninstall` chỉ tắt những gì lệnh cài đã bật.',
        source: 'Extension Input Method Panel, extension sửa lỗi gõ của GNOME 50 và im-config mà người dùng tự bật từ trước được giữ nguyên.',
        pr: 328,
      },
    ],
  },
  {
    version: '1.6.1-1',
    date: '26/10/2026',
    summary:
      'Version sửa lỗi: gợi ý Cứu chữ, Cứu dấu mặc định tiếng Việt, Ngó Sen tự có trong danh sách bộ gõ khi cài gói trên máy tiếng Việt, log gỡ lỗi không ghi chữ trong ô mật khẩu.',
    changes: [
      {
        claim: 'Dòng gợi ý cạnh con trỏ của Cứu chữ và Cứu dấu theo “Ngôn ngữ giao diện” của Ngó Sen, mặc định tiếng Việt.',
        source: 'Giống menu tray, dòng gợi ý dùng tiếng Việt kể cả khi desktop dùng tiếng Anh. Đã test trên Ubuntu 26.04 (GNOME Wayland, desktop tiếng Anh): cập nhật từ 1.6.0-1 bằng install.sh, dòng gợi ý của Cứu chữ hiện tiếng Việt; Cứu chữ đổi `tieengs vieetj` thành `tiếng việt`, Esc trả lại chữ cũ, Tab giữ nguyên `tieengs Nam`.',
        pr: 322,
      },
      {
        claim: 'Cài gói (apt, gói tải về) trên máy để ngôn ngữ tiếng Việt thì lần đầu fcitx5 chạy, Ngó Sen đã có trong danh sách bộ gõ.',
        source: 'Máy để tiếng Anh vẫn cần thêm tay hoặc dùng lệnh cài một dòng (#300). Đã test trên Linux Mint 22: cài gói bằng apt, chạy fcitx5 lần đầu với `LANG=vi_VN.UTF-8` thì Ngó Sen có sẵn. Mint chọn tiếng Việt bằng `LANGUAGE` mà giữ `LANG=en_US.UTF-8` thì danh sách vẫn chỉ có bàn phím.',
        pr: 316,
      },
      {
        claim: 'Khi bật log để gỡ lỗi, chữ gõ trong ô mật khẩu không còn bị ghi vào log.',
        source: 'Log chỉ ghi “(hidden)” ở chỗ đó.',
        pr: 321,
      },
    ],
  },
  {
    version: '1.6.0-1',
    date: '26/10/2026',
    summary:
      'Thêm Cứu chữ khi quên bật tiếng Việt, Cứu dấu cho chữ đã bôi đen và phím riêng chuyển Anh/Việt.',
    changes: [
      {
        claim: 'Cứu chữ đổi chữ gõ khi quên bật tiếng Việt thành chữ có dấu khi bật lại.',
        source: 'Gõ `tieengs vieetj` rồi bật tiếng Việt thì thành `tiếng việt`, Tab hoặc Esc trả lại chữ cũ; nếu có chữ giữ nguyên khi gõ lại, Ngó Sen chỉ hiện gợi ý để bấm Enter nhận (#82, #232, #239, #243, #80). Đã test trong ô chữ GTK3 trên Ubuntu 26.04 và Linux Mint 22, cùng Chrome trên Ubuntu: đổi chữ, Esc trả lại và Tab bỏ qua gợi ý `tieengs Nam` đều đúng; Cứu chữ bật sẵn cả khi nâng cấp.',
        pr: 290,
      },
      {
        claim: 'Cứu dấu cho bôi đen chữ đã gõ xong rồi gõ phím dấu để đổi dấu ngay.',
        source: '`nhanh` + `s` → `nhánh`, gõ tiếp `f` → `nhành`; gõ tiếp chữ cái thì thay bằng chữ mới, như `nhanh` + `sách` vẫn ra `sách` (#290). Tuỳ chọn bật sẵn trong “Gõ chữ › Gõ nhanh”, dùng ở app hỗ trợ surrounding text; Tab, Esc hoặc gõ lại đúng phím dấu trả lại phím đã gõ.',
        pr: 272,
      },
      {
        claim: 'Ngó Sen có phím riêng chuyển Anh/Việt: cài mới dùng Ctrl+Shift như UniKey, cập nhật giữ phím cũ.',
        source: 'Đổi ở “Phím › Phím tắt”, ô “Phím chuyển Anh/Việt”; ghi được Ctrl+Shift khi thả phím, dùng bên trái hay bên phải đều được (#242, #244), và cài mới bằng install.sh chỉ có Ngó Sen trong danh sách bộ gõ (#237, #248). Đã test cài mới: bắt đầu ở tiếng Anh, Ctrl+Shift chuyển sang tiếng Việt; nâng cấp từ 1.5.8-1 trên Ubuntu 26.04 và Linux Mint 22 giữ Ctrl+Space.',
        pr: 234,
      },
      {
        claim: '“Phím chốt chữ” thay tuỳ chọn bỏ qua gõ tắt, giữ nguyên từ đang gõ khi bấm rồi thả riêng phím.',
        source: 'Mặc định là Ctrl: gõ `tunx`, Ctrl rồi Space giữ `tũn`, không thêm dấu, tự khôi phục hay bung macro; phím tiếp theo bắt đầu từ mới. Ai đã chọn Shift, Ctrl hoặc Alt vẫn giữ phím đó.',
        pr: 219,
      },
      {
        claim: 'Menu tray thêm “Kiểu gõ”, “Tự viết hoa”, cho ẩn các mục và đổi icon khi tắt tiếng Việt.',
        source: 'Chuyển nhanh Telex/VNI, bật tắt từng kiểu viết hoa (#240), ẩn mục ở “Giao diện › Hiện trong menu khay” (#275); “Cài đặt” và “Lưu nhật ký gõ” luôn có trong menu. Khi tắt tiếng Việt, icon là lát củ sen trên ô xám; GNOME dùng Input Method Panel (kimpanel) hiện icon Ngó Sen thay chữ “vi” (#233).',
        pr: 274,
      },
      {
        claim: 'Cửa sổ cài đặt thêm giải thích, tách “Giao diện” và “Giới thiệu” thành hai trang, cho đổi ngôn ngữ giao diện.',
        source: 'Bỏ trang “Khác”, trang “Giao diện” có xem trước icon tray (#276); giải thích dưới tuỳ chọn thường kèm ví dụ, cách gõ không đổi. Menu và cửa sổ Ngó Sen mặc định dùng tiếng Việt; đổi “Ngôn ngữ giao diện” ở đầu trang “Giao diện” sang tiếng Anh thì menu tray đổi ngay, cửa sổ đổi khi mở lại, còn các mục của fcitx5 theo ngôn ngữ desktop (#277).',
        pr: 281,
      },
      {
        claim: 'Cập nhật bằng install.sh tự nạp lại fcitx5, gõ được ngay, trừ KDE Wayland vẫn cần đăng xuất rồi đăng nhập lại.',
        source: 'Đã test nâng cấp từ 1.5.8-1 trên Ubuntu 26.04 và Linux Mint 22: fcitx5 tự nạp lại, cài đặt, gõ tắt và Ctrl+Space còn nguyên, Cứu chữ đã bật. Khi gỡ trên GNOME, install.sh giữ file `~/.config/environment.d/90-ngosen.conf` nếu bạn đã sửa sau khi cài (#317).',
        pr: 230,
      },
      {
        claim: 'App GTK3 đi qua GNOME Shell không còn mất dấu khi gõ.',
        source: 'Trước đây có thể ra `trơi`, `ban`, `viêt` thay vì `trời`, `bạn`, `việt`. Gói 1.6.0 được test trên Ubuntu 26.04 GNOME Wayland: câu `dduwowngf tieengs Vieetj Nam cos dduwowjc khoong Haf Nooij` ra đúng chữ có dấu trong ô chữ GTK3, Chrome và GNOME Console.',
        pr: 231,
      },
      {
        claim: 'Chạy `ngosen-save-log` trong terminal để lưu nhật ký gõ khi icon hoặc menu tray mất hay treo.',
        source: 'Lệnh in đường dẫn file đã lưu, như `~/.local/state/ngosen/typing-<ngày giờ>.log`. Chỉ tài khoản của bạn đọc được file này.',
        pr: 197,
      },
      {
        claim: 'Mọi gói Ngó Sen, kể cả Debian 12, đều dùng lõi Rust; lõi Go đã bỏ.',
        source: 'Gói Debian 12 trước đây dùng lõi Go; cách gõ không đổi khi chuyển sang Rust. Build từ source cần Rust 1.88+ và cargo, không cần Go; Debian chưa được test với gói 1.6.0.',
        pr: 223,
      },
    ],
  },
  {
    version: '1.5.8-1',
    date: '26/10/2026',
    summary:
      'Version sửa lỗi nhanh cho cửa sổ cài đặt; người dùng version 1.5.7 nên cập nhật.',
    changes: [
      {
        claim: 'Cửa sổ cài đặt lưu được thay đổi khi fcitx5 đang chạy.',
        source: 'Trước đây cửa sổ cài đặt của 1.5.7 không lưu được gì và báo “Không lưu được”, dù fcitx5 vẫn chạy (#305). Đã test trên máy ảo Ubuntu 26.04 và CachyOS: gọi thẳng phần lưu với fcitx5 đang chạy, mỗi máy một lượt, đổi một ô cài đặt chính và lưu một gõ tắt rồi đọc lại; cả hai đều lưu được. Với gói 1.5.7-1 trên cùng hai máy, cả hai lần lưu đều bị fcitx5 từ chối và cài đặt không đổi. Chưa click lưu bằng chuột trong cửa sổ.',
        pr: 303,
      },
    ],
  },
  {
    version: '1.5.7-1',
    date: '24/10/2026',
    summary:
      'Sửa lỗi mở và lưu cài đặt, thêm dấu và thứ tự phím với Gõ Sen trên Firefox, cùng lỗi phải bấm Enter hai lần để gửi trên gemini.google.com với Preedit.',
    changes: [
      {
        claim: 'Cửa sổ cài đặt mở được từ menu khay trên KDE Plasma Wayland khi máy có cả PyQt5 và PyQt6.',
        source: 'Trước đây cửa sổ đóng ngay khi mở nếu gói khác đã cài PyQt5. Đã test trên CachyOS có cả PyQt5 và PyQt6: cửa sổ mở được và vẫn chạy sau 10 giây.',
        pr: 278,
      },
      {
        claim: 'Thay đổi cài đặt được lưu khi fcitx5 khởi động lại lúc cửa sổ cài đặt đang mở.',
        source: 'Trước đây cửa sổ báo “Đã lưu” nhưng không lưu gì. Không được test lại trên gói 1.5.7.',
        pr: 279,
      },
      {
        claim: 'Gói .deb không còn cài các phụ thuộc PyQt6 mà cửa sổ cài đặt không dùng.',
        source: 'Trên Ubuntu 26.04 sạch, dung lượng cài thêm ngoài fcitx5 giảm từ khoảng 456 MB xuống 22 MB. Dung lượng không được test lại trên gói 1.5.7; phụ thuộc của gói .deb đã được đọc lại, chỉ còn `python3-pyqt6`; dùng `sudo apt autoremove` để gỡ các gói đã cài nếu không còn gói nào khác cần chúng.',
        pr: 280,
      },
      {
        claim: 'Gõ Sen thêm dấu đúng sau khi xoá dấu cách trong ô soạn thảo có định dạng trên Firefox.',
        source: 'Trước đây gõ `toan`, dấu cách, Backspace rồi `s` ra `toans` thay vì `toán`. Đã test trên Firefox X11 (Linux Mint) và ô chữ thường trên CachyOS; Firefox cài từ snap trên Ubuntu 26.04 vẫn ra `toans`, như 1.5.6.',
        pr: 285,
      },
      {
        claim: 'Chế độ Preedit trên gemini.google.com gửi được khi bấm Enter một lần.',
        source: 'Trước đây Enter lần đầu xuống dòng, phải bấm lần hai để gửi. Đã test trên Firefox ở Ubuntu 26.04; trên Linux Mint với Gemini không đăng nhập, gõ `xin chaof` rồi Enter một lần là gửi, đúng 3/3 lượt.',
        pr: 286,
      },
      {
        claim: 'Gõ nhanh với Gõ Sen trên Firefox X11 giữ đúng thứ tự phím.',
        source: 'Trước đây dấu cách hoặc chữ sau từ vừa thêm dấu có thể chen vào giữa từ, như `tiếng việt` thành `ti ếngvi ệt`, trong ô chữ thường, TinyMCE và Lexical. Đã test trên Linux Mint 22.1 với 120 ms và 30 ms giữa các phím.',
        pr: 289,
      },
      {
        claim: 'Gõ Sen thêm dấu đúng sau Backspace xoá dấu cách trong terminal dùng xterm.js trên Firefox X11.',
        source: 'Trước đây gõ `toan`, dấu cách, Backspace rồi `s` ra `toans` thay vì `toán`. Đã test trong xterm.js trên Firefox X11 (Linux Mint), đúng 4/4 lượt; Chromium X11 đã gõ đúng từ trước.',
        pr: 292,
      },
    ],
  },
  {
    version: '1.5.6-1',
    date: '23/10/2026',
    summary:
      'Sửa lỗi Gõ Sen trong Google Sheets trên X11 với trình duyệt dựa trên Chromium, trong app GLFW qua Xwayland như Minecraft Java và lỗi lệnh cài trên KDE Plasma Wayland.',
    changes: [
      {
        claim: 'Gõ Sen trong Google Sheets trên X11 với trình duyệt dựa trên Chromium không còn nhảy, mất chữ.',
        source: 'Đã test trên Linux Mint 22.1 (Cinnamon X11), Chromium: gõ thẳng vào ô rồi Enter, gõ nhanh (30 ms giữa các phím), sửa chữ bằng Backspace và gõ nhanh sau khi bấm F2 mở ô. Mỗi trường hợp đúng 3/3 lượt (#258, #261).',
        pr: 258,
      },
      {
        claim: 'Sửa lỗi thêm dấu sau Backspace khi dùng Gõ Sen trong app GLFW qua Xwayland như Minecraft Java.',
        source: 'Trước đây sau khi bấm Backspace một lần, thêm dấu có thể ra chữ sai như `tieengs` ra `tieêngếng`.',
        pr: 247,
      },
      {
        claim: 'Lệnh cài trên KDE Plasma Wayland đặt `XMODIFIERS` để app X11 qua Xwayland gõ được tiếng Việt.',
        source: 'Trước đây app như Minecraft 26.2 trở về trước hay xterm chỉ ra chữ Telex thô. Đăng xuất rồi đăng nhập lại để áp dụng.',
        pr: 251,
      },
      {
        claim: 'Trang “Giới thiệu” cảnh báo khi fcitx5 còn dùng version cũ sau khi cập nhật gói Ngó Sen.',
        source: 'Dòng đỏ dưới số version nhắc đăng xuất rồi đăng nhập lại; “Kiểm tra máy tôi…” cũng liệt kê tình trạng này là cảnh báo. Trước đây trang đã hiện số version mới dù fcitx5 vẫn dùng version cũ để gõ.',
        pr: 212,
      },
      {
        claim: 'Log gõ lưu từ menu khay giữ được đoạn gõ dài hơn.',
        source: 'Không lưu nội dung ô giống hệt lần báo ngay trước. Với một log thực tế từ Edge, 401 dòng còn 118 dòng, nên log giữ được đoạn gõ dài gấp khoảng ba lần.',
        pr: 213,
      },
      {
        claim: 'Cửa sổ cài đặt không còn cắt chữ, hiện thanh cuộn ngang ở trang “Gõ chữ” khi dùng font hệ thống lớn; sửa mô tả và giao diện trên GNOME.',
        source: 'Mô tả trang “Giới thiệu” khớp README (#249). Trên GNOME khi chưa cài Qt theme, thanh cuộn mảnh, bo tròn, không có nút mũi tên và theo theme sáng/tối (#252). Với Qt 6.8 trở lên, cửa sổ đổi sáng/tối theo GNOME khi mở và khi chuyển chế độ; Qt cũ hơn vẫn dùng giao diện sáng (#253).',
        pr: 250,
      },
    ],
  },
  {
    version: '1.5.5-1',
    date: '21/10/2026',
    summary:
      'Sửa lỗi gõ dấu trên thanh địa chỉ Firefox Flatpak khi autofill và lỗi macro có chữ viết tắt viết hoa.',
    changes: [
      {
        claim: 'Gõ dấu trên thanh địa chỉ Firefox cài từ Flatpak khi đang autofill URL không còn làm rối từ.',
        source: '`ee` ra `ê` thay vì `eê`, `es` ra `é` thay vì `eé`, `dduowcj` ra `được` thay vì `dđược` (#200). Ngó Sen nhận ra app Flatpak theo tên thường dùng; nhật ký gõ ghi cả hai tên, như `firefox (org.mozilla.firefox)`.',
        pr: 204,
      },
      {
        claim: 'Macro có chữ viết tắt lưu bằng chữ hoa, như `VN` → `Việt Nam`, giờ mở rộng được.',
        source: 'Trước đây không bao giờ khớp. Nếu cùng chữ viết tắt được lưu với nhiều cách viết hoa, Ngó Sen dùng bản viết thường, nếu không có thì dùng bản lưu đầu tiên. Trình sửa macro coi `VN` và `vn` là cùng chữ viết tắt, đề nghị cập nhật thay vì thêm bản thứ hai.',
        pr: 194,
      },
      {
        claim: 'Trên thanh địa chỉ Firefox khi autofill, gõ chữ trùng với chữ tiếp theo của địa chỉ không còn làm mất từ đang gõ.',
        source: 'Trước đây Ngó Sen hiểu nhầm là click: `gox` vẫn là `gox`, `daaus` ra `daáu`. Giờ `gox` ra `gõ`, `daaus` ra `dấu`. Đã test với Firefox cài từ Flatpak trên Ubuntu GNOME.',
        pr: 209,
      },
      {
        claim: 'Thêm kiểm tra để phòng lỗi khi Gõ Sen mở lại macro kết thúc bằng dấu ngoặc kép hoặc dấu ba chấm, hoặc từ dùng VNI Windows.',
        source: 'Test tự động tìm thấy lỗi khi Backspace về từ vừa gõ: macro `q` → `“quá”`, rồi Backspace và `s` ra `“qua”s`, hoặc từ dùng VNI Windows ra `ñöä`. Chưa gặp lỗi này trong app: version trước không bị khi test trên Ubuntu GNOME và Linux Mint trong ô chữ GTK, LibreOffice Writer và xterm. Thay đổi chỉ để phòng lỗi; từ thường vẫn mở lại được trong VNI Windows / TCVN3.',
        pr: 199,
      },
    ],
  },
  {
    version: '1.5.4-3',
    date: '20/10/2026',
    summary:
      'Version đóng gói lại, code chương trình giống 1.5.4-1 nên ai đã cài 1.5.4-1 hoặc 1.5.4-2 không cần cập nhật. Danh sách thay đổi của 1.5.4 nằm ở mục 1.5.4-1.',
    changes: [
      {
        claim: 'Form yêu cầu tính năng trên GitHub ngắn hơn, có thêm form báo lỗi cài đặt hoặc cập nhật.',
        source: 'Issue mới phải đi qua một form, không còn mở issue trống; câu hỏi chuyển sang “Hỏi đáp” ở Discussions. Tăng lần đóng gói để đưa các form mới lên nhánh mặc định của GitHub.',
        pr: 190,
      },
    ],
  },
  {
    version: '1.5.4-2',
    date: '20/10/2026',
    summary:
      'Version đóng gói lại, code chương trình giống 1.5.4-1 nên ai đã cài 1.5.4-1 không cần cập nhật. Danh sách thay đổi của 1.5.4 nằm ở mục 1.5.4-1.',
    changes: [
      {
        claim: 'Mẫu báo lỗi mới ưu tiên “Kiểm tra máy tôi…” để tự điền báo cáo, yêu cầu nhật ký từ “Lưu nhật ký gõ”.',
        source: 'Mẫu hỏi chế độ gõ, app và Wayland hay X11; hướng dẫn lấy log fcitx5 hoặc backtrace khi fcitx5 bị treo. Tăng lần đóng gói để đưa mẫu mới lên nhánh mặc định của GitHub.',
        pr: 188,
      },
    ],
  },
  {
    version: '1.5.4-1',
    date: '20/10/2026',
    summary:
      'Version sửa lỗi: Gõ Sen trong Chrome/Chromium trên Wayland ghép dấu đúng hơn ở TikTok và Draft.js; sửa lỗi macro mất dấu cách.',
    changes: [
      {
        claim: 'Gõ Sen trong Chrome/Chromium trên Wayland ghép dấu đúng trong bình luận TikTok và ở từ đầu ô Draft.js khi chữ gợi ý biến mất.',
        source: 'Không còn để nguyên `ddungs rooif` thay vì `đúng rồi`. Chrome trên GNOME cũng sửa lỗi mất chữ như `xin chào` thành `xin ch`, `đẹp` thành `ẹp` trong bình luận TikTok và ô Draft.js thường (#180): giữ từ khi ô mất focus rồi có lại ngay, chờ trang vẽ lại ô mới commit. Tuy vậy, từ đầu có dấu thanh gõ ngay sau khi click vào ô Draft.js trong Chrome trên GNOME đôi lúc vẫn mất chữ; các từ sau bình thường.',
        pr: 176,
      },
      {
        claim: 'Macro có nội dung bắt đầu bằng chữ viết tắt, như `e` → `em`, không còn mất dấu cách khi bấm Space.',
        source: 'Gõ `e ko` ra `em không` thay vì `emkhông`.',
        pr: 179,
      },
    ],
  },
  {
    version: '1.5.3-2',
    date: '20/10/2026',
    summary:
      'Version đóng gói lại, code chương trình giống 1.5.3-1 nên ai đã cài 1.5.3-1 không cần cập nhật. Danh sách thay đổi của 1.5.3 nằm ở mục 1.5.3-1.',
    changes: [
      {
        claim: 'Sửa lỗi build Fedora COPR khiến `dnf upgrade` từ kho `nguyenphi/ngosen` không nhận được version 1.5.3.',
        source: 'Phần còn lại giống 1.5.3-1.',
        pr: 169,
      },
    ],
  },
  {
    version: '1.5.3-1',
    date: '19/10/2026',
    summary:
      'Sửa lỗi Gõ Sen khi xoá lùi, trong gnome-text-editor, thanh địa chỉ Firefox ESR và các trình duyệt dựa trên Firefox, XIM trên X11 và Wine trên Wayland. Có thêm kho cài đặt và gói Ubuntu 26.10.',
    changes: [
      {
        claim: 'Mỗi version phát hành được tự build trên kho COPR `nguyenphi/ngosen` cho Fedora.',
        source: '',
        pr: 133,
      },
      {
        claim: 'Có kho APT có chữ ký cho Debian, Ubuntu và các distro dựa trên chúng.',
        source: '',
        pr: 135,
      },
      {
        claim: 'Có kho pacman có chữ ký cho Arch, CachyOS và EndeavourOS.',
        source: '',
        pr: 137,
      },
      {
        claim: 'Có kho openSUSE Tumbleweed có chữ ký.',
        source: '',
        pr: 140,
      },
      {
        claim: 'Có gói cho Ubuntu 26.10 trên máy x86_64 và ARM 64-bit.',
        source: 'Lệnh cài một dòng và kho APT nhận Ubuntu 26.10.',
        pr: 150,
      },
      {
        claim: 'Gõ Sen trong WordCraft và các app dùng XIM trên X11 không còn rối chữ.',
        source: 'Trước đó có thể ra `dââấ` thay vì `dấu`. Ngó Sen xoá chữ bằng phím thật qua XTEST.',
        pr: 156,
      },
      {
        claim: 'Gõ Sen trong Wine 11 trên Wayland không còn rối chữ như `tiêến` thay vì `tiếng`.',
        source: 'Ngó Sen gửi phím xoá thẳng vào cửa sổ app, không hiện hộp hỏi quyền điều khiển.',
        pr: 158,
      },
      {
        claim: 'Thanh địa chỉ Firefox ESR, bản Firefox mặc định của Debian, không còn ra chữ thừa khi tự điền địa chỉ.',
        source: 'Trước đó có thể ra `coờ` thay vì `cờ`.',
        pr: 162,
      },
      {
        claim: 'Thanh địa chỉ các trình duyệt dựa trên Firefox cũng không còn ra chữ thừa khi tự điền địa chỉ.',
        source: 'Áp dụng cho Zen, LibreWolf, Waterfox, Floorp, Mullvad Browser và GNU IceCat. Trước đó có thể ra `moờ` thay vì `mờ`.',
        pr: 164,
      },
      {
        claim: 'Gõ Sen sửa tiếp đúng từ khi xoá lùi qua dấu cách vào từ vừa gõ rồi gõ tiếp, kể cả trong kitty.',
        source: 'Gõ `duyeet`, dấu cách, xoá còn `du` rồi gõ `yeejt` ra `duyệt`, trước đó ra `duyeejt`.',
        pr: 142,
      },
      {
        claim: 'Gõ Sen trong gnome-text-editor không còn mất chữ khi xoá lùi giữa từ rồi gõ tiếp.',
        source: 'Gõ `toan`, xoá một chữ rồi gõ `nf` ra `toàn`, trước đó ra `toòn`.',
        pr: 149,
      },
      {
        claim: 'Nhật ký gõ ghi đúng app khi chuyển qua lại giữa các cửa sổ.',
        source: 'Trước đó quay lại ô đã gõ thì phím ở đó bị ghi dưới tên app vừa rời.',
        pr: 143,
      },
      {
        claim: 'Nút “Mặc định” sáng ngay khi có gõ tắt, keymap riêng hay từ thêm vào từ điển.',
        source: 'Không cần mở trang đó trước.',
        pr: 132,
      },
    ],
  },
  {
    version: '1.5.2-1',
    date: '18/10/2026',
    summary:
      'Version sửa lỗi cửa sổ cài đặt: nút phím ở trang “Phím › Phím tắt” không còn bị cắt mép hay mất khi phóng to cửa sổ.',
    changes: [
      {
        claim: 'Ở trang “Phím › Phím tắt”, nút phím ở cuối mỗi hàng chế độ không còn bị cắt mép, và không biến mất khi phóng to cửa sổ.',
        source: 'Phần còn lại giống 1.5.1.',
        pr: 128,
      },
    ],
  },
  {
    version: '1.5.1-1',
    date: '18/10/2026',
    summary:
      'Nút “Kiểm tra máy tôi…” trong cửa sổ cài đặt, và lõi gõ Rust cho cả Debian 13 và Ubuntu 22.04. Version 1.5.0 không được phát hành; 1.5.1 là 1.5.0 thêm bản sửa viết hoa sau Enter.',
    changes: [
      {
        claim:
          'Nút “Kiểm tra máy tôi…” ở tab “Giới thiệu” xem fcitx5 có chạy không, Ngó Sen có trong danh sách bộ gõ không, các biến GTK_IM_MODULE, QT_IM_MODULE, XMODIFIERS có đúng không và IBus có chạy song song không.',
        source: 'Mỗi lỗi kèm cách sửa. Trên KDE Wayland còn xem fcitx5 có được chọn làm bàn phím ảo không.',
        pr: 88,
      },
      {
        claim: '“Kiểm tra máy tôi” test được một app: gõ câu mẫu trong app, lưu nhật ký gõ rồi đọc lại trong cửa sổ đó.',
        source:
          'Nếu app có báo chữ cho bộ gõ, “Kiểm tra máy tôi” tự biết gõ đúng hay sai. Nút “Báo cáo lỗi…” mở trang báo lỗi trên GitHub đã điền sẵn kết quả, không tự gửi gì.',
        pr: 90,
      },
      {
        claim: 'Gói Debian 13 và Ubuntu 22.04 chuyển sang lõi gõ Rust như các gói khác.',
        source: 'Chỉ gói Debian 12 còn dùng lõi Go.',
        pr: 91,
      },
      {
        claim: '“Tự viết hoa đầu câu” viết hoa cả chữ đầu dòng sau Enter trong app GTK như xed.',
        source: 'Trước đó app báo reset lúc xuống dòng, và bộ gõ quên mất chữ sau đó là đầu câu.',
        pr: 117,
      },
      {
        claim: 'Chọn kiểu gõ Custom khi chưa có phím nào thì cửa sổ cài đặt hiện dòng nhắc bật Keymap tuỳ chỉnh.',
        source: 'Trước đó gõ không ra dấu mà cửa sổ không nói gì.',
        pr: 123,
      },
      {
        claim: 'Ở “Phím › Phím tắt”, cảnh báo trùng phím không còn đè lên tên chế độ.',
        source: 'Hàng giãn ra cho đủ chỗ, nút phím không còn bị co lại.',
        pr: 124,
      },
    ],
  },
  {
    version: '1.4.3-1',
    date: '17/10/2026',
    summary:
      'Version sửa lỗi: bỏ chọn “Từ điển tuỳ chỉnh” thì Ngó Sen quay về từ điển gốc trên Ubuntu 22.04, 24.04 và Debian 12, 13.',
    changes: [
      {
        claim:
          'Bỏ chọn “Từ điển tuỳ chỉnh” thì Ngó Sen quay về từ điển gốc trên distro có fcitx5 cũ hơn 5.1.13: Ubuntu 22.04, 24.04 (cả Linux Mint 22), Debian 12, 13 (cả MX Linux 25).',
        source: 'Trước đó chữ đã thêm vào từ điển tuỳ chỉnh vẫn được giữ dấu sau khi bỏ chọn.',
        pr: 111,
      },
    ],
  },
  {
    version: '1.4.2-1',
    date: '16/10/2026',
    summary:
      'Version sửa lỗi: Gõ Sen hết mất chữ trên Sway và ở ô trống trên Wayland, hết chữ lặp trong Ptyxis và GNOME Console. Có thêm gói cho máy ARM, và lệnh cài chạy được trên Kali.',
    changes: [
      {
        claim: 'Gõ Sen không còn mất chữ đầu tiên gõ vào ô trống trên Wayland, như ô hỏi của Gemini trên Chromium hay Zed.',
        source: 'Trước đó chữ có dd, ow… gõ đầu tiên trong ô trống có thể bị mất.',
        pr: 94,
      },
      {
        claim: 'Trên Sway, chữ có dấu trong app GTK và Firefox không còn bị mất khi gõ Gõ Sen.',
        source: 'Trước đó gõ “đường” ra “ường”.',
        pr: 87,
      },
      {
        claim: 'Gõ Sen trong Ptyxis, terminal mặc định của Ubuntu 26.04 và Fedora, không còn ra chữ lặp.',
        source: 'Trước đó “tieengs” ra “tieeenngss” rồi đứng.',
        pr: 74,
      },
      {
        claim: 'Gõ Sen trong GNOME Console cũng hết chữ lặp.',
        source: 'Ptyxis trên phiên X11, như KDE Plasma X11, khi máy có cài IBus cũng gõ đúng dấu.',
        pr: 81,
      },
      {
        claim: 'Lõi Rust gõ được từ dài hơn 16 phím khi đang bật tiếng Việt, như tên biến getUserNameByIdentifier.',
        source: 'Trước đó từ dài bị cắt hoặc mất phím. “tuowf” giờ ra “tườ” thay vì “từơ”. Gói dùng lõi Go không đổi.',
        pr: 78,
      },
      {
        claim: 'Kiểm tra chính tả bằng từ điển nhận cả kiểu đặt dấu cũ lẫn mới.',
        source:
          'Trước đó “chói lóa” có thể ra “chói loas”. Chỉ có ở gói lõi Rust; gói Debian 12, Debian 13 và Ubuntu 22.04 còn dùng lõi Go nên chưa có.',
        pr: 92,
      },
      {
        claim: 'Trên COSMIC, icon Ngó Sen ở khay hiện đúng.',
        source: 'Trước đó icon là một ô vuông trắng, giờ là chữ V có màu.',
        pr: 75,
      },
      {
        claim: 'Có gói cho máy ARM 64-bit (aarch64): Debian, Ubuntu, Kali và Fedora 43, 44.',
        source: 'Lệnh cài một dòng tự chọn gói theo máy.',
        pr: 86,
      },
      {
        claim: 'Lệnh cài một dòng chạy được trên Kali Linux.',
        source:
          'Kali dựa trên Debian testing nên lệnh cài lấy gói build cho Debian testing. Lệnh cài cũng không còn dừng giữa chừng trên máy X11 dùng im-config 1.1 và trên máy chưa từng chạy apt update.',
        pr: 85,
      },
      {
        claim: 'Lệnh cài không đổi phím bật tiếng Việt nữa: dùng Ctrl+Space, phím mặc định của fcitx5.',
        source: 'Máy đã được đặt Ctrl+Shift vẫn giữ nguyên. Muốn đổi phím thì vào cài đặt của fcitx5.',
        pr: 76,
      },
    ],
  },
  {
    version: '1.4.1-1',
    date: '14/10/2026',
    summary: 'Bản vá nhỏ: trên KDE Plasma (Wayland), lệnh cài tự đặt fcitx5 làm bộ gõ để app Qt gõ được tiếng Việt. Bộ gõ không đổi.',
    changes: [
      {
        claim: 'Trên KDE Plasma (Wayland), lệnh cài chọn fcitx5 làm bàn phím ảo của KDE, thêm Ngó Sen và đặt phím Ctrl+Shift.',
        source:
          'Trước đây fcitx5 vẫn tự chạy nhưng app Qt như Kate, Dolphin không gõ được tiếng Việt cho tới khi tự chọn mục Virtual Keyboard trong System Settings. Lệnh gỡ để nguyên lựa chọn này.',
        pr: 64,
      },
    ],
  },
  {
    version: '1.4.0-1',
    date: '14/10/2026',
    summary:
      'Version 1.4: lệnh cài một dòng tự đặt fcitx5 làm bộ gõ trên GNOME, Xfce, Cinnamon và MATE, có thêm lệnh gỡ, cửa sổ cấu hình bớt mục thừa.',
    changes: [
      {
        claim: 'Trên GNOME, lệnh cài tự đặt fcitx5 làm bộ gõ thay IBus và thêm Ngó Sen vào danh sách bộ gõ.',
        source:
          'Lệnh cài còn ẩn các icon fcitx5 thừa trong danh sách app và bật extension sửa lỗi gõ trên GNOME 50.0 đến 50.3. Cài xong chỉ cần đăng xuất rồi đăng nhập lại. Thêm --no-setup để chỉ cài gói như trước.',
        pr: 52,
      },
      {
        claim: 'Trên Xfce, Cinnamon, MATE (MX Linux, Linux Mint), lệnh cài cũng tự đặt fcitx5 làm bộ gõ và thêm Ngó Sen.',
        source:
          'Trên Debian và Ubuntu, lệnh cài luôn cài kèm im-config và các gói giúp app GTK, Qt gõ được qua fcitx5.',
        pr: 61,
      },
      {
        claim: 'Phím bật tiếng Việt mà lệnh cài đặt là Ctrl+Shift, thay cho Ctrl+Space.',
        source: 'Ctrl+Space là phím gợi ý code của VS Code. Ai đã tự chọn phím khác cho fcitx5 thì giữ nguyên.',
        pr: 55,
      },
      {
        claim: 'Lệnh cài có thêm --uninstall để gỡ Ngó Sen.',
        source:
          'Trên GNOME, lệnh này trả lại những gì lệnh cài đã đổi, để lần đăng nhập sau GNOME dùng lại IBus. Trên Xfce, Cinnamon, MATE, nó trả bộ gõ về mặc định của máy.',
        pr: 55,
      },
      {
        claim: 'GNOME không có khay hệ thống, như Fedora, thì lệnh cài thêm extension Input Method Panel.',
        source: 'Icon và menu bộ gõ hiện trên thanh trên cùng. Ubuntu đã có khay nên không cài thêm.',
        pr: 54,
      },
      {
        claim: 'Gỡ rồi cài lại trên GNOME không còn làm mất Ngó Sen khỏi danh sách bộ gõ.',
        source: 'Trước đó phải thêm lại Ngó Sen bằng tay sau khi cài lại.',
        pr: 60,
      },
      {
        claim: 'Cửa sổ cấu hình chung của fcitx5 không còn hiện 10 mục “Experiment” của Ngó Sen.',
        source: 'Các mục này chỉ dùng khi dò lỗi. Giá trị cũ vẫn giữ, và vẫn chỉnh được trong file ngosen.conf.',
        pr: 56,
      },
      {
        claim: 'Trang Gõ chữ bỏ mục “Đọc chữ quanh con trỏ”.',
        source:
          'Mục này mặc định tắt, và là cách chữa tạm lỗi gõ trên Messenger từ trước khi Ngó Sen có cách sửa riêng. Ai từng bật nó thì giờ gõ như mọi người khác.',
        pr: 59,
      },
    ],
  },
  {
    version: '1.3.0-1',
    date: '13/10/2026',
    summary:
      'Version 1.3: tuỳ chọn Backspace chỉ xoá dấu thanh, icon mới hai cọng ngó sen và icon khay rõ trên panel tối.',
    changes: [
      {
        claim: 'Có tuỳ chọn “Backspace xoá dấu thanh”, mặc định tắt.',
        source:
          'Bật ở trang Gõ chữ, nhóm Cách bỏ dấu: bấm Backspace lúc đang gõ chữ “tiếng” thì ra “tiêng”. Chữ không có dấu thanh thì Backspace xoá như thường.',
        pr: 37,
      },
      {
        claim: 'Icon mới: hai cọng ngó sen chụm thành chữ V, thay cho lát củ sen 7 lỗ.',
        source: 'Cửa sổ cài đặt dùng bản đầy đủ có đổ bóng. Icon trên khay dùng bản giản lược, xám đi khi tắt tiếng Việt.',
        pr: 43,
      },
      {
        claim: 'Khay mặc định hiện icon Ngó Sen có nền màu, rõ trên panel sáng lẫn tối.',
        source:
          'Máy đã lưu cài đặt Ngó Sen thì giữ lựa chọn cũ. Muốn đổi thì bật “Sử dụng biểu tượng trạng thái Ngó Sen” trong cài đặt.',
        pr: 45,
      },
      {
        claim: 'Chữ V trên khay không còn màu đen chìm trên panel tối của Linux Mint, MX Linux và các desktop khác có panel tối.',
        source: 'Panel sáng thì chọn “Màu biểu tượng: Sáng” trong cài đặt.',
        pr: 44,
      },
      {
        claim: 'Icon trên khay cân với các icon bên cạnh, và không còn mờ trên panel Xfce.',
        source: 'Chữ V trắng cũng thành hai cọng ngó như logo.',
        pr: 46,
      },
      {
        claim: 'Cập nhật từ version trước 1.1.0 rồi chạy fcitx5 -rd không còn làm mất Ngó Sen khỏi danh sách bộ gõ.',
        source: 'Trước đó phải thêm lại Ngó Sen trong “Fcitx5 Configuration”.',
        pr: 47,
      },
      {
        claim: 'Có version thử, build tự động mỗi khi nhánh next thay đổi.',
        source:
          'Lệnh cài nằm ở trang Cài đặt. Version thử cài đè lên version chính thức được, và version chính thức sau đó vẫn tự nâng lên.',
        pr: 38,
      },
    ],
  },
  {
    version: '1.2.2-1',
    date: '11/10/2026',
    summary: 'Bản vá nhỏ: chữ “vi” thay hình bông sen cạnh con trỏ, và hết lỗi mất dấu khi gõ trên thanh địa chỉ Edge.',
    changes: [
      {
        claim: 'Khi bật Ngó Sen, ô nhỏ cạnh con trỏ hiện “vi” thay cho hình bông sen.',
        source: 'Giống bàn phím tiếng Anh hiện “us”.',
        pr: 28,
      },
      {
        claim: 'Gõ trên thanh địa chỉ Edge lúc đang có gợi ý tự điền không còn mất dấu.',
        source:
          'Trước đó gõ “ngos” có lúc vẫn ra “ngos” thay vì “ngó”, vì Ngó Sen tưởng con trỏ nhích theo gợi ý là một cú click chuột.',
        pr: 29,
      },
    ],
  },
  {
    version: '1.2.1-1',
    date: '11/10/2026',
    summary: 'Bản vá nhỏ: cửa sổ cài đặt bỏ trang Ứng dụng, còn 4 trang. Bộ gõ không đổi.',
    changes: [
      {
        claim: 'Cửa sổ cài đặt bỏ trang Ứng dụng, còn 4 trang.',
        source:
          'Chọn chế độ trong menu chế độ lúc đang ở một app thì Ngó Sen vẫn nhớ cho app đó; chọn “Chế độ gõ mặc định” trong menu đó để app quay về chế độ chung. Nút Mặc định vẫn xoá mọi chế độ đã nhớ.',
        pr: 26,
      },
    ],
  },
  {
    version: '1.2.0-1',
    date: '11/10/2026',
    summary:
      'Version 1.2: cửa sổ cài đặt mới theo giao diện máy, lưu ngay khi đổi và có Hoàn tác. Hết lỗi đảo chữ khi gõ nhanh trong gnome-terminal.',
    changes: [
      {
        claim: 'Gõ nhanh trong gnome-terminal và các app GTK3 khác không còn đảo chữ.',
        source: 'Trước đó, bấm chồng hai phím có lúc làm “rồi” ra “riồ”, “ngày” ra “ngyà”.',
        pr: 11,
      },
      {
        claim: 'Cửa sổ cài đặt lưu ngay khi đổi, không còn nút OK, Áp dụng, Huỷ.',
        source:
          'Mỗi lần lưu hiện dòng “Đã lưu” kèm nút Hoàn tác để khôi phục đúng cài đặt trước đó, kể cả luật app, gõ tắt và từ điển riêng.',
        pr: 14,
      },
      {
        claim: 'Cửa sổ cài đặt dùng giao diện của hệ thống: KDE hay GNOME, sáng hay tối.',
        source: 'Danh sách, bảng, thẻ chế độ của app và trang Giới thiệu theo theme đang dùng, thay cho màu và viền tự vẽ.',
        pr: 19,
      },
      {
        claim: 'Ô tìm ở đầu thanh bên tìm được cài đặt cả khi gõ không dấu.',
        source: 'Gõ “chinh ta” ra “Kiểm tra chính tả”. Chọn kết quả thì mở đúng trang, đúng tab và đưa con trỏ tới tuỳ chọn đó.',
        pr: 17,
      },
      {
        claim: 'Nút Mặc định đưa mọi trang về mặc định, kể cả trang chưa mở, luật cho từng app và từ điển riêng.',
        source: 'Trước đây nút này gần như không đổi gì. Sửa từ điển riêng giờ có tác dụng ngay, không phải khởi động lại fcitx5.',
        pr: 12,
      },
    ],
  },
  {
    version: '1.1.0-1',
    date: '10/10/2026',
    summary:
      'Version 1.1: file cài vào máy mang tên ngosen, cấu hình cũ tự chuyển sang. Có icon khay mới và nhật ký gõ để gửi kèm khi báo lỗi.',
    changes: [
      {
        claim: 'Cập nhật lên 1.1 không phải chỉnh lại gì: cấu hình cũ được chép sang tên mới, Ngó Sen vẫn nằm trong danh sách bộ gõ.',
        source: 'Cấu hình được chép một lần, lúc fcitx5 khởi động lần đầu sau khi cập nhật. File cấu hình cũ vẫn ở lại máy.',
        pr: 7,
      },
      {
        claim: 'Icon trên khay hệ thống được vẽ lại thành một lát cắt ngó sen.',
        source: 'Icon xám đi khi tắt gõ tiếng Việt và thành mặt cười ở chế độ Emoji. Kiểu icon chữ giữ nguyên.',
        pr: 8,
      },
      {
        claim: 'Gõ ra chữ sai thì chọn “Lưu nhật ký gõ” trong menu fcitx5 để lưu các phím vừa gõ vào một file, gửi kèm khi báo lỗi.',
        source: 'Nhật ký chỉ nằm trong bộ nhớ cho tới lúc lưu, và không ghi gì gõ trong ô mật khẩu.',
        pr: 93,
        repo: ARCHIVE_REPO,
      },
    ],
  },
  {
    version: '1.0.0-1',
    prRepo: ARCHIVE_REPO,
    date: '09/10/2026',
    summary:
      'Version 1.0: Ngó Sen chỉ làm cho fcitx5. Click sang ô khác rồi gõ giờ đã ra đúng chữ trong LibreOffice Calc, WPS Office và Google Sheets.',
    changes: [
      {
        claim: 'Google Sheets trên Wayland: click sang ô khác rồi gõ không còn ra lẫn chữ của ô trước.',
        source: 'Trước đó, sau vài ô, chữ ra lẫn chữ cũ và không thành tiếng Việt, như “afoc”, “ieengs”.',
        pr: 86,
      },
      {
        claim: 'LibreOffice Calc trên Wayland: click sang ô khác rồi gõ không còn mở hộp thoại “Delete Contents”.',
        source: 'Trước đó, sau một chữ có dấu, bộ gõ xoá nhầm và từ đó không gõ được tiếng Việt nữa.',
        pr: 87,
      },
      {
        claim: 'LibreOffice Calc mở thẳng trên Wayland, không qua module Qt của fcitx5, cũng không còn hai lỗi trên.',
        source: 'Trước đó chữ ra lẫn chữ của ô trước hoặc hộp thoại “Delete Contents” mở ra.',
        pr: 90,
      },
      {
        claim: 'WPS Office không còn mất phím thứ hai khi gõ hai phím giống nhau liền nhau.',
        source: 'Trước đó “dd” không ra “đ”, “oo” không ra “ô”.',
        pr: 90,
      },
      {
        claim: 'WPS Office qua Xwayland: click sang ô khác rồi gõ không còn ra lẫn chữ của ô trước.',
        source: 'Bản sửa áp dụng cho mọi app X11 chạy trên phiên Wayland.',
        pr: 90,
      },
      {
        claim: 'Có gói Nix cho NixOS, build từ source của Ngó Sen.',
        source: 'Cách cài nằm trong README. CI build gói, chạy test và nạp nó vào fcitx5 trên màn hình X ảo.',
        pr: 82,
      },
    ],
  },
  {
    version: '0.5.1-1',
    prRepo: ARCHIVE_REPO,
    date: '09/10/2026',
    summary: 'Sửa lỗi chế độ Gõ Sen trên Sway và Hyprland; cài mới thì chế độ mặc định là Gõ Sen.',
    changes: [
      {
        claim: 'Chế độ Gõ Sen gõ được trên Sway, Hyprland và các compositor dùng input-method-v2.',
        source: 'Trước đó chữ đầu tiên cần thêm dấu làm bộ gõ kẹt, mọi phím sau đó không ra chữ.',
        pr: 73,
      },
      {
        claim: 'Cài mới thì chế độ mặc định là Gõ Sen thay cho Preedit.',
        source: 'Giờ khớp với chế độ mặc định trong cửa sổ cài đặt Ngó Sen. Ai đã tự chọn chế độ thì giữ chế độ đó.',
        pr: 74,
      },
    ],
  },
  {
    version: '0.5.0-1',
    prRepo: ARCHIVE_REPO,
    date: '08/10/2026',
    summary: 'Version đầu tiên đánh số riêng: bỏ uinput server, gom chế độ gõ vào Gõ Sen, lõi ghép dấu Rust.',
    changes: [
      {
        claim: 'Không còn uinput server.',
        source:
          'Bộ gõ xoá chữ cũ bằng forward key qua fcitx5, hoặc qua XTEST trên X11. Không còn service chạy nền có quyền đặc biệt, không cần quyền thiết bị.',
        pr: 43,
      },
      {
        claim: 'Chế độ gõ chỉ còn Gõ Sen và Preedit; chế độ Emoji vẫn giữ.',
        source: 'Uinput đổi tên thành Gõ Sen; Surrounding Text gộp vào Gõ Sen. Cấu hình cũ tự chuyển sang tên mới.',
        pr: 43,
      },
      {
        claim: 'Gói cho Fedora, Arch, openSUSE và Ubuntu 24.04 trở lên dùng lõi ghép dấu viết bằng Rust.',
        source: 'Debian 12, 13 và Ubuntu 22.04 vẫn dùng lõi Go. Hai lõi gõ ra chữ như nhau.',
        pr: 71,
      },
      {
        claim: 'Ubuntu 26.04 có extension sửa lỗi GNOME làm mất phím Backspace.',
        source: 'Chrome, Edge và app Electron chạy Wayland từng gõ ra “tieêngếng”. Phải bật extension một lần sau khi cài.',
        pr: 41,
      },
      {
        claim: 'Gõ nhanh trong Firefox trên GNOME không còn mất chữ.',
        source: 'Trước đó “viet” có lúc ra “v”. Ô soạn tin Facebook trên Edge cũng không còn ra “i” thay cho “đi”.',
        pr: 33,
      },
      {
        claim: 'Thanh địa chỉ Chrome, Edge và Chromium trên X11 không còn giữ dấu cũ.',
        source: 'Trước đó, gõ lại một địa chỉ đã vào trước đây có lúc ra “tiêng” thay cho “tiếng”.',
        pr: 38,
      },
      {
        claim: 'VS Code gõ được tiếng Việt khi cài bằng Flatpak, hoặc bằng gói .deb chạy Wayland.',
        source: 'Bộ gõ không còn coi việc VS Code nhích con trỏ sau mỗi phím là một cú click chuột.',
        pr: 58,
      },
    ],
  },
];

// The release whose notes the tested levels below are copied from.
export const RELEASE = RELEASES[0];

// Mirrors the paragraph under the table in packaging/release-notes.md.
export const LEVELS_NOTE =
  'Mức đã test lấy từ lần test version 0.5. Các bản sửa bảng tính trong 1.0 được test trên máy ảo CachyOS (KDE Wayland), với LibreOffice Calc, WPS Office và Google Sheets trong Firefox. Version 1.1 đổi tên các file cài vào máy. Lần cập nhật từ 1.0.0-1 được test trên máy ảo Linux Mint 22 (Cinnamon X11): cấu hình cũ được chép sang, bộ gõ vẫn nằm trong danh sách và gõ ra đúng chữ. Version 1.2 thay cửa sổ cài đặt. Lưu và Hoàn tác qua fcitx5 thật được test trên máy ảo Linux Mint 22 (Cinnamon X11), CachyOS (KDE Wayland) và Ubuntu 26.04 (GNOME Wayland). Trên máy ảo CachyOS (KDE Wayland), version 1.2 gõ ra đúng chữ trong GNOME Text Editor. Bản sửa lỗi đảo chữ trong gnome-terminal được test bằng client D-Bus giả lập và gõ tay trong gnome-terminal: không còn đảo chữ. Version 1.2.1 chỉ bỏ trang Ứng dụng khỏi cửa sổ cài đặt, bộ gõ không đổi. Cửa sổ 4 trang được mở trên máy ảo CachyOS (KDE Wayland), cả giao diện sáng và tối. Version 1.2.2 sửa nhãn cạnh con trỏ và lỗi mất dấu trên thanh địa chỉ Edge. Lỗi Edge được tái hiện bằng một test viết lại từ log gõ phím trên Fedora 44 (KDE Wayland), rồi gõ tay lại trên Edge sau khi sửa: ra đúng “ngó”, cạnh con trỏ hiện “vi”. Version 1.3.0 thêm tuỳ chọn Backspace xoá dấu thanh, được gõ tay trên Fedora 44 (KDE Wayland) với bản build từ nhánh next. Icon khay mới được xem trên máy ảo Linux Mint 22.3 (Cinnamon) và MX Linux 25.3 (Xfce). Gói Debian 13 được cài trên máy ảo MX Linux 25.3: Telex “vieejt” ra “việt” trong terminal GTK. Lần cập nhật từ 1.0.0-1 rồi chạy fcitx5 -rd cũng được test trên máy ảo MX Linux 25.3: Ngó Sen vẫn nằm trong danh sách bộ gõ. Version 1.4.0 chủ yếu đổi lệnh cài một dòng. Lệnh cài được chạy trên máy ảo Ubuntu 26.04 (GNOME Wayland), CachyOS (GNOME 51), Linux Mint (Cinnamon X11) và MX Linux 25 (Xfce X11) với bản build từ nhánh next: sau khi đăng nhập lại, Ctrl+Shift rồi Telex “tieengs vieetj” ra “tiếng việt” trong ô chữ GTK3, 3/3 lần trên mỗi máy. Lệnh gỡ được test trên Ubuntu 26.04 (IBus chạy lại) và MX Linux 25. Version 1.4.1 chỉ đổi lệnh cài, bộ gõ giữ nguyên như 1.4.0. Lệnh cài trên KDE được chạy trên máy ảo CachyOS (Plasma 6.7 Wayland) với tài khoản chưa cấu hình bộ gõ: sau khi đăng nhập lại, Ctrl+Shift rồi Telex “tieengs vieetj” ra “tiếng việt” 3/3 lần trong ô chữ Qt6 và 3/3 lần trong ô chữ GTK3; trước khi sửa, ô chữ Qt6 ra chữ thô. Với gói 1.4.0, Chrome 155, VS Code, Discord, Firefox và GNOME Text Editor (Flatpak) gõ đúng trên máy ảo Ubuntu 26.04 (GNOME Wayland); Chrome ép chạy qua Xwayland sai 5/30 lần. Version 1.4.2 là version sửa lỗi, test với bản build từ nhánh release/1.4.2. Ô hỏi của Gemini trong Chromium trên máy ảo CachyOS (Plasma Wayland): “ddown” ở đầu ô trống ra “đơn” 3/3 câu (trước khi sửa ra “n”). Trên Sway (CachyOS), dòng “dduwowngf tieengs vieetj…” ra đúng “đường tiếng việt…” trong ô chữ GTK3 và Firefox. Trên máy ảo Ubuntu 26.04 (GNOME Wayland), “ddwowngf tieengs vieetj” ra “đường tiếng việt” 2/2 lần trong Ptyxis và 2/2 lần trong GNOME Console. Gói ARM 64-bit được bạn ansidev cài và chạy trên Ubuntu 26.04 (máy ảo VMware) từ version thử. Version 1.4.3 là version sửa lỗi, test bằng gói Ubuntu 24.04 build từ PR #111 trên máy ảo Linux Mint 22.1 (Cinnamon X11, fcitx5 5.1.7): sau khi thêm “kạ” vào từ điển tuỳ chỉnh, bật “Từ điển tuỳ chỉnh” thì “kaj” ra “kạ” 2/2 lần, bỏ chọn thì ra “kaj” 2/2 lần. Cùng các bước đó với 1.4.2 thì cả hai lần đều ra “kạ”. Version 1.5.0 không được phát hành. Gói 1.5.0 được gõ thử trên máy ảo Linux Mint 22.1 (Cinnamon X11, gói noble), Ubuntu 26.04 (GNOME Wayland, gói resolute) và MX Linux 25 (Xfce X11, gói trixie, lần đầu dùng lõi Rust): trên cả ba, “tieengs vieetj” ra “tiếng việt” trong ô chữ GTK3; trên MX, “nguwowif vieetj nam” ra “người việt nam”. Trên Ubuntu 26.04, chọn kiểu gõ Custom thì cửa sổ cài đặt hiện dòng nhắc, và “Kiểm tra máy tôi…” báo không có lỗi cài đặt. Gói 1.5.1 được gõ thử lại trên Mint và Ubuntu 26.04: bật “Tự viết hoa đầu câu”, gõ “ban. tooi”, Enter, “xin” ra “Xin” ở dòng mới (gói 1.5.0 ra “xin”); gõ thường vẫn ra “tiếng việt”. Version 1.5.2 là version sửa lỗi cửa sổ cài đặt, test trên máy ảo Ubuntu 26.04 (GNOME Wayland, gói resolute): ở trang Phím › Phím tắt, nút phím của cả năm chế độ hiện đủ khi cửa sổ nhỏ, khi phóng to, và khi thu nhỏ lại sau đó (1.5.1 mất nút khi phóng to); gõ “tieengs vieetj” vẫn ra “tiếng việt”.' +
  ' Version 1.5.3 (PR #151, sau các sửa cuối) được test bằng cách gửi phím vào máy ảo, dùng Gõ Sen, Telex. Mỗi lượt gõ hai lần cùng một dòng: “duyeet”, dấu cách, 5 Backspace, “yeejt” ra “duyệt”; “toan”, dấu cách, 2 Backspace, “nf” ra “toàn”; “ban”, dấu cách, 1 Backspace, “f” ra “bàn”; rồi “tieengs vieetj xin chaof cacs banj, hoom nay trowif ddepj quas” ra “tiếng việt xin chào các bạn, hôm nay trời đẹp quá”. Trên Linux Mint 22.1 (Cinnamon X11, gói noble), ô chữ GTK3, ô chữ GTK3 ép dùng XIM và xed đều đúng; xterm (XIM) đúng 5/10 lượt, các lượt còn lại lỗi vài từ khi phím dồn tới. Gói 1.5.2 trên cùng máy lỗi 2/5 lượt, nên lỗi này đã có trước 1.5.3. Trên Ubuntu 26.04 (GNOME Wayland, gói resolute), ô chữ GTK3, gnome-text-editor và xterm đều đúng; Wine 11.20 Notepad đúng cả ba trường hợp Backspace, nhưng 2/4 dòng có một hoặc hai từ lỗi (“chaà”, “tiêễn”), so với 4/4 dòng lỗi ở 1.5.2 trên cùng máy. Các lỗi còn lại đến từ Wine.' +
  ' Gói build từ nhánh patch sau #143 và từ PR #149 (cùng code với 1.5.3, chỉ khác số version) được gõ thử trên máy ảo Ubuntu 26.04 (GNOME Wayland, gói resolute), Linux Mint 22.1 (Cinnamon X11, gói noble) và CachyOS (KDE Plasma Wayland, gói Arch), dùng Gõ Sen, Telex. Gõ “duyeet”, dấu cách, xoá còn “du” rồi “yeejt” ra “duyệt”; “toan”, xoá một chữ rồi “nf” ra “toàn”; “ban”, dấu cách, xoá một chữ rồi “f” ra “bàn”. Đã test trong gnome-text-editor, xed, ô chữ GTK3 và GTK4, Ptyxis, gnome-terminal, Konsole, kitty, VS Code, Chrome và Firefox; giữ phím xoá rồi gõ tiếp vẫn đúng. VNI cũng được gõ thử với lỗi xoá qua dấu cách. LibreOffice và Firefox bản snap chưa được sửa lỗi xoá qua dấu cách, nhưng gõ không bị lỗi thêm.' +
  ' Ngày 20/10/2026, bản build từ nhánh patch (cùng code chương trình với 1.5.4-1), chép đè lên gói đã cài trên máy ảo, được test bằng Gõ Sen, Telex. Gõ “tieengs vieetj xin chaof cacs banj hoom nay trowif ddepj quas ddungs rooif” ra “tiếng việt xin chào các bạn hôm nay trời đẹp quá đúng rồi” trên hai trang test: ô Draft.js thường và ô vẽ lại sau mỗi phím.' +
  ' Ubuntu 26.04 (GNOME Wayland, gói resolute): Chrome đúng 6/6 lượt, không mất commit; Firefox đúng 4/4 lượt; ô chữ GTK3 đúng 2/2 lượt. Với macro “e” → “em”, “ko” → “không”, gõ “e ko a” ra “em không a” trong ô chữ GTK3 và Chrome. Ô bình luận TikTok thật trong Chrome trên Ubuntu đã được test ở #176, đúng 23/23 từ; không được test lại trên gói cuối.' +
  ' Linux Mint 22.1 (Cinnamon X11, gói noble): Chromium đúng 4/4 lượt. CachyOS (KDE Plasma Wayland, gói Arch): Chromium đúng 6/6 lượt trên hai trang Draft.js và một ô textarea thường.' +
  ' Gói 1.5.5 từ PR phát hành #208 được gõ thử trên máy ảo ngày 20–21/10/2026, dùng Gõ Sen, Telex, trừ lượt VNI Windows ghi riêng bên dưới.' +
  ' Ubuntu 26.04 (GNOME Wayland, gói “resolute”), Firefox cài từ Flatpak, thanh địa chỉ khi Firefox autofill: “gox” → “gõ”, “daaus” → “dấu”, “ee” → “ê”, “es” → “é”, “dduowcj” → “được”, mỗi trường hợp đúng 3/3 lượt. Với 1.5.4-3 trên cùng máy ảo: “ee” → “eê” 3/3 lượt, “gox” vẫn là “gox” 3/3 lượt, “daaus” → “daáu” 3/3 lượt.' +
  ' Ubuntu 26.04 và Linux Mint 22.1 (Cinnamon X11, gói “noble”), ô chữ GTK3, macro “VN” → “Việt Nam” và “q” → `“quá”`: gõ “Vn VN q”, Space, Backspace, “s” ra `Việt Nam VIỆT NAM “quá”s` (1.5.4-3 ra `Vn VN “quá”s`). Câu 13 từ “tieengs vieetj xin chaof cacs banj hoom nay trowif ddepj quas ddungs rooif” ra “tiếng việt xin chào các bạn hôm nay trời đẹp quá đúng rồi” trên cả hai máy ảo.' +
  ' Ubuntu 26.04, ô chữ GTK3: click vào trong văn bản ngay sau khi gõ vẫn được nhận là click, đúng 2/2 lượt và thêm một lượt trên gói cuối.' +
  ' Linux Mint 22.1, xterm: mở lại từ cuối vẫn được, “vieetj”, Space, Backspace, “s” → “viết”; với VNI Windows, “ban”, Space, Backspace, “f” → “baøn”.' +
  ' CachyOS, Fedora, Debian, openSUSE và Kali chưa được gõ thử với 1.5.5.' +
  ' Gói 1.5.6 từ PR phát hành #268 được gõ thử trên máy ảo ngày 23/10/2026, dùng Gõ Sen, Telex.' +
  ' Linux Mint 22.1 (Cinnamon X11, gói “noble”), Chromium, Google Sheets: gõ thẳng vào ô rồi Enter, mỗi trường hợp đúng 3/3 lượt: “dduowcj” → “được”; câu “tieengs vieetj laf ngoon nguwx cuar nguwowif vieetj nam” gõ nhanh (30 ms giữa các phím) → “tiếng việt là ngôn ngữ của người việt nam”; “Haf Nooij ddeens 2026 thangs 10” → “Hà Nội đến 2026 tháng 10”; “toan”, Backspace, “s” → “toán”; “duyeet”, 5 Backspace, “yeejt” → “duyệt”. Câu dài trên cũng đúng 3/3 lượt khi gõ nhanh sau khi bấm F2 mở ô.' +
  ' Ubuntu 26.04 (GNOME Wayland, gói “resolute”), app GLFW chạy qua Xwayland (hộp chữ dựng bằng LWJGL 3.4.1, GLFW 3.5.0, giống Minecraft Java): “tieengs”, Backspace, “ vieetj” → “tiến việt”; câu “tieengs vieetj laf ngoon nguwx cuar nguwowif vieetj nam” → “tiếng việt là ngôn ngữ của người việt nam”, đúng 3/3 lượt.' +
  ' Ubuntu 26.04, Chrome: gõ “tieen” rồi Enter trong ô chat đúng 3/3 lượt; gõ rồi Tab sang ô khác đúng 3/3 lượt. GNOME Text Editor: câu 13 từ “tieengs vieetj xin chaof cacs banj hoom nay trowif ddepj quas ddungs rooif” → “tiếng việt xin chào các bạn hôm nay trời đẹp quá đúng rồi”, đúng 3/3 lượt.' +
  ' Cửa sổ cài đặt (#212, #249, #250, #252, #253) và lệnh cài trên KDE (#251) không được test lại trên gói 1.5.6; CachyOS, Fedora, Debian, openSUSE và Kali chưa được gõ thử với 1.5.6.' +
  ' Gói 1.5.7 từ PR phát hành #293 được gõ thử trên máy ảo ngày 24/10/2026, dùng Gõ Sen, Telex, trừ lượt Preedit ghi riêng bên dưới.' +
  ' Linux Mint 22.1 (Cinnamon X11, gói “noble”), Firefox, ô chữ thường, ô contenteditable, TinyMCE và Lexical: câu “tieengs vieetj laf ngoon nguwx cuar nguwowif vieetj nam” gõ 120 ms và 30 ms giữa các phím → “tiếng việt là ngôn ngữ của người việt nam”; “toan”, dấu cách, Backspace, “s” → “toán”. Đúng 11/12 lượt; lượt còn lại trang Lexical báo ô trống chứ không ra chữ sai, gõ lại 3/3 lượt đúng. Terminal xterm.js: “toan”, dấu cách, Backspace, “s” → “toán”, đúng 4/4 lượt. gemini.google.com không đăng nhập, chế độ Preedit: gõ “xin chaof” rồi Enter một lần là gửi, đúng 3/3 lượt.' +
  ' CachyOS (KDE Plasma Wayland, gói Arch): ô chữ thường trong Firefox và Chromium, câu trên gõ 120 ms và 30 ms, “toan”, dấu cách, Backspace, “s” → “toán”, đúng 12/12 lượt; trước đó lượt đầu ngay sau khi Firefox mới mở sai 2 ca do máy ảo khựng. Máy có cả PyQt5 và PyQt6; cửa sổ cài đặt mở được và vẫn chạy sau 10 giây.' +
  ' Ubuntu 26.04 (GNOME Wayland, gói “resolute”): cửa sổ cài đặt mở được; Firefox snap, ô chữ thường: câu trên đúng ở cả hai tốc độ. “toan”, dấu cách, Backspace, “s” ra “toans” (3/3 lượt, 1.5.6 trên cùng máy cũng vậy): Firefox bản snap vẫn chưa được sửa lỗi xoá qua dấu cách.' +
  ' Lưu cài đặt khi fcitx5 khởi động lại lúc cửa sổ đang mở (#279) và dung lượng cài trên Ubuntu sạch (#280) không được test lại trên gói 1.5.7; phụ thuộc của gói .deb đã được đọc lại, chỉ còn “python3-pyqt6”. Fedora, Debian, openSUSE và Kali chưa được gõ thử với 1.5.7.' +
  ' Gói 1.5.8 từ PR phát hành #306 được test trên máy ảo ngày 26/10/2026 trên Ubuntu 26.04 (GNOME Wayland, gói “resolute”) và CachyOS (KDE Plasma Wayland, gói Arch). Trên mỗi máy, cửa sổ cài đặt mở được và vẫn chạy sau 10 giây. Phần lưu của cửa sổ cài đặt được gọi thẳng với fcitx5 đang chạy, mỗi máy một lượt: đổi một ô cài đặt chính và lưu một gõ tắt, rồi đọc lại; cả hai đều lưu được. Với gói 1.5.7-1 đã phát hành trên cùng hai máy, cả hai lần lưu đều bị fcitx5 từ chối và cài đặt không đổi. Chưa click lưu bằng chuột trong cửa sổ; Fedora, Debian, Mint, openSUSE và Kali chưa được test với 1.5.8.' +
  ' Gói 1.6.0 từ PR phát hành #314 được test trên máy ảo ngày 26/10/2026 trên Ubuntu 26.04 (GNOME Wayland, gói “resolute”) và Linux Mint 22 (Cinnamon X11, gói “noble”), dùng Gõ Sen, Telex. Nâng cấp: mỗi máy cài 1.5.8-1, lưu một cài đặt và một gõ tắt, rồi chạy install.sh với gói mới; fcitx5 tự nạp lại, cài đặt, gõ tắt và phím Ctrl+Space còn nguyên, Cứu chữ đã bật. Sau đó, trong một ô chữ GTK3 trên cả hai máy: gõ câu “dduwowngf tieengs Vieetj Nam cos dduwowjc khoong Haf Nooij” ra đúng chữ có dấu; gõ “tieengs vieetj” ở tiếng Anh rồi bật tiếng Việt, Cứu chữ đổi thành “tiếng việt”, bấm Esc trả lại chữ cũ; gõ “tieengs Nam” rồi bật tiếng Việt thì chỉ hiện gợi ý, bấm Tab giữ nguyên chữ đã gõ. Trên Ubuntu, bốn ca đó cũng đúng trong Chrome, và gõ câu trong terminal GNOME Console đúng; trên Mint, gõ câu trong Chrome đúng. Cài mới (gói build ngay trước bản sửa nâng cấp #315, bản sửa không đụng đường cài mới): mở ở tiếng Anh, Ctrl+Shift chuyển sang tiếng Việt, Cứu chữ bật sẵn. Fedora, Arch, Debian, openSUSE, Kali và KDE chưa được test với 1.6.0.' +
  ' Gói 1.6.1 từ PR phát hành #323 được test trên máy ảo ngày 26/10/2026, dùng Gõ Sen, Telex. Ubuntu 26.04 (GNOME Wayland, desktop tiếng Anh, gói “resolute”): cập nhật từ 1.6.0-1 bằng install.sh, fcitx5 tự nạp lại; trong một ô chữ GTK3, câu “dduwowngf tieengs Vieetj Nam cos dduwowjc khoong Haf Nooij” ra đúng chữ có dấu, Cứu chữ đổi “tieengs vieetj” thành “tiếng việt”, Esc trả lại chữ cũ, Tab giữ nguyên “tieengs Nam”; dòng gợi ý của Cứu chữ hiện tiếng Việt. Linux Mint 22 (Cinnamon X11, gói “noble”): cài gói bằng apt, không qua install.sh, rồi chạy fcitx5 lần đầu với “LANG=vi_VN.UTF-8”: Ngó Sen có sẵn trong danh sách bộ gõ. Mint chọn tiếng Việt bằng “LANGUAGE” mà giữ “LANG=en_US.UTF-8” thì danh sách vẫn chỉ có bàn phím. Sau đó cài bằng install.sh rồi khởi động lại: bốn ca trên đúng trong ô chữ GTK3, câu thử đúng trong Chrome. Fedora, Arch, Debian, openSUSE, Kali và KDE chưa được test với 1.6.1.' +
  ' Gói 1.6.2 từ PR phát hành #335 được test trên máy ảo ngày 27/10/2026, dùng Gõ Sen, Telex. Ubuntu 26.04 (GNOME Wayland, gói “resolute”): cập nhật bằng install.sh từ bản 1.5.5 dựng từ nhánh next, fcitx5 tự nạp version mới; trong một ô chữ GTK3, câu “dduwowngf tieengs Vieetj Nam cos dduwowjc khoong Haf Nooij” ra đúng “đường tiếng Việt Nam có được không Hà Nội”. Trên cùng máy, “install.sh --ibus” hỏi lại rồi chuyển sang Ngó Sen cho GNOME 1.0.0; đăng nhập lại, chọn Ngó Sen trên thanh trên cùng, “vieetj nam” ra “việt nam” trong ô chữ GTK4; “install.sh --ibus --uninstall” gỡ bản IBus, bản fcitx5 vẫn còn. Linux Mint 22 (Cinnamon X11, gói “noble”): cập nhật bằng install.sh từ 1.5.7-1, câu thử đúng trong ô chữ GTK3 và Chromium. Cứu dấu sau khi bấm chuột (#327) không được test lại trên gói này. Fedora, Arch, Debian, openSUSE, Kali và KDE chưa được test với 1.6.2.' +
  ' Các gói “resolute” build từ PR #365 và PR #370 được test ngày 27/10/2026 trên máy ảo Ubuntu 26.04 (GNOME Wayland), dùng Gõ Sen, Telex. Với gói từ PR #365, gõ 18 từ trong editor và ô chat của Antigravity 2.6.0 đều ra đúng “lẫn có cá lỗi tiếng việt được không nhiều chữ đường phố tôi biết là một ngày mái”; version 1.6.2 còn để nguyên một số chữ trong editor như “vieetj”, “nhieeuf”, “dduowngf”. Lỗi mất chữ trong ô chat không xuất hiện trên máy ảo kể cả với version 1.6.2, nên phần sửa này chỉ được đối chiếu với log gõ của người báo lỗi. Với gói từ PR #370, trên cả GNOME Text Editor, Firefox và editor của Antigravity 2.6.0, trường hợp Backspace cho “muốn sứa”, trường hợp bấm chuột cho “abc nhánh xyz”, và Esc trả lại “abc nhsanh xyz”. Chưa test với version 1.6.3 trên Fedora, Arch, Debian, openSUSE, Kali, KDE, X11, Linux Mint và Chromium.' +
  ' Gói 1.6.4-1 do CI dựng từ PR phát hành #406 được test trên máy ảo ngày 28/10/2026, dùng Gõ Sen, Telex; cài bằng dpkg -i rồi khởi động lại fcitx5 qua DBus. Ubuntu 26.04 (GNOME Wayland, gói “resolute”): GNOME Text Editor nhận “dduwowngf tieengs vieetj nam cos dduwowjc khoong haf nooij” ra “đường tiếng việt nam có được không hà nội”. Antigravity 2.6.0: gõ 18 từ không nghỉ giữa các phím trong chat và editor đều ra “lẫn có cá lỗi tiếng việt được không nhiều chữ đường phố tôi biết là một ngày mái”, đọc từ log gõ, không phải màn hình. MX Linux 25 (Xfce X11, gói “trixie”), Chromium: gõ cùng câu chữ thường, thêm “nhanh”, chọn bằng Ctrl+Shift+Left rồi nhấn “s” (Cứu dấu), được câu trên kèm “nhánh” ở 2/3 lượt. Lượt đầu ngay sau khi mở Chromium ra “dường”: phím “d” đầu được nhấn trước khi ô chữ nối với fcitx5 nên Ngó Sen không nhận được; chưa so với 1.6.3. deepin 25.2 (DDE X11, máy mới cài): install.sh của PR #408 với gói “bookworm” 1.6.4-1 chạy xong không lỗi, kéo “whiptail” cùng im-config 1.1 và thêm Ngó Sen vào danh sách bộ gõ; trước bản sửa, install.sh dừng ở bước im-config 2/2 lần. Với 1.6.4, chưa test cập nhật qua install.sh, Fedora, Arch, Debian 12, openSUSE, Kali, KDE, Linux Mint, Firefox, phím tắt Super trong Preedit (#392) và cửa sổ cài đặt (#376, #383).' +
  ' Gói 1.7.0-1 do CI dựng từ PR phát hành #432 được test trên máy ảo ngày 29/10/2026, dùng Gõ Sen, Telex, cài bằng install.sh với thư mục gói trên máy. Linux Mint 22 (Cinnamon X11, gói “noble”): cập nhật từ 1.6.3-1, fcitx5 tự nạp version mới; thông báo “Ngó Sen có gì mới?” hiện câu của version 1.7, bấm “Xem” mở cửa sổ cài đặt bản GTK ở trang “Có gì mới & mẹo”. Trong một ô chữ GTK 3, 5/5 câu thử ra đúng, trong đó “vieejt nguwowif ddaay hoaf quas giuwax tieengs khoong” gõ không nghỉ giữa các phím ra “việt người đây hoà quá giữa tiếng không”, kèm chữ hoa, sửa bằng Backspace và chuyển Anh/Việt giữa câu. Ubuntu 26.04 (GNOME Wayland, gói “resolute”): máy đang dùng Ngó Sen cho GNOME 1.0.0 (IBus) cạnh gói fcitx5 1.6.3-1; install.sh hỏi lại, gỡ bản IBus rồi cài 1.7.0-1; đăng nhập lại thì fcitx5 chạy, thông báo của version 1.7 nằm trong danh sách thông báo, cửa sổ cài đặt mở bản GTK, và cùng 5 câu thử đúng 5/5 trong ô chữ GTK 3. Với 1.7.0, chưa test Fedora, Arch, Debian, openSUSE, Kali, KDE, deepin (WPS, #430), trình duyệt và cài mới.' +
  ' Gói 1.7.1-1 do CI dựng từ PR phát hành #448 được test trên máy ảo ngày 30/10/2026, dùng Gõ Sen, Telex, cài bằng install.sh với thư mục gói trên máy, cập nhật từ 1.7.0-1. Câu thử: gõ “vieetj nam tieesng”, hai Backspace, “ng”, dấu cách, 0,15 giây giữa các phím, phải ra “việt nam tiếng”; mỗi app 4 lượt, chữ đọc từ app, đường xoá đọc từ log gõ. Ubuntu 26.04 (GNOME Wayland, gói “resolute”): Firefox snap, GNOME Text Editor và Chromium snap đều đúng 4/4; log cho thấy Gõ Sen xoá qua surrounding text ở cả ba app, riêng Firefox quay về Backspace mỗi khi Firefox báo lại chữ cũ (trường hợp #446 sửa) và không lần nào bị đánh dấu là không tin được. Máy này đang dùng IBus nên trước khi cài không có fcitx5 chạy; fcitx5 được bật bằng tay sau khi cài. Linux Mint 22 (Cinnamon X11, gói “noble”): install.sh tự nạp lại fcitx5; xed và Chromium đều đúng 4/4, hai app này nói chuyện với fcitx5 qua D-Bus và vẫn xoá bằng Backspace như trước. Với 1.7.1, chưa test Fedora, Arch, Debian, openSUSE, Kali, KDE, LibreOffice (#438, #441), cảnh báo forward-keys của GNOME 50 (#440), cảnh báo IBus (#442), chế độ chọn ở menu “,” trên fcitx5 cũ (#444) và cài mới.' +
  ' Gói 1.7.2-1 do CI dựng từ PR phát hành #454 được test trên máy ảo ngày 30/10/2026, dùng Gõ Sen, Telex, cài bằng install.sh với thư mục gói trên máy. Câu thử: gõ “vieetj nam tieesng”, hai Backspace, “ng”, dấu cách, 0,15 giây giữa các phím, phải ra “việt nam tiếng”; mỗi app 4 lượt, chữ đọc từ app, đường xoá đọc từ log gõ. Mỗi app có thêm một lượt đối chứng khi tắt tiếng Việt, đều ra chữ thô như dự kiến. Ubuntu 26.04 (GNOME Wayland, gói “resolute”), cập nhật từ 1.7.1-1: Firefox snap và GNOME Text Editor đều đúng 4/4; log cho thấy Gõ Sen xoá qua surrounding text ở cả hai app. Máy này đang dùng IBus nên fcitx5 được bật bằng tay sau khi cài. Linux Mint 22 (Cinnamon X11, gói “noble”), cập nhật từ 1.7.0-1: install.sh tự nạp lại fcitx5; xed và Chromium đều đúng 4/4. VS Code snap trên Ubuntu 26.04 chưa test được vì công cụ test không đưa được phím từ VS Code tới fcitx5, nên #453 chỉ được kiểm tra bằng test tự động. #452 chỉ thay đổi bản IBus và không được test trên gói này. Với version 1.7.2, chưa test Fedora, Arch, Debian, openSUSE, Kali, KDE và cài mới.' +
  ' Gói “noble” do CI dựng từ PR #458 được test trên máy ảo ngày 30/10/2026; gói phát hành 1.7.3-1 có cùng mã nguồn, chỉ khác số version. Máy test dùng Linux Mint 22 (Cinnamon X11, fcitx5 5.1.7), Gõ Sen, Telex, cài bằng install.sh từ thư mục gói trên máy, cập nhật từ 1.7.0-1. xed, Chromium, Firefox và LibreOffice Writer được mở với “GTK_IM_MODULE=ibus” để đi tới fcitx5 qua cổng IBus của fcitx5. Câu thử như 1.7.2: gõ “vieetj nam tieesng”, hai Backspace, “ng”, dấu cách, 0,15 giây giữa các phím, phải ra “việt nam tiếng”; mỗi app 4 lượt, đều đúng 4/4. Mỗi app có thêm một lượt đối chứng khi tắt tiếng Việt, đều ra chữ thô như dự kiến. fcitx5 5.1.7 nhận tên app rỗng qua cổng IBus của fcitx5 ở cả bốn app, nên trên máy này version mới không thay đổi hành vi của fcitx5; xed và Writer vẫn xoá qua surrounding text, Chromium và Firefox vẫn dùng Backspace như trước. Bản IBus (Ngó Sen cho GNOME) chưa được test với version này; bản đó dùng thay đổi trong gói phát hành riêng. Với version 1.7.3, chưa test Ubuntu, Fedora, Arch, Debian, openSUSE, Kali, KDE và cài mới.' +
  ' Các gói CI của PR #465 và #467 được test trên máy ảo Ubuntu 26.04 (GNOME 50.1, fcitx5 5.1.19). Với #465, có extension, Chrome, trang chat: trước khi sửa, giữ Enter 10/30 ms gửi 30/30 lượt ở mỗi mức, giữ 80/120/200 ms gửi 0/30; sau khi sửa, giữ 10/120/300 ms đều gửi 30/30. Trên KDE Plasma Wayland (CachyOS, Chromium) và Linux Mint X11 Cinnamon (Chromium), bản 1.7.3 và bản sửa đều gửi 30/30, không dính lỗi. Với #467, tắt extension, gõ câu 14 chữ trong kitty bằng Gõ Sen: bản 1.7.3 sai 12/14 chữ, bản sửa sai 0/14. Gói 1.7.4-1 gồm cả ba bản sửa; gói CI đem test của #465 chưa có #466 và #467, gói CI của #467 chưa có #466. Với 1.7.4, chưa test Fedora, Arch, Debian, openSUSE, Kali, cài mới, app Electron và GNOME 50.0/50.2/50.3.' +
  ' Các gói phát hành 1.7.5-1 được test ngày 01/11/2026, dùng Gõ Sen, Telex, cài bằng install.sh tải gói từ release đã phát hành. Câu thử: gõ “vieetj nam tieesng”, hai Backspace, “ng”, dấu cách, 0,15 giây giữa các phím, phải ra “việt nam tiếng”; mỗi app 4 lượt. Ubuntu 26.04 (GNOME Wayland, gói “resolute”), cập nhật từ 1.7.0-1: GNOME Text Editor, Firefox snap và Chromium snap đều đúng 4/4; trong Chromium snap, gõ “nhes”, Enter, “a” với 30 ms giữa các phím ra “nhé”, xuống dòng, “a”, đúng 4/4 lượt. Linux Mint 22 (Cinnamon X11, gói “noble”), cập nhật từ 1.7.0-1: xed và Chromium đều đúng 4/4. CachyOS (KDE Plasma Wayland, gói Arch), cập nhật từ 1.6.2-1: GNOME Text Editor, Kate, Chromium và Firefox đều đúng 4/4. Với 1.7.5-1, chưa test Fedora, Debian, openSUSE, Kali, cài mới, bản IBus, GNOME 46, Sway và Google Docs.' +
  ' Gói 1.7.6-1 do CI dựng từ PR phát hành #533 được test trên máy ảo ngày 02/11/2026, dùng Gõ Sen, Telex, cài trực tiếp gói .deb hoặc gói Arch. Mỗi app 4 lượt, gõ “hoom nay trowif ddepj, tooi muoons ddi chowi vowis banj bef vieetj nam tieesng”, hai Backspace, “ng”, dấu cách, khoảng 0,15 giây giữa các phím; chữ đọc lại từ app đều ra “hôm nay trời đẹp, tôi muốn đi chơi với bạn bè việt nam tiếng”. Ubuntu 26.04 (GNOME Wayland, gói “resolute”): Firefox, Chrome, GNOME Text Editor đều đúng 4/4. CachyOS (KDE Wayland, gói Arch): Kate, Chromium đều đúng 4/4. Linux Mint 22 (Cinnamon X11, gói “noble”): xed và Firefox đều đúng 4/4. Không test lại Google Docs, Google Slides, WPS Office, cửa sổ cài đặt và lệnh cài trên gói này; các sửa đó được đo trên build của từng PR. #535 vào nhánh patch sau khi các gói này được dựng, nên chỉ qua test của PR đó.' +
  ' Gói 1.8.0-1 do CI dựng từ PR phát hành #588 được test trên máy ảo ngày 06–07/11/2026, dùng Gõ Sen, Telex, cài trực tiếp gói .deb. Mỗi app 4 lượt, fcitx5 khởi động lại trước mỗi lượt, cùng câu thử như 1.7.6. Ubuntu 26.04 (GNOME 50 Wayland, gói “resolute”), cập nhật từ một bản dựng thử của 1.7.6: GNOME Text Editor, Firefox, Chromium đều đúng 4/4 khi bật extension và 4/4 khi tắt extension. Linux Mint 22.1 (Cinnamon X11, gói “noble”), cập nhật từ 1.7.6-1: xed, Firefox, Chromium đều đúng 4/4. Trên cả hai máy, khởi động lại fcitx5 với AnnouncedVersion đặt về 1.7 thì thông báo “Ngó Sen có gì mới?” của version 1.8 hiện một lần. Không test lại trên gói này: KDE, Sway, Hyprland, Fedora, Arch, Debian, openSUSE, Kali, cài mới, lệnh cài và trang Kiểm tra máy; các sửa đó được đo trên build của từng PR.' +
  ' Gói 1.8.1-1 (“bookworm”) do CI dựng từ PR phát hành #593 được test trên máy ảo Debian 12 ngày 07/11/2026, cập nhật từ 1.7.6-1 bằng apt, dùng Gõ Sen, Telex. Chromium 156 và Firefox ESR 153, mỗi app ở GNOME 43 Wayland và ở X11: câu “hoom nay trowif ddepj, tooi muoons ddi chowi vowis banj bef vieetj nam tieesng”, hai Backspace, “ng”, dấu cách, 0,15 giây giữa các phím, ra “hôm nay trời đẹp, tôi muốn đi chơi với bạn bè việt nam tiếng” 4/4 lượt; gõ “loox” rồi Left hoặc Home 5 ms sau phím dấu, rồi “b”, ra “lbỗ” và “blỗ” 2/2 lượt mỗi phím. Tổng 32/32. Trước đó, trên cùng máy với bản dựng từ mã nguồn, mũi tên và Home bấm 5 ms sau phím dấu trong Chromium ở Wayland đúng 8/8 (1.8.0: 0/8); Ctrl+A trong Chromium ở Wayland vẫn ra chữ “a” ở cả hai bản (0/4). Không test lại trên gói này: Ubuntu, Mint, KDE, Sway, Hyprland, Fedora, Arch, openSUSE, Kali, cài mới, lệnh cài và trang Kiểm tra máy.' +
  ' Hai bản sửa của 1.8.2-1 được kiểm bằng test của lõi, chưa được gõ thử trong app thật.' +
  ' Gói 1.8.3-1 do CI dựng từ PR phát hành #635 được gõ thử trên máy ảo ngày 08/11/2026: Linux Mint 22.1 (Cinnamon X11, gói “noble”, cập nhật từ 1.8.0-1 bằng cách cài file .deb) và CachyOS (KDE Plasma Wayland, gói Arch), dùng Gõ Sen, Telex, thiết lập mặc định. Firefox và Chromium, mỗi app thử trên trang textarea và contenteditable div, mỗi trường hợp 4 lượt, fcitx5 khởi động lại trước mỗi dòng test, 0,12 giây giữa các phím. Trên mỗi máy ảo, “tieengs vieetj laf ngoon nguwx cuar nguwowif vieetj nam ” ra “tiếng việt là ngôn ngữ của người việt nam” 16/16 lượt; “sose2026 tooi2 ” ra “sose2026 tôi2” 16/16 lượt (#614); “dduoxwcj parts ” ra “được parts” 16/16 lượt (#622). Tổng 96/96. Không test lại trên gói này: Ubuntu, GNOME, Sway, Hyprland, Fedora, Debian, openSUSE, Kali, VNI, cài mới, lệnh cài và trang Kiểm tra máy.' +
  ' Gói 1.9.0-1 do CI dựng từ PR phát hành #639 được gõ thử trên máy ảo ngày 09/11/2026, dùng Gõ Sen, Telex. Firefox và Chromium, mỗi app thử trên trang textarea và contenteditable div, fcitx5 khởi động lại trước mỗi dòng test, 0,12 giây giữa các phím. Linux Mint 22.1 (Cinnamon X11, gói “noble”, cập nhật từ 1.8.0-1) và CachyOS (KDE Plasma Wayland, gói Arch, cập nhật từ 1.7.6-1), mỗi máy 4 lượt: “tieengs vieetj laf ngoon nguwx cuar nguwowif vieetj nam ” ra “tiếng việt là ngôn ngữ của người việt nam”, “sose2026 tooi2 ” ra “sose2026 tôi2”, “dduoxwcj parts ” ra “được parts”, đúng 48/48 trên mỗi máy. Ubuntu 26.04 (GNOME 50.1 Wayland, fcitx5 5.1.19, gói “resolute” cài bằng apt, không có biến môi trường của install.sh, cập nhật từ 1.7.6-1), câu trên, 2 lượt tắt extension rồi 2 lượt bật: Ngó Sen nhận đúng tên app 16/16 (tắt extension thì lấy từ portal, bật thì lấy từ extension); chữ đúng 15/16. Lượt sai là Firefox tắt extension ngay sau khi cài, ra “ngư” thay vì “người”; đo lại cùng chỗ thì 1.8.3-1 đúng 8/8, 1.9.0-1 đúng 8/8. Trên cả ba máy, Ngó Sen ghi đã gửi thông báo version 1.9 một lần (đọc từ log và cài đặt, không xem trên màn hình). Không test lại trên gói này: Fedora, Debian, openSUSE, Kali, Sway, Hyprland, terminal, VNI, cài mới, lệnh cài và trang Kiểm tra máy.' +
  ' Các bản sửa được gõ thử bằng build của PR hoặc nhánh patch, so với 1.9.0-1, dùng Gõ Sen, Telex: Backspace sau chữ số (#646), ngày 09/11/2026, trên Ubuntu 26.04 (GNOME 50 Wayland) với GTK4, Firefox, Chrome và MX Linux 25.3 (Xfce X11) với GTK4, Firefox 157, Chromium 156, mỗi app 2 lượt, đều đúng, 1.9.0-1 sai ở đúng các bước đã đoán trước; ô tìm kiếm màn tổng quan (#644), ngày 09/11/2026, trên Ubuntu 24.04 (GNOME 46, fcitx5 5.1.7, tắt extension), đóng Text Editor rồi gõ “tieengs”, 3/3 lượt ô tìm kiếm giữ đúng chế độ riêng (1.9.0-1: 3/3 lượt mang chế độ của Files); Cứu dấu trong cửa sổ ẩn danh (#647), trên Arch Linux (KDE Plasma Wayland, Chromium 154), 3/3 lượt ra “nhánh” (1.9.0-1: 0/3); Backspace vào phím đang hiện nguyên (#651), trên Fedora 44 (KDE Plasma Wayland, fcitx5 5.1.23), 3 lượt mỗi app: kitty 9/9, Konsole 9/9, thanh địa chỉ Firefox 158 1/1; chọn bản trong lệnh cài (#653), trên Ubuntu 26.04 (GNOME 50), từ 1.7.6 có sẵn ibus-ngosen 1.1.0, “--ibus” rồi đăng xuất, đăng nhập lại: còn nguồn Ngó Sen, gõ ra “việt nam”, “--fcitx5”: bản IBus được gỡ, gõ ra “việt nam”, kiểm lệnh cài tự động trong container Ubuntu 24.04, Ubuntu 26.04, Fedora 44; extension không bật fcitx5 trên bản IBus (#656), trên Ubuntu 26.04 (GNOME 50.1, fcitx5 5.1.19) có bản IBus 1.2.1 và fcitx5, đăng nhập lại không còn bật fcitx5, giữ nguồn nhập, gõ ra “việt nam” (bản cũ: “vieetj nam”); chỉ kiểm bằng test tự động, chưa gõ thử trong app thật: trả phím khi gõ tới chữ số (#643), khôi phục sao lưu bản IBus (#648), cài thay bản IBus (#649), cửa sổ cài đặt (#652), menu chế độ (#659), Preedit “tôi2” (#661), chữ đầu Messenger (#663).' +
  ' Gói 1.9.1-1 do CI dựng từ PR phát hành #664 được gõ thử trên máy ảo ngày 10/11/2026, dùng Gõ Sen, Telex. Firefox và Chromium, mỗi app thử trên trang textarea và contenteditable div, fcitx5 khởi động lại trước mỗi dòng test, 0,12 giây giữa các phím. Bốn câu: “tieengs vieetj laf ngoon nguwx cuar nguwowif vieetj nam ” ra “tiếng việt là ngôn ngữ của người việt nam”, “sose2026 tooi2 ” ra “sose2026 tôi2”, “dduoxwcj parts ” ra “được parts”, “thuwcx”, Backspace, “j ” ra “thực”. Linux Mint 22.1 (Cinnamon X11, gói deb “noble”, cập nhật từ 1.8.0-1), 3 lượt cả bốn câu, đúng 48/48. CachyOS (KDE Plasma Wayland, gói Arch, cập nhật từ 1.7.6-1), 3 lượt cả bốn câu, đúng 47/48; dòng sai ở Firefox textarea, câu đầu ra “viêt nam”: Firefox báo chữ chậm nên Ngó Sen xoá bằng Backspace, và chữ “ệt” tới Firefox trước Backspace; lỗi này đã có từ trước, các bản sửa của 1.9.1 không đụng tới, cùng chỗ ở lượt sau thì đúng. Ubuntu 26.04 (GNOME 50.1 Wayland, fcitx5 5.1.19, gói deb “resolute” cài bằng apt), câu đầu và câu “thuwcx”, 2 lượt tắt extension rồi 2 lượt bật: chữ trong ô đúng 32/32 (một dòng bộ đo đọc thiếu chữ cuối, ảnh chụp và chữ Firefox báo đều đúng); Ngó Sen nhận đúng tên app 16/16 khi tắt extension (từ portal) và 16/16 khi bật (từ extension). Câu “thuwcx” đúng trên cả ba máy: 12/12, 12/12, 16/16. Không test lại trên gói này: Fedora, Debian, openSUSE, Kali, Sway, Hyprland, terminal, VNI, cài mới, lệnh cài, Messenger.' +
  ' Các bản sửa của 1.9.2 được kiểm bằng build của từng PR: cửa sổ cài đặt trên Xfce (#670), trên máy ảo MX Linux 25.3 (Xfce X11, có cả PyQt6 lẫn libadwaita), gói “trixie” của PR mở cửa sổ bản GTK; test tự động trước khi sửa đỏ 2 bài; icon khay GNOME 51 (#672), đo bằng ảnh chụp thanh trên cùng trên máy ảo CachyOS và Fedora 45 (GNOME 51): chọn giao diện sáng thì thanh sáng và icon V màu đen; GNOME 43 (Debian 12) thanh luôn tối, GNOME 44–50 chưa đo nên giữ cách cũ; deepin (#673), trên máy ảo deepin 25, đổi theme toàn cục rồi chụp dock: “nirvana.light” dock sáng, “nirvana.dark” dock tối, lệnh đọc theme chạy đúng trên máy ảo; chính Ngó Sen chưa chạy thử trên deepin vì glibc của deepin cũ hơn máy dựng, theme tự động vẫn dùng icon trắng; swaybar (#674), trên máy ảo CachyOS Sway 1.12, swaybar vẽ icon Ngó Sen, waybar vẫn hiện icon như trước, Hyprland không đổi; tệp giấy phép (#680) chỉ đổi chữ, hai link bản lưu được mở thử, đúng trang. Gói 1.9.2-1 do CI dựng từ PR phát hành #682 được gõ thử trên máy ảo ngày 11/11/2026, dùng Gõ Sen, Telex. Firefox và Chromium, mỗi app thử trên trang textarea và contenteditable div, fcitx5 khởi động lại trước mỗi dòng test, 0,12 giây giữa các phím. Bốn câu: “tieengs vieetj laf ngoon nguwx cuar nguwowif vieetj nam ” ra “tiếng việt là ngôn ngữ của người việt nam”, “sose2026 tooi2 ” ra “sose2026 tôi2”, “dduoxwcj parts ” ra “được parts”, “thuwcx”, Backspace, “j ” ra “thực”. CachyOS (KDE Plasma Wayland, gói Arch, cập nhật từ 1.7.6-1), 2 lượt cả bốn câu, đúng 32/32. Từ 1.9.1 không đổi phần gõ chữ nên chỉ test một máy. Không test lại trên gói này: Linux Mint, Ubuntu, GNOME, Fedora, Debian, openSUSE, Kali, Sway, Hyprland, Xfce, deepin, terminal, VNI, cài mới, lệnh cài. Gói 1.9.3-1 do CI dựng từ PR phát hành #699 (trước khi gộp #695 và #700, hai PR chỉ đổi phụ thuộc gói và lệnh cài) được gõ thử trên máy ảo ngày 11/11/2026, dùng Gõ Sen, Telex, 0,15 giây giữa các phím. Ubuntu 24.04 (GNOME 46 Wayland, gói deb “noble” cài bằng apt, cập nhật từ 1.5.5), Firefox và Chrome, trang textarea, 2 lượt mỗi câu: “tieengs vieetj laf ngoon nguwx cuar nguwowif vieetj nam ” ra “tiếng việt là ngôn ngữ của người việt nam”, “sose2026 tooi2 ” ra “sose2026 tôi2”, “dduoxwcj parts ” ra “được parts”, “thuwcx”, Backspace, “j ” ra “thực”, “moot tienr ” giữ nguyên (#693). Chrome đúng 10/10; Firefox đúng 9/10, lượt sai là lần gõ đầu tiên ngay sau khi mở Firefox, “sose2026” ra “soése026”; gõ lại câu đó 10 lượt thì đúng 10/10. Enter sau chữ gạch chân của bản IBus (#692) được gõ thử bằng build của ibus-ngosen#133 trên Ubuntu 26.04 (GNOME 50.1): đúng 6/6, bản trước sai 6/6. Không test lại trên gói này: Ubuntu 26.04, KDE, Lark, Fedora, Debian, openSUSE, Arch, Sway, Hyprland, niri, terminal, VNI, cài mới, lệnh cài. Gói 1.10.0-1 do CI dựng từ PR phát hành #715 được gõ thử trên máy ảo ngày 12/11/2026, dùng Gõ Sen, Telex. Bảy câu: “tieengs vieetj laf ngoon nguwx cuar nguwowif vieetj nam ” ra “tiếng việt là ngôn ngữ của người việt nam”, “sose2026 tooi2 ” ra “sose2026 tôi2”, “dduoxwcj parts ” ra “được parts”, “/cost cd /usr/share ” giữ nguyên, “tienf nguyenx luanj ” ra “tiền nguyễn luận”, “ddakroong mnoong ” ra “đakrông mnông”, “dduowjcd”, Backspace ra “được”. Ubuntu 24.04 (GNOME 46 Wayland, gói deb “noble” cài bằng apt đè lên bản có sẵn), Firefox và Chrome, trang textarea, 2 lượt mỗi câu, 0,15 giây giữa các phím: đúng 27/28; lượt sai là lượt đầu câu “ddakroong mnoong” trong Firefox ra “mnong”, gõ lại câu đó 18 lượt thì đúng 18/18. Linux Mint 22.1 (Cinnamon X11, gói deb “noble”), Firefox và Chromium, trang textarea và contenteditable div, fcitx5 khởi động lại trước mỗi dòng test, 0,12 giây giữa các phím, 2 lượt: đúng 55/56. Lượt sai ở Firefox div, câu “tienf nguyenx luanj” ra “tiền nguyễn lu”; gõ lại 10 lượt thì sai thêm 1 (“luạnậ”). Ở cả hai lượt sai, Firefox không báo lại chữ sau khi Ngó Sen thay “ạn” bằng “ận”. Đây là lỗi đã biết của version này: chỉ gặp ở chữ gõ quên mũ, trong ô soạn thảo kiểu trang web của Firefox trên X11; textarea và Chromium đúng. Ba lần dựng gói trước đó tìm ra bốn chỗ từ bắt đầu bằng “/” vẫn bị bỏ dấu, đã sửa trong #716, #718, #719 và #721. Vim mode chỉ được kiểm bằng test tự động. Không test lại trên gói này: Ubuntu 26.04, KDE, Lark, Fedora, Debian, openSUSE, Arch, Sway, Hyprland, niri, terminal, VNI, cài mới, lệnh cài.' +
  ' Gói 1.10.1-1 do CI dựng từ PR phát hành #733 được gõ thử trên máy ảo ngày 12/11/2026, dùng Gõ Sen, Telex. Bảy câu: “tieengs vieetj laf ngoon nguwx cuar nguwowif vieetj nam ” ra “tiếng việt là ngôn ngữ của người việt nam”, “sose2026 tooi2 ” ra “sose2026 tôi2”, “dduoxwcj parts ” ra “được parts”, “/cost cd /usr/share ” giữ nguyên, “tienf nguyenx luanj ” ra “tiền nguyễn luận”, “ddakroong mnoong ” ra “đakrông mnông”, “dduowjcd”, Backspace ra “được”. Ubuntu 24.04 (GNOME 46 Wayland, gói deb “noble” cài bằng apt, cập nhật từ 1.5.5), Firefox và Chrome, trang textarea, 2 lượt mỗi câu, 0,15 giây giữa các phím: đúng 28/28. Linux Mint 22.1 (Cinnamon X11, gói deb “noble”, cập nhật từ 1.8.0), Firefox và Chromium, trang textarea và contenteditable div, fcitx5 khởi động lại trước mỗi dòng test, 0,12 giây giữa các phím, 2 lượt: đúng 56/56; lỗi Firefox div ở câu “tienf nguyenx luanj” của 1.10.0 không gặp lại trong lượt này. Cửa sổ cài đặt Qt (#731) không có trong lượt này vì GNOME và Cinnamon mở cửa sổ GTK; được kiểm từ mã nguồn trên Fedora 44 (PyQt6 6.11), mở rồi đóng 10 lần: trước khi sửa crash 10/10, sau khi sửa 0/10, và bằng test tự động trên CI Fedora 44. Các bản sửa #720, #722, #728, #730 được đo trên build của từng PR, không đo lại trên gói này. Không test lại trên gói này: Ubuntu 26.04, KDE, Lark, Fedora (gói), Debian, openSUSE, Arch, Sway, Hyprland, niri, terminal, VNI, cài mới, lệnh cài. Gói 1.11.0-1 do CI dựng từ PR phát hành #765 được gõ thử trên máy ảo ngày 14/11/2026, dùng Gõ Sen, Telex, 0,15 giây giữa các phím, 2 lượt mỗi câu. Bảy câu: “tieengs vieetj laf ngoon nguwx cuar nguwowif vieetj nam ” ra “tiếng việt là ngôn ngữ của người việt nam”, “sose2026 tooi2 ” ra “sose2026 tôi2”, “/cost cd /usr/share ” giữ nguyên, “tienf nguyenx luanj ” ra “tiền nguyễn luận”, “xin dduowjcd coongty nhuwg ” ra “xin được công ty nhưng”, “nhuwg ” rồi Backspace ra “nhưg”, “cuxg khoog ” ra “cũng không”. Ubuntu 24.04 (GNOME 46 Wayland, gói deb “noble” cài bằng apt đè lên 1.10.1), Firefox và Chrome, trang textarea: đúng 27/28. Linux Mint 22.1 (Cinnamon X11, gói deb “noble” đè lên 1.10.1), Firefox và Chromium, trang textarea, không khởi động lại fcitx5 giữa các câu: đúng 27/28. Ba câu của tính năng mới đúng 12/12 trên mỗi máy. Hai lượt sai là lỗi đã có từ 1.10.1, gõ lại cùng cách trên 1.10.1 cũng sai: trong Firefox trên GNOME, “sose2026” gõ ngay sau khi mở Firefox có khi ra “sóse2026” hoặc “soése026” (1.11.0 sai 4/10 lượt, 1.10.1 sai 3/10); trong Chromium trên X11, “/cost” gõ sau khi Ctrl+A rồi Backspace xoá hết ô ra “/cót” (1.11.0 sai 9/10, 1.10.1 sai 9/10). Chuyển mã và mục Tiếng Việt ở menu khay chỉ được kiểm bằng test tự động và lúc làm tính năng. Không test lại trên gói này: Ubuntu 26.04, KDE, Fedora, Debian, openSUSE, Arch, Sway, Hyprland, niri, terminal, VNI, cài mới, lệnh cài.' +
  ' Gói 1.11.1-1 do CI dựng từ PR phát hành #779 đã được cài đè lên 1.10.1-1 bằng gói deb noble và gõ thử ngày 15/11/2026 với Gõ Sen, Telex, thiết lập mặc định, cách nhau 0,15 giây giữa các phím. Tám câu trong trang textarea, mỗi câu 2 lượt trên mỗi trình duyệt: Ubuntu 24.04 (GNOME 46 Wayland), Firefox 159 snap và Chrome 156 đúng 32/32; Linux Mint 22.1 (Cinnamon X11), Firefox 157 và Chromium 154 đúng 32/32. Trên Ubuntu 24.04, mỗi lượt mở Firefox mới rồi gõ “sose2026 tooi2 ”, đúng 20/20; cùng cách thử, gói 1.11.0-1 sai 4/10, bản trước của 1.11.1 chỉ có #778 sai 4/10. Trên Linux Mint 22.1, Chromium gõ “/cost cd /usr/share ” trong cùng một window, mỗi lượt sau Ctrl+A rồi Backspace, đúng 10/10. Chưa thử lần này: VNI, KDE, Fedora, Debian, openSUSE, Arch, Sway, Hyprland, niri, cài mới và lệnh cài.' +
  ' Gói 1.12.0-1 do CI dựng từ PR phát hành #810 đã được cài đè lên 1.10.1-1 bằng gói deb noble và gõ thử ngày 16/11/2026 với Gõ Sen, Telex, thiết lập mặc định, cách nhau 0,15 giây giữa các phím. Bảy câu trong trang textarea, mỗi câu 2 lượt trên mỗi trình duyệt: Ubuntu 24.04 (GNOME 46 Wayland), Chrome 156 đúng 14/14 và Firefox 159 snap đúng 13/14; Linux Mint 22.1 (Cinnamon X11), Chromium 154 đúng 14/14 và Firefox 157 đúng 13/14. Lượt sai trên Mint là lượt đầu ngay sau khi mở Firefox, “nguwx” ra “nữ”; gõ lại câu đó 6 lượt, mỗi lượt mở Firefox mới, đúng 6/6, còn lượt sai không có log gõ. Lượt sai trên Ubuntu là gõ “nhưg”, Space rồi Backspace, phải trả lại “nhưg” nhưng còn “nhưng”; gõ lại 10 lượt sai 7/10, và gói 1.11.2-1 cùng cách thử cũng sai 7/10, nên lỗi này có từ trước. Gợi ý emoji thử trên Mint, vì máy Ubuntu 24.04 không có extension Input Method Panel nên không hiện gợi ý: “cuwowif” rồi Tab Tab ra “cười 😂”, “hahaha” rồi Tab Tab ra “😂”, đúng 8/8 trên Firefox và Chromium. Trên Ubuntu thông báo của version 1.12 hiện trong khay; trên Mint cửa sổ cài đặt mở thẳng trang Kiểm tra máy lần đầu mở sau khi cập nhật. Chưa thử lần này: VNI, KDE, Fedora, Debian, openSUSE, Arch, Sway, Hyprland, niri, cài mới và lệnh cài, gợi ý emoji với extension Input Method Panel trên GNOME, và các thao tác trên trang Emoji.' +
  ' Gói 1.12.1-1 do CI dựng từ PR phát hành #822 đã được cài đè lên 1.10.1-1 bằng gói deb noble và gõ thử ngày 17/11/2026 trên Ubuntu 24.04 (GNOME 46 Wayland, fcitx5 5.1.7) với Gõ Sen, Telex, thiết lập mặc định, cách nhau 0,15 giây giữa các phím. Bảy câu trong trang textarea, mỗi câu 2 lượt: Chrome 156 đúng 14/14, Firefox 159 snap đúng 13/14. Lượt sai là lượt đầu ngay sau khi mở Firefox: mất chữ đầu “tiếng ”, trang không ghi nhận gì cho 8 phím đầu và lượt này không có log gõ; gõ lại câu đó 6 lượt, mỗi lượt mở Firefox mới, đúng 6/6. Câu “nhưg”, Space rồi Backspace nay trả lại “nhưg” 4/4 (1.12.0-1 sai 7/10). Trong Firefox, mã Yahoo “:))”, “=))”, “:x”, “:)” rồi Tab Tab ra đúng emoji 8/8, và “cuwowif” Tab Tab ra “cười 😂” 2/2. Chưa thử lần này: VNI, X11, Linux Mint, KDE, Fedora, Debian, openSUSE, Arch, tiling desktops, cài mới và lệnh cài, menu chọn chế độ gõ (#814, #817), fcitx5 5.1.23 (#816, #818), và khôi phục tệp sao lưu (#805) ngoài unit test.' +
  ' Gói 1.12.2-1 do CI dựng từ PR phát hành #865 đã được cài đè lên 1.12.1-1 bằng gói rpm Fedora 45 x86_64 và gõ thử ngày 18/11/2026 trên Fedora 45 (GNOME 51.1 Wayland, fcitx5 5.1.23) với Gõ Sen, Telex, thiết lập mặc định, cách nhau 0,15 giây giữa các phím, khởi động lại fcitx5 trước mỗi lượt. Trong Local Terminal của VaultID 0.2.36 (terminal dùng xterm.js, app không được GNOME Shell báo tên), “ddaay laf tieengs vieetj” ra “đây là tiếng việt” đúng 3/3 lượt (#864). Trong GNOME Text Editor, “tooi ddiw hojc tieengs vieetj raast nhanh” ra “tôi đi học tiếng việt rất nhanh” đúng 3/3 lượt. Chưa thử lần này: VNI, X11, KDE, Ubuntu, Linux Mint, Debian, openSUSE, Arch, tiling desktops, cài mới và lệnh cài, xterm.js trong Firefox và Epiphany (#846, #853), Brave (#842), menu chọn chế độ gõ (#836, #840, #850), gõ lại dấu thanh (#835) ngoài unit test, và Backspace trong Firefox trên GNOME (#831).' +
  ' Gói 1.13.0-1 do CI dựng từ PR phát hành #896 đã được gõ thử ngày 20/11/2026 với Gõ Sen, Telex, cách nhau 0,15 giây giữa các phím, trang textarea, 2 lượt mỗi câu. Sáu câu: “tieengs vieetj laf ngoon nguwx cuar nguwowif vieetj nam ” ra “tiếng việt là ngôn ngữ của người việt nam”, “sose2026 tooi2 ” ra “sose2026 tôi2”, “/cost cd /usr/share ” giữ nguyên, “xin dduowjcd coongty nhuwg ” ra “xin được công ty nhưng”, “cuxg khoog ” ra “cũng không”, và gõ kéo dài “afaaa ” ra “àààà”. Linux Mint 22.1 (Cinnamon X11, fcitx5 5.1.7, gói deb “noble” cài đè lên bản dựng thử 1.12.2), Chromium 154 và Firefox 157: đúng 24/24. Fedora 45 (KDE Plasma 6.8.3 Wayland, fcitx5 5.1.23, gói rpm cài đè lên 1.12.2-1), Brave 1.99.57 và Firefox 158: đúng 24/24. Trên Mint, gợi ý emoji cuối câu trong Firefox: “cuwowif quas.” hiện bảng “1.😂 2.🤣 …”, bấm 1 ra “cười quá. 😂”. Trên Fedora, thông báo của version 1.13 hiện bằng tiếng Việt sau khi cài. Chưa thử lần này: VNI, GNOME, Ubuntu, Debian, openSUSE, Arch và gói AUR, Sway, Hyprland, niri, terminal (kể cả xterm.js, #878, #880), cài mới và lệnh cài, phím chuyển cho mọi app (#825), teencode, lệnh “ngosen-toggle”, Xuất/Nhập trên trang Emoji, và gợi ý emoji trên GNOME không có extension Input Method Panel.' +
  ' Gói 1.13.1-1 do CI dựng từ PR phát hành #909 đã được gõ thử ngày 20/11/2026 với Gõ Sen, Telex, cách nhau 0,15 giây giữa các phím, trang textarea, 2 lượt mỗi câu, cùng sáu câu như 1.13.0. Linux Mint 22.1 (Cinnamon X11, fcitx5 5.1.7, gói deb “noble” cài đè lên 1.13.0-1), Chromium 154 và Firefox 157: đúng 24/24. Fedora 45 (KDE Plasma 6.8.3 Wayland, fcitx5 5.1.23, gói rpm cài đè lên 1.13.0-1), Brave 1.99.57 và Firefox 158: đúng 24/24. Backspace trong chữ kéo dài và teencode, trên Mint trong Chromium, năm câu “chaiiif”, “chaiiif” rồi “i”, “aaaf”, và với teencode “fair”, “nhuwgx”, mỗi câu bấm Backspace một lần rồi Space: Gõ Sen đúng 10/10, Preedit đúng 10/10; cùng cách thử, 1.13.0-1 đúng 10/10 ở Gõ Sen nhưng 0/10 ở Preedit. Chưa thử lần này: WPS trên KDE (#897), Nhập từ gợi ý emoji (#899) ngoài test tự động, VNI, GNOME, Ubuntu, Debian, openSUSE, Arch, tiling desktops, cài mới và lệnh cài.' +
  ' Gói 1.13.2-1 do CI dựng từ PR phát hành #935 đã được gõ thử ngày 21–22/11/2026 với Gõ Sen, Telex, cách nhau 0,15 giây giữa các phím. Trang textarea, 2 lượt mỗi câu, cùng sáu câu như 1.13.0: Linux Mint 22.1 (Cinnamon X11, fcitx5 5.1.7, gói deb “noble” cài đè lên 1.13.1-1), Chromium 154 và Firefox 157: đúng 24/24; Fedora 45 (GNOME 51.1 Wayland, fcitx5 5.1.23, gói rpm cài đè lên 1.13.1-1), Firefox 158 và Brave 1.99.57: đúng 24/24. Terminal xterm.js trong VS Code 1.147 và Tabby 1.0.238, gõ “ddaay laf tieengs vieetj ” vào dấu nhắc readline, 8 dòng mỗi app: 3 dòng liền, 3 lần gõ nửa câu rồi sang cửa sổ khác 2 giây và quay lại, rồi khởi động lại fcitx5 và gõ thêm một dòng liền, một lần quay lại. Mint: đúng 16/16. Fedora 45 GNOME: đúng 15/16, dòng sai là dòng đầu trong Tabby (“đaây”) lúc Ngó Sen đang nhận ra app, 1.13.1 cũng sai dòng này. Fedora 45 KDE Plasma 6.8.3 Wayland: đúng 16/16. Trên cả GNOME và KDE, Ngó Sen ghi VS Code và Tabby vào “ngosen-web-terminal-apps.conf”. Chưa thử: Arch, Debian, openSUSE, và terminal của Orca IDE, Antigravity.' +
  ' Gói 1.14.0-1 do CI dựng từ PR phát hành #944 đã được gõ thử ngày 22/11/2026 với Gõ Sen, Telex, cách nhau 0,15 giây giữa các phím. Trang textarea, 2 lượt mỗi câu, cùng sáu câu như 1.13.0: Linux Mint 22.1 (Cinnamon X11, fcitx5 5.1.7, gói deb “noble” cài đè lên 1.13.2-1), Chromium 154 và Firefox 157: đúng 24/24; CachyOS (KDE Plasma 6.7.5 Wayland, fcitx5 5.1.23, gói Arch cài đè lên 1.13.0-1), Chromium 154 và Firefox 157: đúng 24/24, Firefox tính lượt chạy lại vì lượt đầu gửi 8 phím đầu trước khi trang có focus. Đổi dấu ở Preedit: gõ “xin tieengf nuwax ”, bôi đen “tiềng”, gõ “s” rồi Space ra “xin tiếng  nữa”, đúng 3/3 trong GNOME Text Editor 51 và 3/3 trong Chromium trên KDE; Chromium trên X11 không báo surrounding text nên phím “s” vẫn thay cả từ, 0/3 như dự đoán. Bấm Ctrl+S ngay sau khi đổi dấu trong GNOME Text Editor: gói trước #947 nuốt Ctrl+S và để lại “xin s nữa” 2/2, gói có #947 lưu tệp “xin tiếng nữa”, 2/2. Khay “vi” / “en”, “V” / “E” và ảnh tự chọn đúng trên KDE và Cinnamon. Hàm thêm Ngó Sen vào profile của “install.sh” trên KDE với bàn phím “jp”: sau khi khởi động lại vẫn là “jp”, bản trên “main” đổi thành “us”. Gợi ý emoji trong Firefox trên Mint, gõ “t uống cà phê”: gói trước #945 hiện ☕ và 🦖, gói có #945 chỉ hiện ☕, 2/2. “ngosen-check” thoát mã 0 trên cả hai máy. Sáu câu, đổi dấu và “ngosen-check” chạy trên bản dựng trước #945; emoji và khay KDE trên bản dựng có #945, #946; Ctrl+S trên bản dựng có #947, #948; #949 chỉ được kiểm bằng test tự động. Chưa thử lần này: GNOME, Ubuntu, Debian, Fedora, openSUSE, VNI, đổi dấu trong app Qt, khay KDE nền tối.' +
  ' Gói 1.14.1-1 do CI dựng từ PR phát hành #981 đã được gõ thử ngày 24/11/2026 với Gõ Sen, Telex, cách nhau 0,15 giây giữa các phím. Trang textarea, 2 lượt mỗi câu, bảy câu: sáu câu như 1.14.0 (câu “afaaa ” nay mong “àaaa ”) và thêm “booots ” mong “boots ”. Đối chứng trên gói 1.14.0-1 ở Mint, Chromium: hai câu “afaaa ” và “booots ” sai 4/4 như dự đoán, năm câu còn lại đúng 10/10. Linux Mint 22.1 (Cinnamon X11, fcitx5 5.1.7, gói deb “noble” cài đè lên 1.14.0-1), Chromium 154 và Firefox 157: đúng 28/28; CachyOS (GNOME 51.0 Wayland, fcitx5 5.1.23, gói Arch cài đè lên 1.14.0-1), Chromium 154 và Firefox 157: đúng 28/28, Firefox tính lượt chạy lại vì lượt đầu dừng khi hộp thoại của Firefox chiếm focus. Các sửa lỗi cho voz.vn/Brave KDE, Firefox Flatpak, terminal với Unicode tổ hợp, emoji và nhật ký gõ không được gõ thử lại lần này. Chưa thử lần này: KDE, Ubuntu, Debian, Fedora, openSUSE, VNI.' +
  ' Gói 1.14.2-1 do CI dựng từ PR phát hành #1007 đã được gõ thử ngày 26/11/2026 với Gõ Sen, Telex. Trang textarea, 2 lượt mỗi câu, cùng bảy câu như 1.14.1, cách nhau 0,15 giây giữa các phím: Linux Mint 22.1 (Cinnamon X11, fcitx5 5.1.7, gói deb “noble” cài đè lên 1.14.1-1), Chromium 154 và Firefox 157: đúng 28/28; CachyOS (KDE Plasma 6.7.5 Wayland, fcitx5 5.1.23, gói Arch cài đè lên 1.14.0-1), Chromium 154 và Firefox 157: đúng 28/28. Ô trả lời của voz.vn trên Ubuntu 26.04 (GNOME 50 Wayland, fcitx5 5.1.19, gói deb “resolute”), Chromium 157: gõ “toan”, dấu cách, xoá rồi “s” ra “toán” 5/5; câu 1 cách nhau 0,15 giây đúng 3/3; câu 1 gõ nhanh nhất có thể (trung vị 61 ms giữa các phím, có lúc dồn phím sát nhau) đúng 2/5, ba lượt sai có phím đi thẳng vào ô mà không qua bộ gõ. Không có đối chứng 1.14.1 ở voz, nên chưa biết lượt gõ nhanh đó có kém hơn trước không. Chưa thử lần này: Antigravity, Sway, Hyprland, IBus, Debian, Fedora, openSUSE, VNI.' +
  ' Gói 1.14.3-1 do CI dựng từ PR phát hành #1026 đã được gõ thử ngày 26/11/2026 với Gõ Sen, Telex, trên Ubuntu 26.04 (GNOME 50.1 Wayland, fcitx5 5.1.19, gói deb “resolute” cài đè lên 1.14.2-1). Trang textarea trong Chromium 157 và Firefox 158, GNOME Text Editor và LibreOffice Writer: mỗi chỗ đúng 10/10 khi gõ chậm và 10/10 khi gõ nhanh. Ô trả lời của voz.vn trong Chromium 157, câu bảy chữ: cách nhau 0,12 giây giữa các phím đúng 5/5; cách nhau 0,04 giây đúng 7/10, bằng đối chứng 1.14.2-1 trên cùng máy (7/10), ba lượt sai có dấu cách lọt vào giữa chữ. WPS Office 12.1.2: Writer đúng, bảng tính gõ qua bốn lượt chuyển ô bằng Enter, Tab và bấm chuột sang ô khác đúng 10/10 ô. Bản IBus của bản sửa WPS được thử cùng ibus-ngosen 1.6.3. Chưa thử lần này: Antigravity, Sway, Hyprland, KDE, X11, Debian, Fedora, openSUSE, VNI, WPS Presentation.' +
  ' Gói Arch 1.14.4-1 do CI dựng từ PR phát hành #1041 đã được test ngày 27/11/2026 trên CachyOS (KDE Plasma 6.7.5 Wayland, fcitx5 5.1.23, WPS Office 12.1.2 từ gói deb, cài đè lên 1.14.3-1, thư mục nhà không có sẵn lối tắt WPS). Khởi động lại fcitx5 thì Ngó Sen ghi 5 lối tắt WPS mang “QT_IM_MODULE=fcitx”; với 1.14.3-1 thì không có lối tắt nào. Bảng tính mở qua lối tắt, Gõ Sen, Telex, 5 ô chuyển bằng Enter và Tab: đúng 5/5; mở WPS không có biến đó thì cả 5 ô ra phím thô. Chưa thử lần này: bản Flatpak của WPS, Plasma 5, Debian, Fedora, openSUSE, GNOME, X11.' +
  ' Gói 1.14.5-1 do CI dựng từ PR phát hành #1104 đã được gõ thử ngày 02/12/2026 với Gõ Sen, Telex, cách nhau 0,15 giây giữa các phím, trang textarea, 2 lượt mỗi câu, cùng bảy câu như 1.14.1. Linux Mint 22.1 (Cinnamon X11, fcitx5 5.1.7, gói deb “noble” cài đè lên 1.14.3-1), Chromium 154 và Firefox 157: đúng 28/28. Ubuntu 26.04 (GNOME 50.1 Wayland, fcitx5 5.1.19, gói deb “resolute” cài đè lên 1.14.4-1), Firefox 158 và Chromium 158 bản snap, phím vào từ bàn phím ảo: đúng 28/28; đối chứng 1.14.4-1 trên cùng máy cũng đúng 28/28, nên bộ câu này chỉ cho thấy bản mới không hỏng, chưa kiểm các sửa lỗi GNOME. Trên máy Ubuntu đó, đặt “Prefer Text Icon” cho Input Method Panel thì thanh trên cùng hiện “vi” (1.14.4-1 để ô trống). Chưa thử lần này: LibreOffice Writer, WPS Office, Messenger, Facebook, VS Code, GNOME 51, lệnh cài một dòng, KDE, Debian, Fedora, openSUSE, Arch, VNI, IBus.' +
  ' Gói 1.14.6-1 do CI dựng từ PR phát hành #1123 đã được thử ngày 03/12/2026. Arch (container “archlinux:latest”, fcitx5 5.1.25-1 có sẵn file “default/vi_VN”): gói 1.14.5-1 báo trùng file như lỗi #1120, gói 1.14.6-1 cài được và file vẫn thuộc fcitx5. Ubuntu 26.04 (GNOME 50.1 Wayland, fcitx5, gói deb “resolute” cài đè lên 1.14.5-1), Gõ Sen, Telex, một câu có Backspace giữa chữ, 10 lượt gõ chậm và 10 lượt gõ nhanh mỗi app: trang trong Firefox, thanh địa chỉ Firefox, trang trong Chrome, GNOME Text Editor, LibreOffice Writer, Ptyxis và Konsole đều đúng 20/20. Trình soạn thảo Froala trong Chrome khi gõ nhanh vẫn sai phần lớn số lượt, như ở 1.14.5-1 (25/30 so với 20/30); gõ chậm đúng 10/10. Chưa thử lần này: Lark, KDE, X11, Debian, Fedora, openSUSE, GNOME 46 và 51, lệnh cài một dòng.' +
  ' Gói 1.14.7-1 do CI dựng từ PR phát hành #1155 đã được thử ngày 04/12/2026 trên Fedora 45 (KDE Plasma Wayland). Với gói cũ 1.12.1, cập nhật fcitx5 lên 5.1.25 từ updates-testing dừng vì trùng file “default/vi_VN” như lỗi #1140; cài 1.14.7-1 đè lên rồi cập nhật lại thì xong, file chỉ còn thuộc gói fcitx5. Với bộ icon Papirus, menu ở khay hiện đúng icon Ngó Sen (Lotus bên cạnh vẫn là icon bàn phím của Papirus). Gõ “Vieejt Nam” bằng phím thật trong GNOME Text Editor ra “Việt Nam” (1 lượt). Chưa thử lần này: openSUSE, Debian, Ubuntu, Arch, GNOME, X11, các sửa lỗi của kiểu gõ Gạch chân (#1126, #1128) và Gõ Sen (#1132, #1134), thông báo với bộ icon Papirus.' +
  ' Gói 1.14.8-1 do CI dựng từ PR phát hành #1200 đã được thử ngày 07/12/2026 trên Ubuntu 26.04 (GNOME 50.1 Wayland, gói deb “resolute”, đăng nhập lại sau khi cài), Gõ Sen, Telex, phím cách nhau 0,15 giây. LibreOffice 26.2.6 Writer chạy giao diện X11 (VCL “gen”), câu 12 chữ “chungs banr theer ddeens chungs tieengs vieetj cos daaus thif chaamj quas”: đúng 3/3 lượt; giao diện GTK 3: đúng 1/1. Firefox 162 (snap), ô nhập chữ trên trang: extension bật thì Ngó Sen chọn Gõ Sen, tắt extension thì chọn Gạch chân, bật lại thì về Gõ Sen; GNOME Text Editor vẫn Gõ Sen trong cả ba bước; mỗi bước gõ “vieetj” ra “việt”. Chưa thử lần này: chọn riêng chế độ cho Firefox rồi bật/tắt extension, KDE, X11, Debian, Fedora, Arch, openSUSE, lệnh cài một dòng.' +
  ' Gói 1.15.0-1 do CI dựng từ PR phát hành #1216 đã được thử ngày 08/12/2026 trên Linux Mint 22.1 (Cinnamon X11, fcitx5 5.1.7, gói deb “noble”), cập nhật từ 1.14.5-1; sau khi cập nhật Đoán dấu tự bật. Gõ Sen, Telex, phím cách nhau 0,15 giây, mỗi câu 2 lượt trong Firefox 157 và Chromium 154. Lượt đầu tìm ra lỗi: trong Firefox, gõ cả câu không dấu thì không chữ nào được thêm dấu, đã sửa ở #1217. Với gói có bản sửa, Firefox đúng 38/38 lượt: “toi di hoc” ra “toi đi học”, “nam retne” ra “nam trên” và Backspace ngay sau dấu cách trả lại “nam retne”, “ko biet dc” ra “không biết được”, 12 câu gõ có dấu của các bản trước vẫn đúng. Chromium đúng 34/38: thêm dấu và 12 câu cũ đều đúng; Backspace sau dấu cách chỉ xoá dấu cách mà không trả lại chữ đã gõ, vì Chromium trên X11 không báo chữ trong ô cho bộ gõ; “ko” không bung thành “không” vì lượt Firefox trước đó đã trả lại “ko” hai lần liền, đúng như thiết kế. Chưa thử lần này: Wayland, GNOME, KDE, Debian, Fedora, Arch, openSUSE, VNI, Gợi ý chữ, Cứu dấu, lệnh cài một dòng.' +
  ' Gói 1.15.1-1 do CI dựng từ PR phát hành #1233 đã được thử ngày 08/12/2026 trên Linux Mint 22.1 (Cinnamon X11, fcitx5 5.1.7, gói deb “noble”), cập nhật từ 1.15.0-1. Gõ Sen, Telex, phím cách nhau 0,15 giây, 4 câu, mỗi câu 2 lượt trong mỗi app, xed 3.8.2 và Firefox 157 đúng 16/16 lượt. Gạch chân (Preedit) trong xed đúng 4/4 lượt. Gõ “Vieejt Nam cos nhieeuf canhr ddepj” ra "Việt Nam có nhiều cảnh đẹp", “cx ns dc” ra "cũng nói được", “chaoss” rồi Backspace rồi “h” ra "chaoh". Với “iss”, sau khi bấm Backspace, gõ “h” thêm đúng chữ “h” vào phần còn trong ô. Trên Ubuntu 26.04 (GNOME 50 Wayland, fcitx5 5.1.19, gói deb “resolute”), gõ lại 4 câu đó, mỗi câu 2 lượt trong GNOME Text Editor 50.1 và 2 lượt trong Firefox 162 (snap), đúng 16/16 lượt. Gõ “iss”, bấm Backspace rồi gõ “h” ra "ih". Với gói 1.15.0-1, câu đó ra "ish" và 3 câu còn lại đúng. Lần này chưa thử #1225 (cần máy s390x), #1229 (bản IBus với LibreOffice), KDE, Debian, Fedora, Arch, openSUSE, lệnh cài một dòng và VNI.' +
  ' Gói 1.15.2-1 do CI dựng từ PR phát hành #1271 (trước khi cập nhật hai icon tray #1274, #1275, chỉ đổi hình vẽ) đã được thử ngày 10/12/2026 trên Linux Mint 22.1 Cinnamon (X11, fcitx5 5.1.7, gói deb “noble”) với xed và Firefox 157, và trên Ubuntu 26.04 (GNOME 50 Wayland, fcitx5 5.1.19, gói deb “resolute”) với GNOME Text Editor và Firefox 162, Gõ Sen, Telex, phím thật cách nhau 0,15 giây, mỗi câu 2 lượt trong mỗi app: câu thường đúng 8/8, “ae@x” giữ nguyên như gõ 8/8 (1.15.1 ra "anh em@x"), “mess”, Backspace, “c” ra đúng chữ trên màn hình 8/8 (trên Mint ra "mesc", 1.15.1 ra "méc"). Backspace sau khi Đoán dấu đổi chữ có số dính sau (#1257) chưa thấy được trong app thật: xed không lấy lại chữ đã gõ, cả ở 1.15.1, Firefox trên Mint chỉ xoá, và máy Ubuntu đang tắt Đoán dấu.' +
  ' Gói 1.15.3-1 do CI dựng từ PR phát hành #1304 đã được thử ngày 11/12/2026 trên Linux Mint 22.1 Cinnamon (X11, fcitx5 5.1.7, gói deb “noble” cài đè lên 1.15.2-1) với xed 3.8.2 và Firefox 157, và trên Ubuntu 26.04 (GNOME 50 Wayland, fcitx5 5.1.19, gói deb “resolute”) với GNOME Text Editor 50.1 và Firefox 162, Gõ Sen, Telex, phím thật cách nhau 0,15 giây, mỗi câu 2 lượt trong mỗi app. Trên Mint, cập nhật tắt Đoán dấu và đúng 16/16 lượt: “Vieejt Nam cos nhieeuf canhr ddepj” ra "Việt Nam có nhiều cảnh đẹp", “van con” giữ nguyên "van con", “xem phmi” ra "xem phim", “scar” giữ nguyên "scar"; cùng máy, gói 1.15.2-1 ra "van còn" và "cả". Máy Ubuntu đã tắt Đoán dấu từ trước, nên cập nhật cũng tắt Sửa chữ gõ sai và “xem phmi” giữ nguyên như đã định; ba câu còn lại đúng 12/12 lượt. Gói deb “noble” và “resolute” không còn bắt cài Qt hay GTK, chỉ gợi ý. Chưa thử trên KDE, Debian, Fedora, Arch, openSUSE, với VNI, lệnh cài một dòng và việc đổi cửa sổ khi còn chữ gạch chân.' +
  ' Gói deb version 1.16.0-1 do CI build từ PR phát hành #1351 được test ngày 13/12/2026. Trên Linux Mint 22.1 Cinnamon (X11, fcitx5 5.1.7), cài đè gói “noble” lên version 1.15.3-1 rồi test trong xed 3.8.2 và Firefox 157. Trên Ubuntu 26.04 (GNOME 50 Wayland, fcitx5 5.1.19), dùng gói “resolute” và test trong GNOME Text Editor 50.1 và Firefox snap. Mỗi câu được gõ hai lần trong mỗi app ở chế độ Gõ Sen, kiểu Telex, bấm phím thật cách nhau 0,15 giây. Gõ “Vieejt Nam cos nhieeuf canhr ddepj” ra “Việt Nam có nhiều cảnh đẹp”, gõ “blackpink” với macro “blackpink” → “BLACKPINK” ra “BLACKPINK” và gõ “dduowcjd,” ra “được,”. Gõ “rhyws” vẫn ra “rhyws” vì thử nghiệm sửa chữ gõ trượt vẫn tắt sau khi cập nhật. Trên cùng máy Mint, version 1.15.3-1 cho ra “blackpink” và “đượcd,” ở hai lượt tương ứng. Mint đúng 16/16 lượt, Ubuntu đúng 15/16 lượt. Có một lượt trên Ubuntu mà Firefox báo con trỏ đã di chuyển giữa chữ, sau đó “dduowcjd,” ra “duocjd,”. Gõ lại câu đó thêm 8 lượt thì cả 8 đều ra “được,”. Ca này chưa được test lại với version 1.15.3-1 trên Ubuntu, nên chưa biết lỗi đã có từ version cũ hay chưa.' +
  ' Gói deb version 1.17.0-1 do CI build từ lần đẩy b5806536 của PR phát hành #1390 được test ngày 14/12/2026. Lần đẩy sau chỉ bỏ ô ví dụ của một thẻ trong trang Có gì mới. Test Gõ Sen với Telex, bấm phím thật cách nhau 0,15 giây, mỗi câu gõ 2 lượt. Thêm gõ tắt “>=” để ra “≥”. Trên Linux Mint 22.1 Cinnamon (X11, fcitx5 5.1.7), cài gói “noble” đè lên version 1.16.0-1 và test trong xed 3.8.2. Trên Ubuntu 26.04 (GNOME 50 Wayland, fcitx5 5.1.19), cài gói “resolute” đè lên version 1.16.0-1 và test trong GNOME Text Editor 50.1, bật Sửa chữ gõ sai. Gõ “Vieejt Nam cos nhieeuf canhr ddepj” để ra “Việt Nam có nhiều cảnh đẹp”, “truowc sddi” để ra “trước đi”, “lamfv ieecj” để ra “làm việc” và “a >= b” để ra “a ≥ b”. Trên Ubuntu, đúng 8/8 lượt. Trên Mint, mở app với “GTK_IM_MODULE=fcitx” như lệnh cài đặt sẵn thì đúng cả bốn câu (1 lượt mỗi câu). Khi cài gói bằng tay trên Mint và mở xed qua IBus (thiếu biến đó), gõ tắt “>=” vẫn đúng, còn “truowc sddi” và “lamfv ieecj” giữ nguyên như đã gõ. Sửa dấu cách chỉ chạy ở ô báo chữ kịp lúc, mà Ngó Sen coi ô đi qua IBus là báo chữ trễ. Cùng máy Mint, gói 1.16.0-1 cho ra “truowc sddi”, “làm v ieecj” và “a >= b”. Chưa test KDE, Debian, Fedora, Arch, openSUSE, VNI, Firefox, cửa sổ cài đặt và các mục sửa khác trong version này.' +
  ' Gói deb version 1.17.1-1 do CI build từ lần đẩy 03c2ba69 của PR phát hành #1432 được test ngày 16/12/2026. Test Gõ Sen với Telex, bấm phím thật cách nhau 0,15 giây, mỗi câu gõ 2 lượt. Trên Linux Mint 22.1 Cinnamon (X11, fcitx5 5.1.7), cài gói “noble” đè lên version 1.17.0-1 và test trong xed 3.8.2. Trên Ubuntu 26.04 (GNOME 50 Wayland, fcitx5 5.1.19), cài gói “resolute” đè lên version 1.17.0-1 và test trong GNOME Text Editor 50.1. Gõ “Vieejt Nam cos nhieeuf canhr ddepj” ra “Việt Nam có nhiều cảnh đẹp”. Bật Sửa chữ gõ sai, tắt Đoán dấu, gõ “bowvow” ra “bơ vơ”; version 1.17.0-1 trên Mint ra “bờ”. Tắt Đoán dấu, Sửa chữ gõ sai và Học từ chữ bạn gõ, gõ “huowang” ra “huơ ang”; version 1.17.0-1 trên Mint ra “hướng”. Sau khi cài, máy đã chọn Gợi ý cụm chữ “Tắt” giữ Gợi ý cụm chữ tắt, máy đã chọn “2 chữ” thì bật. Chưa test cửa sổ cài đặt GTK, KDE, Firefox, VNI và các distro khác.' +
  ' Gói deb version 1.18.0-1 do CI build từ lần đẩy 0ff871d5 của PR phát hành #1475 được test ngày 17/12/2026. Các lần đẩy sau chỉ thêm ghi chú phát hành và thẻ giới thiệu Ngó Sen cho Windows trong trang Có gì mới. Test Gõ Sen với Telex, bấm phím thật cách nhau 0,15 giây, mỗi câu gõ 2 lượt, Sửa chữ gõ sai bật và Đoán dấu tắt. Trên Linux Mint 22.1 Cinnamon (X11, fcitx5 5.1.7), cài gói “noble” đè lên version 1.17.1-1 và test trong xed 3.8.2. Trên Ubuntu 26.04 (GNOME 50 Wayland, fcitx5 5.1.19), cài gói “resolute” đè lên version 1.17.0-1 và test trong GNOME Text Editor. Gõ “Vieejt Nam cos nhieeuf canhr ddepj” ra “Việt Nam có nhiều cảnh đẹp”. Gõ “cooAn” ra “cô An”; version 1.17.1-1 trên Mint ra “cốn”. Gõ “hieeu rooif” ra “hiểu rồi”; version 1.17.1-1 trên Mint ra “hiệu rồi”. Bấm phím \\` rồi l để bật Ký hiệu LaTeX cho app, gõ “\\alpha” rồi Space ra “α”. Trên Mint, chọn bảng mã TCVN3 thì biểu tượng khay có chấm cam. Chưa test cửa sổ cài đặt, tự viết hoa, bản IBus, KDE, Firefox, LibreOffice, VNI và các distro khác.' +
  ' Gói deb version 1.18.1-1 do CI build từ lần đẩy 45c31bca của PR phát hành #1481 được test ngày 18/12/2026. Các lần đẩy sau chỉ thêm ghi chú test này. Trên Ubuntu 24.04 (GNOME 46, X11, fcitx5 5.1.7), cài gói “noble” đè lên version 1.18.0-1. Test Gõ Sen với Telex, bấm phím thật cách nhau 0,15 giây, mỗi câu gõ 2 lượt trong LibreOffice Writer 24.2.7, VS Code 1.151.0 và Firefox. Ký hiệu LaTeX được bật bằng phím \\` rồi l trên version 1.18.0-1 và vẫn bật sau khi cập nhật. Gõ “Vieejt Nam cos nhieeuf canhr ddepj” ra “Việt Nam có nhiều cảnh đẹp” trong cả 3 app. Gõ “ab \\alpha” rồi bấm Space ra “Ab α” trong Writer (Writer tự viết hoa), “ab α” trong VS Code và Firefox. Trên cùng máy, version 1.18.0-1 giữ nguyên “\\alpha” trong Writer và VS Code, còn Firefox đã ra “α”. Gõ “ab $\\leq$” rồi bấm Space ra “Ab ≤” trong Writer, “ab ≤” trong Firefox, còn VS Code giữ nguyên chuỗi đã gõ theo thiết kế. Cả 18 lượt gõ đều cho kết quả như mong đợi. Trong cửa sổ cài đặt GTK, khoảng trống thừa phía trên dòng Mẹo đã hết so với version 1.18.0-1 (đường viền mờ vốn không thấy trên máy này). Chưa test KDE, Wayland, VNI, bản IBus, Obsidian với gói này và các distro khác.' +
  ' Gói deb version 1.19.0-1 do CI build từ lần đẩy 899cbff2 của PR phát hành #1515 được test ngày 20/12/2026. Các lần đẩy sau chỉ thêm ghi chú test này. Trên Ubuntu 24.04 (GNOME 46, fcitx5 5.1.7), dùng phím thật cách nhau 0,12 giây, bật Sửa chữ gõ sai và tắt Đoán dấu. Trên X11, test Gõ Sen trong Firefox 159, Chrome 156, LibreOffice Writer 24.2.7 và GNOME Terminal. Bật cả ba mục Gõ ngắn, Telex đúng 16/16 câu, VNI đúng 44/44 câu. Gõ “cosnhaf” hoặc “co1nha2” ra “có nhà”, “zuo7c5” ra “được”, “zalo facebook” giữ nguyên. Tắt Gõ ngắn thì “ah zi” giữ nguyên. Trong Firefox, Chrome và Writer, gõ “vowj choodng” ra “vợ chồng”, “coongsuaats” ra “công suất”, “docx const passwd” giữ nguyên. Version 1.18.1-1 trên cùng máy ra “vợ chô”, “cống uất”, “đọc còn paswd”. Gõ “truowc sitka” ra “trước sitka” trong Firefox và Writer, còn Chrome giữ nguyên “truowc” vì không báo chữ trong ô cho Ngó Sen. Khi tắt tiếng Việt, gõ tắt “không” thành “X” bung đúng trong cả ba app; version 1.18.1-1 ra “kX” hoặc không bung. Trên Wayland, Firefox gõ đúng 15/15 câu ở kiểu Gạch chân, là kiểu Ngó Sen tự dùng cho Firefox khi extension của Ngó Sen trên GNOME chưa bật. Cửa sổ cài đặt GTK mở được trang “Có gì mới & mẹo”. Chưa test KDE, Gõ Sen trên Wayland, bản IBus, cửa sổ cài đặt Qt và các distro khác.' +
  ' Các gói version 1.20.0-1 do CI build từ lần đẩy 269a73d1 của PR phát hành #1561 được test ngày 22/12/2026 trên CachyOS (KDE Plasma 6.7, gói Arch) và Ubuntu 26.04 (GNOME 50, gói deb “resolute”), cả hai dùng Wayland. Trước khi nâng cấp từ version 1.19.0-1, đổi sang bỏ dấu kiểu cũ, chọn Shift làm phím chốt chữ, bật Đoán dấu trong terminal, thêm gõ tắt “ko” thành “không” và một thiết lập theo app. Các cài đặt này đều giữ nguyên trên cả hai máy. Sửa chữ gõ sai vẫn bật, Teencode, Vim mode và Ký hiệu LaTeX vẫn hiện trong menu \\`. Khi thêm Ngó Sen trong fcitx5-configtool ở tài khoản người dùng mới trên cả hai máy, Sửa chữ gõ sai, Bung chữ viết tắt khi chat, Tự viết hoa và ba mục hiển thị trên đều tắt sẵn. Khôi phục tệp sao lưu từ version 1.19.0-1 trên cả hai máy lấy lại được cài đặt, gõ tắt và thiết lập theo app. Phần gợi ý emoji và gợi ý chữ trong tệp được bỏ qua mà không có thông báo. Trên KDE, chọn Tắt cho KWrite trong menu \\` thì gõ “vieejt” vẫn ra “vieejt”. Bấm Ctrl+Shift mở được menu, bấm 1 bỏ chế độ Tắt rồi gõ “vieejt” ra “việt”. Trên CachyOS chuyển sang phiên Plasma X11, ở tài khoản người dùng mới bấm Ctrl+Shift rồi gõ “tieengs vieejt nguowif dduowcj khoong” trong KWrite ra “tiếng việt người được không”. Lần này chưa test bản IBus, trình duyệt và các app văn phòng, và chưa chạy install.sh trên hai máy này. Test cài đặt trên CI đã pass trên 15 hệ thống (#1557), các hệ thống còn lại chỉ mới build package.' +
  ' Version 1.20.1-1 được test ngày 22/12/2026 với các gói do CI build từ lần đẩy 20a3dc7d của PR phát hành #1566. Lần đẩy sau chỉ sửa phần chữ phát hành và thêm ghi chú test này. Test Gõ Sen với Telex, bấm phím thật cách nhau khoảng 0,09 giây, mỗi app gõ 6 dòng “huowngs hwngs tieengs vieetj cos daaus truwowngf” để ra “hướng hứng tiếng việt có dấu trường”. Trên Ubuntu 26.04 (GNOME 50 Wayland, fcitx5 5.1.19, gói deb “resolute” cài đè lên version 1.20.0-1), WordCraft 0.20.2 đúng 6/6 dòng khi tắt extension của Ngó Sen và 6/6 dòng khi bật, GNOME Text Editor 50.1 đúng 6/6 dòng. Trên CachyOS (KDE Plasma 6.7, fcitx5 5.1.23, gói Arch), KWrite đúng 6/6 dòng trong phiên Wayland và 6/6 dòng trong phiên X11 khi mở app với “QT_IM_MODULE=fcitx”. Nâng cấp từ version 1.20.0-1 trên CachyOS và từ version 1.19.0-1 trên Ubuntu giữ nguyên các cài đặt đã đổi. Khôi phục tệp sao lưu từ version 1.19.0-1 lấy lại được cài đặt, gõ tắt và thiết lập theo app, đồng thời báo phần gợi ý emoji đã bỏ. Trang Học, dòng trạng thái đầu trang Gõ chữ và khôi phục tệp từ Ngó Sen cho Windows chỉ mới qua test tự động, chưa mở thử trong cửa sổ cài đặt với gói này. Chưa test hai gói AUR, bản IBus, VNI, trình duyệt, các app văn phòng và “install.sh”.' +
  ' Version 1.20.2-1 được test ngày 23/12/2026 với các gói do CI build từ lần đẩy “cf379a69” của PR phát hành #1576. Lần đẩy sau chỉ thêm ghi chú test này. Test Gõ Sen với Telex, bấm phím thật cách nhau khoảng 0,1 giây, gõ dòng “huowngs hwngs tieengs vieetj cos daaus truwowngf” để ra “hướng hứng tiếng việt có dấu trường”. Trên Ubuntu 26.04 (GNOME 50 Wayland, fcitx5 5.1.19, gói deb “resolute”, tắt extension của Ngó Sen), Notepad trong Proton 11.0-3 đúng 10/10 dòng, Notepad trong Wine 12.0-rc2 đúng 10/10 dòng, GNOME Text Editor đúng 6/6 dòng. Bật Teencode cho GNOME Text Editor rồi gõ “gofr gofs vowers cerfs” ra “gỏ gó vowers cerfs”. Trên CachyOS (KDE Plasma, fcitx5 5.1.23, gói Arch), KWrite đúng 6/6 dòng trong phiên Wayland và 6/6 dòng trong phiên X11 khi mở app với “QT_IM_MODULE=fcitx”. Nâng cấp từ version 1.20.1-1 trên Ubuntu và từ version 1.20.0-1 trên CachyOS giữ nguyên các cài đặt. Thay đổi về gõ tắt có ký hiệu chưa test lại với gói này. Chưa test game chạy qua Proton, Wine trên KDE, bản IBus, VNI, trình duyệt, các app văn phòng và “install.sh”.' +
  ' Version 1.21.0-1 được test ngày 24/12/2026 với các gói do CI build từ lần đẩy “b370345d” của PR phát hành #1625. Lần đẩy sau chỉ thêm ghi chú test này và rút gọn một ví dụ ở trang Có gì mới. Test Gõ Sen với Telex, bấm phím thật cách nhau 70 mili giây, mỗi vòng 14 dòng có từ nhiều dấu, chữ nhầm hỏi/ngã, từ và tên tiếng Anh, Backspace rồi gõ tiếp. Trên Ubuntu 26.04 (GNOME 50 Wayland, fcitx5 5.1.19, gói deb “resolute”) test GNOME Text Editor, Firefox, LibreOffice Writer và Ptyxis. Trên CachyOS (KDE Plasma, fcitx5 5.1.23, gói Arch) test KWrite, Firefox, kitty và Konsole trong phiên Wayland, KWrite, Firefox và kitty trong phiên X11. kitty trên X11 gõ được tiếng Việt sau khi đăng nhập lại. Không app nào mất chữ hay rối chữ. Ba điểm còn lại: Firefox trên KDE Wayland có lúc không trả lại chữ đã gõ khi bấm Backspace sau khi sửa hỏi/ngã (6/18 lần khi gõ lặp “ddi choor”, dấu cách, Backspace) và một lần không sửa “Choor”; chữ nhầm hỏi/ngã ngay trước Enter chưa được sửa ở phần lớn app (“mowf sawnr” rồi Enter ra “mờ sẳn”); “this” ở đầu dòng ra “thí” vì “thí” cũng là từ tiếng Việt. Nâng cấp từ version 1.20.2-1 trên cả hai máy giữ nguyên cài đặt, gõ tắt và luật theo app. Chưa test với gói này: game chạy qua Wine hoặc Proton, voz.vn, Helium, Naver Whale, Yandex Browser, VNI, bản IBus và “install.sh”.' +
  ' Version 1.22.0-1 được test ngày 25/12/2026 với các gói do CI build từ lần đẩy “e1f8a66e” của PR phát hành #1664. Lần đẩy sau chỉ thêm ghi chú test này. Test Gõ Sen với Telex, bấm phím thật cách nhau 70 mili giây. Mỗi vòng có 21 dòng gồm từ nhiều dấu, chữ nhầm hỏi/ngã, từ và tên tiếng Anh, gõ tắt theo từng mức “Dùng khi” và xoá lùi rồi gõ tiếp. Trên Ubuntu 26.04 (GNOME 50 Wayland, fcitx5 5.1.19, gói deb “resolute”), test GNOME Text Editor, Firefox, LibreOffice Writer và Ptyxis. Trên CachyOS (KDE Plasma, fcitx5 5.1.23, gói Arch), test KWrite, Firefox, kitty và Konsole trên Wayland, cùng KWrite, Firefox và kitty trên X11. Các app trên đều cho kết quả đúng khi xoá lùi về chữ trước, đổi “ông” sang “ưng” và dùng các mức “Dùng khi”. Khi tắt tiếng Việt trong GNOME Text Editor và KWrite, từ đặt “Gõ tiếng Anh” bung, từ đặt “Gõ tiếng Việt” giữ nguyên. Từ gõ tắt có ký hiệu như “>=” vẫn không bung trong terminal. Nâng cấp từ version 1.21.0-1 giữ nguyên cài đặt, gõ tắt và luật theo app trên cả hai máy. Trên X11, Firefox đôi lúc mất dấu xuống dòng khi bấm Enter ngay sau chữ đang được sửa rồi gõ tiếp thật nhanh (2/9 lần, version 1.21.0-1 là 5/9). Phần lớn app chưa sửa chữ nhầm hỏi/ngã ngay trước Enter. Ở đầu dòng, “this” vẫn ra “thí” và “qq” vẫn ra “q”.' +
  ' Version 1.23.0-1 được test ngày 27/12/2026 bằng các gói do CI build từ PR phát hành #1699. Gói “4057aaa9” được dùng cho các lượt gõ, trừ kitty và Konsole trên Wayland. Hai app đó, phím chuyển mã, việc nâng cấp và mục “Ưu tiên từ tiếng Anh trùng phím” được test trên gói “b048d4b3”, trước khi sửa lỗi “NAT is enabled” ra “NAT í enabled”. Phần cho NixOS được thêm sau và không đổi cách gõ, nên các gói không được gõ lại. Test Gõ Sen với Telex, bấm phím thật cách nhau 70 mili giây, mỗi vòng từ 20 đến 28 dòng có từ nhiều dấu, từ tiếng Anh trùng phím, mẫu nhiều dòng, chữ tắt bắt đầu bằng # hoặc ; và thao tác xoá lùi rồi gõ tiếp. Trên Ubuntu 26.04 (GNOME 50 Wayland, fcitx5 5.1.19, gói deb “resolute”), test GNOME Text Editor, Firefox, LibreOffice Writer và Ptyxis. Trên CachyOS (KDE Plasma 6.7, fcitx5 5.1.23, gói Arch), test KWrite, Firefox, kitty và Konsole trên Wayland, cùng KWrite, Firefox và kitty trên X11. Từ tiếng Anh trùng phím, “didn\'t”, “off” và mẫu nhiều dòng ra đúng trong các bài test. Trong terminal, mẫu nhiều dòng và chữ tắt có ký hiệu như “;tk” giữ nguyên. Khi bật “Ưu tiên từ tiếng Anh trùng phím” trong KWrite, “is”, “of”, “if” giữ nguyên. Phím chuyển mã trong GNOME Text Editor chuyển đúng đoạn 8.400 ký tự sau Ctrl+A. Cả hai máy giữ cài đặt, gõ tắt và luật theo app khi nâng cấp từ 1.22.0-1. Ở version này, sau tên người cũng là một chữ tiếng Việt như “Lan” trong “Lan is here”, “is” ra “í”. Có thể bật “Ưu tiên từ tiếng Anh trùng phím” nếu hay gõ tiếng Anh. Ba lỗi còn lại có từ 1.22.0. “of” sau một từ tiếng Việt vẫn ra “of” và chỉ ra “ò” khi đứng đầu câu. Trong Writer, chữ đầu câu do Writer tự viết hoa có lúc không sửa được khi xoá dấu cách rồi gõ tiếp. Trong Firefox trên KDE Wayland, “chổ” đã lấy lại bằng Backspace đôi lúc vẫn bị sửa thành “chỗ”. Chưa test máy NixOS thật, các desktop khác, Chrome và đoạn trên 4.000 byte trong Chrome với gói này.' +
  ' Version 1.23.1-1 được test bằng cách gõ tự động trên máy ảo Ubuntu 24.04 (GNOME), dùng Telex ở chế độ Gõ Sen, với Chrome 156 và Firefox 159. Trên Wayland, mẫu nhiều dòng sau chữ có sẵn ra đúng trong Lexical (khung soạn Messenger dùng) trên cả hai trình duyệt, trong Tiptap trên Chrome và trong ô soạn thảo thường trên Firefox. “#dc” bung ở đầu ô trên cả hai trình duyệt và trong Google Docs trên Chrome. Chrome trên cả Wayland và X11 cho “keeep” ra “keep” và “queeem” ra “quê em”. Lỗi còn lại: Chrome trên X11 chỉ giữ dòng đầu của mẫu trong Lexical, còn trong Tiptap chữ gõ tiếp bị chèn vào giữa mẫu. Firefox trên X11 thỉnh thoảng chỉ giữ dòng đầu trong Lexical. Trong Lexical và Tiptap, Firefox chưa bung “#dc” khi xoá hết một từ rồi gõ; trong Tiptap, mẫu còn mất dòng trống ở giữa. Chưa test trực tiếp trên Messenger, KDE, các distro khác, máy ARM và lệnh cài trên NixOS.' +
  ' Version 1.23.6-1 được test bằng cách gõ tự động ở chế độ Gõ Sen trên Ubuntu 26.04 (GNOME 50.1, Wayland, bật extension). Trong Chrome, viết câu tiếng Việt ở ô tạo bài viết của Facebook: 42/44 lần bỏ dấu không nháy, hai lần còn lại là lần đầu của mỗi lượt gõ. GNOME Terminal, Konsole, kitty và Ptyxis gõ đúng Telex và VNI khi bật “Cả trong terminal, kèm sửa phím gõ nhầm”; tắt rồi bật lại tiếng Việt trong Neovim ở bốn terminal đó cũng đúng. Chưa gõ thử gói này trên X11, KDE, niri, GNOME 50.4 trở lên, các distro khác và máy ARM.' +
  ' Version 1.23.7-1 được test bằng cách gõ tự động ở chế độ Gõ Sen trên Ubuntu 26.04 (GNOME 50.1, Wayland, bật extension). Firefox, thanh địa chỉ Firefox, Chrome, GNOME Text Editor, LibreOffice Writer, Ptyxis và Konsole đều đúng 21 câu Telex ở nhịp thường và nhịp rất nhanh. Khi bật “Đoán dấu” và “Sửa lỗi gõ”, sửa chữ rồi bấm Backspace để lấy lại chữ đã gõ đúng 47/48 câu trong Kate và thanh địa chỉ của Firefox, Chrome; câu còn lại giữ nguyên chữ đã gõ. Lỗi còn lại: trong ô soạn thảo Froala trên Chrome, gõ khoảng 45 phím mỗi giây sai 22/30 câu, bằng với 1.23.6; nhịp thường đúng 10/10. Chưa gõ thử gói này trên Facebook, kitty, X11, KDE, niri, GNOME 50.4 trở lên, các distro khác và máy ARM.';
// Mirrors the "Máy ARM 64-bit" row of packaging/release-notes.md, which spans several distros and cores.
export const ARM_NOTE = {
  packages:
    'Máy ARM 64-bit (aarch64) có gói .deb arm64 cho Debian, Ubuntu, Kali và gói .aarch64.rpm cho Fedora 43, 44, 45; lệnh cài một dòng tự chọn gói theo máy.',
  tested: 'đã cài và chạy được gói ARM trên Ubuntu 26.04 (máy ảo VMware); các gói ARM khác chỉ build.',
};

// The user who tested the ARM package; linked wherever the ARM test is mentioned.
export const ARM_TESTER = { name: 'ansidev', url: 'https://github.com/ansidev' };

export type Level = 'daily' | 'vm' | 'built';

export const LEVELS: Record<Level, { label: string; meaning: string }> = {
  daily: {
    label: 'Môi trường dùng chính',
    meaning: 'Máy người giữ dự án dùng để gõ hằng ngày.',
  },
  vm: {
    label: 'Đã test',
    meaning: 'Đã gõ thử trong một số app, thường trên máy ảo.',
  },
  built: {
    label: 'Chỉ build',
    meaning: 'Gói build được và qua test lúc build. Chưa ai gõ thử trên distro đó.',
  },
};

export type Core = 'Rust' | 'Go';

export interface Distribution {
  name: string;
  level: Level;
  // What the level rests on; shown next to the stamp so the claim carries its origin.
  basis: string;
  file: string;
  core: Core;
}

// Mirrors packaging/release-notes.md in ngosen/ngosen; the asterisk in a file name stands for the version.
export const DISTRIBUTIONS: Distribution[] = [
  {
    name: 'Ubuntu 26.04',
    level: 'daily',
    basis: 'Kubuntu (KDE Plasma, Wayland). Trên máy ảo GNOME đã test 9 app với bản tự build. Version 1.20.2-1, 1.21.0-1, 1.22.0-1, 1.23.0-1, 1.23.6-1 và 1.23.7-1 được test trên GNOME 50 Wayland.',
    file: 'fcitx5-ngosen_*_resolute_amd64.deb',
    core: 'Rust',
  },
  {
    name: 'Fedora 44',
    level: 'vm',
    basis: 'máy dùng chính trước khi chuyển sang Kubuntu (KDE Plasma, Wayland)',
    file: 'fcitx5-ngosen-*.fc44.x86_64.rpm',
    core: 'Rust',
  },
  {
    name: 'Arch, CachyOS',
    level: 'vm',
    basis: '5 app ở chế độ Gõ Sen trên máy ảo CachyOS (Hyprland). Version 1.20.2-1, 1.21.0-1, 1.22.0-1 và 1.23.0-1 được test trên CachyOS (KDE Plasma, Wayland và X11).',
    file: 'fcitx5-ngosen-*-x86_64.pkg.tar.zst',
    core: 'Rust',
  },
  {
    name: 'Ubuntu 24.04',
    level: 'vm',
    basis: '7 app trên máy ảo Linux Mint 22 (cùng nền 24.04), với bản tự build',
    file: 'fcitx5-ngosen_*_noble_amd64.deb',
    core: 'Rust',
  },
  {
    name: 'Debian 13',
    level: 'vm',
    basis: '6 app trên máy ảo MX 25 (cùng nền Debian 13)',
    file: 'fcitx5-ngosen_*_trixie_amd64.deb',
    core: 'Rust',
  },
  {
    name: 'Kali Rolling',
    level: 'vm',
    basis: 'đã gõ thử trên máy ảo Kali 2026.2 (Xfce X11)',
    file: 'fcitx5-ngosen_*_forky_amd64.deb',
    core: 'Rust',
  },
  {
    name: 'Debian 12',
    level: 'vm',
    basis: 'đã gõ thử version 1.8.1-1 trên máy ảo Debian 12 (GNOME Wayland và X11)',
    file: 'fcitx5-ngosen_*_bookworm_amd64.deb',
    core: 'Rust',
  },
  {
    name: 'Fedora 45',
    level: 'built',
    basis: 'chỉ build và chạy test lúc build',
    file: 'fcitx5-ngosen-*.fc45.x86_64.rpm',
    core: 'Rust',
  },
  {
    name: 'Fedora 43',
    level: 'built',
    basis: 'chỉ build và chạy test lúc build',
    file: 'fcitx5-ngosen-*.fc43.x86_64.rpm',
    core: 'Rust',
  },
  {
    name: 'openSUSE Tumbleweed',
    level: 'built',
    basis: 'chỉ build và chạy test lúc build',
    file: 'fcitx5-ngosen-*.opensuse-tumbleweed.x86_64.rpm',
    core: 'Rust',
  },
  {
    name: 'Ubuntu 26.10',
    level: 'built',
    basis: 'chỉ build và chạy test lúc build',
    file: 'fcitx5-ngosen_*_stonking_amd64.deb',
    core: 'Rust',
  },
];

// Mirrors the introduction and features in README.md in ngosen/ngosen.
export const TAGLINE = 'Bộ gõ tiếng Việt cho Linux, Windows và Android.';

export const HIGHLIGHTS: { title: string; text: string }[] = [
  {
    title: 'Cứu chữ',
    text: 'Quên bật tiếng Việt, gõ tieengs vieetj rồi bấm phím chuyển sang tiếng Việt thì chữ đổi thành tiếng việt. Tab hoặc Esc trả lại chữ đã gõ.',
  },
  {
    title: 'Cứu dấu',
    text: 'Bôi đen chữ rồi gõ phím dấu để thêm, đổi hoặc bỏ dấu thanh, như nhanh + s → nhánh. Ở Gõ Sen, click ngay sau từ rồi gõ phím dấu cũng sửa được, không cần bôi đen.',
  },
  {
    title: 'Menu chế độ riêng cho từng app',
    text: 'Bấm phím ` để mở menu cạnh con trỏ, chọn “Gõ Sen” (1), “Gạch chân” (q) hoặc “Tắt” (e). Ngó Sen nhớ lựa chọn riêng cho từng app. Khi cài mới, muốn dùng “Teencode” (t), “Vim mode” (v) hoặc “Ký hiệu LaTeX” (l) trong menu thì bật cho app đó ở “Cài đặt Ngó Sen › Theo từng app”. Trang này cũng đặt được “Kiểu gõ” và “Bảng mã” cho từng app.',
  },
  {
    title: 'Phím chuyển Anh/Việt riêng',
    text: 'Cài mới dùng Ctrl+Shift như UniKey và bật sẵn tiếng Việt. Người dùng cũ giữ phím chuyển và trạng thái đang dùng. Mặc định, phím chuyển Anh/Việt áp dụng cho mọi app cùng lúc. Muốn mỗi app nhớ riêng, vào “Cài đặt Ngó Sen › Theo từng app › Phím” và chọn “Từng app” ở “Phím chuyển áp dụng cho”. Khi chọn “Mọi app”, app đặt “Tắt” trong menu ` vẫn gõ tiếng Anh.',
  },
  {
    title: 'Gõ thẳng, không gạch chân',
    text: 'Chế độ Gõ Sen đưa chữ vào app ngay khi gõ. Gợi ý ở thanh địa chỉ hay ô tìm kiếm hiện ra theo từng phím gõ.',
  },
  {
    title: 'Nhận ra tiếng Anh',
    text: 'Với Telex, gõ riêng is, of, now ra í, ò, nơ. Cả cụm he is, right now và I think this giữ nguyên. Tên viết hoa giữa câu như Mary, Luis cũng giữ nguyên. Muốn ưu tiên tiếng Anh cho từ trùng phím như is, bật “Ưu tiên từ tiếng Anh trùng phím” trong “Nâng cao”. Gõ noww để ra now khi đứng riêng. Khi test với 9.974 từ tiếng Anh phổ biến, kết quả đúng 94,1% ngay khi gõ và 97,5% sau dấu cách.',
  },
  {
    title: 'Một chế độ cho hầu hết app',
    text: 'Trình duyệt, terminal, Zalo, LibreOffice đều dùng Gõ Sen. Ngó Sen tự nhận ra app nhận chữ kiểu gì, không phải đổi chế độ.',
  },
  {
    title: 'Lệnh và đường dẫn',
    text: 'Từ bắt đầu bằng / giữ nguyên như gõ: /cost, cd /usr/share.',
  },
  {
    title: 'Gõ thừa phím vẫn giữ dấu',
    text: 'dduowjcd + Space ra được, coongty + Space ra công ty, nhuwg + Space ra nhưng; bấm Backspace ngay sau đó thì trả lại đúng chữ đã gõ.',
  },
  {
    title: 'Sửa lỗi trượt phím',
    text: 'Tắt sẵn khi cài mới, bật ở “Cài đặt Ngó Sen › Gõ chữ › Sửa lỗi gõ”. Sửa chữ gõ trượt phím và giữ đúng dấu bạn gõ: xem phmi ra xem phim, mọi mguoifw ra mọi người. Ở hầu hết app, Backspace ngay sau dấu cách trả lại chữ đã gõ.',
  },
  {
    title: 'Gõ ngắn',
    text: 'Tắt sẵn, dùng với Telex và VNI ở trang “Gõ nhanh”. Gõ khoog hoặc kho6g ra không, zuowcj ra được. Vài từ tiếng Anh cũng đổi theo, như log ra long.',
  },
  {
    title: 'Đoán dấu',
    text: 'Tắt sẵn, vì có thể đổi cả chữ bạn cố ý gõ không dấu (mac thành mạc hay mắc). Bật ở “Cài đặt Ngó Sen › Nâng cao › Sửa chữ”, gõ toi di hoc ra toi đi học.',
  },
  {
    title: 'Phím chốt chữ',
    text: 'Bấm rồi thả Ctrl để giữ từ đang gõ, không tự sửa hay bung gõ tắt. Ở chế độ Gõ Sen, bấm tiếp để đổi qua lại giữa chữ có dấu và phím đã gõ. Với từ tiếng Anh đang được giữ nguyên, bấm rồi thả Ctrl một lần để lấy chữ Việt, như virus thành víu. Ô “Phím chốt chữ: nhấp Ctrl” bật sẵn ở “Cài đặt Ngó Sen › Nâng cao › Sửa chữ”.',
  },
  {
    title: 'Gõ tắt',
    text: 'Trang “Gõ nhanh” có “Soạn mẫu nhiều dòng…” để lưu cả tin nhắn, tối đa 2.000 ký tự mỗi mẫu. Chữ tắt có thể bắt đầu bằng # hoặc ;, như #dc hoặc ;tk. Mẫu nhiều dòng giữ nguyên chữ đã gõ trong terminal. Mục “Dùng khi” cho chọn “Cả hai”, “Gõ tiếng Việt” hoặc “Gõ tiếng Anh” cho từng chữ tắt. Cùng trang này có chỗ nhập và lưu danh sách dùng chung với UniKey, EVKey và ibus-bamboo.',
  },
  {
    title: 'Chữ viết tắt khi chat',
    text: 'Tắt sẵn khi cài mới. Ở trang “Gõ nhanh”, bấm “Viết tắt chat có sẵn…”, bỏ tích chữ không muốn rồi bấm “Bật N chữ” (N là số chữ đã tích). Gõ ko, dc hoặc cviec rồi bấm Space, Enter hay dấu câu như . , ! ? thì ra không, được hoặc công việc. Bấm Backspace ngay sau dấu cách để lấy lại chữ đã gõ; muốn chữ nào luôn để nguyên thì tắt “Bung” ở chữ đó trong trang “Gõ nhanh”.',
  },
  {
    title: 'Chuyển mã',
    text: 'Bôi đen chữ gõ bằng bảng mã cũ rồi bấm phím chuyển mã để đổi sang bảng mã đã chọn (mặc định là Unicode). Có thể đổi chữ hoa, chữ thường hoặc bỏ dấu. Đặt phím và bảng mã, hoặc dán chữ để chuyển ngay, ở trang “Chuyển mã”.',
  },
  {
    title: 'Kiểm tra máy',
    text: 'Trang “Kiểm tra máy” tìm lỗi thiết lập desktop, cho biết còn mấy việc cần sửa và có nút sửa từng việc.',
  },
  {
    title: 'Cài bằng một dòng lệnh',
    text: 'Có cho Fedora, Ubuntu (từ 24.04), Debian (từ 12), Kali, deepin, LMDE, Devuan, Parrot, Arch, Artix, CachyOS và openSUSE Tumbleweed trên x86_64. Fedora, Ubuntu, Debian và Kali còn có gói ARM 64-bit. Script so hash SHA-256 và hỏi lại trước khi cài.',
  },
  {
    title: 'Cửa sổ cài đặt Qt hoặc GTK',
    text: 'Cửa sổ cài đặt có hai bản: GTK (giống app GNOME), tự mở trên GNOME, Linux Mint Cinnamon và Xfce, và Qt trên KDE Plasma và các desktop khác. Cửa sổ theo giao diện sáng, tối của máy; đổi gì lưu ngay, có nút Hoàn tác.',
  },
];

// Shown on the home page for both platforms: every item is stated in the README of ngosen/ngosen and
// the README of ngosen/wingosen, with examples both give (maintainer-approved, 17 December 2026). The message
// macros come from the release notes of 1.23.0-1 and Windows 1.8.1 (maintainer-approved, 27 December 2026).
export const SHARED_HIGHLIGHTS: ({ title: string } & ({ text: string } | { href: string }))[] = [
  // The linked ones have a block of their own right below the hero (HomeFeatures.astro).
  { title: 'Gõ tiếng Việt lẫn tiếng Anh', href: '#go-tron' },
  { title: 'Tự sửa chữ khi bấm Space', href: '#tu-sua' },
  { title: 'Gõ tắt cả tin nhắn', href: '#go-tat-tin-nhan' },
  {
    title: 'Phím chốt chữ',
    text: 'Bấm rồi thả Ctrl để chốt từ đang gõ.',
  }, // linux:133 win:58
  {
    title: 'Gõ tắt và chữ viết tắt khi chat',
    text: 'Đặt chữ gõ tắt cho cụm từ hay dùng. Khi bật chữ viết tắt khi chat, gõ ko hoặc dc rồi bấm Space sẽ ra không hoặc được.',
  }, // linux:172–177,183–187 win:67–68
  {
    title: 'Chuyển mã',
    text: 'Dán chữ vào mục “Chuyển mã” để đổi từ TCVN3 sang Unicode.',
  }, // linux:82–84 win:104
];

// Mirrors the top of the README on main: `text` opens the chooser on the home page, `linux` opens /linux/.
export const SCOPE = {
  title: 'Chọn theo máy của bạn',
  text: 'Ngó Sen có bản cho Linux, Windows và Android, dùng chung một lõi gõ.',
  linux: 'Bộ gõ tiếng Việt chạy trên fcitx5 hoặc IBus. Hai bản dùng chung lõi gõ, gần như mọi tính năng có ở cả hai. Chọn bản nào là tuỳ máy và tuỳ thích.',
  ibusRepo: IBUS_REPO,
};

// The install guide spans two pages; each shows both as keys above its index.
export const INSTALL_PAGES = [
  { href: '/cai-dat/', label: 'Cài đặt' },
  { href: '/cai-dat/nang-cao/', label: 'Cài nâng cao' },
];

// The usage guide, one task per page, in reading order. Groups follow the order set in AGENTS.md.
export const GUIDE = [
  {
    title: 'Gõ hằng ngày',
    pages: [
      {
        href: '/huong-dan/bat-tat-tieng-viet/',
        label: 'Bật và tắt tiếng Việt',
        summary: 'Phím chuyển Anh/Việt, dấu hiệu đang bật, đổi phím khác.',
      },
      {
        href: '/huong-dan/kieu-go-bang-ma/',
        label: 'Chọn kiểu gõ và bảng mã',
        summary: 'Telex, VNI, Telex + VNI hoặc Custom. Chọn bảng mã chung hoặc đặt kiểu gõ và bảng mã riêng ở trang “Theo từng app”.',
      },
      {
        href: '/huong-dan/che-do-go/',
        label: 'Chọn chế độ gõ',
        summary: 'Chọn “Gõ Sen” hay “Gạch chân”. Trang “Theo từng app” đặt chế độ riêng và bật “Teencode”, “Vim mode” hoặc “Ký hiệu LaTeX” cho từng app.',
      },
    ],
  },
  {
    title: 'Dấu và chính tả',
    pages: [
      {
        href: '/huong-dan/cach-dat-dau/',
        label: 'Chọn cách đặt dấu',
        summary: 'Hoà hay hòa, gõ dấu ở cuối từ hay ngay sau nguyên âm. Cả hai mục nay chỉnh trong ngosen.conf.',
      },
      {
        href: '/huong-dan/sua-khi-go-sai/',
        label: 'Sửa khi gõ sai',
        summary: 'Từ tiếng Anh tự trở lại, bỏ dấu thanh bằng z (Telex) hoặc 0 (VNI), w ra ư, phím [ ] ra ơ ư.',
      },
      {
        href: '/huong-dan/cuu-chu-cuu-dau/',
        label: 'Sửa chữ quên bật tiếng Việt',
        summary: 'Cứu chữ gõ khi quên bật tiếng Việt, Cứu dấu cho một chữ đang bôi đen.',
      },
      {
        href: '/huong-dan/chuyen-ma/',
        label: 'Chuyển chữ bảng mã cũ sang Unicode',
        summary: 'Đổi chữ TCVN3, VNI sang Unicode bằng phím tắt hoặc dán vào trang “Chuyển mã”.',
      },
      {
        href: '/huong-dan/kiem-tra-chinh-ta/',
        label: 'Chữ không có trong từ điển',
        summary: 'Giữ nguyên từ không phải tiếng Việt, so với từ điển, thêm chữ vào từ điển riêng.',
      },
    ],
  },
  {
    title: 'Gõ nhanh hơn',
    pages: [
      {
        href: '/huong-dan/go-tat/',
        label: 'Gõ tắt một cụm từ hay dùng',
        summary: 'Từ viết tắt thành cụm từ đầy đủ, chữ hoa, ngày giờ và phím chốt chữ.',
      },
      {
        href: '/huong-dan/tu-sua-dau-cau/',
        label: 'Tự sửa dấu câu',
        summary: 'Hai dấu cách thành dấu chấm, viết hoa đầu câu và đầu dòng. “Hai gạch nối ra gạch dài” ở “Nâng cao › Khác”.',
      },
    ],
  },
  {
    title: 'Tuỳ chỉnh',
    pages: [
      {
        href: '/huong-dan/keymap/',
        label: 'Tự đặt phím bỏ dấu',
        summary: 'Mở “Sơ đồ phím tuỳ chỉnh…” ở “Nâng cao › Từ điển và sơ đồ phím” để chọn phím thêm dấu.',
      },
      {
        href: '/huong-dan/icon-khay/',
        label: 'Đổi icon trên khay',
        summary: 'Biểu tượng màu, chữ V / E, vi / en hay ảnh tự chọn, sáu mục cố định trong menu khay, ngôn ngữ giao diện.',
      },
      {
        href: '/huong-dan/cua-so-cai-dat/',
        label: 'Chọn cửa sổ cài đặt Qt hay GTK',
        summary: 'Hai bản của cửa sổ cài đặt, bản GTK trông thế nào, nút đổi sang bản kia.',
      },
      {
        href: '/huong-dan/tim-sao-luu/',
        label: 'Tìm cài đặt, hoàn tác và sao lưu',
        summary: 'Ô “Tìm cài đặt”, nút “Hoàn tác”, “Đưa về mặc định…”, “Sao lưu…” và “Khôi phục…”.',
      },
    ],
  },
  {
    title: 'Khi gặp lỗi',
    pages: [
      {
        href: '/huong-dan/bao-loi/',
        label: 'Báo lỗi',
        summary: 'Lưu nhật ký từ menu khay hoặc bằng lệnh ngosen-save-log, kiểm tra máy, báo lỗi trên GitHub.',
      },
    ],
  },
];

export const GUIDE_PAGES = GUIDE.flatMap((group) => group.pages);

// The IBus edition. Facts come from README.md and CHANGELOG.md on main of
// ngosen/ibus-ngosen; guide steps were tried on a VM with the released package.
export const GNOME_PAGES = [
  { href: '/ngo-sen-cho-gnome/', label: 'Giới thiệu' },
  { href: '/ngo-sen-cho-gnome/cai-dat/', label: 'Cài và gỡ' },
  { href: '/ngo-sen-cho-gnome/ban-phat-hanh/', label: 'Các version' },
];

// The Windows edition's section; its facts come from README.md and the release notes of ngosen/wingosen.
export const WIN_PAGES = [
  { href: '/ngo-sen-cho-windows/', label: 'Giới thiệu' },
  { href: '/ngo-sen-cho-windows/cai-dat/', label: 'Cài và gỡ' },
  { href: '/ngo-sen-cho-windows/ban-phat-hanh/', label: 'Các version' },
];

// The Android edition's page; its facts come from README.md and the release notes of ngosen/angosen.
export const ANDROID_RELEASE = {
  version: '0.9.5',
  date: '01/01/2027',
  size: '17 MB',
  sha256: '3172cd0f5771572bb0666e1c0604eb4bb9fe6701e4fe62cd7b8a384c5d5fa780',
};
export const ANDROID_APK = `ngosen-android-${ANDROID_RELEASE.version}.apk`;
export const ANDROID_DOWNLOAD = `${ANDROID_REPO}/releases/download/v${ANDROID_RELEASE.version}/${ANDROID_APK}`;

// Newest first; `summary` copies the release notes of that version in ngosen/wingosen.
export const WIN_RELEASES: { version: string; date: string; summary: string }[] = [
  {
    version: '1.10.1',
    date: '01/01/2027',
    summary:
      'Sửa lỗi mất dấu trong Chrome và Firefox: xoá lùi về một từ đã gõ xong, bấm nhầm phím dấu rồi xoá ngay thì từ trở lại đủ dấu, như “được”, “người”. Trong Zalo trên máy tính, các chữ cái không còn bị lẫn khi bạn gõ rất nhanh một từ có dấu ở giữa, như “hãng”.',
  },
  {
    version: '1.10.0',
    date: '31/12/2026',
    summary:
      'Click chuột phải vào biểu tượng Ngó Sen cạnh đồng hồ để mở mục mới “Chuyển mã clipboard sang Unicode”. Mục này tự nhận TCVN3 (ABC), VNI Windows hoặc Unicode. Có công tắc để tắt việc tự bỏ phím thừa và thêm dấu cách. Trong Telegram, ô tìm kiếm hiện kết quả ngay khi gõ. Bạn cũng có thể đặt con trỏ ở cuối một từ đã gõ rồi bấm phím dấu để thêm dấu. Chữ đang gõ trong Telegram và Zed không còn bị gạch chân. Với “Chỉ Ngó Sen”, giữ Ctrl rồi bấm Shift nhiều lần thì mỗi lần bấm đều đổi V / E.',
  },
  {
    version: '1.9.9',
    date: '31/12/2026',
    summary:
      'Gộp “Kiểu UniKey” vào “Chỉ Ngó Sen”. Nếu bạn đang dùng “Kiểu UniKey” và máy đủ điều kiện, Ngó Sen tự chuyển một lần sau khi cập nhật. Sửa lỗi dấu X đen cạnh đồng hồ khi đăng nhập Windows 11 với “Chỉ Ngó Sen” và lỗi chữ nhảy lộn xộn khi gõ nhanh trong Firefox. Gõ tắt nay chạy trong app Opencode cài trên máy. PuTTY không còn bị sập khi mở từ WinSCP.',
  },
  {
    version: '1.9.7',
    date: '30/12/2026',
    summary:
      'Sửa lỗi Ctrl+Shift chỉ bật được tiếng Việt trong cửa sổ dòng lệnh kiểu cũ, lỗi phím chuyển vẫn là Alt+Shift khi rời “Theo Windows”, và lỗi vẫn hiện thêm VIE khi chọn “Chỉ Ngó Sen”. Với “Chỉ Ngó Sen”, cạnh đồng hồ chỉ còn một chữ V / E. Nếu cập nhật xong vẫn thấy VIE hoặc Ctrl+Shift không ăn, vào trang “Gõ chữ”, chọn “Theo Windows”, chọn lại “Chỉ Ngó Sen” rồi mở lại các app.',
  },
  {
    version: '1.9.6',
    date: '29/12/2026',
    summary:
      'Sửa lỗi trên Windows 11: gỡ Ngó Sen rồi cài lại ngay thì có thể thiếu Ngó Sen trong danh sách bàn phím, biểu tượng hiện chữ E mờ. Máy đang bị lỗi này chỉ cần chạy bộ cài 1.9.6, không cần gỡ trước.',
  },
  {
    version: '1.9.5',
    date: '29/12/2026',
    summary:
      'Sửa lỗi Ngó Sen mất khỏi danh sách bàn phím sau mỗi lần mở máy, khi có chương trình khác ghi lại danh sách này. Nếu bị mất trong 5 phút đầu sau khi đăng nhập, Ngó Sen tự trở lại, và về tiếng Việt nếu trước đó đang gõ tiếng Việt.',
  },
  {
    version: '1.9.4',
    date: '29/12/2026',
    summary:
      'Chọn được Ngó Sen ở màn hình khoá Windows 11 khi dùng “Chỉ Ngó Sen”, nên mật khẩu có số không còn bị gõ sai. Ở đó Ngó Sen để nguyên mọi phím. Trên Windows 10, “Kiểu UniKey” và “Chỉ Ngó Sen” chỉ còn một biểu tượng V/E cạnh đồng hồ; nếu không thấy thì kéo nó ra khỏi mũi tên ^.',
  },
  {
    version: '1.9.3',
    date: '29/12/2026',
    summary:
      'Sửa lỗi phím số ra chữ ă, â, ê, ô trong ô mật khẩu khi chọn Ngó Sen ở màn hình khoá Windows 10. Sửa lỗi lặp chữ trong WPS Office khi xoá dấu cách rồi bấm phím dấu thật nhanh. Cửa sổ PowerShell không còn hiện khi cài hoặc gỡ. Phần kiểm tra bản mới trở lại trong ngosen-tray.exe.',
  },
  {
    version: '1.9.1',
    date: '29/12/2026',
    summary:
      'Sửa lỗi trình cài đặt đổi định dạng ngày, giờ và số của Windows trên một số máy, lỗi chữ tắt không bung trong Notepad++ và cửa sổ ẩn danh. Nếu phần mềm diệt virus xoá hoặc chặn một file trong lúc cài, trình cài đặt dừng lại và báo tên file.',
  },
  {
    version: '1.9.0',
    date: '28/12/2026',
    summary:
      'Ngó Sen cho Windows version 1.9.0 thêm Cứu chữ và cho phép dùng chữ tắt cả khi gõ tiếng Anh. Khi cài lần đầu, Ngó Sen hỏi bạn muốn chuyển Anh/Việt theo cách nào. Version này cũng sửa một số lỗi.',
  },
  {
    version: '1.8.4',
    date: '27/12/2026',
    summary:
      'Sửa lỗi Ngó Sen biến mất khỏi danh sách bàn phím của Windows sau mỗi lần khởi động lại trên một số máy. Với “Theo Windows”, Ngó Sen tự thêm lại sau khoảng 10 giây kể từ lúc đăng nhập hoặc lúc biến mất khỏi danh sách.',
  },
  {
    version: '1.8.3',
    date: '27/12/2026',
    summary:
      'Cuộn trong cửa sổ cài đặt đã mượt. Nút bật/tắt trượt khi bấm, thanh “Đã lưu” trượt lên và danh sách thả xuống hiện dần. Cửa sổ bỏ qua các hiệu ứng này khi bạn tắt hiệu ứng chuyển động trong Windows. Chữ tắt có số hoặc ký hiệu bung được trong Google Docs và nhiều ô soạn thảo trên web hơn. Chữ tắt có ký hiệu cũng bung được sau khi xoá một từ có dấu bằng `Backspace`. Trên trang web chạy chậm, Ngó Sen đợi dán xong mẫu nhiều dòng rồi mới trả lại nội dung đã sao chép để trang khỏi dán nhầm. Sau khi cập nhật, trình cài đặt báo các app đang mở vẫn dùng version cũ và hỏi có khởi động lại máy không. Phím tắt một chữ trong GIMP dùng được khi Ngó Sen đang ở chế độ tiếng Việt.',
  },
  {
    version: '1.8.2',
    date: '27/12/2026',
    summary:
      'Chữ tắt có thể bắt đầu bằng `#` hoặc `;`, như `#dc`, `;tk` và `;;`, kể cả khi nhập từ file. Dòng `#hn:Hà Nội` trong file của UniKey được nhập thành chữ tắt `#hn`. Trong file gõ tắt của ibus-bamboo, các dòng bắt đầu bằng `#` hoặc `;` là ghi chú và được bỏ qua.',
  },
  {
    version: '1.8.1',
    date: '27/12/2026',
    summary:
      'Mục “Cách chuyển Anh/Việt” ở trang “Gõ chữ” có ba lựa chọn gồm “Theo Windows”, “Kiểu UniKey” và “Chỉ Ngó Sen”. “Gõ nhanh” có mẫu tin nhắn nhiều dòng, tối đa 2.000 ký tự mỗi mẫu, và nhập được file `evkmacro.txt`. “Ưu tiên từ tiếng Anh trùng phím” mặc định tắt, nên Telex gõ riêng `is` ra `í`. Gõ `he is` vẫn giữ nguyên cả cụm. “Tự viết hoa đầu câu” và “Tự viết hoa đầu dòng” là hai mục riêng. Sửa lỗi mất dấu trong thanh địa chỉ Firefox khi trình duyệt điền sẵn địa chỉ. Chữ tiếng Việt gõ trong UltraViewer đi thẳng sang máy đang điều khiển. Gõ tắt không bung trong ô mật khẩu.',
  },
  {
    version: '1.7.1',
    date: '25/12/2026',
    summary:
      'Ô bàn phím trên thanh tác vụ hiện lại `VIE` khi gõ tiếng Việt ở kiểu “Theo Windows (VIE / ENG)” trên Windows 10 và 11, không còn chữ `V` thứ hai. Chọn “Không hiện” cho “Biểu tượng trên thanh tác vụ” ở kiểu này thì biểu tượng Ngó Sen cạnh đồng hồ ẩn hẳn. Ở “Kiểu cũ (như UniKey)”, Windows luôn hiện `ENG` và biểu tượng `V`/`E` vẫn hiện cả khi chọn “Không hiện”. Sửa lỗi click biểu tượng ở “Kiểu cũ” không đổi được Anh/Việt trên Windows 11 và không về được tiếng Anh trên Windows 10.',
  },
  {
    version: '1.7.0',
    date: '24/12/2026',
    summary:
      'Trang “Gõ chữ” thêm “Alt+Z (như UniKey)” và “Phím khác…” để chuyển Anh/Việt. “Sửa lỗi hỏi, ngã” bật sẵn, sửa những từ như `chổ` thành `chỗ` khi bấm Space. Bấm Backspace ngay sau đó để lấy lại từ đã gõ. Excel bung được chữ tắt có số hoặc ký hiệu. Khi gõ công thức bắt đầu bằng `=` trong Excel, tên hàm không còn bị thêm dấu, phần chữ trong dấu ngoặc kép vẫn gõ được tiếng Việt. Notepad trên Windows 10 đổi được dấu giữa từ. Khi đăng nhập lại, Ngó Sen khôi phục bàn phím tiếng Việt nếu bạn dùng Ngó Sen lúc đăng xuất và đã bật “Khởi động cùng Windows”. Trình cài đặt hỏi quyền quản trị viên ngay khi mở, hỏi có cài hay không rồi báo kết quả và chỉ chỗ file nhật ký nếu cài lỗi.',
  },
  {
    version: '1.6.0',
    date: '24/12/2026',
    summary:
      'Trang “Theo từng app” cho chọn kiểu gõ, bảng mã hoặc tắt tiếng Việt riêng cho từng app. Trang “Gõ chữ” cho chọn “Ctrl+Shift”, “Alt+Shift” hoặc “Chỉ Win+Space”. Cài mới giữ phím của Windows, cập nhật từ 1.5.0 giữ Ctrl+Shift nếu đang dùng. Khi đổi Anh/Việt, một ô nhỏ hiện ở góc màn hình trong hai giây. Gõ tắt nhận chữ tắt có số như `h2o`, kể cả khi nhập hoặc khôi phục từ file. Sửa lỗi gạch chân trong thanh địa chỉ Chrome ẩn danh và Edge InPrivate trên Windows 10 và lỗi chữ thừa khi bung gõ tắt trong VS Code. Git Bash và PuTTY nhận chữ ngay trong cửa sổ. Trong AutoCAD 2027 trên Windows 11, các lệnh như `AR` và `OS` giữ nguyên khi bật tiếng Việt.',
  },
  {
    version: '1.5.0',
    date: '22/12/2026',
    summary:
      'Cửa sổ cài đặt được viết lại, không còn dùng .NET, nên mở nhanh hơn và dùng ít bộ nhớ hơn. Đo trên máy ảo Windows 11, bộ nhớ riêng của cửa sổ lúc vừa mở giảm từ 35 MB xuống khoảng 2 MB. Các trang và tuỳ chọn vẫn như ở version 1.4.0, cách gõ không đổi. Trình cài đặt không còn yêu cầu .NET Framework 4.8. Sửa lỗi trang “Giới thiệu” thiếu ngày dựng và báo cáo sao chép ghi nhầm là bộ gõ chưa được đăng ký.',
  },
  {
    version: '1.4.0',
    date: '22/12/2026',
    summary:
      'Cửa sổ cài đặt còn 7 trang gồm “Gõ chữ”, “Gõ nhanh”, “Nâng cao”, “Chuyển mã”, “Sao lưu”, “Kiểm tra máy” và “Giới thiệu”. Trong hộp thoại “Save As” hoặc khi đổi tên file trong File Explorer, tên đang bôi đen được thay ngay từ chữ đầu tiên, tránh lỗi có thể dẫn đến ghi đè file cũ. Hàng phím số gõ đúng số ngay sau khi cài lần đầu và không còn mục bàn phím “Vietnamese - US” thừa. Có thể đổi dấu thanh giữa từ bằng phím số trong VNI, Telex + VNI và bàn phím Microsoft, hoặc ẩn biểu tượng V/E. Ngó Sen báo khi bộ gõ khác ghi đè chữ hoặc khi Ngó Sen bị bỏ khỏi danh sách bàn phím. Khi cài mới, “Sửa chữ gõ sai” và “Bung chữ viết tắt khi chat” tắt sẵn, máy cập nhật giữ lựa chọn cũ. Ngó Sen học chữ lạ không dấu sau hai lần gõ khi bật “Học từ chữ bạn gõ”. Sửa lỗi khôi phục danh sách chữ viết tắt giữ nguyên từ file sao lưu trên Linux.',
  },
  {
    version: '1.3.2',
    date: '22/12/2026',
    summary:
      'Sửa lỗi biểu tượng V/E ở khay hệ thống không đổi theo khi bấm Ctrl+Shift sau khi click vào thanh tác vụ hoặc màn hình nền. Click biểu tượng cũng đổi tiếng từ đúng trạng thái đang hiện. Nếu Windows được đặt dùng bộ gõ riêng cho từng cửa sổ, biểu tượng vẫn hiện trạng thái của app vừa gõ và Ctrl+Shift trên thanh tác vụ chỉ đổi bộ gõ cho thanh tác vụ.',
  },
  {
    version: '1.3.1',
    date: '21/12/2026',
    summary:
      'Sửa lỗi biểu tượng V/E ở khay hệ thống không đổi theo từ lần bấm Ctrl+Shift đầu tiên sau khi mở máy hoặc đăng nhập, chẳng hạn khi đang ở màn hình nền, Sticky Notes hay Settings. Ngó Sen cũng tự chuyển về đúng bàn phím của mình khi chỉ có màn hình nền. Trình cài đặt không còn để lại thư mục trống trong thư mục tạm của Windows.',
  },
  {
    version: '1.3.0',
    date: '21/12/2026',
    summary:
      'Trang mới “Gõ nhanh” có hai tuỳ chọn “Gõ ngắn” cho Telex và VNI, mặc định tắt: “Âm cuối một phím” (khoog ra “không”) và “Phụ âm đầu một phím” (zi ra “đi”). Lỡ gõ thừa một phím như fairb thì bấm Backspace ngay để lấy lại “phải”. Trang này cũng gom các tuỳ chọn Gõ w ra ư, Gõ [ ] ra ơ ư, Hai dấu cách ra dấu chấm, Hai gạch nối ra gạch dài và Tự viết hoa đầu câu và đầu dòng từ trang “Gõ chữ”. Trang mới “Sao lưu” lưu cài đặt, bảng gõ tắt, “Chữ của tôi” và chữ viết tắt giữ nguyên ra một tệp, có thể kèm chữ đã học, rồi khôi phục và hoàn tác được; nhận cả tệp sao lưu của Ngó Sen trên Linux. Trên Windows 10, gõ ngay sau khi bấm phím Windows không còn làm sai chữ đầu trong ô tìm kiếm. Khi bật “Đoán dấu”, chữ trong “Chữ của tôi” không còn bị thêm dấu và gõ tiếp chữ đã có dấu giữ lại dấu; khi tắt, chữ gõ sai được sửa mà không thêm dấu.',
  },
  {
    version: '1.2.0',
    date: '20/12/2026',
    summary:
      'Trang “Đoán chữ” có thêm nút “Xem chữ mới đã học” để tìm và quên từng chữ. “Từ điển tuỳ chỉnh” đổi tên thành “Chữ của tôi”, vẫn tắt sẵn. “Kiểm tra máy” hiển thị tên các bàn phím tiếng Việt khác và cho gỡ bằng nút “Gỡ giúp tôi”. “Giới thiệu” có thêm nút báo lỗi trên GitHub. Sửa nhiều lỗi của “Sửa chữ gõ sai” khi bấm Space, như mất phần cuối chữ, tách sai chữ khi thiếu dấu cách, sửa nhầm docx, const, kde và mất chữ cái đầu của chữ theo sau. Ngó Sen cũng sửa được chữ gõ trượt phím đầu và giữ nguyên “it” trong “hear it” khi bật “Đoán dấu”. Trên Windows 11, cài đè version 1.2.0 khôi phục biểu tượng V/E nếu Windows Defender đã báo nhầm và xoá chương trình khay hệ thống của version 1.1.0.',
  },
  {
    version: '1.1.0',
    date: '19/12/2026',
    summary:
      'Đổi dấu thanh giữa từ đã gõ bằng Telex trong một số app như Word, Firefox và Notepad trên Windows 11, giữ nguyên vị trí con trỏ; chưa hỗ trợ VNI, VS Code và Excel. Trên Windows 10 và 11, click đúp biểu tượng V/E ở khay hệ thống để mở cửa sổ cài đặt mà không đổi bàn phím. Chọn “Thoát Ngó Sen” để chuyển sang tiếng Anh rồi tắt Ngó Sen. Ngó Sen báo khi có version mới trên GitHub, có thể tắt thông báo trong “Giới thiệu”. Sửa lỗi tự chuyển sang tiếng Anh khi khoá rồi mở khoá máy hoặc đóng cửa sổ, lỗi click biểu tượng V/E làm cửa sổ khác nhảy lên trước hoặc chuyển nhầm bàn phím, và lỗi mất phím mũi tên, Home, End, Delete khi bấm ngay sau một từ vừa gõ trong Word.',
  },
  {
    version: '1.0.1',
    date: '17/12/2026',
    summary:
      'Version sửa lỗi cho Windows, tập trung vào việc chuyển bàn phím và biểu tượng ở khay hệ thống. Click biểu tượng V/E ở khay giờ chuyển qua lại giữa tiếng Việt và tiếng Anh cả trong Notepad trên Windows 11, và biểu tượng hiện V khi gõ tiếng Việt, E khi chuyển sang tiếng Anh. Trên Windows 11, Ngó Sen dùng một biểu tượng ở khay: click chuột trái để đổi tiếng, click chuột phải để mở menu. Khi đăng nhập, Ngó Sen bỏ bàn phím Vietnamese – US khỏi danh sách, trừ khi bạn đặt bàn phím đó làm mặc định.',
  },
  {
    version: '1.0.0',
    date: '17/12/2026',
    summary:
      'Version 1.0.0 là version đầu tiên của Ngó Sen cho Windows, cho Windows 10 từ version 1903 và Windows 11 (đều là x64), gõ tiếng Việt qua Text Services Framework (TSF). Bộ gõ tự chọn cách sửa chữ theo app, có phím chốt chữ, khôi phục từ tiếng Anh, sửa chữ gõ sai và tuỳ chọn Đoán dấu. Version này có gõ tắt, tự bung chữ viết tắt khi chat, gõ theo bảng mã TCVN3 (ABC) hoặc VNI Windows và công cụ chuyển mã.',
  },
];

// The IBus edition's usage guide, in reading order; previous/next keys follow it.
export const GNOME_GUIDE = [
  {
    href: '/ngo-sen-cho-gnome/huong-dan/bat-tat-tieng-viet/',
    label: 'Bật và tắt tiếng Việt',
    summary: 'Ctrl+Shift, chữ V hay E trên thanh trên cùng, đổi sang phím khác.',
  },
  {
    href: '/ngo-sen-cho-gnome/huong-dan/che-do-go/',
    label: 'Gõ Sen hay gạch chân cho từng app',
    summary: 'Chọn chế độ cho app đang dùng trong menu `. Trang “Theo từng app” liệt kê các lựa chọn đã lưu. Chế độ gõ mặc định ở “Nâng cao › Chế độ và bảng mã”.',
  },
  {
    href: '/ngo-sen-cho-gnome/huong-dan/sua-dau/',
    label: 'Sửa dấu chữ vừa gõ',
    summary: 'Cứu dấu: click ngay sau một chữ rồi gõ phím dấu; Cứu chữ.',
  },
  {
    href: '/ngo-sen-cho-gnome/huong-dan/go-tat/',
    label: 'Gõ tắt một cụm từ hay dùng',
    summary: 'Thêm từ viết tắt ở trang “Gõ nhanh”, gõ tắt khi đang gõ tiếng Anh.',
  },
  {
    href: '/ngo-sen-cho-gnome/huong-dan/sao-luu/',
    label: 'Sao lưu và khôi phục cài đặt',
    summary: 'Lưu cài đặt ra một file, khôi phục ở máy khác hoặc ở bản fcitx5.',
  },
  {
    href: '/ngo-sen-cho-gnome/huong-dan/kiem-tra-bao-loi/',
    label: 'Kiểm tra máy và báo lỗi',
    summary: 'Trang “Kiểm tra máy”, cách lưu nhật ký gõ và gửi kèm báo lỗi.',
  },
];

// Releases of the IBus edition, newest first: the opening paragraph of each CHANGELOG.md entry in
// ngosen/ibus-ngosen, without its download link. Add an entry here when that repository releases.
export const IBUS_RELEASES: { version: string; date: string; summary: string }[] = [
  {
    version: '1.16.1-1',
    date: '02/01/2027',
    summary:
      'Ngó Sen vừa sửa hay đoán dấu một chữ, bấm Backspace là lấy lại chữ đã gõ; bỏ dấu không còn nháy chữ trong Firefox, Konsole và kitty. Dùng lõi Ngó Sen `ngosen-1.23.7-1`.',
  },
  {
    version: '1.16.0-1',
    date: '01/01/2027',
    summary:
      'Mỗi app có thể có kiểu gõ và bảng mã riêng, chỉnh ở trang “Theo từng app” hoặc mở thẳng từ menu V. Dùng lõi Ngó Sen `ngosen-1.23.5-1`.',
  },
  {
    version: '1.15.0-1',
    date: '31/12/2026',
    summary:
      'Lưu được mẫu tin nhắn nhiều dòng trong gõ tắt, xem và quên từng chữ đã học, chỉnh Steam để gõ tiếng Việt. Dùng lõi Ngó Sen `ngosen-1.23.5-1`.',
  },
  {
    version: '1.14.0-1',
    date: '27/12/2026',
    summary:
      'Gõ Telex, `is` và `if` đứng riêng ra `í`, `ì`. Chuyển mã đoạn dài không còn mất chữ. Cài được trên NixOS. Dùng lõi Ngó Sen `ngosen-1.23.0-1`.',
  },
  {
    version: '1.13.0-1',
    date: '25/12/2026',
    summary:
      'Chọn được từng từ gõ tắt bung khi gõ tiếng Anh, tiếng Việt hoặc cả hai. Xoá dấu cách rồi gõ tiếp để sửa chữ trước như khi gõ liền. Dùng lõi Ngó Sen `ngosen-1.22.0-1`.',
  },
  {
    version: '1.12.0-1',
    date: '24/12/2026',
    summary:
      'Sửa lỗi gõ nhầm dấu hỏi và dấu ngã khi bấm dấu cách, giữ nguyên từ và tên tiếng Anh thường gặp. Cửa sổ cài đặt có chú thích ngắn hơn và trang riêng cho chữ đã học. Dùng lõi Ngó Sen `ngosen-1.21.0-1`.',
  },
  {
    version: '1.11.1-1',
    date: '23/12/2026',
    summary:
      'Sửa chữ Teencode bung thành phím và gõ tắt có ký hiệu không bung. Dùng lõi Ngó Sen `ngosen-1.20.2-1`.',
  },
  {
    version: '1.11.0-1',
    date: '22/12/2026',
    summary:
      'Cửa sổ cài đặt còn 7 trang như bản fcitx5, có thêm Gõ ngắn (tắt sẵn), menu thanh trên cùng và menu ` có phím cố định, khôi phục được tệp sao lưu của Ngó Sen cho Windows. Bỏ gợi ý emoji, khung gợi ý chữ và ca dao. App Windows chạy qua Wine trên GNOME Wayland không còn rối chữ khi tắt tiện ích GNOME. Dùng lõi Ngó Sen `ngosen-1.20.1-1`.',
  },
  {
    version: '1.10.1-1',
    date: '19/12/2026',
    summary:
      'Cửa sổ cài đặt hiện logo cạnh tên và có trang Giới thiệu như bản fcitx5. Dùng lõi Ngó Sen `ngosen-1.18.0-1`.',
  },
  {
    version: '1.10.0-1',
    date: '18/12/2026',
    summary:
      'Bật được Ký hiệu LaTeX theo từng app, cửa sổ cài đặt có trang Chế độ, và thanh trên cùng hiện `V•` khi gõ bằng bảng mã cũ. Dùng lõi Ngó Sen `ngosen-1.18.0-1`.',
  },
  {
    version: '1.9.1-1',
    date: '16/12/2026',
    summary:
      'Cửa sổ cài đặt nay theo bản fcitx5, với ít mục hơn. Trong chế độ Gạch chân, bấm Backspace sau dấu cách cuối chữ không còn làm lặp chữ trong Firefox và Writer. Dùng lõi Ngó Sen `ngosen-1.17.1-1`.',
  },
  {
    version: '1.9.0-1',
    date: '15/12/2026',
    summary:
      'Gõ tắt dùng được ký hiệu trên bàn phím như `>=` để gõ `≥`, và công tắc Học từ chữ bạn gõ nay chạy riêng. Trong Hylki, `đầu` và `ạ` không còn mất dấu. Dùng lõi Ngó Sen `ngosen-1.17.0-1`.',
  },
  {
    version: '1.8.0-1',
    date: '13/12/2026',
    summary:
      'Thêm gõ tắt từ tệp của Unikey, EVKey hoặc ibus-bamboo; công tắc giữ nguyên từng chữ viết tắt khi chat; thử nghiệm sửa cả chữ trượt 2–3 phím. Trong Hylki chữ không còn mất dấu. Dùng lõi Ngó Sen `ngosen-1.16.0-1`.',
  },
  {
    version: '1.7.1-1',
    date: '11/12/2026',
    summary:
      'Sửa chữ gõ sai thành công tắc riêng; Đoán dấu tắt sẵn. Trên GNOME 48 trở lên chữ còn gạch chân không còn mất khi bấm sang cửa sổ khác. Dùng lõi Ngó Sen `ngosen-1.15.3-1`.',
  },
  {
    version: '1.7.0-1',
    date: '09/12/2026',
    summary:
      'Gõ không dấu cũng ra chữ có dấu (Đoán dấu), bung chữ viết tắt khi chat, và cửa sổ cài đặt có trang Theo từng app. LibreOffice giao diện X11 trên GNOME Wayland không còn để lại chữ cũ khi đổi dấu. Dùng lõi Ngó Sen `ngosen-1.15.1-1`.',
  },
  {
    version: '1.6.5-1',
    date: '05/12/2026',
    summary:
      'Ba lệnh của bản IBus đổi tên thành `ibus-ngosen-toggle`, `ibus-ngosen-check` và `ibus-ngosen-save-log`; tên cũ vẫn chạy. Bản phân phối có thể dựng gói không kèm tiện ích GNOME. Dùng lõi Ngó Sen `ngosen-1.14.6-1`.',
  },
  {
    version: '1.6.4-1',
    date: '03/12/2026',
    summary:
      'Trên GNOME, chữ sửa dấu trong Firefox và các trang Chromium ít khi phải chờ lâu; tag người khác trong Lark không còn bị xoá khi gõ tiếp. Dùng lõi Ngó Sen `ngosen-1.14.6-1`.',
  },
  {
    version: '1.6.3-1',
    date: '26/11/2026',
    summary:
      'Trong ô soạn thảo của Chrome trên GNOME (như ô viết bài voz), chữ vừa sửa dấu không còn thỉnh thoảng mất; trong WPS Office 12, thêm dấu không còn giữ lại chữ cũ. Dùng lõi Ngó Sen `ngosen-1.14.3-1`.',
  },
  {
    version: '1.6.2-1',
    date: '26/11/2026',
    summary:
      'Gõ trong ô soạn thảo của Chrome trên GNOME (như ô viết bài voz) không còn mất dấu sau Backspace hay mất chữ khi gõ nhanh. Dùng lõi Ngó Sen `ngosen-1.14.2-1`.',
  },
  {
    version: '1.6.1-1',
    date: '25/11/2026',
    summary:
      'Gợi ý emoji tắt sẵn, bật cho từng app; bấm Ctrl+Shift chậm vẫn đổi Anh/Việt; cài được trên Fedora 45. Dùng lõi Ngó Sen `ngosen-1.14.1-1`.',
  },
  {
    version: '1.6.0-1',
    date: '22/11/2026',
    summary:
      'Ở chế độ gạch chân, bôi đen một từ rồi gõ phím dấu để đổi dấu; phím chuyển mã chạy trên KDE, Sway và Hyprland; hàng emoji trên KDE hiện số một lần; có lệnh để nhờ AI giúp. Dùng lõi Ngó Sen `ngosen-1.14.0-1`.',
  },
  {
    version: '1.5.1-1',
    date: '22/11/2026',
    summary:
      'xterm gõ đúng khi bấm Backspace, cả trên Wayland lẫn X11; terminal xterm.js trong app chưa có tên được tự nhận ra và nhớ sau khi khởi động lại; app không tên giữ lựa chọn của từng ô khi đổi cửa sổ. Bản này nay tên là Ngó Sen bản IBus, README chỉ rõ bước nào chỉ cho GNOME. Dùng lõi Ngó Sen `ngosen-1.13.2-1`.',
  },
  {
    version: '1.5.0-1',
    date: '21/11/2026',
    summary:
      'Gợi ý emoji khi gõ, có trang Emoji để sửa, xuất và nhập từ gợi ý; chuyển mã chữ TCVN3, VNI ngay tại chỗ. Ctrl+Shift đổi Anh/Việt cho mọi app cùng lúc như UniKey, và lệnh `ngosen-toggle` đổi được từ một phím tắt của GNOME. Teencode theo từng app và gõ kéo dài chữ. Khớp đủ tính năng bản fcitx5 trừ những mục ghi ở "Có ở bản fcitx5". Dùng lõi Ngó Sen `ngosen-1.13.1-1`.',
  },
  {
    version: '1.4.1-1',
    date: '18/11/2026',
    summary:
      'Trên GNOME, gõ nhanh ngay sau khi mở Firefox rồi xoá bằng Backspace không còn mất phím hay lộn chữ. Gõ lại dấu thanh sau phụ âm cuối ra đúng chữ, và Brave không còn mất dấu. Menu chọn chế độ gõ đóng như bản fcitx5: phím không có trong menu được gõ ra, click ra ngoài hay để yên 5 giây thì menu đóng. Arch cài được từ AUR. Dùng lõi Ngó Sen `ngosen-1.12.2-1`.',
  },
  {
    version: '1.4.0-1',
    date: '16/11/2026',
    summary:
      'Gõ thừa phím sau từ tiếng Việt không còn làm mất dấu: nhấn Space thì bỏ phím thừa, tách `côngty` thành `công ty` hoặc đổi `nhưg` thành `nhưng`. Nhận các bản sửa của lõi cho Firefox, bảng tính web trên Chrome và app bận trên GNOME; tab Kiểm tra báo đúng hơn trên desktop khác GNOME. Chữ không phải tiếng Việt như `rose` hiện đúng phím đã gõ, và nhấn Backspace trong lúc chờ app báo chữ không còn làm mất dấu. Khay IBus hiện V hoặc E, và mục "Tiếng Việt" trong menu đổi đúng app vừa gõ. Dùng lõi Ngó Sen `ngosen-1.11.2-1`.',
  },
  {
    version: '1.3.0-1',
    date: '12/11/2026',
    summary:
      'Ctrl+Shift và mục Tắt chỉ đổi Anh/Việt cho app đang dùng, như bản fcitx5. Vim mode cho từng app trong menu `, từ bắt đầu bằng `/` giữ nguyên như gõ, gõ Telex quên mũ hoặc móc vẫn ra đúng chữ. Menu ` sắp xếp được theo ý mình, cửa sổ cài đặt có ô tìm và trang "Có gì mới & mẹo", Cứu chữ chạy cả trên Wayland. Dùng lõi Ngó Sen `ngosen-1.10.0-1`.',
  },
  {
    version: '1.2.3-1',
    date: '11/11/2026',
    summary:
      'Ở Gõ Sen, từ bắt đầu bằng chữ hoa gõ bằng Shift không còn mất dấu; bấm Enter sau chữ đang gạch chân đổi dấu và bung gõ tắt như dấu cách. Dùng lõi Ngó Sen `ngosen-1.9.3-1`.',
  },
  {
    version: '1.2.2-1',
    date: '10/11/2026',
    summary:
      'Gõ Sen ở mọi app như bản fcitx5, kể cả app Electron, Chrome và terminal trên X11; biểu tượng và logo giống bản fcitx5; cửa sổ cài đặt không còn cắt chữ. Dùng lõi Ngó Sen `ngosen-1.9.0-1`.',
  },
  {
    version: '1.2.1-1',
    date: '09/11/2026',
    summary:
      'Trên GNOME chỉ còn một nguồn nhập: Ngó Sen tự bỏ "Tiếng Anh (Mỹ)" trùng một lần và luôn gõ trên bàn phím kiểu Mỹ. Ô địa chỉ Chrome và Chromium gõ thẳng khi Gõ Sen như bản fcitx5; cửa sổ cài đặt xếp các mục ở thanh bên trái; tab Kiểm tra báo đúng hơn và dọn được những gì lệnh cài fcitx5 để lại; bản sao lưu ghi rõ bản nào tạo ra. Dùng lõi Ngó Sen `ngosen-1.9.0-1`.',
  },
  {
    version: '1.2.0-1',
    date: '09/11/2026',
    summary:
      'Gõ Sen là mặc định và nhớ cách gõ chọn riêng cho từng app; nhấp Ctrl+Shift đổi Anh/Việt; thêm Cứu chữ, Cứu dấu, gõ tắt khi tiếng Anh, sao lưu và khôi phục, tab Keymap, menu phím `\\`` và tab "Kiểm tra máy" như bản fcitx5; trên Wayland biết app đang gõ qua portal của GNOME. Dùng lõi Ngó Sen `ngosen-1.9.0-1`.',
  },
  {
    version: '1.1.4-1',
    date: '08/11/2026',
    summary:
      'Gõ Sen trên GNOME xoá chữ bằng phím BackSpace khi app báo chữ cũ, kèm extension cho GNOME 50.0–50.3; Gõ Sen hết nuốt phím mũi tên, Home, End bấm ngay sau một chữ. Dùng lõi Ngó Sen `ngosen-1.8.1-1`.',
  },
  {
    version: '1.1.3-1',
    date: '01/11/2026',
    summary:
      'Gõ Sen chạy bằng lõi Ngó Sen và gõ thẳng cả ở app X11, kitty trên X11 gõ được tiếng Việt, menu nguồn nhập đóng đều đặn sau mỗi lần bấm. Dùng lõi Ngó Sen `ngosen-1.7.5-1`.',
  },
  {
    version: '1.1.2-1',
    date: '30/10/2026',
    summary:
      'Sửa màn hình giật khi đổi cửa sổ hay bấm phím Windows trên GNOME X11. Dùng lõi Ngó Sen `ngosen-1.7.0-1`.',
  },
  {
    version: '1.1.1-1',
    date: '29/10/2026',
    summary:
      'Sửa chữ lặp ở ô địa chỉ Chrome khi bật Gõ Sen, thêm mục "Lưu nhật ký gõ" để gửi kèm báo lỗi. Dùng lõi Ngó Sen `ngosen-1.7.0-1`.',
  },
  {
    version: '1.1.0-1',
    date: '29/10/2026',
    summary:
      'Biểu tượng mới, Super+Space chạy đúng trên GNOME 46, Backspace mở lại chữ vừa gõ để sửa dấu; có gói COPR và openSUSE. Dùng lõi Ngó Sen `ngosen-1.7.0-1`.',
  },
  {
    version: '1.0.0-1',
    date: '27/10/2026',
    summary:
      'Bản đầu tiên của Ngó Sen cho GNOME, dùng lõi Ngó Sen `ngosen-1.6.1-1`.',
  },
];

// `also`: sections that belong to a key without living under its address.
export const NAV: { href: string; label: string; also?: string }[] = [
  { href: '/tinh-nang/', label: 'Tính năng' },
  { href: '/cai-dat/', label: 'Cài đặt' },
  { href: '/huong-dan/', label: 'Hướng dẫn' },
  { href: '/linux/', label: 'Linux', also: '/ngo-sen-cho-gnome/' },
  { href: '/ngo-sen-cho-windows/', label: 'Windows' },
  { href: '/ngo-sen-cho-android/', label: 'Android' },
  { href: '/bian/', label: 'BiAn' },
  { href: '/blog/', label: 'Blog' },
  { href: '/en/', label: 'English' },
];
