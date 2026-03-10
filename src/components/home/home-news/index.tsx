import React from 'react';
import style from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

interface WoodenstreetNewsProps {
  // data: React.ReactNode[];
}

const WoodenstreetNews: React.FC<WoodenstreetNewsProps> = () => {
  const postersData = [
    {
      imgSrc: '/images/home-decor/media-1.jpg',
      alt: '',
      title: 'WoodenStreet Covered by CNBC Aawaz',
      subtitle:
        'The interviews of the founders explaining our vision, unique customization model and an extensive omni-channel expansion across India.',
    },
    {
      imgSrc: '/images/home-decor/media-2.jpg',
      alt: '',
      title: 'Featured in YourStory 100 Digital Influencers of 2020',
      subtitle:
        'Our co-founder, Lokendra Singh Ranawat is featured as the notable influencers of the year 2020.',
    },
  ];

  return (
    <>
      <section className={style['news-section']}>
        <div className="container-1330 p-0">
          <div className={style['news-inner']}>
            <div className="wdRow">
              <div className="wdCol-lg-5 wdCol-md-5">
                <div className={style['news-left']}>
                  <div className={style['news-heading']}>
                    <h2>Wooden Street In the News</h2>
                    <p>See where we’ve been making the headlines</p>
                  </div>
                  <div className={style['news-media-logos']}>
                    <WsStaticImage
                      src={'/images/home-decor/media-partner-logo.jpg'}
                      alt={'Media Partner'}
                      width={400}
                      height={300}
                      quality={100}
                      // loading="lazy"
                    />
                  </div>
                  <div className={style['view-media']}>
                    <Link
                      href="/home-furnishing"
                      className={`${style['view-all-media-btn']} view-all-media-btn`}
                    >
                      View All Media
                    </Link>
                  </div>
                </div>
              </div>
              <div className="wdCol-lg-7 wdCol-md-7">
                <div className={style['news-right']}>
                  {postersData.map((poster, index) => (
                    <a className={style['media-card']} key={index}>
                      <figure>
                        <WsStaticImage
                          src={poster.imgSrc}
                          alt={poster.alt}
                          width={900}
                          height={500}
                          quality={100}
                          // loading="lazy"
                        />
                      </figure>
                      <div className={style['media-card-text']}>
                        <h4>{poster.title}</h4>
                        <p>{poster.subtitle}</p>
                      </div>
                    </a>
                  ))}
                </div>
                <div className={style.viewmorebtndiv}>
                  <a className={`${style['view-all-btn']} btn view-all-btn`}>
                    View All Media{' '}
                    <WsStaticImage
                      src={'/images/hotel-furniture/ArrowRight.svg'}
                      alt={'Media Partner'}
                      width={24}
                      height={24}
                      quality={100}
                      // loading="lazy"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WoodenstreetNews;
