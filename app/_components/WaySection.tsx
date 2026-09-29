import React from 'react';
import Reveal from './Reveal';
import styles from './portfolio.module.css';

const ways = [
	{
		n: '1',
		color: 'var(--yellow)',
		title: 'わからないことは、早めに聞きます。',
		body: '防災システムの案件で、聞くことの大切さを身をもって知りました。自分も「質問しやすい人」でいるよう心がけています。',
	},
	{
		n: '2',
		color: 'var(--red)',
		title: '大事なところは、先に言います。',
		body: '仕様の抜けや後から効いてくるリスクは、気づいた時点でお伝えします。言いにくいことほど早めに。',
	},
	{
		n: '3',
		color: 'var(--green)',
		title: '小さく出して、育てます。',
		body: '過剰な設計は避け、必要な範囲から実装します。運用しやすい構成でお渡しし、引き継いだあとも改善を続けられるようにします。',
	},
];

export default function WaySection() {
	return (
		<section id="way" className={styles.ruled}>
			<div className={styles.shell}>
				<Reveal className={styles.sectionHead}>
					<h2 className={styles.sectionTitle}>一緒に働くときのこと</h2>
					<span className={styles.sectionNote}>大事にしている3つです。</span>
				</Reveal>

				<div className={styles.ways}>
					{ways.map(way => (
						<Reveal key={way.n} className={styles.wayRow}>
							<div className={styles.wayNumber} style={{ color: way.color }} aria-hidden="true">
								{way.n}
							</div>
							<div>
								<h3 className={styles.wayTitle}>{way.title}</h3>
								<p className={styles.wayText}>{way.body}</p>
							</div>
						</Reveal>
					))}
				</div>

				<Reveal className={styles.honest}>
					<div className={styles.honestInner}>
						<div className={styles.honestLabel}>正直にお伝えすると</div>
						<h3 className={styles.honestTitle}>デザインをゼロから作るのは、得意ではありません。</h3>
						<p className={styles.honestText}>
							そのぶんAIを活用してカバーしています。デザイナーさんがいる案件では、意図を汲み取って正確に実装することに集中します。
						</p>
					</div>
				</Reveal>
			</div>
		</section>
	);
}
