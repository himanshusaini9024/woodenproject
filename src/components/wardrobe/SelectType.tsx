import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

import WsStaticImage from '@/components/common/WsStaticImage';
const TextExpand = dynamic(() => import('@/components/common/TextExpand'));

interface Props {
  data?: any;
}
const SelectType: React.FC<Props> = ({ data }) => {
  const selectType = [
    {
      image: '/images/wardrobe/type-1.jpg',
      title: ' All',
      match: 'modular-wardrobe',
      alt: 'wardrobe/type-1',
      href: '/modular-wardrobe-designs',
    },
    {
      image: '/images/wardrobe/type-2.jpg',
      title: 'Sliding',
      match: 'sliding',
      alt: 'wardrobe/type-2',
      href: '/sliding-wardrobe-designs',
    },
    {
      image: '/images/wardrobe/type-3.jpg',
      title: 'Hinged',
      match: 'hinged',
      alt: 'wardrobe/type-3',
      href: '/hinged-wardrobes',
    },
    {
      image: '/images/wardrobe/type-4.jpg',
      title: 'Walk In',
      match: 'walk-in',
      alt: 'wardrobe/type-4',
      href: '/walk-in-wardrobes',
    },
  ];

  return (

    <section className="md:py-8 py-5 bg-white">
      <div className="container-fluid w-full px-2">
        <div className="w-full text-center">
          <h2 className="text-lg md:text-2xl  font-redhatMedium tracking-wide text-secondarytext ">
            Modular Wardrobes for All Homes
          </h2>
          <TextExpand
            className="md:text-sm text-font13 font-redhatRegular text-secondarytext"
            content={`Wardrobe Design can surely fulfill the storage space that you've
                been craving for. From a single door to folding ones or sleek to
                stylish, wardrobes at Wooden Street, we have stocked a wide
                range of latest wardrobe designs for bedroom 2023. These units
                also contribute towards the looks of your room. Modular wardrobe
                designs are the finest option for boosting storage space because
                they can be totally customized as per your requirements and
                available floor space. Get in touch with our interior designers
                and create your own personalized modular wardrobe at best price.
                Our wardrobe modular designs come with different types of
                functional features to keep clutter under control. Browse our
                beautiful designs and find the modular wardrobe design that
                suits your needs the best.`}
          />
        </div>

        <ul className="block md:flex md:justify-center md:pt-6 gap-4 pt-4 whitespace-nowrap md:whitespace-normal overflow-auto md:overflow-hidden scrollbar-hide">
          {selectType.map((item, index) => (
            <li
              key={index}
              className={`
                           md:py-2 md:px-4  w-32 md:w-auto
                          hover:border-b-2 hover:border-primaryBg transition-all border-b-2 border-transparent inline-block mr-3 md:mr-0
                          ${data.slug.includes(item.match) ? 'border-b-2 !border-primaryBg' : ''}
                     `}
            >
              <Link
                href={item.href}
                className="flex flex-col items-center pb-2 md:pb-0   "
              >
                <WsStaticImage
                  src={item.image}
                  width={100}
                  height={100}
                  alt={item.alt}
                  className="md:w-44 w-auto h-auto md:h-44 object-cover rounded-sm  mb-2"
                />
                <h3 className="md:text-base tracking-wide text-sm text-secondarytext font-redhatMedium hover:text-primaryBg">
                  {item.title}
                </h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>

  );
};

export default SelectType;
