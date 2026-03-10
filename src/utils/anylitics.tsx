'use client';
import { useEffect } from 'react';
// import { getUserLocation } from './getDeviceFromHeaders';
// const ChatToggle = dynamic(() => import('@/components/common/chat-toggle'), {
//   ssr: false,
// });
declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
    clarity?: (...args: any[]) => void & { q?: any[] };
    zE?: (...args: any[]) => void & { q?: any[] };
    UnbxdAnalyticsConf?: any;
    smartech?: (...args: any[]) => void;
    webengage?: any;
    popInWidgetInit?: any;
    nitro?: any;
    NitroObject?: any;
    fcWidget?: any;
  }
}
// /home/user/Documents/GitHub/woodenstreet-nextjs/public/service-worker.js

export function initializeGoogleAnalytics(): void {
  window.dataLayer = window.dataLayer || [];
  function gtag(...args: any[]): void {
    window.dataLayer?.push(args);
  }
  gtag('js', new Date());
  gtag('config', 'G-WYJWZGFQ0J'); //check
  gtag('config', 'AW-798096347'); //check

  (function (w: any, d: Document, s: string, l: string, i: string) {
    w[l] = w[l] || [];
    w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const f = d.getElementsByTagName(s)[0];
    const j = d.createElement(s) as HTMLScriptElement;
    const dl = l !== 'dataLayer' ? '&l=' + l : '';
    j.async = true;
    j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
    f?.parentNode?.insertBefore(j, f);
  })(window, document, 'script', 'dataLayer', 'GTM-WKJ6WBR');
}

export function initializeMicrosoftClarityTracking(): void {
  if (window.clarity) return;
  (function (
    c: any,
    l: Document,
    a: string,
    r: string,
    i: string,
    t?: HTMLScriptElement,
    y?: Node
  ) {
    c[a] =
      c[a] ||
      function (...args: any[]) {
        (c[a].q = c[a].q || []).push(args);
      };
    t = l.createElement(r) as HTMLScriptElement;
    t.async = true;
    t.src = 'https://www.clarity.ms/tag/' + i;
    y = l.getElementsByTagName(r)[0];
    y?.parentNode?.insertBefore(t, y);
  })(window, document, 'clarity', 'script', 'frguloz9k4'); //Live: frguloz9k4 -- qqlcbdwfxd
}

// function initializeSmartech(): void {
//   if (
//     document.querySelector(
//       'script[src="//cdnt.netcoresmartech.com/smartechclient.js"]'
//     )
//   ) {
//     return;
//   }

//   const script = document.createElement('script');
//   script.src = '//cdnt.netcoresmartech.com/smartechclient.js';
//   script.async = true;
//   document.head.appendChild(script);

//   script.onload = () => {
//     if (window.smartech) {
//       window.smartech(
//         'create',
//         'ADGMOT35CHFLVDHBJNIG50K96BHHHBV673F604UD0TG5E9PHETLG'
//       );
//       window.smartech('register', 'fe57a03de5f7d89fe2377cceb58675f7');
//     }
//   };
// }
export function initializeFacebook(): void {
  if (window.fbq) return;
  (function (
    f: any,
    b: Document,
    e: string,
    v: string,
    n?: any,
    t?: HTMLScriptElement,
    s?: Node
  ) {
    n = f.fbq = function (...args: any[]) {
      if (n.callMethod) {
        n.callMethod(...args);
      } else {
        n.queue.push(args);
      }
    };

    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e) as HTMLScriptElement;
    t.async = true;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s?.parentNode?.insertBefore(t, s);
  })(
    window,
    document,
    'script',
    'https://connect.facebook.net/en_US/fbevents.js'
  );

  window.fbq?.('init', '1139414164506626');
}

export function initializeGoogleAds(): void {
  window.dataLayer = window.dataLayer || [];
  function gtag(...args: any[]): void {
    window.dataLayer?.push(args);
  }
  gtag('js', new Date());
  gtag('config', 'AW-11234199219');
}

function initializeUnbxd(): void {
  const script = document.createElement('script');
  script.src = process.env.NEXT_PUBLIC_UNBXD_ANALYTICS_API_URL || '';
  script.type = 'text/javascript';
  script.defer = true;
  document.head.appendChild(script);
}

// function initializeWebengage(): void {
//   if (window.webengage) return;
//   window.webengage = {
//     __queue: [],
//     __v: '6.0',
//     user: {}
//   };

//   function o(obj: any, arr: string[]) {
//     obj[arr[arr.length - 1]] = function (...args: any[]) {
//       window.webengage.__queue.push([arr.join('.'), args]);
//     };
//   }

//   const l = 'init options track screen onReady'.split(' ');
//   const a = 'webPersonalization feedback survey notification notificationInbox'.split(' ');
//   const c = 'options render clear abort'.split(' ');
//   const p = 'Prepare Render Open Close Submit Complete View Click'.split(' ');
//   const u = 'identify login logout setAttribute'.split(' ');

//   for (let i = 0; i < l.length; i++) o(window.webengage, [l[i]]);
//   for (let i = 0; i < a.length; i++) {
//     window.webengage[a[i]] = {};
//     for (let s = 0; s < c.length; s++) o(window.webengage[a[i]], [a[i], c[s]]);
//     for (let s = 0; s < p.length; s++) o(window.webengage[a[i]], [a[i], 'on' + p[s]]);
//   }
//   for (let i = 0; i < u.length; i++) o(window.webengage.user, ['user', u[i]]);

//   const script = document.createElement('script');
//   script.type = 'text/javascript';
//   script.async = true;
//   script.src = 'https://widgets.in.webengage.com/js/webengage-min-v-6.0.js';
//   script.onload = () => {
//     window.webengage.init('in~311c4660');
//   };

//   document.head.appendChild(script);
// }

function initializeWebengage(): void {
  if (window.webengage) return;

  window.webengage = {
    __queue: [],
    __v: '6.0',
    user: {},
  };

  function o(obj: any, arr: string[]) {
    obj[arr[arr.length - 1]] = function (...args: any[]) {
      window.webengage.__queue.push([arr.join('.'), args]);
    };
  }

  const l = 'init options track screen onReady'.split(' ');
  const a =
    'webPersonalization feedback survey notification notificationInbox'.split(
      ' '
    );
  const c = 'options render clear abort'.split(' ');
  const p = 'Prepare Render Open Close Submit Complete View Click'.split(' ');
  const u = 'identify login logout setAttribute'.split(' ');

  for (let i = 0; i < l.length; i++) o(window.webengage, [l[i]]);
  for (let i = 0; i < a.length; i++) {
    window.webengage[a[i]] = {};
    for (let s = 0; s < c.length; s++) o(window.webengage[a[i]], [a[i], c[s]]);
    for (let s = 0; s < p.length; s++)
      o(window.webengage[a[i]], [a[i], 'on' + p[s]]);
  }
  for (let i = 0; i < u.length; i++) o(window.webengage.user, ['user', u[i]]);

  const script = document.createElement('script');
  script.type = 'text/javascript';
  script.async = true;
  script.src = 'https://widgets.in.webengage.com/js/webengage-min-v-6.0.js';
  script.onload = () => {
    const webEngageId = process.env.NEXT_PUBLIC_WEBENGAGE_ID;
    // window.webengage.options('webpush.disablePrompt', true);
    window.webengage.options('webpush.registerServiceWorker', true);

    // Init WebEngage
    window.webengage.init(webEngageId);

    window.webengage.onReady(() => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      window.webengage.webpush.isPushNotificationsSupported((_isSupported: boolean) => {
        window.webengage.webpush.options('webpush.disablePrompt', true);
      }
      );

      window.webengage.webpush.onSubscribe(() => { });

      window.webengage.webpush.isSubscribed();
    });
  };

  document.head.appendChild(script);
}

function registerWebengageServiceWorker(): void {
  if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/service-worker.js')
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        .then((registration) => {
          // console.log('[WebEngage] Service Worker registered:', registration);
        })
        .catch((error) => {
          console.error(
            '[WebEngage] Service Worker registration failed:',
            error
          );
        });
    });
  }
}
export function initializePoptin(): void {
  if (document.querySelector('script[src*="widget01.popin.to/js/widget.js"]')) {
    return;
  }

  const popInScript = document.createElement('script');
  popInScript.src = 'https://widget01.popin.to/js/widget.js';
  popInScript.async = true;

  popInScript.onload = () => {
    if (typeof window.popInWidgetInit === 'function') {
      window.popInWidgetInit({
        token: '12800',
        mode: 'hidden',
      });
    }
  };

  document.body.appendChild(popInScript);
}

// export function initializeTrackocity(): void {
//   const scriptSrc = 'https://pray.trackocity.io/797232541?t=' + new Date();

//   // Remove existing script
//   const existingScript = document.querySelector(`script[src="${scriptSrc}"]`);
//   if (existingScript) {
//     existingScript.remove();
//     console.log('♻️ Removed existing Trackocity script');
//   }

//   // Add new script
//   const script = document.createElement('script');
//   script.type = 'module';
//   script.src = scriptSrc;
//   document.head.appendChild(script);
//   console.log('✅ Re-initialized Trackocity');
// }

// trackocity.ts
export async function initializeTrackocity(): Promise<void> {
  const existingScript = document.querySelector(
    'script[src^="https://pray.trackocity.io/797232541"]'
  );

  if (existingScript) {
    return;
  }

  const script = document.createElement('script');
  script.type = 'module';

  script.src = 'https://pray.trackocity.io/797232541';

  script.dataset.trackocityUser = '__trackocity_spa_app__';

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const scriptLoaded = new Promise<void>((resolve, reject) => {
    script.onload = () => {
      resolve();
    };

    script.onerror = () => {
      console.error('❌ Failed to load Trackocity script');
      // reject(new Error('Failed to load Trackocity script'));
    };
  });

  document.head.appendChild(script);

  return scriptLoaded;
}

export function sendTrackocityAPIRequest(payload: any): void {
  const apiUrl =
    'https://backend.trackocity.io/clientchannel/1dda54dda63a4737abafe52b538b6a33/thank-you';
  const headers = {
    Authorization:
      '3ae088a45cab11de6a59fc55b8816350a7d9a6b089b898036c6526c8f5efac75',
    'Content-Type': 'application/json',
  };

  const requestPayload = payload;

  fetch(apiUrl, {
    method: 'POST',
    headers: headers,
    body: JSON.stringify(requestPayload),
  })
    .then((response) => response.json())
    .then((data) => {
      console.log('API response:', data);
    })
    .catch((error) => {
      console.error('Error during API request:', error);
    });
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
// let lastSnapmintProductUrl: string | null = null;

// export function initializeSnapmint(): void {
//   const currentProductUrl = window.location.pathname;
//   // if (lastSnapmintProductUrl === currentProductUrl) {
//   //   return;
//   // }

//   lastSnapmintProductUrl = currentProductUrl;

//   const snapmintId = process.env.NEXT_PUBLIC_SNAPMINT_ID || '6199';
//   if (!snapmintId) {
//     console.error('[Snapmint] Merchant ID not found.');
//     return;
//   }

//   const oldScript = document.querySelector(
//     `script[src*="https://checkout-merchant.snapmint.com/js/v1/${snapmintId}"]`
//   );
//   if (oldScript) {
//     oldScript.remove();
//     window.removeEventListener('snapmint_reload', () => {});
//     console.log('[Snapmint] Removed old script.');
//   }

//   const snapmintScript = document.createElement('script');
//   snapmintScript.type = 'text/javascript';
//   snapmintScript.async = true;
//   //checkout-merchant.snapmint.com/js/v1/6199
//   // snapmintScript.src = `${location.protocol}//assets.snapmint.com/assets/merchant/${snapmintId}/snapmint_emi.js`;
//   snapmintScript.src = `https://checkout-merchant.snapmint.com/js/v1/${snapmintId}`;
//   snapmintScript.onload = () => {
//     window.dispatchEvent(new Event('snapmint_reload'));
//   };

//   const firstScript = document.getElementsByTagName('script')[0];
//   firstScript?.parentNode?.insertBefore(snapmintScript, firstScript);
// }

export function initializeNitroCommerce(): void {
  // Prevent re-initializing
  if (window.nitro && typeof window.nitro === 'function') return;

  const nitroScriptUrl = 'https://x.nitrocommerce.ai/nitro.js';
  const nitroObjectName = 'nitro';
  const nitroConfigId = '9a1711f9-9c89-4904-980d-d9373ca6d9a4';

  // Setup global nitro object & function
  window.NitroObject = nitroObjectName;
  window[nitroObjectName] =
    window[nitroObjectName] ||
    function (...args: any[]) {
      (window[nitroObjectName].q = window[nitroObjectName].q || []).push(args);
    };
  window[nitroObjectName].l = new Date().getTime();
  window[nitroObjectName].h = nitroScriptUrl;

  // Inject script
  const script = document.createElement('script');
  script.type = 'text/javascript';
  script.async = true;
  script.src = nitroScriptUrl;

  script.onload = () => {
    window.nitro?.('configure', nitroConfigId);
    console.log('Nitro initialized');
  };

  const firstScriptTag = document.getElementsByTagName('script')[0];
  firstScriptTag.parentNode?.insertBefore(script, firstScriptTag);
}
/* eslint-disable @typescript-eslint/no-unused-vars */

const Analytics = ({
  isMobile,
}: {
  isMobile?: boolean;
}): JSX.Element | null => {
  // const [showChatToggle, setShowChatToggle] = useState(false);
  useEffect(() => {
    const handleInteraction = (): void => {
      // initializeGoogleAnalytics();
      // initializeGoogleAds();
      // initializeTrackocity();

      cleanupListeners();
      initializeWebengage();
      registerWebengageServiceWorker();
      // initializeNitroCommerce();

      // initializeSnapmint()
    };
    const handleInteractionTouch = (): void => {
      // initializeFacebook();
      // initializeMicrosoftClarityTracking();
      // initializeTrackocity();

      initializeWebengage();
      registerWebengageServiceWorker();

      // initializeSnapmint();
      initializePoptin();
      // initializeNitroCommerce();

      // initializeSnapmint()

      cleanupListeners();
    };
    //Keep outside only
    initializeUnbxd();
    // initializePoptin();
    // initializeTrackocity();
    // getUserLocation();
    // getUserLocation()
    // ---- Only for Dev Env ---
    // initializeNitroCommerce();

    // ---- Only for Dev Env ---

    const cleanupListeners = (): void => {
      document.removeEventListener('mousemove', handleInteraction);
      window.removeEventListener('load', handleInteraction);

      document.addEventListener('mousemove', handleInteractionTouch);
      window.removeEventListener('touchstart', handleInteractionTouch);
    };

    if (process.env.NEXT_PUBLIC_APP_MODE === 'production') {
      document.addEventListener('mousemove', handleInteraction);
      window.addEventListener('load', handleInteraction);

      document.addEventListener('mousemove', handleInteractionTouch);
      window.addEventListener('touchstart', handleInteractionTouch);
    }

    return cleanupListeners;
  }, []);

  return (
    <>
      <meta
        name="facebook-domain-verification"
        content="7ub26r4phmrftsumvuj9p039nbbzu7"
      />
      <link rel="dns-prefetch" href="https://tagmanager.google.com/" />
      <link rel="dns-prefetch" href="https://www.google-analytics.com" />
      <link rel="dns-prefetch" href="https://connect.facebook.net" />
      <link
        rel="preconnect"
        href={process.env.NEXT_PUBLIC_PRODUCT_S3_BUCKET_BASE_URL}
      />

      <meta name="p:domain_verify" content="9ee26ce0d5b05b03519b5257bb22142b" />
      <meta
        name="google-signin-client_id"
        content="317290152098-bmds3vnmcdhc2hbab6t2peebbanmq5rt.apps.googleusercontent.com"
      />
      <noscript key="gtm-noscript">
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-WKJ6WBR"
          height="0"
          width="0"
          style={{ display: 'none', visibility: 'hidden' }}
        />
      </noscript>
      {/* {showChatToggle && <ChatToggle isMobile={isMobile} />}{' '} */}
    </>
  );
};

export default Analytics;
