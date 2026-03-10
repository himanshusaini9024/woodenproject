import React from 'react';
import Image from 'next/image';
import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
const ShutterFinishes = () => {
  const shutterData = [
    {
      image: '/images/module-kitchen/finishes-1.jpg',
      title: 'Laminate',
      desc: 'Resists scratch, moisture and stains.',
    },
    {
      image: '/images/module-kitchen/finishes-2.jpg',
      title: 'Acrylic',
      desc: 'Smooth, mirror-like shutter. Acrylic comes with UV stability.',
    },
    {
      image: '/images/module-kitchen/finishes-3.jpg',
      title: 'PU Paints',
      desc: 'High-quality premium shutter. Resistant to abrasion and stains.',
    },
    {
      image: '/images/module-kitchen/finishes-6.jpg',
      alt: 'Membrane',
      title: 'Membrane',
      desc: 'Water and stain-resitant',
    },
  ];
  return (
    <>
      <section className="md:py-10 pt-7 pb-5 bg-white border-y border">
        <div className="container-fluid">
          <div className="text-center mb-5">
            <h2 className="text-xl md:text-2xl font-redhatMedium text-secondarytext mb-1">
              Shutter Finishes
            </h2>
            <p className="text-sm text-secondary600 tracking-wide mb-1 font-redhatRegular ">
              Explore Varied Options to Give Your Wardrobe Design Finesse Look
            </p>
          </div>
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
            {shutterData.map((item, index) => (
              <SwiperSlide key={index}>
                <div className='bg-white shadow-sm p-1 rounded-sm border border-secondary200'>
                  <Image
                    src={item.image}
                    width={400}
                    height={100}
                    alt="finishes-1"
                    className="w-full h-full object-cover rounded-sm mb-1"
                  />
                  <h3 className="text-base font-redhatMedium tracking-wide text-secondarytext px-0.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-secondary600 font-redhatRegular tracking-wide min-h-10 px-0.5 whitespace-normal">
                    {item.desc}
                  </p>
                </div>
              </SwiperSlide>
            ))}


          </Swiper>
        </div>
      </section>
    </>
  );
};

export default ShutterFinishes;
