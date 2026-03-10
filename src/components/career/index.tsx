import React from 'react';
import dynamic from 'next/dynamic';
const Banner = dynamic(() => import('./banner'));
const Events = dynamic(() => import('./events'));
const Gallery = dynamic(() => import('./gallery'));
const Benefit = dynamic(() => import('./benefit'));
const CoreValue = dynamic(() => import('./core-values'));
const JobOpening = dynamic(() => import('./job-openings'));
const OurLocation = dynamic(() => import('./our-location'));
const LuxuryElegance = dynamic(() => import('./luxury-elegance'));
const CareerEmployees = dynamic(() => import('./career-employees'));

interface Props {
  // Define the props for your component here
}

const Career: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  return (
    <section className="">
      <Banner />
      <LuxuryElegance />
      <Gallery />
      <CoreValue />
      <Benefit />
      <Events />
      <JobOpening />
      <OurLocation />
      <CareerEmployees />
    </section>
  );
};

export default Career;
