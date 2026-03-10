import { useEffect } from 'react';
import { useRouter } from 'next/router';

const SnapmintLoader = () => {
  const router = useRouter();
  const SNAPMINT_SCRIPT_ID = 'snapmint-script';

  useEffect(() => {
    const handler = setTimeout(() => {
      const existingScript = document.getElementById(SNAPMINT_SCRIPT_ID);

      if (!existingScript) {
        const script = document.createElement('script');
        script.id = SNAPMINT_SCRIPT_ID;
        script.async = true;
        script.defer = true;
        script.src = `https://checkout-merchant.snapmint.com/js/v1/6199?_=${Date.now()}`;
        script.onload = () => {
          console.log('Snapmint script loaded');
          if (typeof window.loadOnPage === 'function') {
            console.log('Initializing Snapmint widget');
            window.loadOnPage();
          }
        };

        script.onerror = () => console.error('Snapmint script failed to load');

        document.body.appendChild(script);
        console.log('Injecting Snapmint script');
      } else {
        if (typeof window.loadOnPage === 'function') {
          console.log('Route changed → refreshing Snapmint widget');
          window.loadOnPage();
        }
      }
    }, 500);

    // Override the `overflow` style when the pop-up opens or closes
    const observer = new MutationObserver(() => {
      // When the body style changes, reset overflow to auto
      if (
        document.body.style.overflow === 'hidden' ||
        document.body.style.overflow === 'auto'
      ) {
        document.body.style.overflow = 'unset';
      }
    });

    // Observe style changes on the body
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['style'],
    });

    return () => {
      clearTimeout(handler);
      observer.disconnect();
    };
  }, [router.pathname]);

  return null;
};

export default SnapmintLoader;
