import WsStaticImage from '@/components/common/WsStaticImage';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import React from 'react';
const TextExpand = dynamic(() => import('@/components/common/TextExpand'));

interface Props {
  data: any;
  textData: any;
  isMobile: boolean;

}

const KitchenData = [
  {
    key: 'all',
    href: '/modular-kitchen-designs',
    img: '/images/module-kitchen/type-1.jpg',
    label: 'All Modular Kitchen',
    alt: 'Kitchen Design'
  },
  {
    key: 'lshaped',
    href: '/l-shape-modular-kitchen-design',
    img: '/images/module-kitchen/type-2.jpg',
    label: 'L-shaped Modular Kitchen',
    alt: 'L shape Kitchen Design'
  },
  {
    key: 'ushaped',
    href: '/u-shape-modular-kitchen-design',
    img: '/images/module-kitchen/type-3.jpg',
    label: 'U-shaped Modular Kitchen',
    alt: 'U shaped Kitchen Design'
  },
  {
    key: 'parallel',
    href: '/parallel-modular-kitchen-design',
    img: '/images/module-kitchen/type-4.jpg',
    label: 'Parallel Modular Kitchen',
    alt: 'Parallel Kitchen Design'
  },
  {
    key: 'straight',
    href: '/straight-modular-kitchen',
    img: '/images/module-kitchen/type-5.jpg',
    label: 'Straight Modular Kitchen',
    alt: 'Modular Kitchen Design - Straight'
  },
  {
    key: 'island',
    href: '/kitchen-island-design',
    img: '/images/module-kitchen/type-6.jpg',
    label: 'Island Modular Kitchen',
    alt: 'Island - Kitchen Interior Desing'
  },
]
const SelectType: React.FC<Props> = ({ data, textData }) => {
  let category = 'all';
  if (data?.slug?.includes('island')) category = 'island';
  else if (data?.slug?.includes('l-shape')) category = 'lshaped';
  else if (data?.slug?.includes('u-shape')) category = 'ushaped';
  else if (data?.slug?.includes('parallel')) category = 'parallel';
  else if (data?.slug?.includes('straight')) category = 'straight';

  return (
    <section className='py-8 md:py-14'>
      <div className="container-fluid">
        <p className='text-lg md:text-2xl font-redhatMedium tracking-wide text-secondarytext w-full text-center richText '>
          {`${data?.description?.title} for all styles`}
        </p>
        <TextExpand
          className="text-center mb-8"
          content={textData?.description}
          isHtml
        />
        <div className='block md:grid grid-cols-6 grid-rows-1 gap-6 whitespace-nowrap md:whitespace-normal overflow-auto scrollbar-hide'>
          {
            KitchenData.map((item) => (
              <Link href={item.href} scroll={false} className={`text-center inline-block md:block group mr-2 md:mr-0 w-36 md:w-auto  whitespace-normal align-top`} key={item.key}>
                <figure className='overflow-hidden rounded-lg transition-all md:min-h-48'>
                  <WsStaticImage
                    src={item.img}
                    width={100}
                    height={100}
                    alt={item.alt}
                    className="mx-auto w-full h-full max-h-48 object-cover aspect-square rounded-lg border-b-2 border-transparent transform transition-transform duration-300 ease-in-out" />
                </figure>
                <p
                  className={`font-pangrammedium text-center tracking-wide text-xs md:text-sm pt-2 transition-colors duration-300 ease-in-out  pb-3
                   ${category === item.key ? 'text-primaryBg border-b-2 border-primaryBg' : 'text-secondarytext group-hover:text-primaryBg'}`}
                >
                  {item.label}
                </p>

              </Link>
            )
            )
          }
        </div>
      </div>
    </section>
  );
};

export default SelectType;
