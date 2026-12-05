# OKI — Web Engineer Portfolio

エンジニア歴10年の経験、個人制作、開発への取り組みを紹介するポートフォリオです。実務経験の詳細は別資料で共有し、掲載作品は個人開発と明記しています。

## セットアップ

```bash
npm ci
npm run dev
```

http://localhost:3000 を開いて確認します。

## 構成と更新

- `app/page.tsx`: トップページ。節の並び順を決めます。
- `app/_components/`: 各節の部品。文章は各部品の中で管理します。
  - `works.ts`: 作品データと絞り込みの項目。作品の追加・修正はここです。
  - `portfolio.module.css`: トップページの配色・レイアウト・動き・レスポンシブ対応。
  - `Loader.tsx` / `loader.module.css`: ローディング。
- `app/layout.tsx`: 日本語設定、フォント、メタデータ、GTM。
- `public/img/works/`: 作品の画面画像。`works.ts` の `image` に指定した作品だけに表示します（指定がなければ画像なしの行になります）。
- `/lp`: 既存の別ランディングページ。

Next.js App Router / TypeScript / CSS Modules を使用（`/lp` は Tailwind CSS v4）。クライアントコンポーネントは、作品の絞り込み・開閉と、スクロールフェードに使っています。GTMを利用する場合のみ `.env.local` に `NEXT_PUBLIC_GTM_ID` を設定してください。

## デザイン方針

薄グレーと墨の2色、ゴシック体（欧文は Jost、和文は Zen Kaku Gothic New）、大きな見出し、広い余白で構成します。区切りは細い線と余白で作り、角丸・影・背景の模様は使いません。テーマ切り替えはありません。

動きは、ローディング、見出しの出現、作品の行のホバー、スクロールフェードです。ローディングは同じタブでの訪問中に最初の1回だけ表示し、クリックかキー操作で飛ばせます（もう一度見るには `sessionStorage` の `oki-intro-seen` を削除します）。

キーボードフォーカス、本文へのスキップリンク、動きを減らす設定に対応しています。外部作品は新しいタブで開き、メールリンクは端末のメールアプリを起動します。

## 検証

```bash
npm run lint
npx tsc --noEmit
npm run build
```
