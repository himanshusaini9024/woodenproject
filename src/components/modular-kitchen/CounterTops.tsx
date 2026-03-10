import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const counterTopsData = [
  {
    img: 'data/ws-nextjs/kitchen-design/counter-3.jpg',
    alt: 'Corian Countertop for Modular Kitchen',
    title: 'Solid Surface',
    desc: 'Non-porous, stain-free and effortless to maintain.',
  },
  {
    img: 'data/ws-nextjs/kitchen-design/counter-1.jpg',
    alt: 'Granite Countertop for Modular Kitchen',
    title: 'Granite',
    desc: 'Offers low-maintenance and long-lastingness which ensures its high usage.',
  },
  {
    img: 'data/ws-nextjs/kitchen-design/counter-2.jpg',
    alt: 'Quarts Countertop for Modular Kitchen',
    title: 'Quartz',
    desc: 'Naturally robust, with a hardness of 7 on the Mohs Scale for exceptional durability. ',
  }

];
const CounterTops = () => {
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
      <section className='bg-white py-7 md:py-14 border-t md:border-none' ref={containerRef}>
        <div className='container-fluid'>
          <div className='text-center mb-5'>
            <p className='text-lg md:text-2xl font-redhatMedium text-secondarytext tracking-wide'>Countertops and Backsplashes For Modular Kitchen</p>
            <p className='text-secondary600 font-redhatRegular text-sm tracking-wide'>
              Know About the Different Varieties of these Essentials in
              Kitchen Design
            </p>
          </div>
          {isVisible ? (
            <div className='block md:flex justify-between gap-4 whitespace-nowrap md:whitespace-normal overflow-auto md:overflow-hidden'>
              {counterTopsData.map((item, index) => (
                <div
                  key={index}
                  className='bg-white border group border-secondary200 p-2 shadow-md mb-2 rounded-sm w-80 md:w-1/3 whitespace-normal inline-table mr-2 md:mr-0'
                >
                  <figure className='overflow-hidden rounded-sm mb-1'>
                    <Image
                      src={`${s3path}${item.img}`}
                      width={300}
                      height={100}
                      alt={item.alt}
                      loading='lazy'
                      className='w-full h-60 md:h-80 object-cover rounded-sm scale-100 group-hover:brightness-105 group-hover:scale-105 transition-all duration-300'
                    />

                  </figure>
                  <p className='text-base font-redhatMedium text-secondarytext tracking-wide'>{item.title}</p>
                  <p className='text-sm text-secondary600 font-redhatRegular tracking-wide min-h-16 md:min-h-max'>{item.desc}</p>

                </div>
              ))}

            </div>
          ) : (<>
          </>)}
        </div>
      </section>
    </>
  );
};

export default CounterTops;
