import React from 'react';
import careerStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const CareerEmployees = () => {
  return (
    <div className={careerStyle.mainWrapper}>
      <section className={careerStyle['section-career-employees']}>
        <div className="container-1200">
          <div className={careerStyle['career-employees-title']}>
            <h2>Meet Our Proud Community of Wooden Street</h2>
            <p>Thinkers. Builders. Problem Solvers.</p>
          </div>
          <div className={careerStyle['career-employees-details']}>
            <div className={careerStyle['career-employees-slider']}>
              <div className={careerStyle['career-employees-card']}>
                <div className={careerStyle['card-left']}>
                  <WsStaticImage
                    src={'/images/about/career-emplyees-img1.png'}
                    alt="Employee"
                    width={276}
                    height={295}
                  />
                </div>
                <div className={careerStyle['card-right-content']}>
                  <h3>Woodenstreet is the best workplace to grow.</h3>
                  <p>
                    I always wanted to start my career being a part of a company
                    with the vision and I am fortunate to be a part of one. I
                    just love everything about this place.
                  </p>
                  <h6>Cheten Sharma - General Manager</h6>
                </div>
              </div>
              <div className={careerStyle['card-employees-btn']}>
                <a>
                  <span className={careerStyle['join-us-btn']}>Join Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CareerEmployees;
