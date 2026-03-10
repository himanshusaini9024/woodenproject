'use client';

import { setConsultationModalState } from '@/store/modal/consultationModalSlice';
import { ArrowLeft, ChevronDown, Menu } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import CustomLink from '../CustomLink';

const menuItems = [
  { label: 'Home Interior', href: '/home-interiors' },
  { label: 'Modular Kitchen', href: '/modular-kitchen-designs' },
  { label: 'Modular Wardrobes', href: '/modular-wardrobe-designs' },
  { label: 'How It Works', href: '/home-interiors/how-it-works' },
  {
    label: 'Price Calculators',
    dropdown: [
      {
        title: 'Home Interior Price Calculator',
        href: '/home-interiors-cost-calculator',
      },
      {
        title: 'Kitchen Price Calculator',
        href: '/modular-kitchen-cost-calculator',
      },
      {
        title: 'Wardrobe Price Calculator',
        href: '/modular-wardrobe-cost-calculator',
      },
    ],
  },
];

const InteriorHeader = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const [isSticky, setIsSticky] = useState(false);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     window.requestAnimationFrame(isSticky);
  //   };
  //   window.addEventListener("scroll", handleScroll);
  //   return () => {
  //     window.removeEventListener("scroll", handleScroll);
  //   };
  // }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    document.body.className = document.body.className.replace(
      ' overflow-hidden',
      ''
    );

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClose = () => setOpen(false);

  return (
    // <header className="fixed w-full md:sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md md:px-3 py-4 md:p-5 transition-all duration-300 ease-in-out">

    <header
      className={`top-0 z-50 w-full transition-all duration-300 ease-in-out pb-4 pt-4 shadow-sm ${isSticky
        ? 'fixed bg-white/95 shadow-md backdrop-blur-md headerInterior'
        : 'relative bg-transparent'
        }`}
    >
      <div className="container-fluid flex md:block justify-between">
        <div className="flex justify-start gap-2 md:gap-0 md:justify-between items-center">
          {/* Mobile Menu (Sheet) */}
          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button aria-label="Open menu">
                  <Menu size={24} className="text-secondarytext" />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 px-3 py-4">
                <SheetHeader className="border-b pb-3">
                  <SheetTitle className="mt-0 ml-8">
                    <Link href="/home-interiors">
                      <Image
                        src={'/images/interior-new/interior-logo.svg'}
                        alt="Home Furniture Online"
                        width={180}
                        height={55}
                        priority
                        quality={100}
                        className="w-[130px] ml-1"
                      />
                    </Link>
                  </SheetTitle>
                </SheetHeader>

                <ul className="mt-6 flex flex-col gap-4">
                  {menuItems.map((item, index) => (
                    <li key={index}>
                      {item.dropdown ? (
                        <>
                          <button
                            onClick={() =>
                              setOpenDropdown(
                                openDropdown === item.label ? null : item.label
                              )
                            }
                            className="w-full flex justify-between items-center font-redhatMedium text-secondarytext hover:text-primaryBg"
                          >
                            {item.label}
                            <ChevronDown
                              className={`w-4 h-4 transform transition-transform ${openDropdown === item.label ? 'rotate-180' : ''
                                }`}
                            />
                          </button>
                          {openDropdown === item.label && (
                            <ul className="mt-2 ml-3 flex flex-col gap-4 py-3 border-l pl-3">
                              {item.dropdown.map((sub, i) => (
                                <li key={i}>
                                  <Link
                                    onClick={handleClose}
                                    href={sub.href}
                                    className="text-font13 tracking-wide block text-secondarytext font-redhatRegular hover:text-primaryBg"
                                  >
                                    {sub.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </>
                      ) : (
                        <Link
                          href={item.href || '#'}
                          onClick={handleClose}
                          className="font-redhatMedium text-secondarytext hover:text-primaryBg border-b w-full pb-3 block"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>

                {/* Back to website (Mobile Only) */}

                {/* <CustomLink
                  href={`${process.env.NEXT_PUBLIC_BASE_URL}`}
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center w-full pt-4 mt-5 gap-2"
                >
                  <ArrowLeftCircleIcon className="text-secondarytext w-4 h-4" />

                  <span className="mr-2 font-pangrammedium text-font14 text-secondarytext tracking-wider uppercase">
                    Explore More Furniture
                  </span>
                </CustomLink> */}
                {/* CTA */}
                <div className="mt-8 flex flex-col gap-3">
                  <Link
                    href={'/'}
                    className="w-full flex justify-center items-center gap-2 text-center bg-primaryBg text-white px-4 py-3 font-redhatMedium rounded-sm"
                  >
                    <ArrowLeft className='w-5 h-5' />
                    Explore Furniture
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Logo */}
          <Link href="/home-interiors" className="">
            <Image
              src={'/images/interior-new/interior-logo.svg'}
              alt="Home Furniture Online"
              width={220}
              height={55}
              priority
              quality={100}
              className="w-36 md:w-52"
            />
          </Link>
          {/* Right: Store Icon */}

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 relative">
            {menuItems.map((item, index) =>
              item.dropdown ? (
                <div key={index} className="relative group">
                  <button className="flex items-center gap-1 text-secondarytext font-redhatMedium hover:text-primaryBg -mt-0.5">
                    {item.label}
                    <ChevronDown className="text-xs transition-transform group-hover:rotate-180" />
                  </button>
                  <div className="absolute left-0 top-5 hidden group-hover:block w-[250px] border border-secondary200 bg-white shadow-lg rounded-lg p-6 z-50">
                    {item.dropdown.map((sub, i) => (
                      <Link
                        key={i}
                        onClick={handleClose}
                        href={sub.href}
                        className="hover:text-primaryBg block mb-3 w-full font-redhatRegular tracking-wide text-secondarytext"
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={index}
                  onClick={handleClose}
                  href={item.href || '#'}
                  className="text-secondarytext tracking-wide font-redhatMedium hover:text-primaryBg transition-colors"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* CTA Desktop */}
          <div className="hidden md:block">
            <button
              className="bg-primaryBg text-white px-4 py-3 text-font15 font-redhatMedium tracking-wide rounded-sm"
              onClick={() =>
                dispatch(
                  setConsultationModalState({
                    sourceId: 80,
                    notes: 'Lead from CTA Label: Get Free Estimate',
                  })
                )
              }
            >
              Get Free Estimate
            </button>
          </div>
        </div>
        <div className="flex md:hidden items-center gap-3 mr-3">
          <Link href="tel:+91-9314444747" aria-label='Phone Call Icon'>
            <Image
              alt="store image "
              src="images/module-kitchen/call.svg"
              height={'28'}
              width={'28'}
            />
          </Link>
          <CustomLink
            href={`${process.env.NEXT_PUBLIC_BASE_URL}/offline-furniture-store`}
            target="_blank"
            aria-label='Woodenstreet Offline Furniture Store'
          >
            <Image
              alt="store image "
              src="images/header/Stores-img.svg"
              height={'26'}
              width={'26'}
            />
          </CustomLink>
        </div>
      </div>
    </header>
  );
};

export default InteriorHeader;
