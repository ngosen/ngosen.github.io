# Ngó Sen website

Static Astro site for `ngosen.github.io`. Product context is in `PRODUCT.md`; the visual system is in
`DESIGN.md`. Read both before changing a page.

## Commands

Defined in `package.json`: `npm run dev`, `npm run build`, `npm run check:telex`, `npm run check:bian`. There is no linter
or unit-test runner; `npm run build` type-checks content frontmatter and fails on a broken page.

## Rules that are easy to break

- Every factual claim on the site comes from the main branch of the main repository (`README.md`,
  `CHANGELOG.md`, `TU-DUNG.md`, `install.sh`, `packaging/release-notes.md` in `ngosen/ngosen`). Do not
  add numbers, tested systems or dates that are not there. "Builds" is not "works": keep the tested levels exact.
- `src/data/site.ts` mirrors the release notes of the main repository. Change them together. On each
  release, add an entry at the top of `RELEASES` (user-visible changes only, picked from
  `CHANGELOG.md`); the home page shows the first three changes of the first entry, so put the headline
  changes first, and `/ban-phat-hanh/` lists them all.
- Pull requests up to release 1.0.0-1 live in the archived fork `ngosen/ngosen-fork-archive`; the
  repository was recreated outside the old fork network and numbers its pull requests from #1
  again. Old entries carry `prRepo: ARCHIVE_REPO`; new release entries leave it out.
- Page text is Vietnamese except for `/en/` and `/en/typing-without-preedit/`; code, comments and commit messages are English.
  The bilingual typing-without-preedit page takes facts from `docs/typing-without-preedit.md` on `main` of the main repository, including how Ngó Sen deletes text (maintainer-approved exception, 20 October 2026).
- `/linux/` is the page for Linux, reached from the "Linux" nav key: the two editions side by side, tested distros, the
  install command, typing modes, the settings window and the list of what is not fixed. The home page keeps only what
  concerns every platform; Linux-only content goes to `/linux/`. The home page forwards its old anchors there.
- On phones the home page and `/linux/` have a strip of section keys (`PageStrip.astro`). Four keys at most, and no
  label that the site menu already uses.
- `/ngo-sen-cho-gnome/` is the section for the IBus edition ("Ngó Sen bản IBus"): an overview, an install page,
  a releases page and a usage guide, listed in `GNOME_PAGES` and `GNOME_GUIDE` (`src/data/site.ts`) and reached
  from `/linux/`, whose nav key stays lit there. Its facts come from `README.md` and `CHANGELOG.md` on `main` of
  `ngosen/ibus-ngosen` (maintainer-approved exception, 28 October 2026, renewed 9 November 2026).
  `IBUS_RELEASES` copies the opening paragraph of each entry in that changelog; add one per release there.
  Guide pages use `Guide.astro` with `edition="gnome"` and follow the usage-guide rules below; their
  screenshots are named `gnome-*`. The IBus card on `/linux/` and the ledes of `/cai-dat/` and `/huong-dan/`
  point to the section. Neither edition is presented as the better one. install.sh installs the fcitx5
  edition by default and the IBus edition with --ibus (since 1.9.1); the install guide describes the
  edition choice, everything else on /cai-dat/ and /huong-dan/ describes the fcitx5 edition.
- `/ngo-sen-cho-windows/` is the section for "Ngó Sen cho Windows" (repository `ngosen/wingosen`; never call
  the product wingosen): an overview, an install page and a releases page, listed in `WIN_PAGES`
  (`src/data/site.ts`) and reached from the "Windows" nav key. Its facts come only from `README.md` on `main` of
  `ngosen/wingosen` and the notes of its published GitHub releases (maintainer-approved exception, 17 December
  2026). `WIN_RELEASES` copies the summary of each release's notes; add one per release there, only after the
  release is public. Say only what the README says about testing. The chooser on the home page, the scope note
  and the ledes of `/cai-dat/` and `/huong-dan/` point to the section. No edition is presented as the better
  one, and the Windows pages do not compare Ngó Sen with other Windows input methods; stating that the
  installer removes other Vietnamese keyboards and that “Kiểm tra máy” warns about other running Vietnamese
  input programs is fine. Do not say a setup file is signed, or credit a signing service, unless its release
  notes say so: the SignPath Foundation application was declined in December 2026. The usage guide pages describe the Linux fcitx5 edition.
- `/ngo-sen-cho-android/` is the page for "Ngó Sen cho Android" (repository `ngosen/angosen`; never call the product
  angosen), reached from the "Android" nav key. Its facts come only from `README.md` on `main` of `ngosen/angosen` and
  the notes of its published releases (maintainer-approved exception, 25 December 2026). On each release, update
  `ANDROID_RELEASE` and the page once the release is public. The app is PolyForm Noncommercial: never call it open
  source. It has no network permission, but voice input goes through Google and learned words can go into Android's
  backup, so do not write that nothing leaves the phone. Name no tested phones. Do not label the edition or swipe
  typing as experimental (maintainer's decision, 25 December 2026). `SHARED_HIGHLIGHTS` covers Linux and Windows only.
- `/bian/` is the practice page for BiAn, a typing method that is not in any release yet (maintainer-approved exception,
  28 December 2026). It is one file built from `src/bian/` by `src/pages/bian/index.html.ts`, outside the
  site layout; it takes the menu from `NAV` and the site fonts, and repeats the key styles of `SiteHeader.astro`. Its key
  table must fit one screen on a laptop (1280×800) and a common phone (360×740). It is in the nav and the sitemap (`customPages` in `astro.config.mjs`) at the maintainer's request, and says at the
  top that BiAn only works on that page until a release has it. Say "fewer keys", never "faster": nobody has been timed. `#bai-1` to `#bai-8` open the lessons and
  must not change. Its counts come from Ngó Sen's own licensed tables, credited in its footer; never bring back counts
  from text without a licence. Run `npm run check:bian` after a change.
- The home page hero lists `SHARED_HIGHLIGHTS`: features stated in both the README of `ngosen/ngosen` and
  the README of `ngosen/wingosen`, with examples both give (maintainer-approved, 17 December 2026); the first
  three link to the blocks below the hero. Do not list typing without an underline there: some Windows apps still show one (maintainer, 28 December 2026). “Gõ tắt cả tin nhắn” comes from the release notes of 1.23.0-1 and Windows 1.8.1
  (maintainer-approved, 27 December 2026); it is in the fcitx5, IBus (since 1.15.0-1) and Windows editions, and names no chat apps. Check it when either README changes. Its install strip has the Linux command and rows linking to the
  Windows and Android install steps; the Linux copy key stays the only ribbon key.
- `/go-tieng-viet-lan-tieng-anh/` and the blocks under the hero (`HomeFeatures.astro`) cover Linux and Windows
  together. Their examples come from `src/data/feature-steps.json`; the "Chỉ ghép dấu Telex" line is Ngó Sen's own
  core with English detection off, never another input method. Do not call it automatic English/Vietnamese
  switching: the keyboard stays Vietnamese.
- The site must not imply support or a team. The intro, highlights and the scope note (`SCOPE`) mirror
  the top of the README; the scope note's sentence on the GNOME edition comes from the top of its README. Do not mention vibecoding (dropped at the maintainer's request).
- Wherever Gợi ý chữ (word suggestions) is introduced, say not to expect much from it, since typing on a
  computer keyboard differs from a touch keyboard, and that people who find it useful can open an issue
  to report bugs or suggest improvements (maintainer-approved exception, 8 December 2026).
- The site has no roadmap page (removed at the maintainer's request). Nothing on the site promises
  future work or shows a date for it.
- The footer credits bamboo-core and links to the credits section of the main README, which names fcitx5-lotus,
  VMK and the other sources (maintainer's decision, 2 January 2027). No comparison page, no "forked from" lines,
  no instructions aimed at fcitx5-lotus users. Old `lotus` file names stay only where a command needs them.
- Since 1.1.0 installed names are `ngosen` (`ngosen*.conf`, `fcitx5 --verbose ngosen=4`). Show `lotus`
  names only for versions before 1.1.0 and for moving off them.
- Vietnamese page text keeps common technical terms in English: file, repo, script, test, build,
  source, release, version, changelog, roadmap, hash/SHA-256, distro, app, container, key names such as Backspace, and input-method terms: uinput server, preedit, surrounding text, commit, forward key. Translate lỗi,
  cài đặt, gỡ, cập nhật, thư mục, cấu hình, máy ảo, gói.
- A release number is a "version" ("version 1.4.2", "version thử", "version sửa lỗi"), as in the main
  repository; "bản" stays where it means something else (bản gốc, bản snap, bản IBus, bản sửa, bản build).
- One name per concept across every page and post: "service" (not "dịch vụ"), "uinput server" (not
  "chương trình chạy ngầm"), "module" (not "mô-đun"), "compositor" (not an unexplained "WM"), "click"
  for the mouse and "bấm" for keys, "test" and "lỗi" (not "thử", "hỏng") when talking about checking
  apps, and upstream spellings such as Xwayland. The tested-level labels ("Đã thử tới đâu") stay as
  they are until the maintainer decides.
- Avoid machine-sounding Vietnamese: no explanatory analogies for technical readers, no empty "không
  phải X mà là Y" contrasts, no dramatic closing lines, no "Label: phrase" headings. The patterns and
  rewrites are listed in the `vietnamese-writing` skill (`references/ai-tells.md`).
- `public/telex/telex.wasm` is a build output kept in the repository. Rebuild it with
  `tools/telex-wasm/build.sh`, then run `npm run check:telex` and
  `node tools/telex-wasm/demo-steps.mjs`. It is the Rust bamboo-core with the settings of
  `default_config()` in `bamboo-rs/` of the main repository; keep the version and settings in step.
- `/tinh-nang/` (`src/pages/tinh-nang.astro`) takes every fact from `README.md`, `CHANGELOG.md`,
  `settings-gui/core/catalog.py`, `settings-gui/core/whats_new_content.py`, `src/ngosen-config.h`,
  `src/core/ngosen-options.h`, `po/vi.po` and `docs/ai-guide.md` on `main` of `ngosen/ngosen` (no
  unreleased `next`/`patch` rules, no "Experiment" options, no "(thử nghiệm)" labels). Typing
  examples use `TypedExample.astro` reading `src/data/feature-steps.json` by id; never hand-write
  step outputs. Regenerate `src/data/feature-steps.json` with `tools/feature-steps/build.sh` on
  each release.
- Ribbon red (`--ribbon`) is reserved for the install copy key, the caret, the "not fixed" mark,
  focus and selection, and the line under the current page's nav key. Tested levels are told apart
  by the stamp's outline, never by colour alone.
- Animate only `transform`, `opacity` and `box-shadow`, and keep the reduced-motion path working.
- Blog comments come from giscus (`src/components/Comments.astro`): one GitHub Discussion per post in
  the Announcements category of `ngosen/ngosen.github.io`, matched by URL path. Renaming a post's slug
  starts a new, empty thread.
- `public/og.png` is the link preview image, rendered from `tools/og/card.html` by
  `tools/og/render.sh`. It shows only the app icon (`io.github.ngosen.NgoSen.Settings.svg` in the main
  repository), since the link card already shows the page title and description as text; re-render it
  when the icon changes. Small previews (Facebook comments, chat apps) crop the centre 630×630 square,
  so the icon stays inside it. After re-rendering, bump the query in `OG_IMAGE` (`src/data/site.ts`)
  so caches fetch the new image.
- The install guide is two pages, `/cai-dat/` (what most machines need) and `/cai-dat/nang-cao/`
  (manual download, preview builds, building from source, NixOS), listed in `INSTALL_PAGES`. A page
  with a `toc` gets the on-page index (`src/components/OnThisPage.astro`); keep its entries in step with
  the page's `h2`/`h3` ids. A section that moves between the two keeps its id and goes into the
  `moved` list at the end of `cai-dat.astro`, so old `/cai-dat/#…` links still land on it.

## Usage guide

`/huong-dan/` explains how to use Ngó Sen once it is installed, one task per page. It is Vietnamese
only. These rules add to the ones above:

- Sources: page, tab, button and option names are the Vietnamese strings the settings window shows,
  from `po/vi.po` and `settings-gui/` on `main` of `ngosen/ngosen`; the options are defined in
  `src/ngosen-config.h`. What an option does comes from `CHANGELOG.md` and `README.md`. Quote a UI
  string exactly, in “…”.
- Every step is carried out on a virtual machine with a released package before it is written. A step
  that was not tried stays out.
- Name a page after the task ("Gõ tắt một cụm từ hay dùng"), and give the path in the window as well,
  as a sentence: Vào “Cài đặt Ngó Sen › Gõ tắt & Từ điển › Gõ tắt”.
- Numbered steps, about five at most; one or two screenshots per page, light/dark pairs taken from the
  real window. Reusing a screenshot from another page is fine.
- Pages use `src/layouts/Guide.astro`, steps go in `<ol class="steps">`, and screenshots go through
  `src/components/Shot.astro` with a caption naming the system and the version shown. New screenshots
  are named `guide-*` in `public/screenshots/`.
- The pages and their order are listed in `GUIDE` (`src/data/site.ts`), grouped as on `/huong-dan/`;
  the previous/next keys at the end of each page follow that order.
- Leave out the hidden "Experiment" options, how fixes work inside, and internal measurements. An option
  the window marks as "(thử nghiệm)" is described as experimental.
- Typing comes first: turning Vietnamese on and off, input method, typing modes and emoji, then marks
  and spelling, then macros, then customising, then reporting a bug.

## Keeping up with the main repository

`RELEASING.md` in `ngosen/ngosen` lists what to update after each merged PR and each release; the
website is the last step of both lists. This section is the website side.

Two rules apply to every update:

- `/en/` follows the Vietnamese pages. When a page changes for a new release or a new README, change
  `src/pages/en.astro` in the same commit.
- Blog posts must not contradict the latest release. On each release, search `src/content/blog/` for
  version numbers and for wording such as "bản tiếp theo", "bản kế tiếp" or "bản hiện tại". Correct the
  text, or add an `outdated` note when the post describes an older state on purpose.
- When a post's content changes (new facts, a rewritten section, an `outdated` note), set `updatedDate`
  in its frontmatter; the sitemap and the post's structured data read it. Copy edits leave it alone.

After a merged PR, before any release: change the site only when users can see the change or the
README's scope changed (`SCOPE`). Never present unreleased work as a new version.

When a version is released, in this order:

1. Start only after the release is public and marked Latest on GitHub.
2. Add an entry at the top of `RELEASES` in `src/data/site.ts`: user-visible changes only, picked from
   `CHANGELOG.md`. The version, date and download links on every page derive from that entry.
3. Update the tested levels in `DISTRIBUTIONS` from `packaging/release-notes.md`.
4. If the README changed, update the intro, highlights and scope note (`TAGLINE`, `HIGHLIGHTS`,
   `SCOPE`).
5. Update `/en/` and the blog posts as described above. Update `/tinh-nang/` if user-visible
   features changed, and regenerate `src/data/feature-steps.json` with `tools/feature-steps/build.sh`
   when typing behaviour changed. If the settings window changed (a renamed page, button or option,
   a new option), check the `/huong-dan/` pages that show it.
6. Run `npm run build`, check the changed pages, then ask the maintainer for approval before pushing
   to `main`.

When the IBus edition (`ngosen/ibus-ngosen`) releases, once the release is public: add its entry at the
top of `IBUS_RELEASES`, bring the `/ngo-sen-cho-gnome/` pages in line with its README, and if its settings
window changed, check the GNOME guide pages that show it. Then build and ask for approval as above.

When Ngó Sen cho Windows (`ngosen/wingosen`) releases, once the release is public: add its entry at the top
of `WIN_RELEASES` from the release notes, bring the `/ngo-sen-cho-windows/` pages in line with its README, then
build and ask for approval as above.

## Publishing

The site lives in `ngosen/ngosen.github.io`; every push to `main` builds and deploys it through
`.github/workflows/deploy.yml`. Pushing to `main` therefore publishes: do it only with the
maintainer's explicit approval, and only after the release the site describes is public.
