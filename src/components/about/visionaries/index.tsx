import React from 'react';
import aboutStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const Visionaries = () => {
  const visionariesJson = {
    title: 'Meet The Visionaries: Our Co-founders',
    subtitle: `Turning the gap between aesthetically pleasing furniture and consumers into an opportunity, our Co-founders started their journey to deliver on the expectations of many consumers and raised the bar for quality furniture in the market.`,
    teamProfiles: [
      {
        imgSrc: '/images/about/visionaries-img1.png',
        alt: 'Lokendra Ranawat',
        name: 'Lokendra Ranawat',
        position: 'CEO & CO-Founder',
      },
      {
        imgSrc: '/images/about/Visionaries-img2.png',
        alt: 'Virendra Ranawat',
        name: 'Virendra Ranawat',
        position: 'CO-Founder',
      },
      {
        imgSrc: '/images/about/Visionaries-img3.jpg',
        alt: 'Dinesh Pratap Singh',
        name: 'Dinesh Pratap Singh',
        position: 'CO-Founder',
      },
      {
        imgSrc: '/images/about/Visionaries-img4.png',
        alt: 'Vikas Baheti',
        name: 'Vikas Baheti',
        position: 'CO-Founder',
      },
    ],
  };
  return (
    <div className={aboutStyle['main-wrapper']}>
      <section className={aboutStyle['section-visionaries']}>
        <div className="container-1200">
          <div className={aboutStyle['section-visionaries-title']}>
            <h2>{visionariesJson.title}</h2>
            <p>{visionariesJson.subtitle}</p>
          </div>
          <div className={aboutStyle['visionaries-details']}>
            {visionariesJson.teamProfiles.map((team, i) => (
              <div className={aboutStyle['visionaries-card']} key={i}>
                <div className={aboutStyle['visionaries-card-img']}>
                  <WsStaticImage
                    src={team.imgSrc}
                    alt={team.alt}
                    width={225}
                    height={225}
                    // loading="lazy"
                    quality={75}
                  />
                </div>
                <div className={aboutStyle['visionaries-card-bottom']}>
                  <span className={aboutStyle.teamName}>{team.name}</span>
                  <p>{team.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Visionaries;
