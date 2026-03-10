import React from 'react';
import Image from 'next/image';
import Style from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';
const Stories = () => {
  const topStoriesJson = {
    title: 'TOP STORIES',
    exploreLinkName: 'View All Media',
    exploreLink: '/media',
    webStories: {
      left: [
        {
          url: 'https://www.facebook.com/watch/?v=704542183372935#_=_',
          title: 'WoodenStreet @CNBC',
          description: ` The interviews of the founders explaining our vision, unique customization model and an extensive omni-channel expansion across India.`,
          videoSrc: '/images/about/vedio-img.jpg',
          alt: 'Your browser does not support the video tag.',
        },
        {
          url: 'https://www.livemint.com/companies/news/woodenstreet-furniture-launches-ad-with-actor-aparshakti-kurana-11635765291045.html',
          title: 'WoodenStreet Launches Ad with Actor Aparshakti Khurana',
          description: `Furniture brand WoodenStreet has brought on board Aparshakti Khurana as the face of its new television commercial. Actors RajitKapoor and Lillete Dubey are also part of the campaign “Furniture Inspiring Connections".`,
          imgSrc: '/images/franchise/media2.jpg',
          alt: 'Your Story',
          businessLogo: '/images/about/card-log.png',
          businessAlt: 'Card Logo',
        },
      ],
      right: [
        {
          title: 'WoodenStreet @FRO-EXPO 2021',
          description: `WoodenStreet recently partnered with Franchise India for one of
India's biggest Franchise & Retail Real Estate Event. Our franchise
model was showcased to thousands of investers present at the
event.`,
          imgSrc: '/images/franchise/media3.jpg',
          alt: 'WoodenStreet @FRO-EXPO 2021',
        },
      ],
    },
    mobileStories: [
      {
        url: 'https://www.facebook.com/watch/?v=704542183372935#_=_',
        title: 'WoodenStreet @CNBC',
        description: ` The interviews of the founders explaining our vision, unique customization model and an extensive omni-channel expansion across India.`,
        videoSrc: '/images/about/vedio-img.jpg',
        alt: 'Your browser does not support the video tag.',
      },
      {
        url: 'https://www.livemint.com/companies/news/woodenstreet-furniture-launches-ad-with-actor-aparshakti-kurana-11635765291045.html',
        title: 'WoodenStreet Launches Ad with Actor Aparshakti Khurana',
        description: `Furniture brand WoodenStreet has brought on board Aparshakti Khurana as the face of its new television commercial. Actors RajitKapoor and Lillete Dubey are also part of the campaign “Furniture Inspiring Connections".`,
        imgSrc: '/images/franchise/media2.jpg',
        alt: 'Your Story',
        businessLogo: '/images/about/card-log.png',
        businessAlt: 'Card Logo',
      },
      {
        title: 'WoodenStreet @FRO-EXPO 2021',
        description: `WoodenStreet recently partnered with Franchise India for one of
India's biggest Franchise & Retail Real Estate Event. Our franchise
model was showcased to thousands of investers present at the
event.`,
        imgSrc: '/images/franchise/media3.jpg',
        alt: 'WoodenStreet @FRO-EXPO 2021',
      },
    ],
  };
  return (
    <>
      <section className={Style['top-story-section']}>
        <div className="container-1200 px-sm-0">
          <div className={Style['heading']}>
            <h2>Top Stories</h2>
          </div>
          {/* Desktop */}
          <div
            className={`${Style['top-story-main']} ${Style['top-story-desktop']}`}
          >
            <div className="wdRow wdg-4">
              <div className="wdCol-lg-8 wdCol-md-8 wdCol-sm-6 wdCol-12">
                <div className="wdRow wdg-4">
                  {topStoriesJson.webStories.left.map((data, i) => {
                    return (
                      <div
                        className="wdCol-lg-12 wdCol-md-12 wdCol-sm-6 wdCol-12"
                        key={'story' + i}
                      >
                        <Link
                          target="_blank"
                          className={Style['story-card']}
                          href={data.url}
                        >
                          {i == 1 ? (
                            <>
                              <div className={Style['right-card']}>
                                <Image
                                  width="330"
                                  height="190"
                                  alt="vedio"
                                  src={(data.videoSrc ?? data.imgSrc) || ''}
                                />
                              </div>
                              <div className={Style['left-card']}>
                                <h3>{data?.title ?? ''}</h3>
                                <p>{data.description}</p>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className={Style['right-card']}>
                                <div className={Style['left-card']}>
                                  <h3>{data?.title ?? ''}</h3>
                                  <p>{data.description}</p>
                                </div>
                              </div>
                              <Image
                                width="330"
                                height="190"
                                alt="vedio"
                                src={(data.videoSrc ?? data.imgSrc) || ''}
                              />
                            </>
                          )}
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="wdCol-lg-4 wdCol-md-4 wdCol-sm-6 wdCol-12">
                {topStoriesJson.webStories.right.map((data, i) => {
                  return (
                    <div
                      className={`${Style['story-card']} ${Style['story-card-two']}`}
                      key={'story' + i}
                    >
                      <div className={Style['right-card']}>
                        <Image
                          src={data.imgSrc}
                          alt={data.alt}
                          width={340}
                          height={226}
                        />
                      </div>
                      <div className={Style['left-card']}>
                        <h3>{data?.title ?? ''}</h3>
                        <p>{data.description}</p>
                        {/* <Image
                          src={data.businessLogo}
                          alt={data.businessAlt}
                          width={90}
                          height={31} // Adjust based on actual dimensions
                        /> */}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          {/* Mobile */}
          <div
            className={`${Style['top-story-main']} ${Style['top-story-mobile']}`}
          >
            <div className={Style['story-flex']}>
              {topStoriesJson.mobileStories.map((story, i) => {
                return (
                  <div className={Style['story-card']} key={'story' + i}>
                    <div className={Style['left-card']}>
                      <h3>{story.title}</h3>
                      <p>{story.description}</p>
                    </div>
                    <div className={Style['right-card']}>
                      <Image
                        width="330"
                        height="190"
                        alt={story.alt}
                        src={story.imgSrc ?? story.videoSrc}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* View all btn */}
          <div className={Style['view-all-main']}>
            <Link
              href={topStoriesJson.exploreLink}
              className={Style['view-all-btn']}
            >
              {topStoriesJson.exploreLinkName}
              <WsStaticImage
                src={'/images/franchise/arrow-right.svg'}
                alt="Check"
                width={18}
                height={18}
              />
            </Link>
          </div>
        </div>
        <Link href="/media" className={Style['view-btn']}>
          view all media
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.125 10H16.875"
              stroke="#515151"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></path>
            <path
              d="M11.25 4.375L16.875 10L11.25 15.625"
              stroke="#515151"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></path>
          </svg>
        </Link>
      </section>
    </>
  );
};

export default Stories;
