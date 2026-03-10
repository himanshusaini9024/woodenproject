import { openRequestQuoteModal } from '@/store/modal/requestQuoteModalSlice';
import React from 'react';
import { useDispatch } from 'react-redux';
import WsImage from '../common/WsImage';
import CustomLink from '../CustomLink';
import { SectionHeader } from '../ui/typography';

export const imageBaseUrl = `data/ws-nextjs/homenew-${process.env.NEXT_PUBLIC_APP_MODE}`;

const items = [
  {
    id: 'home-interiors',
    title: 'Home Interiors',
    subtitle: 'Where Moodboards Come Alive',
    startingPrice: {
      label: 'Starting From',
      amount: '₹2.5 Lakh',
    },
    services: ['Kitchen', 'Wardrobe', 'TV Units', 'and more..'],
    modal: {
      title: 'Talk to a designer',
      subtitle: 'Schedule a free design consultation with our experts',
      cta: 'Book Now',
    },
    cta: [
      {
        label: 'Book a FREE Consultation',
        href: 'consultation-booking',
      },
      {
        label: 'Know More',
        href: '/modular-kitchen-designs',
      },
    ],
    hero: {
      image: [
        {
          src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${imageBaseUrl}/furniture-proposal/home-interior.jpg`,
          alt: 'Modern wardrobe interior design with organized clothing',
        },
        {
          src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${imageBaseUrl}/furniture-proposal/home-business.jpg`,
          alt: 'Modern wardrobe interior design with organized clothing',
        },
      ],
    },
    gallery: [
      {
        name: 'Modular Kitchen',
        href: '/modular-kitchen-designs',
        image: `${imageBaseUrl}/furniture-proposal/modular-kitchen-designs.png`,
        alt: 'Modern modular kitchen design',
      },
      {
        name: 'Modular Wardrobe',
        href: '/modular-wardrobe-designs',
        image: `${imageBaseUrl}/furniture-proposal/modular-wardrobe-designs.png`,
        alt: 'Organized wardrobe interior',
      },
      {
        name: 'TV Units Design',
        href: '/modular-tv-units',
        image: `${imageBaseUrl}/furniture-proposal/modular-tv-units.png`,
        alt: 'Contemporary TV unit design',
      },
    ],
  },
  {
    id: 'bulk-orders',
    title: 'Business Furniture',
    subtitle: 'Solutions for Hotels, Offices & More',
    category: ['Hotels Furniture', 'Restaurant Furniture', 'Office Furniture'],
    modal: {
      title: 'Book a FREE Consultation',
      subtitle: 'Schedule a free design consultation with our experts',
      cta: 'Book Now',
    },
    cta: [
      {
        label: 'Book a FREE Consultation',
        href: 'consultation-booking',
      },
      {
        label: 'Know More',
        href: '/hotel-furniture',
      },
    ],
    hero: {
      image: [
        {
          src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${imageBaseUrl}/furniture-proposal/home-business.jpg`,
          alt: 'Modern wardrobe interior design with organized clothing',
        },
        {
          src: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${imageBaseUrl}/furniture-proposal/home-interior.jpg`,
          alt: 'Modern wardrobe interior design with organized clothing',
        },
      ],
    },
    gallery: [
      {
        name: 'Hotel Furniture',
        href: '/hotel-furniture',
        image: `${imageBaseUrl}/furniture-proposal/hotel-furniture.png`,
        alt: 'Luxury hotel room furniture',
      },
      {
        name: 'Restaurant Furniture',
        href: '/restaurant-furniture',
        image: `${imageBaseUrl}/furniture-proposal/restaurant-furniture.png`,
        alt: 'Modern restaurant dining furniture',
      },
      {
        name: 'Office Furniture',
        href: '/office-furniture',
        image: `${imageBaseUrl}/furniture-proposal/office-furniture.png`,
        alt: 'Contemporary office workspace furniture',
      },
    ],
  },
];

const FurnitureProposal = () => {
  const dispatch = useDispatch();

  return (
    <div className="relative container-fluid mx-auto">
      <div className="flex flex-col md:flex-row justify-center items-center py-5 pb-8 md:pb-0 md:py-0 gap-5 border-secondary200">
        {items.map((item, index) => {
          const countCardLength = item.gallery?.length <= 3;
          return (
            <div className="w-full md:flex-1" key={item.id || index}>
              <div
                className="bg-cover bg-center bg-no-repeat md:py-7 md:px-4 rounded-lg"
                style={{ backgroundImage: `url(${item.hero.image[0].src})` }}
              >
                <div className="text-white py-5 px-4 md:p-6">
                  <SectionHeader className="text-white uppercase md:capitalize">
                    {item.title}
                  </SectionHeader>
                  <p className="text-xs md:text-sm font-redhatRegular tracking-wider">
                    {item.subtitle}
                  </p>
                  <p className="w-10 border-b border-secondary200 my-3" />
                  <div>
                    {item.startingPrice && (
                      <>
                        <p className="text-sm font-redhatRegular tracking-wide">
                          {item.startingPrice.label}
                        </p>
                        <p className="text-3xl font-redhatMedium tracking-wide">
                          {item.startingPrice.amount}
                        </p>
                      </>
                    )}
                    {item?.services && item?.services?.length > 0 && (
                      <p className="text-font13 mt-1 font-redhatRegular tracking-wide">
                        {item.services.join(', ')}
                      </p>
                    )}
                    {item.category && item.category?.length > 0 && (
                      <ul className="ml-5">
                        {item.category.map((cat, idx) => (
                          <li
                            key={idx}
                            className="text-xs md:text-font15 font-redhatRegular pb-2 tracking-wide list-disc"
                          >
                            {cat}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="flex justify-start items-center">
                    {item.cta[0] && (
                      <button
                        onClick={() =>
                          dispatch(
                            openRequestQuoteModal({
                              title: item.modal?.title,
                              subtitle: item.modal?.subtitle,
                              cta: item.modal?.cta,
                            })
                          )
                        }
                        className="hidden md:block bg-primaryBg hover:bg-orange-600 text-white font-redhatMedium tracking-wide text-sm font-medium px-5 py-2 rounded-full w-fit mt-5"
                      >
                        {item.cta[0].label}
                      </button>
                    )}
                    {item.cta[1] && (
                      <CustomLink
                        href={item.cta[1].href}
                        className="bg-transparent border-0 md:border border-white md:ml-2 text-white text-center md:text-left underline md:no-underline font-redhatMedium tracking-wide text-sm font-medium md:px-5 md:py-2 rounded-full w-fit mt-5"
                      >
                        {item.cta[1].label}
                      </CustomLink>
                    )}
                  </div>
                </div>
              </div>
              <div
                className={`block md:hidden pt-3 space-x-3 ${
                  countCardLength
                    ? 'flex justify-between'
                    : 'overflow-auto whitespace-nowrap scrollbar-hide'
                }`}
              >
                {item.gallery?.map((g, idx) => (
                  <CustomLink
                    key={idx}
                    href={g.href}
                    className={`whitespace-normal inline-block align-top ${countCardLength ? 'w-32' : 'w-24'}`}
                  >
                    <WsImage
                      src={g.image}
                      width={108}
                      height={108}
                      alt={g.alt}
                      quality={100}
                      className="rounded-lg w-full h-auto"
                    />
                    <p className="text-xs font-redhatRegular tracking-wide text-secondarytext text-center mt-2">
                      {g.name}
                    </p>
                  </CustomLink>
                ))}
              </div>
              <p className="block md:hidden md:mb-6 text-center">
                {item.cta[0] && (
                  <button
                    onClick={() =>
                      dispatch(
                        openRequestQuoteModal({
                          title: item.modal?.title,
                          subtitle: item.modal?.subtitle,
                          cta: item.modal?.cta,
                        })
                      )
                    }
                    className="bg-primaryBg hover:bg-primaryBglight text-white font-redhatMedium tracking-wide text-sm font-medium px-5 py-2 rounded-full w-fit mt-5"
                  >
                    {item.cta[0].label}
                  </button>
                )}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FurnitureProposal;
