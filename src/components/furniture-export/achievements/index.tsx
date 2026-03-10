import React from 'react';
import achievementsStyle from '../achievements/style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';

const Achievements = () => {
  return (
    <section className={achievementsStyle.achievementSection}>
      <div className={achievementsStyle.container}>
        <div className={achievementsStyle.achievementInner}>
          <div className={achievementsStyle.achievementBox}>
            <div className={achievementsStyle.achievementTop}>
              <div className={achievementsStyle.boxTitle}>
                <h2>Our Achievements</h2>
              </div>

              <a>
                <WsStaticImage
                  src={'/images/furniture-export/allmedia.jpg'}
                  width={600}
                  height={137}
                  alt="Picture of the author"
                />
              </a>
            </div>
            <div className={achievementsStyle.achievementBottom}>
              <div className={achievementsStyle.boxTitle}>
                <h2>In the Books</h2>
              </div>
              <a>
                <WsStaticImage
                  src={'/images/furniture-export/books.jpg'}
                  width={600}
                  height={600}
                  alt="Picture of the author"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
