import Image from 'next/image';
import React, { useCallback, useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/router';
import WsStaticImage from '../common/WsStaticImage';
import useEmblaCarousel from 'embla-carousel-react';
import { useDispatch } from 'react-redux';
import { setConsultationModalState } from '@/store/modal/consultationModalSlice';
import CustomLink from '../CustomLink';
import formatCurrency from '@/utils/common';
import WsImage from '../common/WsImage';

const majorInfo = [
  {
    image: 'https://images.woodenstreet.de/image/data/ws-nextjs/design-ideas/happy-customer.png',
    title: '20,000+',
    desc: 'Happy Customers',
  },
  {
    image: 'https://images.woodenstreet.de/image/data/ws-nextjs/design-ideas/design.png',
    title: '300+',
    desc: 'Design Experts Across India',
  },
  {
    image: 'https://images.woodenstreet.de/image/data/ws-nextjs/design-ideas/truck.png',
    title: '45 Days*',
    desc: 'Delivery & Installation',
  },
  {
    image: 'https://images.woodenstreet.de/image/data/ws-nextjs/design-ideas/warranty.png',
    title: '10 Years',
    desc: 'Flat Material Warranty*',
  },
];

export default function ProductPage({ project }: any) {
  const dispatch = useDispatch();
  const router = useRouter();

  // Create array with current project first, then related projects
  const allProjects = project?.related_project;

  // EMBLA SLIDER
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const isNavigatingRef = useRef(false);
  const lastProjectIdRef = useRef(project?.id);

  const currentDisplayProject = project;

  const onSelect = useCallback(() => {
    if (!emblaApi || !allProjects) return;
    const newIndex = emblaApi.selectedScrollSnap();
    setSelectedIndex(newIndex);

    // Navigate to the selected project's page (works for touch/swipe, arrows, and dots)
    if (!isNavigatingRef.current && allProjects[newIndex]) {
      const targetProject = allProjects[newIndex];

      // Only navigate if it's a different project
      if (targetProject.id !== lastProjectIdRef.current) {
        isNavigatingRef.current = true;

        router.push(targetProject.href, undefined, { scroll: false }).then(() => {
          isNavigatingRef.current = false;
          lastProjectIdRef.current = targetProject.id;
        }).catch(() => {
          isNavigatingRef.current = false;
        });
      }
    }
  }, [emblaApi, allProjects, router]);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback((index: number) => {
    emblaApi?.scrollTo(index);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);

    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  // Reset slider when project changes from external source (not from slider navigation)
  useEffect(() => {
    if (emblaApi && allProjects?.length > 0 && project?.id) {
      // Find the index of current project in allProjects
      const currentProjectIndex = allProjects.findIndex((p: any) => p.id === project?.id);

      if (currentProjectIndex >= 0 && currentProjectIndex !== selectedIndex) {
        // This is an external navigation, update the slider position
        lastProjectIdRef.current = project.id;
        emblaApi.scrollTo(currentProjectIndex, false);
        setSelectedIndex(currentProjectIndex);
      }
    }
  }, [project?.id, emblaApi, allProjects]);

  const ctaCalculateUrl = {
    label: `Calculate your ${currentDisplayProject?.type == 0
      ? "Kitchen"
      : currentDisplayProject?.type == 1
        ? "Wardrobe"
        : "Other"
      } Cost`,

    href: `${process?.env?.NEXT_PUBLIC_BASE_URL}/${currentDisplayProject?.type == 0
      ? "modular-kitchen-cost-calculator"
      : currentDisplayProject?.type == 1
        ? "modular-wardrobe-cost-calculator"
        : "cost-calculator"
      }`,
  };

  if (!project) return null;

  return (
    <div className="container-fluid md:flex pt-5">

      {/* LEFT - SLIDER */}
      <div className="md:w-3/5 md:sticky md:h-full md:top-24">
        <div className="relative overflow-hidden rounded-xl" ref={emblaRef}>
          <div className="flex touch-pan-y">
            {allProjects?.map((item: any, index: number) => (
              <div className="w-full flex-none basis-full embla__slide mx-1" key={`${item.id}-${index}`}>
                <WsImage
                  src={`${process.env.NEXT_PUBLIC_IMAGE_BASE_URL?.replaceAll('cache/', '')}${item.image}`}
                  width={1440}
                  height={679}
                  alt={item.name}
                  className="rounded-lg w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* ARROWS - Desktop Only */}
          {allProjects?.length > 1 && (
            <>
              <button
                className="hidden md:block absolute bg-white/50 hover:bg-white/70 transition-all py-1.5 px-2.5 rounded-full left-2 top-1/2 -translate-y-1/2 rotate-180 z-50"
                onClick={scrollPrev}
                aria-label="Previous slide"
              >
                <WsStaticImage
                  src="/images/svg/caret-arrow.svg"
                  alt="Prev"
                  width={12}
                  height={12}
                />
              </button>

              <button
                className="hidden md:block absolute bg-white/50 hover:bg-white/70 transition-all py-1.5 px-2.5 rounded-full right-2 top-1/2 -translate-y-1/2 z-50"
                onClick={scrollNext}
                aria-label="Next slide"
              >
                <WsStaticImage
                  src="/images/svg/caret-arrow.svg"
                  alt="Next"
                  width={12}
                  height={12}
                />
              </button>
            </>
          )}

          {/* DOTS */}
          <div className="flex md:hidden justify-center gap-2 mt-3 overflow-x-auto max-w-full px-4 pb-2 md:pb-0 scrollbar-hide">
            {allProjects?.map((item: any, idx: number) => (
              <button
                key={`dot-${item.id}-${idx}`}
                onClick={() => scrollTo(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 w-2 flex-shrink-0 rounded-full transition-all ${selectedIndex === idx ? 'bg-primaryBg w-6' : 'bg-gray-300'
                  }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT SIDE CONTENT */}
      <div className="md:w-2/5 md:ml-9 text-left">

        <h1 className="font-redhatMedium text-xl md:text-2xl pt-6 md:pt-0 text-secondarytext tracking-wide mb-2">
          {currentDisplayProject?.name}
        </h1>
        {currentDisplayProject?.price > 0 &&
          <span className="text-font23 md:text-[25px] offerprice font-redhatMedium text-darkColor">
            {formatCurrency(currentDisplayProject?.price)}
          </span>}

        <p className="font-redhatRegular text-font13 md:text-sm text-secondary600 tracking-wide pt-2">
          *Indicative Price, May Vary Depending Upon Designs & Specifications
        </p>

        <p className="border-b border-secondary200 pb-5 mr-80 mb-5"></p>

        <div className='mb-2'>
          <p className="font-redhatMedium tracking-wide text-font15 md:text-lg text-secondarytext pb-2">
            Specifications
          </p>
          <ul>
            {currentDisplayProject?.description?.map((item: any, index: number) => (
              <li
                key={index}
                className="mb-2"
              >

                <span className="text-secondarytext font-redhatMedium tracking-wide w-28 md:w-36 inline-block text-xs md:text-sm">{item.key}</span>
                <span className="font-redhatRegular text-xs md:text-sm text-secondary700 tracking-wide">
                  : {item.value}
                </span>
              </li>
            ))}
          </ul>
        </div>


        {/* MAJOR INFO */}
        <ul className="flex gap-2 pt-10 overflow-x-auto pb-2 md:pb-0 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0 md:overflow-hidden">
          {majorInfo.map((item, index) => (
            <li
              key={index}
              className="bg-lightgrayColor rounded-sm p-3 md:p-4 shadow-md min-w-[120px] md:min-w-0 md:w-1/4 flex-shrink-0"
            >
              <Image
                src={item.image}
                alt={item.title}
                width={100}
                height={100}
                className="w-12 h-12 md:w-14 md:h-14 mx-auto"
              />
              <p className="font-redhatMedium text-xs md:text-sm text-center text-secondarytext tracking-wide pt-2 pb-1">
                {item.title}
              </p>
              <p className="font-redhatRegular text-[10px] md:text-xs tracking-wide text-secondary600 text-center">
                {item.desc}
              </p>
            </li>
          ))}
        </ul>

        {/* BUTTONS */}
        <div className="block md:flex gap-2 items-center justify-between my-5 md:my-10">
          <button
            onClick={() => {
              dispatch(
                setConsultationModalState({
                  sourceId: currentDisplayProject?.type == 0 ? 80 : 86,
                  notes: `Lead from Project Modal | Project Title: ${currentDisplayProject?.name}`,
                })
              )
            }}
            className="block cursor-pointer text-center w-full mb-3 md:mb-0 md:w-1/2 px-2 py-3 font-redhatMedium text-sm md:text-base tracking-wide border border-primaryBg bg-[#FDF5EF] text-primaryBg rounded-radius14 hover:bg-primary100 transition-all"
          >
            Get Free Consultation
          </button>

          <CustomLink
            href={ctaCalculateUrl.href} target="_blank"
            className="w-full md:w-1/2 text-center block px-2 py-3 rounded-radius14 bg-primaryBg text-white text-sm md:text-base font-redhatMedium tracking-wide hover:bg-primary700"
          >
            {ctaCalculateUrl.label}
          </CustomLink>
        </div>

        <p className="border-b border-secondary200"></p>

        {/* RELATED */}
        <div className="py-5">
          <p className="font-redhatMedium text-base md:text-lg tracking-wide text-secondarytext">
            Related Designs
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 md:gap-3 gap-2 pt-3 md:pt-6">
            {allProjects.map((item: any, index: number) => (
              <CustomLink href={item.href} key={`related-${item.id}-${index}`} scroll={false}>
                <figure className='overflow-hidden mb-1'>
                  <WsImage
                    src={`${process.env.NEXT_PUBLIC_IMAGE_BASE_URL?.replaceAll('cache/', '')}${item.image}`}
                    alt={`${item.name} Image`}
                    width={100}
                    height={100}
                    className="w-full h-full aspect-square object-cover rounded-sm hover:brightness-125 transition-all duration-300"
                  />
                </figure>
              </CustomLink>
            ))}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}