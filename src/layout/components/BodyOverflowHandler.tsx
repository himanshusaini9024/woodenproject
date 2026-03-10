// import { useEffect } from 'react';
// import { useRouter } from 'next/router';

// const BodyOverflowHandler = () => {
//   const router = useRouter();

//   const isProductPage = router.pathname.includes('/product/');

//   useEffect(() => {
//     if (isProductPage) return;

//     const observer = new MutationObserver(() => {
//       // On non-product pages, force a specific overflow behavior if needed
//       if (
//         document.body.style.overflow === 'hidden' ||
//         document.body.style.overflow === 'auto'
//       ) {
//         document.body.style.overflow = 'unset'; // Or your preferred default
//       }

//       const html = document.documentElement;
//       console.log('html.style.overflow',html.style.overflow)
//       if (html.style.overflow === 'hidden' || html.style.overflow === 'auto') {
//         html.style.overflow = '';
//       }
//     });

//     observer.observe(document.body, {
//       attributes: true,
//       attributeFilter: ['style'],
//     });

//     return () => {
//       observer.disconnect();
//     };
//   }, [router.pathname]);

//   return null;
// };

// export default BodyOverflowHandler;

import { useEffect } from 'react';
import { useRouter } from 'next/router';

const BodyOverflowHandler = () => {
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = (url: string) => {
      const isProductPage = url.includes('/product/');

      if (isProductPage) return;

      const observer = new MutationObserver(() => {
        if (
          document.body.style.overflow === 'hidden' ||
          document.body.style.overflow === 'auto'
        ) {
          document.body.style.overflow = 'unset';
        }

        const html = document.documentElement;
        if (
          html.style.overflow === 'hidden' ||
          html.style.overflow === 'auto'
        ) {
          html.style.overflow = '';
        }
      });

      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['style'],
      });

      // Clean up observer when route changes again
      return () => observer.disconnect();
    };

    // Initial run on mount
    handleRouteChange(router.asPath);

    // Listen to route changes
    router.events.on('routeChangeComplete', handleRouteChange);

    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router]);

  return null;
};

export default BodyOverflowHandler;
