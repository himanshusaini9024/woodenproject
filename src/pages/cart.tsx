'use client';
import Analytics from '@/utils/anylitics';
import { useMediaQuery } from '@react-hook/media-query';

import CartBody from '@/components/cart/cart-body';
import CartFooter from '@/components/cart/cart-footer';
import CartHead from '@/components/cart/cart-header';
import CartBodyMobile from '@/components/cart/mobile/cart-body';
import CartHeadMobile from '@/components/cart/mobile/cart-header';
import HocHead from '@/components/HOC/HocHead';
import LoginModal from '@/layout/components/login-modal';
import dynamic from 'next/dynamic';

const LoginModalContainer = dynamic(() => import('@/components/modal/LoginModalContainer'), {
  ssr: false,
});

const hocHeadData = {
  meta: {
    title: `Wooden Street Checkout Cart`,
    description:
      'Full House Furniture: Get Complete Home Furniture Online in India at Best Prices. Explore Our Latest Furniture Packages Now &amp; Get the Best One for Your Home or Create Your Own Set.',
  },
};
const CartPage = () => {
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');
  return (
    <>
      <HocHead seo={hocHeadData} />
      <LoginModal isMobile={isMobile} />
      <Analytics />
      <LoginModalContainer />

      {isMobile ? (
        <>
          <CartHeadMobile />
          <CartBodyMobile />
        </>
      ) : (
        <>
          <CartHead />
          <CartBody />
          <CartFooter />
        </>
      )}
    </>
  );
};

export default CartPage;
