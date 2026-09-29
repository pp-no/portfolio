import React from 'react';
import Reveal from './Reveal';
import styles from './portfolio.module.css';

const mailLink = `mailto:onryki.work@gmail.com?subject=${encodeURIComponent(
	'お問い合わせ（ポートフォリオ）',
)}&body=${encodeURIComponent('お名前：\nご用件：\n')}`;

const meta = ['onryki.work@gmail.com', 'フルリモート（日本）', '稼働：ご相談ください'];

export default function ContactSection() {
	return (
		<section id="contact" className={styles.contact}>
			<Reveal>
				<div className={styles.contactPanel}>
					<h2 className={styles.contactTitle}>
						いまお困りのことから、
						<br />
						気軽にご相談ください。
					</h2>
					<p className={styles.contactLead}>
						業務委託・副業・スポットでのご相談まで承ります。要件が固まっていない段階でも大丈夫です。通常1営業日以内にお返事します。
					</p>
					<div className={styles.contactActions}>
						<a href={mailLink} className={`${styles.btn} ${styles.contactBtnMail}`}>
							メールを書く
						</a>
						<a
							href="https://github.com/pp-no"
							target="_blank"
							rel="noopener noreferrer"
							className={`${styles.btn} ${styles.contactBtnGithub}`}
						>
							GitHub を見る
						</a>
					</div>
					<div className={styles.contactMeta}>
						{meta.map(item => (
							<span key={item}>{item}</span>
						))}
					</div>
				</div>
			</Reveal>
		</section>
	);
}
