import { useEffect, useRef, useState } from 'react';
import WsImage from '../common/WsImage';
import CustomLink from '../CustomLink';
import { SectionHeader } from "../ui/typography";
import CtaButton from './CtaButton';

export default function CategoryGrid({ items }: any) {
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
    <section
      ref={containerRef}
      className={`py-5 px-3 md:py-7 md:px-7 container-fluid mx-auto rounded-lg md:my-14`}
      style={{ backgroundColor: items?.bgColor || 'transparent' }}
    >
      {isVisible ? (
        <>
          <div className="flex justify-between items-center mb-5 md:mb-7 pt-5 md:pt-0">
            <div>
              <SectionHeader>{items?.title}</SectionHeader>
              {items?.subtitle && (
                <p className="text-secondary700 font-redhatRegular tracking-wide text-font13 md:text-sm">
                  {items?.subtitle}
                </p>
              )}
              <p className="block md:hidden border-b border-secondary200 w-16 pt-2" />
            </div>
            {items?.cta?.href && (
              <CtaButton
                href={items.cta.href}
                label={items.cta.label}
                webengageEvent="Category Grid"
              />
            )}
          </div>

          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-1 md:gap-4 pb-5 mb-4 md:mb-0 md:pb-2 items-stretch md:items-start">
            {items?.categories?.map((item: any) => (
              <CustomLink
                href={item?.href}
                key={item?.id}
                webengageEvent="HomePage: Category Grid "
                webengageProps={{
                  "Banner Name": item?.alt,
                  'Banner Category': 'HomePage: Category Grid',
                  "section": "Category Grid ",
                  Source: 'Home'
                }}
                className="inline-block md:block bg-white p-1 md:p-2 rounded-lg pb-2 md:pb-4 shadow-sm mb-1 md:mb-0 align-top"
              >
                <figure className="overflow-hidden rounded-lg">
                  <WsImage
                    src={item?.image}
                    alt={item?.alt}
                    width={500}
                    height={500}
                    quality={100}
                    loading="lazy"
                    className="rounded-lg"
                  />
                </figure>
                <p className="mt-2 md:mt-3 text-center">
                  <span className="block font-medium font-redhatMedium md:tracking-wide text-xs md:text-base text-secondarytext">
                    {item.name}
                  </span>
                  <span className="text-primaryBg md:text-secondary600 tracking-wide font-redhatRegular text-xs md:text-sm">
                    {item.price}
                  </span>
                </p>
              </CustomLink>
            ))}
          </div>
        </>
      ) : (
        <div style={{ height: '300px' }} />
      )}
    </section>
  );
}
