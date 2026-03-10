
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import CtaButton from '../homenew/CtaButton';
import CustomLink from '../CustomLink';

const InteriorsGrid = ({ data, isMobile }: any) => {
  if (!data) {
    return <div>Loading...</div>;
  }

  const renderDesign = (item: any, index: number) => (
    <div key={index} className={isMobile ? 'w-[220px] h-auto' : 'inline-block'}>
      <div className="group cursor-pointer">
        <figure className="overflow-hidden rounded-lg relative">
          <div className="relative w-full h-full cursor-pointer">
            <Image
              src={`${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${item.image}`}
              quality={75}
              width={810}
              height={502}
              alt={`${item.name} - Wooden street`}
              className={`w-full h-full ${isMobile ? 'object-cover aspect-square' : 'md:h-full object-cover group-hover:scale-105 transition-transform aspect-square'}`}
            />
          </div>
          <CustomLink
            href={item.slug || '#'}
            target='_blank'
            className="bg-primaryBg text-center text-white font-redhatRegular text-sm px-4 py-1.5 rounded-full absolute left-0 right-0 bottom-5 max-w-32 mx-auto opacity-0 group-hover:opacity-100 transition-all"
          >
            Get a Quote
          </CustomLink>
        </figure>
        <h3
          className={`font-redhatMedium text-left ${isMobile ? 'text-font13' : 'text-sm md:text-sm'
            } tracking-wide text-secondarytext mt-2`}
        >
          {item.name}
        </h3>
      </div>
    </div>
  );

  return (
    <section className="container-fluid py-5 md:py-10 my-3 md:my-10">
      <div className="block md:flex justify-between items-center mb-4 md:mb-8 pt-5 md:pt-0 text-center md:text-left">
        <h2 className="text-xl md:text-2xl font-redhatMedium tracking-wide text-secondarytext">
          {data?.title}
        </h2>
        {data?.cta?.href && (
          <CtaButton
            target="_blank"
            className="hidden md:flex"
            href={data?.cta.href}
            label={data?.cta.label}
            webengageEvent="Home Interiors Section CTA"
          />
        )}
      </div>

      {!isMobile ? (
        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-1 gap-4">
          {data?.items?.map(renderDesign)}
        </div>
      ) : (
        <div className="overflow-x-auto scrollbar-hide -mr-3">
          <div className="grid grid-rows-1 auto-cols-max grid-flow-col gap-x-3 gap-y-4">
            {data?.items?.map(renderDesign)}
          </div>
        </div>
      )}

      {data?.cta?.href && (
        <Link
          href={data?.cta?.href}
          className="flex justify-center md:hidden gap-1 font-redhatMedium text-sm tracking-wide text-secondarytext uppercase underline mt-8 mb-5"
        >
          {data.cta.label}
          <ArrowRight className="w-5 h-5 text-secondary700"></ArrowRight>
        </Link>
      )}
    </section>
  );
};

export default InteriorsGrid;
