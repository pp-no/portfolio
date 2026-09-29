import React from 'react';
import styles from './portfolio.module.css';

export default function SiteFooter() {
	return (
		<footer className={styles.footer}>
			<div className={styles.footerInner}>
				<span>© {new Date().getFullYear()} OKI</span>
				<span className={styles.footerThanks}>
					最後まで読んでいただき、ありがとうございました。
				</span>
			</div>
		</footer>
	);
}
