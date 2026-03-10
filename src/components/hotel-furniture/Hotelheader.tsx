import { ArrowRight, ArrowRightCircleIcon, Menu } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import WsStaticImage from '../common/WsStaticImage';
import CustomLink from '../CustomLink';
import { openRequestQuoteModal } from '@/store/modal/requestQuoteModalSlice';
import { useDispatch } from 'react-redux';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { usePathname } from 'next/navigation';
import { StoreIconSvg } from '../CommonSvg';

const navItems = [
  { label: 'Home', href: '/bulk-orders' },
  { label: 'Facility', href: '/hotel-furniture/facilities' },
  { label: 'Projects', href: '/hotel-furniture/our-projects' },
  { label: 'Products', href: '/hotel-furniture/hotel-products' },
  { label: 'How We Work', href: '/hotel-furniture/howitwork' },
];

export const isSticky = () => {
  const header = document.querySelector('.header');
  const scrollTop = window.scrollY;
  scrollTop >= 100
    ? header?.classList?.add('header-stick')
    : header?.classList?.remove('header-stick');
};

const Hotelheader = () => {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      window.requestAnimationFrame(isSticky);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="fixed  w-full md:sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md md:px-3 py-4 md:p-5 transition-all duration-300 ease-in-out">
      <div className="container-fluid">
        <div className="flex flex-row-reverse md:flex-row justify-end md:justify-between items-center gap-3 md:gap-0">
          {/* Left: Logo + Back */}
          <div className="flex items-center justify-between md:w-auto w-full md:gap-3">
            {/* Left: Back Button + Logo */}
            <div className="flex items-center gap-2 md:gap-3">
              {/* <CustomLink href={`${process.env.NEXT_PUBLIC_BASE_URL}`}>
                                <ArrowLeft className="hidden md:block w-6 h-6 text-secondary700" />
                            </CustomLink> */}
              <CustomLink
                href={`${process.env.NEXT_PUBLIC_BASE_URL}/hotel-furniture`}
                className="flex items-center gap-2"
              >
                <WsStaticImage
                  src="/images/hotel-furniture/hotel-logo.svg"
                  width={180}
                  height={90}
                  className="w-32 md:w-auto md:h-auto"
                  alt="Logo Wooden Street Hotel Furniture"
                />
              </CustomLink>
            </div>

            {/* Right: Store Icon */}
            <CustomLink
              href={`${process.env.NEXT_PUBLIC_BASE_URL}/offline-furniture-store`}
              className="block md:hidden flex-shrink-0 text-primaryBg"
              target="_blank"
            >
              {StoreIconSvg}             
            </CustomLink>
          </div>

          {/* Middle: Desktop Navigation */}
          <ul className="hidden md:flex justify-between gap-4 lg:gap-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.label} className="group">
                  <CustomLink
                    href={`${process.env.NEXT_PUBLIC_BASE_URL}${item.href}`}
                    className={`font-pangrammedium text-font14 tracking-wider uppercase transition-all group-hover:text-primary400 ${
                      isActive ? 'text-primaryBg' : 'text-secondarytext'
                    }`}
                  >
                    {item.label}
                  </CustomLink>
                </li>
              );
            })}
          </ul>
          {/* Right: Button or Mobile Menu */}
          <div className="flex items-center gap-4">
            {/* Desktop Button */}
            <div className="hidden md:block group">
              <Button
                onClick={() =>
                  dispatch(
                    openRequestQuoteModal({
                      title: 'Get Free Consultation',
                      subtitle: 'We’ll be back to you within 24 hours',
                      cta: 'Submit  Now',
                    })
                  )
                }
                className="bg-primaryBg text-white font-pangrammedium tracking-wide rounded-3xl px-3 py-2 flex justify-between gap-2 items-center group-hover:bg-primary600 transition-all"
              >
                Get Free Consultation <ArrowRight />
              </Button>
            </div>

            {/* Mobile Menu Trigger using Sheet */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild className="block md:hidden">
                <button className="">
                  <Menu className="w-6 h-6 text-secondary700" />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="space-y-6 p-0 w-80">
                <div className="flex items-center justify-between px-6 py-4 border-b border-secondary200 !mt-0">
                  {/* Logo + Link */}
                  <CustomLink
                    href={`${process.env.NEXT_PUBLIC_BASE_URL}/hotel-furniture`}
                    className="ml-6"
                  >
                    <WsStaticImage
                      src="/images/hotel-furniture/hotel-logo.svg"
                      width={150}
                      height={50}
                      className="h-auto w-28"
                      alt="Logo Wooden Street Hotel Furniture"
                    />
                  </CustomLink>
                </div>
                <ul className="flex flex-col gap-4 px-4">
                  {navItems.map((item) => (
                    <li
                      key={item.label}
                      className="border-b border-secondary200 pb-4"
                    >
                      <CustomLink
                        href={`${process.env.NEXT_PUBLIC_BASE_URL}${item.href}`}
                        onClick={() => setOpen(false)}
                        className="font-pangrammedium text-font14 text-secondarytext tracking-wider uppercase block"
                      >
                        {item.label}
                      </CustomLink>
                    </li>
                  ))}
                </ul>
                {/* Back to website (Mobile Only) */}
                <div className="block md:hidden px-4 !mt-4">
                  <CustomLink
                    href={`${process.env.NEXT_PUBLIC_BASE_URL}`}
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center"
                  >
                    <span className="mr-2 font-pangrammedium text-font14 text-primaryBg tracking-wider uppercase">
                      Back to Website
                    </span>
                    <ArrowRightCircleIcon className="text-primaryBg w-4 h-4" />
                  </CustomLink>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hotelheader;
