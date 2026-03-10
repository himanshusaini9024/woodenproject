
import WsImage from '../common/WsImage';
import CustomLink from '../CustomLink';
import { SectionHeader } from "../ui/typography";
import { useEffect, useRef, useState } from 'react';

const Festivecollection = ({ items }: any) => {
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
      {
        rootMargin: '100px',
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className='container-fluid mx-auto px-0'>
      <div className='bg-[#FFF2F2] py-5 px-[10px] mb-4 md:my-0 md:px-10 md:py-10 my-0 rounded-lg'>

        {isVisible ? (
          <>
            <SectionHeader className="block md:hidden mb-5">
              {items?.title}
            </SectionHeader>

                <div className="grid grid-cols-3 md:grid-cols-5 gap-1 md:gap-4 items-stretch md:items-center">
                    <div className="hidden md:block col-auto md:col-span-1 ">
                        <SectionHeader className=" md:pr-12">
                            {items?.title}
                        </SectionHeader>
                        <p className="text-secondary700 text-font15 font-redhatRegular mt-3 tracking-wide md:pr-5">
                            {items?.subtitle}
                        </p>
                        <p className='w-20 border-secondary300 border-b my-4' />
                        <p className=" text-darkColor text-font19 font-redhatMedium tracking-wide">
                            {items?.tagline}
                        </p>
                    </div>

              {items?.categories?.map((item: any) => (
                <CustomLink
                  href={item?.href}
                  key={item?.id}
                  className="bg-white rounded-md overflow-hidden shadow-md text-center align-top p-0.5 md:p-0 mb-1 md:mb-0"
                  webengageEvent="Festive collection Clicked"
                  webengageProps={{
                    "Banner Name": item?.alt,
                    'Banner Category': 'Festive collection',
                    "section": "Festive collection slider",
                    Source: 'Home'
                  }}
                >
                  <WsImage
                    loading='lazy'
                    src={item.image}
                    alt={item.alt}
                    width={600}
                    height={600}
                    quality={100}
                    className='rounded-md'
                  />
                  <p className="py-1.5 md:py-4 px-2 text-xs md:text-font15 tracking-wide text-secondarytext font-redhatMedium">
                    {item.name}
                  </p>
                </CustomLink>
              ))}
            </div>
          </>
        ) : (
          // Placeholder box to prevent layout shift, height roughly matching content
          <div style={{ height: '350px' }} />
        )}
      </div>
    </div>
  )
}

export default Festivecollection;
