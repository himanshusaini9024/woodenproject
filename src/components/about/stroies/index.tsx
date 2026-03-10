import WsStaticImage from '@/components/common/WsStaticImage';
import React from 'react';
import aboutStyle from './style.module.scss';
import CustomLink from '@/components/CustomLink';
const AboutStories = () => {
  const aboutStoriesJson = {
    stories: [
      {
        imgSrc: '/images/about/about-stories-img1.jpg',
        alt: 'Customer Stories',
        title: 'Customer Stories',
        url: '/customer-stories',
      },
      {
        imgSrc: '/images/about/about-stories-img2.jpg',
        alt: 'News & Stories',
        title: 'News & Stories',
        url: '/media',
      },
      {
        imgSrc: '/images/about/about-stories-img3.jpg',
        alt: 'Careers',
        title: 'Careers',
        url: '/careers',
      },
    ],
  };
  return (
    <>
      <div className={aboutStyle['main-wrapper']}>
        <section className={aboutStyle['section-about-stroies']}>
          <div className="container-1200">
            <div className={aboutStyle['section-about-stroies-details']}>
              {aboutStoriesJson.stories.map((story, i) => (
                <CustomLink
                  rel="preload"
                  href={story.url}
                  className={aboutStyle['about-stories-card']}
                  key={i}
                >
                  <div className={aboutStyle['about-stories-card-img']}>
                    <WsStaticImage
                      src={story.imgSrc}
                      alt={story.alt}
                      width={350}
                      height={235}
                      // loading="lazy"
                      quality={75}
                    />
                  </div>
                  <div className={aboutStyle['about-stories-card-content']}>
                    <p className={aboutStyle.title}>{story.title}</p>
                    <span>
                      Learn More{' '}
                      <WsStaticImage
                        src={'/images/about/ArrowRight2.svg'}
                        alt="Arrow Right"
                        width={16}
                        height={16}
                        // loading="lazy"
                        quality={75}
                      />
                    </span>
                  </div>
                </CustomLink>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AboutStories;
