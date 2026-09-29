import React from 'react';
import Reveal from './Reveal';
import styles from './portfolio.module.css';

export default function HeroSection() {
	return (
		<section id="home" className={styles.hero}>
			<Reveal className={styles.heroStatus}>
				<span className={styles.statusPill}>
					<span className={styles.statusDot} aria-hidden="true" />
					業務委託・スポット相談 受付中
				</span>
				<span>フロントエンド／バックエンド ・ フルリモート（日本）</span>
			</Reveal>

			<Reveal>
				<h1 className={styles.heroTitle}>
					Webの現場で10年、
					<br />
					<span className={styles.marker}>「つくって終わり」</span>
					<span className={styles.nowrapBlock}>にしない</span>
					<br />
					<span className={styles.nowrapBlock}>仕事をしてきました。</span>
				</h1>
			</Reveal>

			<Reveal>
				<p className={styles.heroLead}>
					OKIと申します。React / Next.js / TypeScript を中心に、PHP・C#・Java
					のサーバーサイドまで担当しています。既存システムの改善から新規開発まで、小さくつくって早く届け、壊れにくい状態でお渡しします。
				</p>
			</Reveal>

			<Reveal className={styles.heroActions}>
				<a href="#work" className={`${styles.btn} ${styles.heroBtnPrimary}`}>
					つくったものを見る
				</a>
				<a href="mailto:onryki.work@gmail.com" className={`${styles.btn} ${styles.heroBtnGhost}`}>
					メールで相談する
				</a>
				<a
					href="https://github.com/pp-no"
					target="_blank"
					rel="noopener noreferrer"
					className={`${styles.btn} ${styles.heroBtnGithub}`}
				>
					GitHub
				</a>
			</Reveal>
		</section>
	);
}
