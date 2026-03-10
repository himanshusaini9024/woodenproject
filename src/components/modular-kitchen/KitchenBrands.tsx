import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
interface Props {
  data: any;
}



const kitchenBrands = [
  { img: '/images/module-kitchen/brand-1.svg' },
  { img: '/images/module-kitchen/brand-2.svg' },
  { img: '/images/module-kitchen/brand-3.svg' },
  { img: '/images/module-kitchen/brand-4.svg' },
  { img: '/images/module-kitchen/brand-5.svg' },
]

const KitchenBrands: React.FC<Props> = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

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
      <div className='container-fluid' ref={containerRef}>

        <p className='text-xl md:text-2xl text-secondarytext font-redhatMedium tracking-wide text-center'>Top Modular Kitchen Brands We Deal In</p>
        <p className='text-sm md:text-font15 font-redhatRegular text-secondary600 tracking-wide text-center mt-1 '>
          Imported Hardware & Accessories
        </p>
        {isVisible ? (
          <ul className='flex flex-wrap justify-center gap-1 md:gap-0 items-center my-10'>
            {kitchenBrands.map((brand, index) => (
              <li key={index} className='md:flex-1'>
                <Image
                  src={brand.img}
                  width={100}
                  height={100}
                  loading='lazy'
                  alt='Modular Kitchen - Top Brand'
                  className='mx-2 md:mx-auto w-28 md:w-32 h-auto'
                />
              </li>
            ))}
          </ul>
        ) : (<></>)}
      </div>
    </>
  );
};

export default KitchenBrands;
