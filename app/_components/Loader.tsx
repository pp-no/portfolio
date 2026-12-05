import React from 'react';
import styles from './loader.module.css';

/**
 * ローディングを出すかどうかを、描画前に判定する。
 * 出す場合だけ <html data-intro="play"> を付け、表示と消去は CSS アニメーションに任せる。
 * （JavaScript が無効なら属性が付かないので、黒い画面は出ない）
 */
const INTRO_SCRIPT = `(function () {
	try {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (sessionStorage.getItem('oki-intro-seen')) return;
		sessionStorage.setItem('oki-intro-seen', '1');
	} catch (e) {
		return;
	}
	var root = document.documentElement;
	root.dataset.intro = 'play';
	function skip() {
		root.dataset.intro = 'skip';
		stop();
	}
	function stop() {
		document.removeEventListener('click', skip);
		document.removeEventListener('keydown', skip);
	}
	document.addEventListener('click', skip);
	document.addEventListener('keydown', skip);
	setTimeout(stop, 2800);
})();`;

export default function Loader() {
	return (
		<>
			<script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
			<div className={styles.loader} aria-hidden="true">
				<span className={styles.name}>OKI</span>
				<span className={styles.track}>
					<span className={styles.fill} />
				</span>
			</div>
		</>
	);
}
