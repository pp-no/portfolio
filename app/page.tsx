import React from 'react';
import Loader from './_components/Loader';
import SiteHeader from './_components/SiteHeader';
import HeroSection from './_components/HeroSection';
import StorySection from './_components/StorySection';
import WorksSection from './_components/WorksSection';
import SkillsSection from './_components/SkillsSection';
import WaySection from './_components/WaySection';
import ContactSection from './_components/ContactSection';
import SiteFooter from './_components/SiteFooter';
import styles from './_components/portfolio.module.css';

export default function Page() {
	return (
		<div className={styles.portfolio}>
			<Loader />
			<a className={styles.skipLink} href="#main">
				本文へ移動
			</a>
			<SiteHeader />
			<main id="main">
				<HeroSection />
				<WorksSection />
				<StorySection />
				<SkillsSection />
				<WaySection />
				<ContactSection />
			</main>
			<SiteFooter />
		</div>
	);
}
