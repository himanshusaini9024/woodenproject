import React from 'react';
import dynamic from 'next/dynamic';
import { useMediaQuery } from '@react-hook/media-query';
import Analytics from '@/utils/anylitics';

const HocHead = dynamic(() => import('@/components/HOC/HocHead'), {
  ssr: false,
});
const CartFooter = dynamic(() => import('@/components/cart/cart-footer'), {
  ssr: false,
});
const CartHead = dynamic(() => import('@/components/cart/cart-header'), {
  ssr: false,
});
const PaymentHeaderMobile = dynamic(
  () => import('@/components/payment/payment-header'),
  {
    ssr: false,
  }
);
const PaymentBody = dynamic(() => import('@/components/payment/payment-body'), {
  ssr: false,
});
interface Props {
  // Define the props for your component here
}

const Payment: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');

  // useEffect(() => {
  //   const wasReloaded = sessionStorage.getItem('wasReloaded');
  //   if (wasReloaded === 'true') {
  //     sessionStorage.removeItem('wasReloaded');
  //     router.push('/cart'); // Redirect to the dashboard
  //   }
  //   const handleBeforeUnload = () => {
  //     sessionStorage.setItem('wasReloaded', 'true');
  //   };

  //   window.addEventListener('beforeunload', handleBeforeUnload);
  //   return () => {
  //     window.removeEventListener('beforeunload', handleBeforeUnload);
  //   };
  // }, [router]);

  const hocHeadData = {
    meta: {
      title: 'Payment Wooden Street',
      description:
        'Secure and easy payment for your order. Complete your purchase safely with multiple payment options at Wooden Street.',
    },
  };

  return (
    <>
      <HocHead seo={hocHeadData} />
      <Analytics />

      {isMobile ? (
        <>
          <PaymentHeaderMobile />

          <PaymentBody />
          {/* <RequestCall /> */}
        </>
      ) : (
        <>
          <CartHead />

          <PaymentBody />

          <CartFooter />
          {/* <RequestCall /> */}
          {/* <BuyOnPhone /> */}
        </>
      )}
    </>
  );
};

export default Payment;
