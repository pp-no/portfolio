import React from 'react';
import Reveal from './Reveal';
import styles from './portfolio.module.css';

const skills = [
	{
		label: 'フロントエンド',
		text: 'React、Next.js、Nuxt.js、TypeScript、TailwindCSS、JavaScript / jQuery、HTML・SASS',
	},
	{
		label: 'バックエンド',
		text: 'PHP、ASP.NET C#、C++、Java（Spring Boot）、Ruby on Rails、SQL',
	},
	{
		label: 'AI',
		text: 'ChatGpt、Codex、Claude Code、GitHub Copilot、AIを使ったコードレビュー・設計書作成・ワークフロー設計',
	},
	{
		label: '改善・運用',
		text: 'Node.js、REST API、リファクタリング、パフォーマンス改善、CI/CD、Docker',
	},
	{
		label: '進め方',
		text: '要件整理、設計書の作成、AIを使ったレビューフローづくり',
	},
];

export default function SkillsSection() {
	return (
		<section id="skills" className={styles.skills}>
			<div className={styles.shell}>
				<Reveal>
					<h2 className={styles.sectionTitle}>できること</h2>
				</Reveal>
				<div className={styles.skillList}>
					{skills.map(skill => (
						<Reveal key={skill.label} className={styles.skillRow}>
							<div className={styles.skillLabel}>{skill.label}</div>
							<div className={styles.skillText}>{skill.text}</div>
						</Reveal>
					))}
				</div>
				<Reveal>
					<p className={styles.skillFootnote}>
						AIは、ワークフロー設計・コードレビュー・設計書づくりの相棒として使っています。新しい技術は流行ではなく、開発速度・保守性・チームで扱えるかどうかで選びます。
					</p>
				</Reveal>
			</div>
		</section>
	);
}
