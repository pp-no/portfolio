import React from 'react';
import Image from 'next/image';
import type { Work } from './works';
import styles from './portfolio.module.css';

type Props = {
	work: Work;
	open: boolean;
	onToggle: () => void;
};

export default function WorkRow({ work, open, onToggle }: Props) {
	const detailId = `work-detail-${work.id}`;

	return (
		<article className={`${styles.workRow} ${work.image ? styles.workRowWithImage : ''}`}>
			<div className={styles.workMain}>
				<div className={styles.workMeta}>
					<span>{work.kind}</span>
					{work.year && <span className={styles.workYear}>{work.year}</span>}
				</div>
				<h3 className={styles.workTitle}>{work.title}</h3>
				<p className={styles.workPunch}>{work.punch}</p>
				{work.featured && (
					<>
						<p className={styles.workBody}>{work.body}</p>
						<div className={styles.reason}>
							<div className={styles.reasonLabel}>つくった理由</div>
							<div className={styles.reasonText}>{work.reason}</div>
						</div>
					</>
				)}
				<div className={styles.tags}>
					{work.tags.map(tag => (
						<span key={tag} className={styles.tag}>
							{tag}
						</span>
					))}
				</div>
				<div className={styles.workActions}>
					{!work.featured && (
						<button
							type="button"
							aria-expanded={open}
							aria-controls={detailId}
							onClick={onToggle}
							className={styles.textLink}
						>
							{open ? '閉じる' : 'くわしく'}
						</button>
					)}
					<a href={work.url} target="_blank" rel="noopener noreferrer" className={styles.textLink}>
						{`${work.linkLabel ?? '開いてみる'} ↗`}
					</a>
				</div>
			</div>

			{work.image && (
				<div className={styles.workImage}>
					<Image
						src={work.image}
						alt={`${work.title} の画面`}
						width={1280}
						height={720}
						sizes="(max-width: 720px) 100vw, 360px"
					/>
				</div>
			)}

			{!work.featured && open && (
				<div id={detailId} className={styles.workDetail}>
					<p className={styles.workDetailBody}>{work.body}</p>
					<div>
						<div className={styles.detailLabel}>課題</div>
						<p className={styles.detailText}>{work.problem}</p>
					</div>
					<div>
						<div className={styles.detailLabel}>取り組んだこと</div>
						<p className={styles.detailText}>{work.approach}</p>
					</div>
					<div>
						<div className={styles.detailLabel}>この技術を選んだ理由</div>
						<p className={styles.detailText}>{work.why}</p>
					</div>
				</div>
			)}
		</article>
	);
}
