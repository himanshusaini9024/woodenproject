import React from 'react';
import Link from 'next/link';
import blogStyle from './style.module.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import WsStaticImage from '@/components/common/WsStaticImage';

interface BuyingGuideProps {
  items: any;
}

const BuyingGuide: React.FC<BuyingGuideProps> = ({ items }) => {
  return (
    <section
      className={`${blogStyle['categories-section']} ${blogStyle['sofasize-section']} ${blogStyle['blog-section']}`}
    >
      <div className="container-fluid px-sm-0">
        <h2 className={blogStyle['section-title']}>{items?.title}</h2>
        <p className={blogStyle['sub-title']}>{items?.description}</p>
        <Swiper
          slidesPerView={3}
          spaceBetween={20}
          navigation={true}
          breakpoints={{
            640: {
              slidesPerView: 1,
              spaceBetween: 10,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 15,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
          }}
          modules={[Navigation]}
          className="blogSwiper"
        >
          {items?.items?.map((item: any, index: number) => (
            <SwiperSlide key={index}>
              <div className={blogStyle['categories-card']}>
                <Link href={item.href}>
                  <figure>
                    <WsStaticImage
                      src={item.image}
                      width={496}
                      height={298}
                      quality={100}
                      // loading="lazy"
                      alt={item.alt}
                    />
                  </figure>
                  <p className={blogStyle['categories-card-text']}>
                    {item.title}
                  </p>
                </Link>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default BuyingGuide;
