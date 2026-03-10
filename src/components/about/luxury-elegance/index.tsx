import React from 'react';
import aboutStyle from './style.module.scss';
import dynamic from 'next/dynamic';
import WsStaticImage from '@/components/common/WsStaticImage';
const TextExpand = dynamic(() => import('@/components/common/TextExpand'));
const Experience = () => {
  const experienceJson = {
    title: 'We Help You Experience',
    subtitle: 'Luxury & Elegance',
    description: `WoodenStreet is synonymous with well-made furniture that brings alive the aesthetics of your home, giving it an elegant look and a luxurious feel. We aim to make a difference in the way people shop for their furniture and home decor needs. We believe choosing furniture should be easy to acquire and pleasant to look at, and this approach helps us stay unique in the industry.`,
    items: [
      {
        imgSrc: '/images/about/store-icon.svg',
        alt: 'Store Icon',
        title: '100 +',
        subtitle: 'Experience Store Across India',
      },
      {
        imgSrc: '/images/about/rating-thumb.svg',
        alt: 'Rating Thumb',
        title: '10 Lakh+',
        subtitle: 'Satisfied Customer',
      },
      {
        imgSrc: '/images/about/truck-icon.svg',
        alt: 'Truck Icon',
        title: '350+',
        subtitle: 'Delivery Centers Across India',
      },
      {
        imgSrc: '/images/about/store-icon.svg',
        alt: 'Store Icon',
        title: '30K+',
        subtitle: 'Furniture & Furnishing Products',
      },
    ],
  };
  return (
    <>
      <div className={aboutStyle['main-wrapper']}>
        <section className={aboutStyle['section-Luxury-Elegance']}>
          <div className="container-1200">
            <div className={aboutStyle['Luxury-Elegance-details']}>
              <div className={aboutStyle['Luxury-Elegance-wid']}>
                <div className={aboutStyle['Luxury-Elegance-title']}>
                  <h2>{experienceJson.title}</h2>
                  <h3>{experienceJson.subtitle}</h3>
                  <p className={aboutStyle['Luxury-Elegance-desk']}>
                    {experienceJson.description}
                  </p>
                  <div className={aboutStyle['Luxury-Elegance-disc']}>
                    <TextExpand content={experienceJson.description} />
                  </div>
                </div>
                <div className={aboutStyle['Luxury-Elegance-bottom']}>
                  {experienceJson.items.map((item, i) => {
                    return (
                      <div
                        className={aboutStyle['Luxury-Elegance-bottom-box']}
                        key={i}
                      >
                        <div
                          className={aboutStyle['Luxury-Elegance-bottom-img']}
                        >
                          <WsStaticImage
                            src={item.imgSrc}
                            alt={item.alt}
                            width={56}
                            height={44}
                            // loading="lazy"
                            quality={75}
                          />
                        </div>
                        <div
                          className={aboutStyle['Luxury-Elegance-bottom-count']}
                        >
                          <h2>
                            {' '}
                            <span>{item.title}</span>
                          </h2>
                          <p>{item.subtitle}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Experience;
