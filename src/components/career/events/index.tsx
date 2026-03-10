import React from 'react';
import careerStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const Events = () => {
  return (
    <div className={careerStyle.mainWrapper}>
      <section
        className={`${careerStyle.sectionCareerEvent} ${careerStyle.careerEventActive}`}
      >
        <div className="container-1200">
          <div className={careerStyle.careerEventTitle}>
            <h2>
              Ideate. Experiment. Create. Fail. Innovate. Learn. Grow.
              Challenge. Risk. Accomplish. Maximise
            </h2>
          </div>
          <div className={careerStyle.careerEventDetails}>
            <div className={`${careerStyle.col} ${careerStyle.colLgImg}`}>
              <div className={careerStyle.colImg}>
                <WsStaticImage
                  src={'/images/about/career-event-img1.png'}
                  alt="Event Image 1"
                  width={491}
                  height={276}
                />
              </div>
            </div>
            <div className={careerStyle.col}>
              <div className={careerStyle.colImg}>
                <WsStaticImage
                  src={'/images/about/career-event-img2.png'}
                  alt="Event Image 2"
                  width={195}
                  height={276}
                />
              </div>
            </div>
            <div className={`${careerStyle.col} ${careerStyle.colLgImg}`}>
              <div className={careerStyle.colImg}>
                <WsStaticImage
                  src={'/images/about/career-event-img3.png'}
                  alt="Event Image 3"
                  width={491}
                  height={276}
                />
              </div>
            </div>
            <div className={`${careerStyle.col} ${careerStyle.colLgImg}`}>
              <div className={careerStyle.colImg}>
                <WsStaticImage
                  src={'/images/about/career-event-img4.png'}
                  alt="Event Image 4"
                  width={195}
                  height={276}
                />
              </div>
            </div>
            <div className={`${careerStyle.col} ${careerStyle.colLgImg}`}>
              <div className={careerStyle.colImg}>
                <WsStaticImage
                  src={'/images/about/career-event-img1.png'}
                  alt="Event Image 1"
                  width={491}
                  height={276}
                />
              </div>
            </div>
            <div className={careerStyle.col}>
              <div className={careerStyle.colImg}>
                <WsStaticImage
                  src={'/images/about/career-event-img4.png'}
                  alt="Event Image 4"
                  width={195}
                  height={276}
                />
              </div>
            </div>
            <div className={`${careerStyle.col} ${careerStyle.colLgImg}`}>
              <div className={careerStyle.colImg}>
                <WsStaticImage
                  src={'/images/about/career-event-img1.png'}
                  alt="Event Image 1"
                  width={195}
                  height={276}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;
