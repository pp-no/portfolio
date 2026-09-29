'use client';

import React, { useState } from 'react';
import Reveal from './Reveal';
import styles from './portfolio.module.css';

type Work = {
	id: string;
	featured?: boolean;
	year?: string;
	kind: string;
	title: string;
	punch: string;
	url: string;
	/** デモがない作品は GitHub に飛ばすので、文言を作品ごとに持つ */
	linkLabel?: string;
	tone?: string;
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

const WORKS: Work[] = [
	{
		id: 'devscope',
		featured: true,
		year: '2026',
		kind: 'Webサービス',
		title: 'DevScope',
		punch: '技術系YouTubeを、カテゴリで追える場所に。',
		url: 'https://dev-scope-chi.vercel.app/',
		linkLabel: '開いてみる',
		stack: ['Next.js', 'TypeScript', 'frontend'],
		tone: 'var(--yellow)',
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
		tone: 'var(--green)',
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
		punch: '同じ要件を、別のフレームワークで。',
		url: 'https://nuxt-todo-wine.vercel.app/',
		stack: ['Nuxt.js', 'TypeScript', 'frontend', 'fullstack'],
		tags: ['Nuxt.js', 'TypeScript', 'TailwindCSS', 'CI/CD'],
		body: 'Next.js版と同じ要件をNuxt.jsで実装しました。こちらも自由に操作していただけます。',
		problem: 'フレームワークごとの得意・不得意は、同じ条件で作らないと比べられません。',
		approach: '同一の要件を移植し、状態管理とルーティングの違いを実装レベルで確認しました。',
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
		stack: ['Ruby', 'fullstack'],
		tags: ['Ruby on Rails', 'SQLite', 'AIハーネス'],
		body: 'planner / generator / evaluator を組み合わせたAIハーネス設計で、商品登録・カート・購入フローまで実装しました。※無料ホスティングのため、初回表示に数十秒かかる場合があります。',
		problem: 'ECは機能が多く、個人開発ではスピードと品質の両立が難しくなりがちです。',
		approach: 'AIに計画・生成・評価の役割を分け、レビューを挟みながら実装を進めました。',
		why: '管理機能まで含めた一式を短期間で立ち上げられるRailsを選びました。',
	},
];

const FILTERS = [
	{ key: 'all', label: 'すべて' },
	{ key: 'frontend', label: 'フロント' },
	{ key: 'fullstack', label: 'フルスタック' },
	{ key: 'Next.js', label: 'Next.js' },
	{ key: 'Nuxt.js', label: 'Nuxt.js' },
	{ key: 'TypeScript', label: 'TypeScript' },
	{ key: 'Java', label: 'Java' },
	{ key: 'Ruby', label: 'Ruby' },
];

export default function WorksSection() {
	const [filter, setFilter] = useState('all');
	const [open, setOpen] = useState<Record<string, boolean>>({});

	const match = (work: Work) => filter === 'all' || work.stack.includes(filter);
	const featured = WORKS.filter(work => work.featured && match(work));
	const others = WORKS.filter(work => !work.featured && match(work));

	const toggle = (id: string) => setOpen(prev => ({ ...prev, [id]: !prev[id] }));

	return (
		<section id="work" className={styles.ruled}>
			<div className={styles.shell}>
				<Reveal className={styles.sectionHead}>
					<h2 className={styles.sectionTitle}>つくったもの</h2>
					<span className={styles.sectionNote}>すべて実際に触っていただけます。</span>
				</Reveal>
				<Reveal>
					<p className={styles.sectionLead}>
						個人で開発し、公開しているものです。実務案件については、別途資料でご説明します。
					</p>
				</Reveal>

				<Reveal className={styles.filters}>
					{FILTERS.map(item => {
						const on = item.key === filter;
						return (
							<button
								key={item.key}
								type="button"
								aria-pressed={on}
								onClick={() => setFilter(item.key)}
								className={`${styles.filter} ${on ? styles.filterOn : ''}`}
							>
								{item.label}
							</button>
						);
					})}
				</Reveal>

				<div className={styles.featured}>
					{featured.map(work => (
						<Reveal key={work.id}>
							<article className={styles.featuredCard}>
								<div className={styles.featuredInner}>
									<div className={styles.featuredMeta}>
										<span className={styles.kindPill} style={{ background: work.tone }}>
											{work.kind}
										</span>
										<span className={styles.featuredYear}>{work.year}</span>
									</div>
									<h3 className={styles.featuredTitle}>{work.title}</h3>
									<div className={styles.featuredPunch}>{work.punch}</div>
									<p className={styles.featuredBody}>{work.body}</p>
									<div className={styles.reason}>
										<div className={styles.reasonLabel}>つくった理由</div>
										<div className={styles.reasonText}>{work.reason}</div>
									</div>
									<div className={styles.tags}>
										{work.tags.map(tag => (
											<span key={tag} className={styles.tag}>
												{tag}
											</span>
										))}
									</div>
									<div className={styles.featuredActions}>
										<a
											href={work.url}
											target="_blank"
											rel="noopener noreferrer"
											className={`${styles.btn} ${styles.featuredLink}`}
										>
											{work.linkLabel} ↗
										</a>
									</div>
								</div>
							</article>
						</Reveal>
					))}
				</div>

				<div className={styles.others}>
					{others.map(work => {
						const isOpen = !!open[work.id];
						const detailId = `work-detail-${work.id}`;
						return (
							<Reveal key={work.id} className={styles.otherRow}>
								<div className={styles.otherMain}>
									<div>
										<div className={styles.otherKind}>{work.kind}</div>
										<h3 className={styles.otherTitle}>{work.title}</h3>
										<div className={styles.otherPunch}>{work.punch}</div>
									</div>
									<div className={styles.otherTags}>
										{work.tags.map(tag => (
											<span key={tag} className={styles.tag}>
												{tag}
											</span>
										))}
									</div>
									<div className={styles.otherActions}>
										<button
											type="button"
											aria-expanded={isOpen}
											aria-controls={detailId}
											onClick={() => toggle(work.id)}
											className={`${styles.btn} ${styles.otherToggle}`}
										>
											{isOpen ? '閉じる' : 'くわしく'}
										</button>
										<a
											href={work.url}
											target="_blank"
											rel="noopener noreferrer"
											className={`${styles.btn} ${styles.otherLink}`}
										>
											開いてみる ↗
										</a>
									</div>
								</div>
								{isOpen && (
									<div id={detailId} className={styles.otherDetail}>
										<p className={styles.otherDetailBody}>{work.body}</p>
										<div>
											<div className={`${styles.detailLabel} ${styles.detailProblem}`}>課題</div>
											<p className={styles.detailText}>{work.problem}</p>
										</div>
										<div>
											<div className={`${styles.detailLabel} ${styles.detailApproach}`}>
												取り組んだこと
											</div>
											<p className={styles.detailText}>{work.approach}</p>
										</div>
										<div>
											<div className={`${styles.detailLabel} ${styles.detailWhy}`}>
												この技術を選んだ理由
											</div>
											<p className={styles.detailText}>{work.why}</p>
										</div>
									</div>
								)}
							</Reveal>
						);
					})}
					{others.length === 0 && (
						<div className={styles.emptyNote}>この条件のものは、上の2つにまとまっています。</div>
					)}
				</div>
			</div>
		</section>
	);
}
