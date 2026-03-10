import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

// import required modules
import { Navigation } from 'swiper/modules';
import Ratings from '@/components/common/Ratings';
import CtaButton from '@/components/homenew/CtaButton';
import CustomerTestimonialCard from './CustomerTestimonialCard';

interface Review {
  id: number;
  name: string;
  alt: string;
  createdAt: string;
  star: number;
  text: string;
  title: string;
  avatarUrl: string;
  imageUrl: string;
  productUrl: string;
}

interface summaryData {
  h2: string;
  span: string;
  avgStar: number;
  reviews: Review[];
  viewAllLink: string;
  submitReviewLink: string;
}

interface Props {
  items: summaryData;
}

export default function CustomerTestimonial({ items }: Props) {
  if (items?.reviews?.length == 0 || items?.reviews === undefined) {
    return null;
  }
  return (
    <div className='customerstories border-t border-secondary200 pt-4 md:pt-9'>
      <div className="container-fluid">
        <div className='text-center mb-4 md:mb-8'>
          <div className='flex-row justify-center gap-2 items-center'>
            <h2 className='font-redhatMedium text-secondarytext text-xl md:text-2xl tracking-wide'>{items?.h2}</h2>
            <span className='block text-secondary600 font-redhatRegular tracking-wide'>{items?.span}</span>
          </div>
          <Ratings star={items?.avgStar} className='justify-center mt-2' />
        </div>
        <Swiper
          slidesPerView={1.3}
          spaceBetween={5}
          loop={false}
          navigation={true}
          breakpoints={{
            768: {
              slidesPerView: 4,
              spaceBetween: 10,
            },
          }}
          modules={[Navigation]}
          className="mySwiper"
        >
          {items?.reviews.map((review) => (
            <SwiperSlide key={review?.id}>
              <CustomerTestimonialCard review={review} />
            </SwiperSlide>
          ))}
        </Swiper>

        {items?.viewAllLink &&
          <div className='flex items-center justify-center mb-4 md:mb-6 text-center my-2 md:my-10'>
            <CtaButton
              href={items?.viewAllLink}
              label={"View All"}
              target="_blank"
            />
          </div>
        }
      </div>
    </div>
  );
}

