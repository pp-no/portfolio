import React from 'react';
import Reveal from './Reveal';
import styles from './portfolio.module.css';

const timeline = [
	{
		when: 'きっかけ',
		tone: 'var(--yellow)',
		title: 'はじめて JavaScript を書いたときのことを、いまも覚えています。',
		paragraphs: [
			'自分の書いたコードが目の前で動いたときの達成感が、強く印象に残っています。いまもこの仕事を続けている原点です。',
		],
	},
	{
		when: '転機',
		tone: 'var(--red)',
		title: '通常5年かかる防災システムを、半年で。',
		paragraphs: [
			'C++ の防災システム案件に参画しました。本来なら5年規模のプロジェクトを半年で作りきるスケジュール。わからないことは周りの方に聞きまくって、なんとか完成させました。',
			'「早めに聞く」「チームで解く」という今の働き方は、このときに身につきました。いまでもよく覚えている仕事です。',
		],
	},
	{
		when: 'いま',
		tone: 'var(--green)',
		title: '画面からサーバーまで、ひと続きで見ています。',
		paragraphs: [
			'PHP・ASP.NET C#・C++ でのスクラッチ開発やSQLでのデータ処理を長く経験し、いまはフロントエンドを主軸にしています。APIやデータ設計まで通して考えられるのが強みです。',
		],
	},
];

export default function StorySection() {
	return (
		<section id="story" className={styles.story}>
			<div className={styles.shell}>
				<Reveal className={styles.sectionHead}>
					<h2 className={styles.sectionTitle}>これまでのこと</h2>
					<span className={styles.sectionNote}>少しだけ、自己紹介をさせてください。</span>
				</Reveal>

				<div className={styles.timeline}>
					{timeline.map(item => (
						<Reveal key={item.when} className={styles.timelineRow}>
							<span
								className={styles.timelineDot}
								style={{ background: item.tone }}
								aria-hidden="true"
							/>
							<div className={styles.timelineWhen}>{item.when}</div>
							<div className={styles.timelineBody}>
								<h3>{item.title}</h3>
								{item.paragraphs.map(text => (
									<p key={text}>{text}</p>
								))}
							</div>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}
