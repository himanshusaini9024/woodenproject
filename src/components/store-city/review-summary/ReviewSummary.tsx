import React from 'react';
import styles from './style.module.scss';

import { Swiper, SwiperSlide } from 'swiper/react';

// import required modules
import { Navigation } from 'swiper/modules';
import Ratings from '@/components/common/Ratings';
import CustomLink from '@/components/CustomLink';
import WsHttpsImage from '@/components/common/WsStaticImage/WsHttpsImage';
import { googleSvg } from '@/components/CommonSvg';

interface Review {
  id: number;
  name: string;
  star: number;
  text: string;
  avatarUrl: string;
}

interface ReviewSummaryData {
  avgStar: number;
  reviews: Review[];
  viewAllLink: string;
  submitReviewLink: string;
}

interface ReviewSummaryProps {
  data: ReviewSummaryData;
  title?: string;
}

export default function ReviewSummary({ data, title }: ReviewSummaryProps) {
  if (data?.reviews?.length == 0) {
    return null;
  }
  return (
    <>
      {/* svcs-store */}
      <section className={styles['review-sum-section']}>
        <div className={styles['review-sum-inner']}>
          <div className="container-1250 px-sm-0">


            <div className={styles['heading']}>
              <div className='flex justify-center  flex-col gap-2 items-center'>
                {googleSvg}
                <h2 className='text-lg md:text-2xl text-secondarytext font-redhatMedium tracking-wide'>Hear From Our Happy Customers {title} </h2>
              </div>
              <Ratings star={data?.avgStar} className='justify-center mt-2' />
            </div>

            <div className={styles['review-sum-content']}>
              <div className="review-summary-slider ">
                <Swiper
                  slidesPerView={1.3}
                  spaceBetween={5}
                  loop={false}
                  navigation={true}
                  breakpoints={{
                    768: {
                      slidesPerView: 3,
                      spaceBetween: 10,
                    },
                  }}
                  modules={[Navigation]}
                  className="mySwiper"
                >
                  {data?.reviews.map((review) => (
                    <SwiperSlide key={review?.id}>
                      <div className={styles['review-card']}>
                        <div className={styles['review-card-top']}>
                          <div className={styles['review-card-left']}>
                            <WsHttpsImage
                              className='w-4 h-4'
                              key={review?.id}
                              src={review?.avatarUrl}
                              quality={100}
                              height={24}
                              width={24}
                              alt={"Review Avatar"}
                            />
                          </div>
                          <div className={styles['review-card-right']}>
                            <h3>{review.name}</h3>
                            <Ratings star={review?.star} rating={review?.star} />
                          </div>
                        </div>
                        <div className={styles['review-card-middle']}>
                          <p>{review.text}</p>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
              {data?.viewAllLink && <div className={styles['svcs-store-btn']}>
                <CustomLink href={data?.viewAllLink} target='_blank' className={`${styles['btn-border']} btn btn-border`}>
                  View All
                </CustomLink>
                <CustomLink href={data?.submitReviewLink} target='_blank' className={`${styles['btn-primary']} btn btn-primary`}>
                  Submit a review
                </CustomLink>
              </div>}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
