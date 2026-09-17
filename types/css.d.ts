/**
 * グローバルCSSの副作用インポート（例: `import './globals.css'`）用の型宣言。
 *
 * Next.js が同梱する型定義（next/types/global.d.ts）は `*.module.css` しか宣言していない。
 * TypeScript は既定では副作用インポートの解決を検査しないため素の `tsc` は通るが、
 * `noUncheckedSideEffectImports` を有効にした環境（新しめの TypeScript を使うエディタなど）では
 * 「'./globals.css' の副作用インポートに対するモジュールまたは型宣言が見つかりません」になる。
 *
 * 中身は Next 側の `*.module.css` の宣言と同一にしてあるので、
 * パターンの解決がどちらに倒れても CSS Modules の型は変わらない。
 */
declare module '*.css' {
	const classes: { readonly [key: string]: string };
	export default classes;
}
