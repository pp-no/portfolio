'use client';

import React, { useState } from 'react';
import Reveal from './Reveal';
import WorkRow from './WorkRow';
import { FILTERS, WORKS, type Work } from './works';
import styles from './portfolio.module.css';

export default function WorksSection() {
	const [filter, setFilter] = useState('all');
	const [open, setOpen] = useState<Record<string, boolean>>({});

	const match = (work: Work) => filter === 'all' || work.stack.includes(filter);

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

				<div className={styles.workList}>
					{WORKS.filter(match).map(work => (
						<Reveal key={work.id}>
							<WorkRow work={work} open={!!open[work.id]} onToggle={() => toggle(work.id)} />
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}
