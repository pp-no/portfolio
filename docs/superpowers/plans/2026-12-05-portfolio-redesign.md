# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** トップページを薄グレーと墨の「大きな見出し」レイアウトに作り替え、ローディングと程よい動き、作品の実画面画像を加える。

**Architecture:** 今のセクション部品を残し、`portfolio.module.css` と必要な部分の構造を書き換える。ローディングはサーバーコンポーネント + 描画前に実行するインラインスクリプト + CSSアニメーションで作り、Reactの状態を持たない。作品データは `works.ts` に分け、1件の行を `WorkRow` にまとめる。

**Tech Stack:** Next.js 15.5 (App Router) / React 19.1 / TypeScript / CSS Modules / `next/image`

**Spec:** `docs/superpowers/specs/2026-12-05-portfolio-redesign-design.md`(実装前に必ず読む)

## Global Constraints

- 依存パッケージを追加・更新しない。`package.json` と `package-lock.json` の未コミット変更には触れず、コミットにも含めない。
- `/lp`、文章、metadata、GTM は変更しない。
- 色: 背景 `#f3f3f1`、文字 `#141414`、補助テキスト `#444444`、区切り線 `#cfcfcc` (1px)、ローディング `#0c0c0c` / `#ffffff`。
- フォント: 欧文 Jost、和文 Zen Kaku Gothic New。Google Fonts の `<link>` 配信(`next/font` は使わない)。
- 角丸、影、ドット柄、グラデーション、すりガラス、絵文字を使わない。
- `prefers-reduced-motion: reduce` では、ローディング・見出し・ホバー・フェードの動きをすべて止める。
- インデントはタブ、シングルクォート(`.prettierrc.js` に合わせる)。
- コミットは okiさんが指示した場合のみ行う。`main` の上なら先に作業ブランチを作る。指示がなければ各 Task の Commit ステップは飛ばす。
- テストの仕組みはなく、追加もしない。各 Task は静的検査とブラウザでの確認で合否を判定する。

静的検査(以下「静的検査」):

```bash
npm run lint && npx tsc --noEmit && npm run build
```

期待値: 終了コード 0。lint の警告は変更前より増えていないこと。`npm run build` は開発サーバーを止めてから実行する。

## Review Focus

1. `sessionStorage` が例外を投げる環境: ローディングを出さず、本文がそのまま読める(Task 4)。
2. JavaScript の読み込みに失敗、または無効: 黒い画面が残らない(Task 4)。
3. 初回訪問で `/#contact` に直接来る: ローディングの後、指定の位置が表示される(Task 4)。
4. 画像がない、または撮影できなかった作品: 壊れた画像や空の枠が出ず、行が崩れない(Task 2, 5)。
5. 375px 幅で長い題名やタグ: 横スクロールが出ない(Task 2, 3)。

---

### Task 1: 基準の記録と作品データの分離

**Files:**
- Create: `app/_components/works.ts`
- Modify: `app/_components/WorksSection.tsx`

**Interfaces:**
- Produces: `export type Work`(今の型に `image?: string` を追加し、`tone` を削除)、`export const WORKS: Work[]`、`export const FILTERS: { key: string; label: string }[]`

- [ ] **Step 1: 変更前の画面を記録する**

開発サーバーを起動する(`.claude/launch.json` がなければ、`npm run dev`・ポート3000の設定を作る)。`/` と `/lp` を 1280px と 375px で撮影し、後で比較できるようにする。コンソールの既存エラーも控える。

- [ ] **Step 2: `works.ts` を作り、型・`WORKS`・`FILTERS` を移す**

文章は1文字も変えない。`tone` は使っている箇所(kindPill の `style`)ごと削除する。

- [ ] **Step 3: 文章が変わっていないことを確認する**

```bash
diff <(git show HEAD:app/_components/WorksSection.tsx | sed -n '/^const WORKS/,/^];/p' | grep -v 'tone:') <(sed 's/^export //' app/_components/works.ts | sed -n '/^const WORKS/,/^];/p')
```

期待値: 出力なし。

- [ ] **Step 4: 静的検査を実行する**

- [ ] **Step 5: Commit**

```bash
git add app/_components/works.ts app/_components/WorksSection.tsx
git commit -m "【ポートフォリオ】作品データを分離。"
```

---

### Task 2: 作品一覧を横長の行にする

**Files:**
- Create: `app/_components/WorkRow.tsx`
- Modify: `app/_components/WorksSection.tsx`, `app/_components/portfolio.module.css`

**Interfaces:**
- Consumes: Task 1 の `Work`, `WORKS`, `FILTERS`
- Produces: `export default function WorkRow(props: { work: Work; open: boolean; onToggle: () => void }): JSX.Element`。`.portfolio` に CSS変数 `--paper` `--sub` `--line` `--en`(`'Jost', var(--jp)`)

- [ ] **Step 1: CSS変数を追加し、`WorkRow` を実装する**

行の構成:
- 左: 種別と年、題名、ひとこと、技術タグ、操作。右: 画像(`work.image` がある場合だけ)。画像がなければ左が全幅になる。
- 画像は `next/image`、`width={1280}` `height={720}`、`sizes="(max-width: 720px) 100vw, 360px"`、`alt` は `` `${work.title} の画面` ``。
- `featured` の行: `body` と「つくった理由」(`reason`)を常に表示。開閉ボタンなし。
- それ以外: 「くわしく」/「閉じる」ボタン(`aria-expanded`、`aria-controls={`work-detail-${work.id}`}`)で `body`・課題・取り組んだこと・この技術を選んだ理由を開閉。
- 外部リンク: `` `${work.linkLabel ?? '開いてみる'} ↗` ``、`target="_blank"`、`rel="noopener noreferrer"`。

- [ ] **Step 2: `WorksSection` を1つの一覧にする**

`WORKS.filter(match)` を順に `Reveal` で包んだ `WorkRow` にする。2段構成と「上の2つにまとまっています」の表示を削除する。絞り込みの状態と見出し・リード文は今のまま。

- [ ] **Step 3: 行のスタイルを書く**

- 行は上に1px の `--line`。2列は `minmax(0, 1fr) minmax(240px, 360px)`、720px 以下は縦並び(画像が上)。
- 題名は `clamp(24px, 3.4vw, 40px)`。画像の枠は `aspect-ratio: 16 / 9` と `overflow: hidden`。
- `.workRow:hover` と `.workRow:focus-within` で、題名が `translateX(12px)`、画像が `scale(1.06)`。reduced motion では transition も transform もなし。
- `.featured*` `.other*` `.kindPill` `.reason*` など、使わなくなったクラスを削除する。

- [ ] **Step 4: ブラウザで確認する**

- 絞り込みごとの件数: すべて 6 / フロント 4 / フルスタック 4 / Next.js 2 / Nuxt.js 2 / TypeScript 5 / Java 1 / Ruby 1。
- 4件の「くわしく」が開閉する。6件のリンク先が `works.ts` の `url` と一致する。
- 375px で `document.documentElement.scrollWidth <= window.innerWidth` が `true`。
- 画像はまだ指定していないので、壊れた画像や空の枠がない。

- [ ] **Step 5: 静的検査を実行する**

- [ ] **Step 6: Commit**

```bash
git add app/_components
git commit -m "【ポートフォリオ】作品一覧を横長の行に変更。"
```

---

### Task 3: 全体の見た目と並び順

**Files:**
- Modify: `app/layout.tsx`, `app/page.tsx`, `app/_components/portfolio.module.css`, `app/_components/` の `SiteHeader.tsx` `HeroSection.tsx` `StorySection.tsx` `SkillsSection.tsx` `WaySection.tsx` `ContactSection.tsx` `SiteFooter.tsx`

**Interfaces:**
- Consumes: Task 2 の CSS変数
- Produces: `HeroSection` の見出しは、論理行ごとに `<span className={styles.line}><span className={styles.lineInner}>…</span></span>`(3行)

- [ ] **Step 1: フォントと色を切り替える**

- `layout.tsx` の href を `https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;700&family=Zen+Kaku+Gothic+New:wght@400;500;700;900&display=swap` にする。
- `.portfolio` の背景を `--paper` にしてドット柄を削除する。`--cream` `--card` `--cream-alt` `--yellow` `--red` `--green` `--blue` `--reason-bg` `--reason-label` `--hand` `--note` などの旧変数を削除する。`--body-text` と `--muted` は `--sub` にまとめる。

- [ ] **Step 2: 並び順とナビを変える**

- `page.tsx`: Hero → Works → Story → Skills → Way → Contact。
- `SiteHeader` の `navItems`: `#work` つくったもの、`#story` これまで、`#way` 働き方。右端の「ご相談はこちら」(`#contact`)は残す。固定表示は残す。

- [ ] **Step 3: 各部分を設計書 5.3 の通りにする**

- Hero: 見出しの文言は `Webの現場で10年、` / `「つくって終わり」にしない` / `仕事をしてきました。`。`.marker` を削除。`.nowrapBlock` は残し、375px で語の途中の不自然な折り返しがないようにする。字は `clamp(32px, 5.4vw, 62px)`、900。受付状況・リード文・3リンクは文言を変えない。リンクは下線付きテキスト。
- Story: `tone` と `timelineDot` を削除し、左に時期・右に本文の行を線で区切る。
- Skills: 線を `--line` の1pxにする。背景色の帯をなくす。
- Way: `color` を削除し、番号は `--en` の墨。「正直にお伝えすると」は上下の線。
- Contact: 赤いパネルをなくし背景色のまま大きな見出し。`meta` を `['フルリモート（日本）', '稼働：ご相談ください']` にする。
- Footer: 背景を塗らず、上に線。文言は今のまま。
- 共通: `border-radius`、`box-shadow`、`backdrop-filter` を削除。`.skipLink` は残し、リンクとボタンの `:focus-visible` は `outline: 2px solid var(--ink)`。

- [ ] **Step 4: 削除漏れを確認する**

```bash
grep -rnE 'Kurenaido|Shantell|radius|box-shadow|radial-gradient|linear-gradient|backdrop|--(cream|yellow|red|green|blue|hand|note)' app/layout.tsx app/_components
```

期待値: 出力なし。

- [ ] **Step 5: ブラウザで確認する**

- 1280px と 375px で全セクションを撮影し、崩れと横スクロールがない。
- ナビの4項目がそれぞれの節に移動し、固定ヘッダーに見出しが隠れない(隠れるなら節に `scroll-margin-top` を付ける)。
- Tab キーでスキップリンクが現れ、リンクとボタンのフォーカスが見える。
- `/lp` が Task 1 の撮影と変わらない。

- [ ] **Step 6: 静的検査を実行する**

- [ ] **Step 7: Commit**

```bash
git add app/layout.tsx app/page.tsx app/_components
git commit -m "【ポートフォリオ】デザイン刷新。"
```

---

### Task 4: ローディングと見出しの出現

**Files:**
- Create: `app/_components/Loader.tsx`, `app/_components/loader.module.css`
- Modify: `app/page.tsx`, `app/layout.tsx`, `app/_components/HeroSection.tsx`, `app/_components/portfolio.module.css`

**Interfaces:**
- Consumes: Task 3 の `.line` / `.lineInner`
- Produces: `export default function Loader(): JSX.Element`(`'use client'` を付けない)。`<html data-intro="play" | "skip">`。CSS変数 `--intro-delay`

- [ ] **Step 1: `Loader` を実装する**

`page.tsx` の `.portfolio` の最初の子に置く(`/` だけに出る)。出力は、先にインラインスクリプト、次にローディングの要素(`aria-hidden="true"`、中身は `OKI` と線)。スクリプトは描画前に判定する必要があるので、次の通りにする。

```js
(function () {
	try {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (sessionStorage.getItem('oki-intro-seen')) return;
		sessionStorage.setItem('oki-intro-seen', '1');
	} catch (e) {
		return;
	}
	var root = document.documentElement;
	root.dataset.intro = 'play';
	function skip() {
		root.dataset.intro = 'skip';
		stop();
	}
	function stop() {
		document.removeEventListener('click', skip);
		document.removeEventListener('keydown', skip);
	}
	document.addEventListener('click', skip);
	document.addEventListener('keydown', skip);
	setTimeout(stop, 2800);
})();
```

`layout.tsx` の `<html>` に `suppressHydrationWarning` を付ける(スクリプトが属性を足すため)。

- [ ] **Step 2: ローディングのスタイルを書く**

- 初期値は `display: none`。`:global(html[data-intro='play']) .loader` のときだけ `display: flex`。これでJavaScript無効・失敗時は出ない。
- `position: fixed; inset: 0; z-index: 200`、背景 `#0c0c0c`、文字 `#ffffff`。
- `OKI`: 欧文、`letter-spacing: .5em`、0.6s でフェードイン。
- 線: 幅140px・高さ1px。下地は25%の白、上の白線が `scaleX(0→1)`、1.7s `cubic-bezier(.6,0,.2,1)`、遅延0.3s。
- 画面全体: 遅延2.2s、0.6s で `opacity: 0` と `visibility: hidden`(`forwards`)。

- [ ] **Step 3: 見出しとヒーローの出現を付ける**

- `.portfolio` の `--intro-delay` は `0s`。`:global(html[data-intro='play']) .portfolio` では `2.5s`。
- `.line` は `display: block; overflow: hidden`(文字の下端が切れない余白を付ける)。
- `.lineInner` は `translateY(105%) → none`、0.9s `cubic-bezier(.2,.8,.2,1)`、`both`。遅延は `var(--intro-delay)` に行ごと 0.15s を足す。
- `HeroSection` の見出し以外は `Reveal` をやめ、フェードのCSSアニメーションにする。遅延は `calc(var(--intro-delay) + .45s)`。
- reduced motion ではアニメーションなし。

- [ ] **Step 4: ブラウザで確認する**

ページ内で次を実行する:

```js
sessionStorage.removeItem('oki-intro-seen'); location.reload();
```

- 読み込み直後: `document.documentElement.dataset.intro === 'play'`。黒い画面の後、約3秒で見出しが現れる。本文が先に一瞬見えない。
- もう一度再読み込み: `dataset.intro` が `undefined` で、黒い画面が出ない。
- キーを削除して再読み込みし、クリックですぐ消える。キー操作でも同様。クリックで下のリンクが開かない。
- キーを削除してから `/#contact` を開くと、ローディングの後に「ご相談」が見える。
- コンソールにエラーとハイドレーション警告がない。
- `/lp` に黒い画面が出ない。

- [ ] **Step 5: 出ないはずの条件を確認する**

- JavaScript を無効にして `/` を開く: 黒い画面がなく、本文が読める。
- 動きを減らす設定にして開く(ブラウザのエミュレーション。できる道具がなければ、okiさんに macOS の「視差効果を減らす」で確認してもらい、未確認と報告する): 黒い画面も動きもない。
- サイトのストレージをブロックして開く: 黒い画面がなく、本文が読める。再現できなければ `try/catch` のコード確認にとどめ、その旨を報告する。

- [ ] **Step 6: 静的検査を実行する**

- [ ] **Step 7: Commit**

```bash
git add app/layout.tsx app/page.tsx app/_components
git commit -m "【ポートフォリオ】ローディングと見出しの演出を追加。"
```

---

### Task 5: 作品の実画面画像

**Files:**
- Create: `public/img/works/devscope.webp`, `next-todo.webp`, `nuxt-todo.webp`, `news.webp`, `ec.webp`
- Modify: `app/_components/works.ts`

**Interfaces:**
- Consumes: `Work.image?: string`(値は `/img/works/<id>.webp`)

- [ ] **Step 1: 5件を撮影する**

各作品の `url` を 1280×720 で開き、表示が終わってから WebP で保存する(Chrome DevTools 系の撮影ツールは保存先と形式を指定できる)。ファッションECは初回表示に数十秒かかる。ログインや入力はしない。開けないものは撮らずに報告する。

- [ ] **Step 2: 画像を1枚ずつ目で確認する**

個人情報、不適切な投稿、エラー画面が写っていれば使わない。Todo は誰でも書き込める。**ニュース記事表示は外部の見出しが写るので、okiさんに画像を見せて許可をもらってから使う。** 許可がなければ画像なしのままにする。

- [ ] **Step 3: サイズを確認し、`works.ts` に `image` を追加する**

```bash
sips -g pixelWidth -g pixelHeight public/img/works/*.webp
```

期待値: 幅 1280 以上、縦横比 16:9。`image` は採用した画像の作品だけに付ける。`daily` には付けない。

- [ ] **Step 4: ブラウザで確認する**

画像付きの行と画像なしの行(DailyReport)が両方崩れない。1280px と 375px で横スクロールがない。ホバーと Tab フォーカスで画像と題名が動く。

- [ ] **Step 5: 静的検査を実行する**

- [ ] **Step 6: Commit**

```bash
git add public/img/works app/_components/works.ts
git commit -m "【ポートフォリオ】作品の画面画像を追加。"
```

---

### Task 6: README と最終確認

**Files:**
- Modify: `README.md`

- [ ] **Step 1: 「構成と更新」「デザイン方針」を現状に合わせる**

構成: `app/page.tsx`(並び)、`app/_components/`(各節、`works.ts` が作品データ、`portfolio.module.css` がスタイル、`Loader.tsx`)、`public/img/works/`。方針: 薄グレーと墨、大きな見出し、ローディングは同じタブで1回、動きを減らす設定に対応。存在しない `app/page.module.css` と Minimal Gallery の記述を消す。

- [ ] **Step 2: 設計書の完了条件 1〜9 を順に確認する**

結果を条件ごとに「OK / NG / 未確認」で報告する。

- [ ] **Step 3: 変更範囲を確認する**

```bash
git status --short
```

期待値: `app/(marketing)/` の変更がない。`package.json` と `package-lock.json` は作業前の差分のまま。

- [ ] **Step 4: Commit**

```bash
git add README.md docs/superpowers
git commit -m "【ポートフォリオ】READMEと設計資料を更新。"
```
