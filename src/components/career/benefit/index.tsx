import React from 'react';
import Link from 'next/link';
import careerStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const Benefit = () => {
  return (
    <div className={careerStyle.mainWrapper}>
      <section
        className={`${careerStyle.sectionBenefit} ${careerStyle.sectionBenefitActive}`}
      >
        <div className="container-1200">
          <div className={careerStyle.sectionBenefitTitle}>
            <h2 className={careerStyle.benefitTitleWeb}>
              Woodenstreet’s Benefit
            </h2>
            <h2 className={careerStyle.benefitTitleMob}>Why Join Us</h2>
          </div>
          <div className={careerStyle.benefitInner}>
            <div className={careerStyle.card}>
              <div className={careerStyle.cardImg}>
                <WsStaticImage
                  src={'/images/about/health-img.svg'}
                  alt="Health Benefit"
                  width={70}
                  height={56}
                />
              </div>
              <div className={careerStyle.cardContent}>
                <span className={careerStyle.title}>Health</span>
                <p>
                  Comprehensive health insurance and wellness programs to keep
                  you healthy and energized.
                </p>
              </div>
            </div>
            <div className={careerStyle.card}>
              <div className={careerStyle.cardImg}>
                <WsStaticImage
                  src={'/images/about/benefit-icon2.svg'}
                  alt="Family Benefit"
                  width={70}
                  height={56}
                />
              </div>
              <div className={careerStyle.cardContent}>
                <span className={careerStyle.title}>Family</span>
                <p>
                  Family-friendly policies including parental leave and
                  childcare support to balance your home and work life.
                </p>
              </div>
            </div>
            <div className={careerStyle.card}>
              <div className={careerStyle.cardImg}>
                <WsStaticImage
                  src={'/images/about/benefit-icon-3.svg'}
                  alt="Finance Benefit"
                  width={70}
                  height={56}
                />
              </div>
              <div className={careerStyle.cardContent}>
                <span className={careerStyle.title}>Finance</span>
                <p>
                  Attractive salary packages, bonuses, and financial planning
                  services to secure your economic well-being.
                </p>
              </div>
            </div>
            <div className={careerStyle.card}>
              <div className={careerStyle.cardImg}>
                <WsStaticImage
                  src={'/images/about/benefit-icon-4.svg'}
                  alt="Community Benefit"
                  width={70}
                  height={56}
                />
              </div>
              <div className={careerStyle.cardContent}>
                <span className={careerStyle.title}>Community</span>
                <p>
                  Active engagement in community service and environmental
                  initiatives to make a positive impact.
                </p>
              </div>
            </div>
            <div className={careerStyle.card}>
              <div className={careerStyle.cardImg}>
                <WsStaticImage
                  src={'/images/about/benefit-icon5.svg'}
                  alt="Work Culture Benefit"
                  width={70}
                  height={56}
                />
              </div>
              <div className={careerStyle.cardContent}>
                <span className={careerStyle.title}>Work Culture</span>
                <p>
                  A vibrant workplace culture that celebrates diversity,
                  creativity, and collaboration.
                </p>
              </div>
            </div>
            <div className={careerStyle.card}>
              <div className={careerStyle.cardImg}>
                <WsStaticImage
                  src={'/images/about/benefit-icon6.svg'}
                  alt="Growth Benefit"
                  width={70}
                  height={56}
                />
              </div>
              <div className={careerStyle.cardContent}>
                <span className={careerStyle.title}>Growth</span>
                <p>
                  Ample opportunities for professional development and career
                  advancement to help you grow with us.
                </p>
              </div>
            </div>
          </div>
          <div className={careerStyle.benefitBottomBtn}>
            <Link href="/careers" passHref>
              <button className={careerStyle.benefitView}>View Openings</button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Benefit;
