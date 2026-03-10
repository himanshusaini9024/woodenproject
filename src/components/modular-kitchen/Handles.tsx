import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const handlesData = [
  {
    img: 'data/ws-nextjs/kitchen-design/handles-1.jpg',
    alt: 'Edge Profile handle',
    title: 'Edge Profile',
    desc: 'It offers a seamless look and gives the illusion of being handle-less.',
  },
  {
    img: 'data/ws-nextjs/kitchen-design/handles-2.jpg',
    alt: 'Gola handle',
    title: 'Gola',
    desc: 'Give a seamless look and attach directly to the carcases,not the doors. ',
  },
  {
    img: 'data/ws-nextjs/kitchen-design/handles-3.jpg',
    alt: 'Knobs Handles',
    title: 'Knobs',
    desc: 'Sturdy knobs are available in different shapes that are easy to handle.',
  },
  {
    img: 'data/ws-nextjs/kitchen-design/handles-4.jpg',
    alt: 'Regular Handles',
    title: 'Regular Handles',
    desc: 'Available in classy designs with low maintenance and added convenience.',
  },
];

const Handles = () => {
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
      <section className='py-7 md:py-14 bg-white md:bg-lightgrayColor' ref={containerRef}>
        <div className='container-fluid'>
          <div className='text-center mb-5'>
            <p className='text-lg md:text-2xl font-redhatMedium text-secondarytext tracking-wide'>Smart Handle Designs to Enhance Your Kitchen</p>
            <p className='text-sm font-redhatRegular tracking-wide text-secondary600'>For Your Convenience & Comfort</p>
          </div>
          {isVisible ? (
            <div className='block md:flex justify-between gap-3  whitespace-nowrap md:whitespace-normal overflow-auto md:overflow-hidden'>
              {handlesData.map((item, index) => (
                <div
                  key={index}
                  className='bg-white p-2 group shadow-md rounded-sm w-80 md:w-1/4 inline-block md:block mr-3 md:mr-0 whitespace-normal mb-2 border border-lightgrayColor'
                >
                  <figure className='overflow-hidden rounded-sm mb-1'>
                    <Image
                      src={`${s3path}${item.img}`}
                      width={266}
                      height={266}
                      alt={item.alt}
                      loading='lazy'
                      className='w-full h-60 md:h-80 object-cover rounded-sm scale-100 group-hover:brightness-105 group-hover:scale-110 transition-all ease-in-out duration-300'
                    />
                  </figure>
                  <p className='text-base text-secondarytext font-redhatMedium tracking-wide'>{item.title}</p>
                  <p className='text-sm text-secondary600 tracking-wide font-redhatRegular'>{item.desc}</p>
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

export default Handles;
