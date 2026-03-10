import Ratings from '@/components/common/Ratings';
import CtaButton from '@/components/homenew/CtaButton';
import { SectionHeader } from '@/components/ui/typography';
import { useMediaQuery } from '@react-hook/media-query';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
const WsModal = dynamic(() => import('@/components/common/WsModal'));

interface HappyWordsProps {
  data?: any;
  title?: string;
  lead?: string;
  slides?: any;
  items?: any;
}

interface CustomerReviewProps {
  review: any;
  onClick: (videoId: string) => void;
}

const Story: React.FC<CustomerReviewProps> = ({ review, onClick }) => {
  return (
    <div
      className="bg-white p-3 rounded-lg shadow-md mb-3 cursor-pointer"
      onClick={() => onClick(review.video)}
    >
      <figure
        className="relative h-[148px] md:h-[173px] overflow-hidden rounded-lg 
        after:bg-[url('/images/home-new1/white-play.svg')] 
        after:bg-no-repeat after:bg-contain 
        after:w-[60px] after:h-[60px] 
        after:absolute after:top-[60px] 
        after:left-1/2 after:-translate-x-1/2"
      >
        <Image
          loading="lazy"
          width={345}
          height={180}
          quality={100}
          src={review.image}
          alt={review?.alt}
          title={review?.title}
          className="rounded-lg w-full h-full aspect-square object-cover"
        />
      </figure>

      <div className="mt-3">
        <p className="font-pangramregular md:pt-3 h-36 overflow-y-auto text-secondary600 text-font13 !leading-5 tracking-wide md:text-center text-ellipsis mb-3 md:mb-5">
          {' '}
          {review.testimonial}
        </p>
        <div className="text-left md:text-center mb-4">
          <Ratings star={review.rating} className="md:justify-center" />
        </div>
        <div className="font-pangramregular text-font13 md:text-sm text-secondarytext tracking-wide text-left md:text-center min-h-14 md:min-h-16">
          {review.userInfo}{' '}
          <span className="font-pangramregular text-secondary600 block text-xs md:text-font13 mt-1">
            {review.city}
          </span>
        </div>
      </div>
    </div>
  );
};

const HappyWords: React.FC<HappyWordsProps> = ({ items }) => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [videoId, setVideoId] = useState('');
  const handleOpenModal = (videoId: string) => {
    setIsModalOpen(true);
    setVideoId(videoId);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setVideoId('');
  };
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '100px' }
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);
  const sectionLength = items?.items?.length < 4 ? items?.items?.length : 4;
  return (
    <div ref={containerRef}>
      {isVisible ? (
        <>
          <section className="bg-lightgrayColor py-5 md:px-7 md:py-14 mb-5 md:mb-0">
            <div className="container-fluid mx-auto">
              <div className="flex justify-between items-center">
                <div>
                  <SectionHeader>{items?.title}</SectionHeader>
                  <p className="text-secondary600 tracking-wide font-pangramregular text-xs md:text-sm">
                    {items?.description}
                  </p>
                </div>

                <div>
                  {items?.cta?.href && (
                    <CtaButton
                      href={items.cta.href}
                      label={items.cta.label}
                      webengageEvent={'HomePage: Happy Customers'}
                    />
                  )}
                </div>
              </div>

              <div className="happywordslider mt-6">
                <Swiper
                  slidesPerView={1.2}
                  spaceBetween={12}
                  navigation={!isMobile}
                  breakpoints={{
                    640: {
                      slidesPerView: 2,
                      spaceBetween: 10,
                    },
                    768: {
                      slidesPerView: 3,
                      spaceBetween: 12,
                    },
                    1300: {
                      slidesPerView: sectionLength,
                      spaceBetween: 10,
                    },
                  }}
                  modules={[Navigation]}
                  className="mySwiper"
                >
                  {items?.items?.map((review: any, index: number) => (
                    <SwiperSlide key={index}>
                      <Story review={review} onClick={handleOpenModal} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </section>

          <WsModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            mainClass="happy-customers-modal"
            size="large"
          >
            {videoId && (
              <iframe
                className="customer-video home-customer-video"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            )}
          </WsModal>
        </>
      ) : (
        <div style={{ height: '350px' }} />
      )}
    </div>
  );
};

export default HappyWords;
