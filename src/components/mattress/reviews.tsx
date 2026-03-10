import WsHttpsImage from '@/components/common/WsStaticImage/WsHttpsImage'
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import CustomLink from '../CustomLink';
import Ratings from '@/components/common/Ratings'
import Image from 'next/image';
import { useMediaQuery } from '@react-hook/media-query';

const Reviews = ({ items }: any) => {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <div className="bg-penguinLightColor py-8 md:py-14">
      <div className="container-fluid">
        <p className="text-center font-redhatMedium text-xl md:text-2xl text-secondarytext">
          The Mattress India Sleeps On
        </p>
        <p className="text-center font-redhatRegular text-font12 tracking-wide md:text-font15 text-secondary600 pb-4">
          More than thousands of users share the same review 4.9 stars of pure comfort.
        </p>

        {/* Ratings */}
        <div className="flex justify-center px-4 pb-2 gap-2">
          <div className="flex items-center gap-2">
            <Image src='/images/mattress/google.svg' alt="Google icon" width="24" height="24" />
            <p className="font-redhatMedium text-sm md:text-xl text-penguinColor">
              4.9
            </p>
            <Ratings star={4.9} />
          </div>

        </div>
        <p className="text-center font-redhatRegular text-font13 md:text-font17 text-secondarytext pb-6">
          Based on 5000+ reviews
        </p>
        {!isMobile ? (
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
            {items?.reviews.map((review: any) => (
              <SwiperSlide
                key={review?.id}
                className="bg-white p-2 md:p-3 rounded-radius5 border border-secondary200 "
              >

                <WsHttpsImage
                  className='w-full h-52 md:h-60 object-cover rounded-sm '
                  key={review?.id}
                  src={review?.imageUrl}
                  quality={100}
                  height={100}
                  width={100}
                  alt={review?.alt}
                />


                <p className="font-redhatRegular text-sm tracking-wide text-secondary600 text-center pt-4 md:pb-2 h-36 md:h-24 overflow-y-auto  ">
                  {review.text}
                </p>

                <p className="border-b border-secondary200 w-40 mx-auto pt-2"></p>

                <div className="flex justify-center py-3">
                  <Ratings star={review?.star} />
                </div>
                <p className="font-redhatMedium tracking-wide text-font12 md:text-sm text-secondarytext text-center pb-1">
                  {review?.name?.split(',')[0]}
                </p>
                <p className="font-redhatRegular tracking-wide text-font11 md:text-font13 text-secondary600 text-center">
                  {review?.name?.split(',')[1]}

                </p>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className='whitespace-nowrap overflow-auto'>
            {items?.reviews.map((review: any) => (
              <div
                key={review?.id}
                className="bg-white p-2 rounded-radius5 border border-secondary200 inline-block whitespace-normal w-72 mr-2 mb-2 "
              >
                <WsHttpsImage
                  className='w-full h-52 object-cover rounded-sm '
                  key={review?.id}
                  src={review?.imageUrl}
                  quality={100}
                  height={100}
                  width={100}
                  alt={review?.alt}
                />
                <p className="font-redhatRegular text-sm tracking-wide text-secondary600 text-center pt-4 h-28 overflow-y-auto  ">
                  {review.text}
                </p>

                <p className="border-b border-secondary200 w-40 mx-auto pt-2"></p>

                <div className="flex justify-center py-3">
                  <Ratings star={review?.star} />
                </div>
                <p className="font-redhatMedium tracking-wide text-font12  text-secondarytext text-center pb-1">
                  {review?.name?.split(',')[0]}
                </p>
                <p className="font-redhatRegular tracking-wide text-font11 text-secondary600 text-center pb-2">
                  {review?.name?.split(',')[1]}
                </p>
              </div>
            ))}

          </div>
        )}



        {items?.viewAllLink && <CustomLink
          href={items?.viewAllLink}
          target="_blank"
          className="font-redhatMedium text-font12 md:text-font15 underline pt-6 md:pt-10 tracking-wider text-secondarytext block text-center"
        >
          VIEW ALL REVIEWS
        </CustomLink>}
      </div>
    </div>
  );
};

export default Reviews;
