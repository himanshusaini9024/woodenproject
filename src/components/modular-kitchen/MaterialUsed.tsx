import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface Props {
  data: any;
}

const materialsData = [
  {
    img: 'data/ws-nextjs/kitchen-design/material-1.png',
    alt: 'Modular Kitchen Material - Engineered wood',
    title: 'Engineered Wood - MDF, HDF-HMR, PB',
    desc: 'Light-weight, affordable, huge variety and screw-holding capacity are the key features of Engineered wood.',
  },
  {
    img: 'data/ws-nextjs/kitchen-design/material-2.png',
    alt: 'Modular Kitchen Material - plywood',
    title: 'Plywood - MR, BWR, BWP',
    desc: 'High-strength, Termite-resistant and low-emission are the key features of Plywood.',
  }
]

const MaterialUsed: React.FC<Props> = ({ data }) => {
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
      <section className='bg-lightgrayColor py-7 md:py-14' ref={containerRef}>
        <div className='container-fluid'>
          <div className='text-center mb-5'>
            <p className='text-lg md:text-2xl text-secondarytext font-redhatMedium tracking-wide'>Know About the Materials We Use for {data?.description?.title}</p>
            <p className='text-secondary600 tracking-wide font-redhatRegular text-sm'>
              Explore different types of premium quality materials that define
              durability and last long.
            </p>
          </div>
          {isVisible ? (
            <div className='block md:flex justify-center items-start align-top gap-5 md:whitespace-normal whitespace-nowrap overflow-auto md:overflow-hidden -mr-3 md:mr-0'>
              {materialsData.map((item, index) => (
                <div
                  key={index}
                  className='md:w-1/3 whitespace-normal inline-table mb-2 group'
                >
                  <div className='p-2 bg-white shadow-md rounded-sm w-80 md:w-full align-top mr-4 md:mr-0 '>
                    <figure className='overflow-hidden rounded-sm  mb-2'>
                      <Image
                        src={`${s3path}${item.img}`}
                        width={300}
                        height={100}
                        alt={item.alt}
                        loading='lazy'
                        className='w-full h-56 md:h-80 object-cover rounded-sm scale-100 group-hover:brightness-105 group-hover:scale-105 transition-all'
                      />
                    </figure>
                    <div className='min-h-20'>
                      <span className='font-redhatMedium text-sm md:text-base tracking-wide block text-secondarytext mb-1'>{item.title}</span>
                      <p className='font-redhatRegular text-xs md:text-sm tracking-wide text-secondary600'>{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (<></>)}
        </div>
      </section >
    </>
  );
};

export default MaterialUsed;
