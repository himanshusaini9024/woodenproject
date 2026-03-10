import { useMediaQuery } from '@react-hook/media-query';
import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';

const GuestBody = dynamic(
  () => import('@/components/guest-checkout/guest-body'),
  { ssr: false }
);
const HocHead = dynamic(() => import('@/components/HOC/HocHead'), {
  ssr: false,
});
const CartFooter = dynamic(() => import('@/components/cart/cart-footer'), {
  ssr: false,
});
const CartHead = dynamic(() => import('@/components/cart/cart-header'), {
  ssr: false,
});
const LoginModal = dynamic(() => import('@/layout/components/login-modal'), {
  ssr: false,
});
const GuestHeaderMobile = dynamic(
  () => import('@/components/guest-checkout/guest-header'),
  { ssr: false }
);

interface Props {
  // Define the props for your component here
}

const GuestCheckout: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');
  const router = useRouter();
  useEffect(() => {
    const wasReloaded = sessionStorage.getItem('wasReloaded');
    if (wasReloaded === 'true') {
      sessionStorage.removeItem('wasReloaded');
      router.push('/cart'); // Redirect to the dashboard
    }
    // localStorage.removeItem('guestDetails');

    const handleBeforeUnload = () => {
      sessionStorage.setItem('wasReloaded', 'true');
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [router]);

  const hocHeadData = {
    meta: {
      title: 'Wooden Street Checkout Cart',
      description:
        'Checkout quickly without creating an account. Enjoy a smooth and secure shopping experience at Wooden Street.',
    },
  };

  return (
    <>
      <HocHead seo={hocHeadData} />
      {isMobile ? (
        <>
          <GuestHeaderMobile />
          <GuestBody />
          <LoginModal isMobile={isMobile} />
          {/* <RequestCall /> */}
        </>
      ) : (
        <>
          <CartHead />

          <GuestBody />

          <CartFooter />
          {/* <RequestCall /> */}

          {/* <BuyOnPhone /> */}
        </>
      )}
    </>
  );
};

export default GuestCheckout;
