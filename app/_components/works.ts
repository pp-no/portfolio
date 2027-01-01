export type Work = {
	id: string;
	featured?: boolean;
	year?: string;
	kind: string;
	title: string;
	punch: string;
	url: string;
	/** デモがない作品は GitHub に飛ばすので、文言を作品ごとに持つ */
	linkLabel?: string;
	/** 画面キャプチャ（public からのパス）。ない作品は画像なしの行になる */
	image?: string;
	stack: string[];
	tags: string[];
	body: string;
	/** featured のみ */
	reason?: string;
	/** others のみ（開閉パネル） */
	problem?: string;
	approach?: string;
	why?: string;
};

export const WORKS: Work[] = [
	{
		id: 'devscope',
		featured: true,
		year: '2026',
		kind: 'Webサービス',
		title: 'DevScope',
		punch: '技術系YouTubeを、カテゴリで追える場所に。',
		url: 'https://dev-scope-chi.vercel.app/',
		linkLabel: '開いてみる',
		image: '/img/works/devscope.webp',
		stack: ['Next.js', 'TypeScript', 'frontend'],
		tags: ['Next.js', 'TypeScript', 'YouTube API', 'TailwindCSS', 'Vercel'],
		body: 'Webエンジニア向けの技術系YouTube動画を、AI・フロントエンド・バックエンド・インフラなどのカテゴリー別に整理して探せるサービスです。',
		reason:
			'YouTubeはあるけれど、Webエンジニアに特化したものがあれば楽だと思ったのがきっかけです。',
	},
	{
		id: 'daily',
		featured: true,
		year: '2026',
		kind: 'フルスタック',
		title: 'DailyReport',
		punch: '書いて、翌朝に活かす。',
		url: 'https://github.com/pp-no/daily-report-app',
		linkLabel: 'GitHub を見る',
		stack: ['Java', 'TypeScript', 'fullstack'],
		tags: [
			'Spring Boot 3.5',
			'Java 21',
			'React 19',
			'TypeScript',
			'PostgreSQL',
			'Docker',
			'GitHub Actions',
		],
		body: '日報を記録・管理し、翌朝の業務開始30分前に前日のまとめをメールで届けるWebアプリです。Spring Boot + React で実装しました。※デモ環境は停止中のため、リポジトリを公開しています。',
		reason: 'Slackで日報を出すより、システム化したほうが見やすく、使い勝手もいいと考えました。',
	},
	{
		id: 'next-todo',
		kind: 'CRUD',
		title: 'Next.js Todo アプリ',
		punch: 'CRUDを、触って確かめられる形で。',
		url: 'https://todo-next-kappa-wheat.vercel.app',
		image: '/img/works/next-todo.webp',
		stack: ['Next.js', 'TypeScript', 'frontend', 'fullstack'],
		tags: ['Next.js', 'TypeScript', 'TailwindCSS', 'CI/CD'],
		body: '登録・編集・削除まで動くCRUDアプリです。個人開発用のため、自由に追加・編集・削除していただいて大丈夫です。',
		problem: '実装力は文章よりも、動くものを触っていただくほうが早く伝わります。',
		approach:
			'状態管理と入力バリデーションを最小構成で組み、CI/CDでpushから公開までを自動化しました。',
		why: 'App Routerでのデータ更新の流れを検証するため、Next.jsを選びました。',
	},
	{
		id: 'nuxt-todo',
		kind: 'CRUD',
		title: 'Nuxt.js Todo アプリ',
		punch: '開いて、すぐ書ける。',
		url: 'https://nuxt-todo-wine.vercel.app/',
		image: '/img/works/nuxt-todo.webp',
		stack: ['Nuxt.js', 'TypeScript', 'frontend', 'fullstack'],
		tags: ['Nuxt.js', 'TypeScript', 'Firestore', 'TailwindCSS', 'CI/CD'],
		body: '追加・編集・削除が1つの画面で終わる、タスク管理アプリです。自由に操作していただけます。',
		problem: '書くたびに画面が切り替わると、思いついたことをすぐ書き留められません。',
		approach: '操作は保存を待たずに画面へ反映し、Firestoreで別の端末とも同期します。削除は8秒間取り消せます。',
		why: '案件ごとに最適な選択ができるよう、Vue系の感覚も手元に残しておくためです。',
	},
	{
		id: 'news',
		kind: 'ミニアプリ',
		title: 'ニュース記事表示',
		punch: '外部フィードを、軽く取り込む。',
		url: 'https://nuxt-yahoo-ai-lp.vercel.app/',
		stack: ['Nuxt.js', 'TypeScript', 'frontend'],
		tags: ['Nuxt.js', 'TypeScript', 'RSS'],
		body: '外部ニュースの最新記事5件を取得して表示する、小さなアプリです。',
		problem: '外部フィードは形式が揺れやすく、そのまま表示すると崩れることがあります。',
		approach: '取得と整形を分け、想定外のデータでも表示が壊れない構成にしました。',
		why: '小さく素早く試すため、サーバー側の取得が書きやすいNuxt.jsを選びました。',
	},
	{
		id: 'ec',
		kind: 'EC / AI',
		title: 'ファッション ECサイト',
		punch: 'AIハーネスで、ECの基本機能をひと通り。',
		url: 'https://ruby-on-rails-product.onrender.com/',
		image: '/img/works/ec.webp',
		stack: ['Ruby', 'fullstack'],
		tags: ['Ruby on Rails', 'SQLite', 'AIハーネス'],
		body: 'planner / generator / evaluator を組み合わせたAIハーネス設計で、商品登録・カート・購入フローまで実装しました。※無料ホスティングのため、初回表示に数十秒かかる場合があります。',
		problem: 'ECは機能が多く、個人開発ではスピードと品質の両立が難しくなりがちです。',
		approach: 'AIに計画・生成・評価の役割を分け、レビューを挟みながら実装を進めました。',
		why: '管理機能まで含めた一式を短期間で立ち上げられるRailsを選びました。',
	},
];

export const FILTERS: { key: string; label: string }[] = [
	{ key: 'all', label: 'すべて' },
	{ key: 'frontend', label: 'フロント' },
	{ key: 'fullstack', label: 'フルスタック' },
	{ key: 'Next.js', label: 'Next.js' },
	{ key: 'Nuxt.js', label: 'Nuxt.js' },
	{ key: 'TypeScript', label: 'TypeScript' },
	{ key: 'Java', label: 'Java' },
	{ key: 'Ruby', label: 'Ruby' },
];
