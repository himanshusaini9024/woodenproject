import React from 'react';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';
const Banner = dynamic(() => import('./banner'));
const Stories = dynamic(() => import('./top-stories'));
const Strength = dynamic(() => import('./our-strength'));
const AboutStories = dynamic(() => import('./stroies'));
const Warehouses = dynamic(() => import('./warehouses'));
const Milestones = dynamic(() => import('./our-milestone'));
const Visionaries = dynamic(() => import('./visionaries'));
const Sustainable = dynamic(() => import('./sustainable'));
const Experience = dynamic(() => import('./luxury-elegance'));
const ExperienceStores = dynamic(() => import('./experience-store'));

interface Props {
  // Define the props for your component here
}

const About: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  return (
    <section className={styles['about-wrapper']}>
      <Banner />
      <Experience />
      <Stories />
      <ExperienceStores />
      <Strength />
      <Warehouses />
      <Milestones />
      <Visionaries />
      <Sustainable />
      <AboutStories />
    </section>
  );
};

export default About;
