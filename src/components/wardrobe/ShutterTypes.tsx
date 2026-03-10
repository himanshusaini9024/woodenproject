import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import Image from 'next/image';
const ShutterTypes = () => {
  const s3path = process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;
  const shutterTypesJson = {
    title: 'Wardrobe Shutter Types',
    subtitle: 'Add elegance to your room by getting the look that you want.',
    types: [
      {
        name: 'Plain Doors',
        description: 'They give a clean look. Sleek shutters add to the flawless shutter.',
        imgSrc: 'data/ws-nextjs/wardrobe-design/shutter-1.png',
      },
      {
        name: 'Aluminum Glass Doors',
        description: 'High quality glass shutters secured with aluminium frame.',
        imgSrc: 'data/ws-nextjs/wardrobe-design/shutter-3.png',
      },
      {
        name: 'Aluminium Glass Divisional Doors',
        description: 'Shutters with a combination of plain and mirrored shutteres.',
        imgSrc: 'data/ws-nextjs/wardrobe-design/shutter-2.png',
      },
      {
        name: 'Clear Glass Shutters',
        description: 'A contemporary option offering a spacious look.',
        imgSrc: 'data/ws-nextjs/wardrobe-design/shutter-4.png',
      },
    ],
  };

  return (

    <section className='py-6 md:py-14'>
      <div className="container-fluid">
        <div className='text-center mb-5'>
          <h2 className='font-redhatMedium text-secondarytext tracking-wide text-xl md:text-2xl'>{shutterTypesJson.title}</h2>
          <p className='text-secondary600 font-redhatRegular tracking-wide text-sm'>{shutterTypesJson.subtitle}</p>
        </div>
        <Swiper
          loop={true}
          navigation
          spaceBetween={12}
          modules={[Navigation]}
          breakpoints={{
            0: {
              slidesPerView: 1.3, // Mobile
            },
            640: {
              slidesPerView: 3, // Small tablets
            },
            1024: {
              slidesPerView: 4, // Desktop
            },
          }}
        >
          {shutterTypesJson.types.map((data, index) => {
            return (
              <SwiperSlide key={index}>
                <div
                  className='bg-white rounded-sm border border-secondary200 p-1 shadow-sm mb-1'
                  onClick={(e) => e.preventDefault()}
                >
                  <Image
                    src={`${s3path}${data.imgSrc}`}
                    width={400}
                    height={100}
                    alt={data.name}
                    className='rounded-sm w-full h-56 md:h-80 object-cover mb-1'
                  />

                  <h3 className='font-redhatMedium text-sm md:text-base text-secondarytext tracking-wide '>{data.name}</h3>
                  <p className='font-redhatRegular text-secondary600 tracking-wide text-xs md:text-font13 md:min-h-10'>{data.description}</p>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>

  );
};

export default ShutterTypes;
