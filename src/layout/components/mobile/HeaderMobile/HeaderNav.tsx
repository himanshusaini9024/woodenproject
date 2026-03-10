
import CustomLink from '@/components/CustomLink';
import { RootState } from '@/store';
import dynamic from 'next/dynamic';
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import styles from './style.module.scss';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
const HeaderInner = dynamic(() => import('./HeaderInner'), { ssr: false });
const MenuMain = dynamic(() => import('./MenuMain'), { ssr: false });
const Footer = dynamic(() => import('./Footer'));

interface Props {
  // Define the props for your component here
}
const HeaderNav: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const { visible } = useSelector((state: RootState) => state.mobileMenu);

  useEffect(() => {
    if (visible) {
      !document.body.className.includes('overflow-hidden')
        ? (document.body.className += ' overflow-hidden')
        : '';
    } else {
      document.body.className = document.body.className.replace(
        ' overflow-hidden',
        ''
      );
    }
  }, [visible]);

  return (
    <nav
      className={`${styles['menu-header']} sidebar ${visible ? 'sidebar-add' : ''}`}
    >
      <HeaderInner />

      <CustomLink
        href={'/offline-furniture-store'}
        className='py-1.5 px-3 relative rounded-sm flex justify-start items-center gap-3 bg-secondary m-1.5'
      >
        <figure className='bg-white rounded-full p-1.5 '>
          <Image
            src={'/images/menu-mobile/store.svg'}
            alt="store icon"
            width={26}
            height={26}
            quality={100}
          />
        </figure>
        <p className='text-left'>
          {/* <p>Get Extra Upto 10% OFF</p> */}
          <span className="tracking-wide font-redhatRegular text-sm block text-primaryBg">
            Get Extra Upto ₹25,000* OFF
          </span>
          <span className="block text-font11 font-redhatRegular text-secondarytext tracking-wide">
            {' '}
            On Visiting Your Nearest Store
          </span>
        </p>
        <p className='text-right absolute right-0 pr-4'>
          <ChevronRight className='text-right w-6 h-6 text-secondary500' />
        </p>
      </CustomLink>


      <MenuMain />


      <Footer />
    </nav>
  );
};

export default HeaderNav;
