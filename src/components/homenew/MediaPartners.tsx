import { useEffect, useRef, useState } from 'react';
import CustomLink from '@/components/CustomLink';
import WsStaticImage from '../common/WsStaticImage';
import { SectionHeader } from '../ui/typography';
import CtaButton from './CtaButton';

export default function MediaPartners({ items }: any) {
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
    <div
      ref={containerRef}
      className="container-fluid mx-auto px-3 md:px-0 border-t md:border-none border-gray-200"
    >
      {isVisible ? (
        <div className="flex flex-col md:flex-row justify-between items-start gap-5 py-7 md:py-0 my-0 md:my-14">
          <div className="w-full md:w-1/2">
            <div>
              <SectionHeader className="text-lg md:text-3xl tracking-wide font-redhatMedium text-secondarytext">
                {items.title}
              </SectionHeader>
              <p className="text-secondary700 tracking-wide font-redhatRegular text-font13 md:text-font15 md:mt-1">
                {items.description}
              </p>
              <p className="border-b-2 border-secondary200 w-16 md:w-28 my-4" />
            </div>

            <WsStaticImage
              src={items.image}
              loading="lazy"
              alt="Media Partner"
              width={450}
              height={180}
              quality={100}
              sizes="100vw"
              className="my-2 md:my-8 block grayscale"
            />

            <div className="hidden md:block mt-7 text-left">
              {items?.cta?.href && (
                <CtaButton
                  href={items.cta.href}
                  label={items.cta.label}
                  className="inline-flex hover:bg-lightgrayColor transition-all"
                />
              )}
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="block md:flex md:justify-start md:items-stretch md:gap-3 overflow-auto md:overflow-hidden whitespace-nowrap md:whitespace-normal scrollbar-hide">
              {items?.items?.map((item: any, index: number) => (
                <CustomLink
                  key={index}
                  className="p-3 bg-orange-50 rounded-lg w-60 md:w-80 min-h-72 md:min-h-80 inline-block align-top mr-3 md:mr-0 mb-5 md:mb-0"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  webengageEvent="Banner Clicked"
                  webengageProps={{
                    bannerIndex: index,
                    'Banner Name': item.title,
                    'Banner Category': 'HomePage: Media Banner',
                    section: 'Media',
                    Source: 'Home',
                  }}
                >
                  <figure>
                    <WsStaticImage
                      loading="lazy"
                      src={item.image}
                      alt={item.alt}
                      width={425}
                      height={240}
                      className="w-60 md:w-80 h-auto"
                    />
                  </figure>
                  <p className="font-redhatMedium text-font15 md:text-lg leading-5 text-secondarytext tracking-wide pt-3 whitespace-normal">
                    {item.title}
                  </p>
                  <p className="font-redhatRegular text-secondary700 tracking-wide text-font13 md:text-sm pt-1 whitespace-normal md:min-h-20">
                    {item.label}
                  </p>
                </CustomLink>
              ))}
            </div>

            <div className="block md:hidden mx-auto text-center mb-0">
              {items?.cta?.href && (
                <CtaButton
                  href={items.cta.href}
                  label={items.cta.label}
                  className="inline-flex px-8 py-3 hover:bg-lightgrayColor capitalize transition-all"
                  webengageEvent="HomePage: Media Banner"
                />
              )}
            </div>
          </div>
        </div>
      ) : (
        <div style={{ height: '400px' }} />
      )}
    </div>
  );
}
