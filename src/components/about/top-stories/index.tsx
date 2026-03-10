import React from 'react';
import Link from 'next/link';
import aboutStyle from './style.module.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
// import required modules
import { Navigation } from 'swiper/modules';
import WsStaticImage from '@/components/common/WsStaticImage';
const Stories = () => {
  const topStoriesJson = {
    title: 'TOP STORIES',
    exploreLinkName: 'View All Media',
    exploreLink: '/media',
    webStories: [
      {
        rightOne: {
          url: 'https://www.zeebiz.com/small-business/news-20-stores-rs-10-cr-investment-this-furniture-brand-to-expand-physical-presence-in-tier-ii-cities-162733',
          title: 'WoodenStreet expands physical presence in tier-II cities',
          description: ` Zee Business featured WoodenStreet for the investment and expansion of physical presence by opening more experience stores.`,
          imgSrc: '/images/about/card-img3.jpg',
          alt: 'WoodenStreet Expansion',
          businessLogo: '/images/about/zee-logo.png',
          businessAlt: 'Zee Business Logo',
        },
        leftOne: {
          url: 'https://www.facebook.com/watch/?v=704542183372935#_=_',
          title: 'WoodenStreet @CNBC',
          description: ` The interviews of the founders explaining our vision, unique customization model and an extensive omni-channel expansion across India.`,
          videoSrc: '/images/about/vedio-img.jpg',
          alt: 'Your browser does not support the video tag.',
        },
        leftTwo: {
          url: 'https://yourstory.com/people/lokendra-singh-20?origin=awards',
          title: 'Featured in YourStory 100 Digital Influencers of 2020',
          description: `Our co-founder, Lokendra Singh Ranawat is featured as the notable influencer of the year 2020.`,
          imgSrc: '/images/about/media-2.jpg',
          alt: 'Your Story',
          businessLogo: '/images/about/card-log.png',
          businessAlt: 'Card Logo',
        },
      },
      {
        rightOne: {
          url: 'https://www.architectandinteriorsindia.com/insights/22934-7-ways-the-furniture-supply-chain-is-different-from-other-industries',
          title: `7 Ways the Furniture Supply Chain is Different from Other Industries`,
          description: `WoodenStreet understands and explains the importance of supply chain management in their strategy of business makes them differentiate from their existing competitor market.`,
          imgSrc: '/images/about/media-4.jpg',
          alt: 'Furniture Supply Chain',
          imgTitle: 'Furniture Supply Chain',
          businessLogo: '',
          businessAlt: '',
        },
        leftOne: {
          url: 'https://hr.economictimes.indiatimes.com/news/industry/woodenstreet-to-expand-in-tier-2-cities-aims-to-generate-more-than-100-job-opportunities/85264700',
          title: 'WoodenStreet Aims To Generate Over 100 Jobs',
          description: ` WoodenStreet plans to open more than 20 stores, including 12 in tier-II cities.`,
          videoSrc: '/images/about/media-6.jpg',
          alt: 'Aims To Generate Over 100 Jobs',
          imgTitle: 'Aims To Generate Over 100 Jobs',
        },
        leftTwo: {
          url: 'https://www.hindustantimes.com/brand-post/give-your-home-a-make-over-with-trendy-earthy-designs-by-woodenstreet-101630595673702.html',
          title: `Make-Over Home with Trendy &amp; Earthy Designs by WoodenStreet`,
          description: ` WoodenStreet is home to an astonishing product portfolio of 30K+ sustainably sourced and locally manufactured products.`,
          imgSrc: '/images/about/media-5.jpg',
          alt: 'Make-Over Home with WoodenStreet',
          imgTitle: 'Make-Over Home with WoodenStreet',
          businessLogo: '/images/about/card-log.png',
          businessAlt: 'Card Logo',
        },
      },
    ],
    mobileStories: [
      {
        url: 'https://www.facebook.com/watch/?v=704542183372935#_=_',
        title: 'WoodenStreet @CNBC',
        description: ` The interviews of the founders explaining our vision, unique customization model and an extensive omni-channel expansion across India.`,
        isVideo: true,
        videoSrc: '/images/about/vedio-img.jpg',
        alt: 'Your browser does not support the video tag.',
      },
      {
        url: 'https://yourstory.com/people/lokendra-singh-20?origin=awards',
        title: 'Featured in YourStory 100 Digital Influencers of 2020',
        description: `Our co-founder, Lokendra Singh Ranawat is featured as the notable influencer of the year 2020.`,
        imgSrc: '/images/about/media-2.jpg',
        alt: 'Your Story',
        isVideo: false,
        businessLogo: '/images/about/card-log.png',
        businessAlt: 'Card Logo',
      },
      {
        url: 'https://www.zeebiz.com/small-business/news-20-stores-rs-10-cr-investment-this-furniture-brand-to-expand-physical-presence-in-tier-ii-cities-162733',
        title: 'WoodenStreet expands physical presence in tier-II cities',
        description: ` Zee Business featured WoodenStreet for the investment and expansion of physical presence by opening more experience stores.`,
        imgSrc: '/images/about/card-img3.jpg',
        isVideo: false,
        alt: 'WoodenStreet Expansion',
      },
      {
        url: 'https://hr.economictimes.indiatimes.com/news/industry/woodenstreet-to-expand-in-tier-2-cities-aims-to-generate-more-than-100-job-opportunities/85264700',
        title: 'WoodenStreet Aims To Generate Over 100 Jobs',
        description: `WoodenStreet plans to open more than 20 stores, including 12 in tier-II cities.`,
        imgSrc: '/images/about/media-6.jpg',
        isVideo: false,
        alt: 'Aims To Generate Over 100 Jobs',
      },
      {
        url: 'https://www.hindustantimes.com/brand-post/give-your-home-a-make-over-with-trendy-earthy-designs-by-woodenstreet-101630595673702.html',
        title: 'Make-Over Home with Trendy & Earthy Designs by WoodenStreet',
        description: `WoodenStreet is home to an astonishing product portfolio of 30K+ sustainably sourced and locally manufactured products.`,
        imgSrc: '/images/about/media-5.jpg',
        isVideo: false,
        alt: 'Make-Over Home with WoodenStreet',
      },
      {
        url: 'https://www.architectandinteriorsindia.com/insights/22934-7-ways-the-furniture-supply-chain-is-different-from-other-industries',
        title:
          '7 Ways the Furniture Supply Chain is Different from Other Industries',
        description: `WoodenStreet understands and explains the importance of supply chain management in their strategy of business makes them differentiate from their existing competitor market.`,
        imgSrc: '/images/about/media-6.jpg',
        isVideo: false,
        alt: 'Furniture Supply Chain',
      },
    ],
  };
  return (
    <>
      <div className={aboutStyle['main-wrapper']}>
        <section
          className={`${aboutStyle['top-stories-section']} ${aboutStyle['top-stories-section-desk']}`}
        >
          <div className="container-1200 story-slider">
            <div className={aboutStyle['top-stories-details']}>
              <div className={aboutStyle['top-stories-title']}>
                <h2>{topStoriesJson.title}</h2>
              </div>
              <Swiper
                loop={true}
                navigation
                slidesPerView={1}
                spaceBetween={12}
                modules={[Navigation]}
                className="mySwiper swiperDiv"
              >
                {topStoriesJson.webStories.map((data, index) => {
                  return (
                    <SwiperSlide key={index}>
                      <div className={aboutStyle['top-stories-deatils-card']}>
                        <div className={aboutStyle['top-stories-card-left']}>
                          <Link
                            rel="preload"
                            href={data.leftOne.url}
                            className={aboutStyle['top-story-text']}
                            style={{ textDecoration: 'none' }}
                            target="_blank"
                          >
                            <div
                              className={`${aboutStyle['top-stories-card']} ${aboutStyle['card-one']}`}
                            >
                              <div className={aboutStyle['card-left-content']}>
                                <h3>{data.leftOne.title}</h3>
                                <p>{data.leftOne.description}</p>
                              </div>
                              <div className={aboutStyle['card-vedio']}>
                                <WsStaticImage
                                  width="330"
                                  height="190"
                                  alt={data.leftOne.alt}
                                  src={data.leftOne.videoSrc}
                                  // loading="lazy"
                                  quality={75}
                                  // controls
                                />
                                {/* <source src="#" type="video/mp4" />
                                  <track src="#" kind="subtitles"srcLang="en"label="English"/> */}
                                {/* {data.leftOne.alt} */}
                              </div>
                            </div>
                          </Link>
                          <Link
                            href={data.leftTwo.url}
                            className={`${aboutStyle['top-story-text']} ${aboutStyle['card-two']}`}
                            style={{ textDecoration: 'none' }}
                            target="_blank"
                          >
                            <div
                              className={`${aboutStyle['top-stories-card']} ${aboutStyle['card-one']} ${aboutStyle['card-two']}`}
                            >
                              <div className={aboutStyle['card-vedio']}>
                                <WsStaticImage
                                  width="330"
                                  height="190"
                                  alt={data.leftTwo.alt}
                                  src={data.leftTwo.imgSrc}
                                  // loading="lazy"
                                  quality={75}
                                  // controls
                                />
                                {/* <source src="#" type="video/mp4" />
                                  <track src="#" kind="subtitles"srcLang="en"label="English"/> */}
                                {/* {data.leftOne.alt} */}
                              </div>
                              {/* <div className={aboutStyle['card-left']}>
                                <div className={aboutStyle['card-top-img']}>
                                   <WsStaticImage
                                    src={data.leftTwo.imgSrc}
                                    alt={data.leftTwo.alt}
                                    width={114}
                                    height={32}
                                  />
                                </div>
                                <div className={aboutStyle['card-btm-img']}>
                                   <WsStaticImage
                                    src={data.leftTwo.businessLogo}
                                    alt={data.leftTwo.businessAlt}
                                    width={128}
                                    height={49}
                                  />
                                </div>
                              </div> */}
                              <div className={aboutStyle['card-left-content']}>
                                <h3>{data.leftTwo.title}</h3>
                                <p>{data.leftTwo.description}</p>
                              </div>
                            </div>
                          </Link>
                        </div>
                        <div className={aboutStyle['top-stories-card-right']}>
                          <Link
                            rel="preload"
                            href={data.rightOne.url}
                            style={{ textDecoration: 'none' }}
                            target="_blank"
                          >
                            <div
                              className={`${aboutStyle['top-stories-card']} ${aboutStyle['card-three']}`}
                            >
                              <div className={aboutStyle['card-top-img']}>
                                <WsStaticImage
                                  src={data.rightOne.imgSrc}
                                  alt={data.rightOne.alt}
                                  width={340}
                                  height={226}
                                  // loading="lazy"
                                  quality={75}
                                />
                              </div>
                              <div className={aboutStyle['card-bottom']}>
                                <h3>{data.rightOne.title}</h3>
                                <p>{data.rightOne.description}</p>
                                {data.rightOne.businessLogo !== '' && (
                                  <WsStaticImage
                                    src={data.rightOne.businessLogo}
                                    alt={data.rightOne.businessAlt}
                                    width={90}
                                    height={31} // Adjust based on actual dimensions
                                    // loading="lazy"
                                    quality={75}
                                  />
                                )}
                              </div>
                            </div>
                          </Link>
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
              <div className={aboutStyle['bottom-btn']}>
                <Link
                  rel="preload"
                  href={topStoriesJson.exploreLink}
                  className={aboutStyle['view-all-media']}
                  target="_blank"
                >
                  {topStoriesJson.exploreLinkName}{' '}
                  <WsStaticImage
                    src={'/images/about/ArrowRight.svg'}
                    alt="Arrow Right"
                    width={16} // Adjust based on actual dimensions
                    height={16} // Adjust based on actual dimensions
                    // loading="lazy"
                    quality={75}
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section
          className={`${aboutStyle['top-stories-section']} ${aboutStyle['top-stories-section-mobile']}`}
        >
          <div className="container-1200 ">
            <div className={aboutStyle['top-stories-details']}>
              <div className={aboutStyle['top-stories-title']}>
                <h2>Top Stories</h2>
              </div>
              <div className="about-top-store-slider">
                <div className={aboutStyle['top-stories-deatils-card-mobile']}>
                  <Swiper
                    slidesPerView={1.2}
                    spaceBetween={10}
                    navigation={true}
                    breakpoints={{
                      768: {
                        slidesPerView: 1,
                        spaceBetween: 12,
                      },
                    }}
                    modules={[Navigation]}
                    className="mySwiper"
                  >
                    {topStoriesJson.mobileStories.map((data, index) => {
                      return (
                        <SwiperSlide key={index}>
                          <Link
                            href={data.url}
                            style={{ textDecoration: 'none' }}
                            target="_blank"
                          >
                            <div className={aboutStyle['story-card-mobile']}>
                              <div className={aboutStyle['card-video']}>
                                <WsStaticImage
                                  src={(data.videoSrc ?? data.imgSrc) || ''}
                                  alt={data.alt}
                                  width={300}
                                  height={200}
                                  // loading="lazy"
                                  quality={100}
                                />
                              </div>
                              <div className={aboutStyle['card-bottom']}>
                                <h3>{data?.title ?? ''}</h3>
                                <p>{data.description}</p>
                              </div>
                            </div>
                          </Link>
                        </SwiperSlide>
                      );
                    })}
                  </Swiper>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Stories;
