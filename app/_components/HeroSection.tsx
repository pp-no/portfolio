import React from 'react';
import styles from './portfolio.module.css';

export default function HeroSection() {
	return (
		<section id="home" className={styles.hero}>
			<div className={`${styles.heroStatus} ${styles.heroFade}`}>
				<span className={styles.statusLabel}>業務委託・スポット相談 受付中</span>
				<span>フロントエンド／バックエンド ・ フルリモート（日本）</span>
			</div>

			<h1 className={styles.heroTitle}>
				<span className={styles.line}>
					<span className={styles.lineInner}>Webの現場で10年、</span>
				</span>
				<span className={styles.line}>
					<span className={styles.lineInner}>
						<span className={styles.nowrapBlock}>「つくって終わり」</span>
						<span className={styles.nowrapBlock}>にしない</span>
					</span>
				</span>
				<span className={styles.line}>
					<span className={styles.lineInner}>
						<span className={styles.nowrapBlock}>仕事をしてきました。</span>
					</span>
				</span>
			</h1>

			<p className={`${styles.heroLead} ${styles.heroFade}`}>
				OKIと申します。React / Next.js / TypeScript を中心に、PHP・C#・Java
				のサーバーサイドまで担当しています。既存システムの改善から新規開発まで、小さくつくって早く届け、壊れにくい状態でお渡しします。
			</p>

			<div className={`${styles.heroActions} ${styles.heroFade}`}>
				<a href="#work" className={styles.textLink}>
					つくったものを見る
				</a>
				<a href="mailto:onryki.work@gmail.com" className={styles.textLink}>
					メールで相談する
				</a>
				<a
					href="https://github.com/pp-no"
					target="_blank"
					rel="noopener noreferrer"
					className={`${styles.textLink} ${styles.latin}`}
				>
					GitHub
				</a>
			</div>
		</section>
	);
}
