import React from 'react';
import styles from './portfolio.module.css';

const navItems = [
	{ href: '#story', label: 'これまで' },
	{ href: '#work', label: 'つくったもの' },
	{ href: '#way', label: '働き方' },
];

export default function SiteHeader() {
	return (
		<header className={styles.header}>
			<div className={styles.headerInner}>
				<a href="#home" className={styles.logo} aria-label="OKI ホーム">
					<span className={styles.logoName}>OKI</span>
					<span className={styles.logoRole}>Webエンジニア</span>
				</a>
				<nav className={styles.nav} aria-label="メインナビゲーション">
					{navItems.map(item => (
						<a key={item.href} href={item.href} className={styles.navLink}>
							{item.label}
						</a>
					))}
					<a href="#contact" className={styles.navCta}>
						ご相談はこちら
					</a>
				</nav>
			</div>
		</header>
	);
}
