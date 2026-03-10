import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

const finishesData = [

  {
    img: 'data/ws-nextjs/kitchen-design/finishes-2.jpg',
    alt: 'Acrylic',
    title: 'Acrylic',
    desc: 'Prone to scratching and durable, Acrylics are Non-toxic and offer a high-gloss finish.',
  },
  {
    img: 'data/ws-nextjs/kitchen-design/finishes-3.jpg',
    alt: 'PU',
    title: 'PU',
    desc: 'Hard-wearing and scratch-resistant and durable option.',
  },
  {
    img: 'data/ws-nextjs/kitchen-design/finishes-4.jpg',
    alt: 'Glass',
    title: 'Glass',
    desc: 'Scratch & moisture-resistant with a refined aesthetic.',
  },

  {
    img: 'data/ws-nextjs/kitchen-design/finishes-5.jpg',
    alt: 'Membrane',
    title: 'Membrane',
    desc: 'Designed with elegant grooves and built to resist everyday stains',
  },
  {
    img: 'data/ws-nextjs/kitchen-design/finishes-1.jpg',
    alt: 'Laminate',
    title: 'Laminate',
    desc: 'Durable and resistant to wear and tear and immune to stains, spills & scuffs.',
  },
]

const Finishes = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const s3path = process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '100px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ===== this is slider as per figma in desk ====== */}
      <section className='bg-lightgrayColor md:bg-white py-7 md:py-14' ref={containerRef}>
        <div className='container-fluid'>
          <div className='text-center mb-5'>
            <p className='text-lg md:text-2xl font-redhatMedium text-secondarytext tracking-wide'>Finishes</p>
            <p className='text-sm text-secondary600 font-redhatRegular tracking-wide'>To give your kitchen design finesse look</p>
          </div>
          {isVisible ? (
            <div className="block md:flex justify-between gap-3 whitespace-nowrap md:whitespace-normal overflow-auto md:overflow-hidden">
              <Swiper
                slidesPerView={1.3}
                spaceBetween={12}
                navigation={true}
                loop={true}
                breakpoints={{
                  640: {
                    slidesPerView: 2,
                    spaceBetween: 10,
                  },
                  768: {
                    slidesPerView: 3,
                    spaceBetween: 12,
                  },
                  1024: {
                    slidesPerView: 4,
                    spaceBetween: 12,
                  },
                }}
                modules={[Navigation, Autoplay]}
                className="mySwiper"
              >
                {finishesData.map((item, index) => (
                  <SwiperSlide key={index}>

                    <div
                      className='bg-white p-2 group rounded-sm shadow-md border border-lightgrayColor inline-block whitespace-normal w-auto md:w-full align-top mb-3'
                    >
                      <figure className='overflow-hidden rounded-sm mb-1'>
                        <Image
                          src={`${s3path}${item.img}`}
                          width={300}
                          height={100}
                          alt={item.alt}
                          loading='lazy'
                          className='w-full h-60 md:h-80 object-cover rounded-sm scale-100 group-hover:scale-105 transition-all ease-in-out duration-300'
                        />
                      </figure>
                      <p className='text-secondarytext font-redhatMedium text-base tracking-wide'>{item.title}</p>
                      <p className='text-secondary600 font-redhatRegular text-xs md:text-sm tracking-wide'>{item.desc}</p>
                    </div>
                  </SwiperSlide>

                ))}
              </Swiper>
            </div>
          ) : (<>
          </>)}
        </div>
      </section >
    </>
  );
};

export default Finishes;
