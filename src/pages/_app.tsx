import { ReduxWrapper } from '@/components/common/ReduxWrapper';
import store, { RootState } from '@/store';
import '@/styles/account.css';
import '@/styles/globals.css';
import '@/styles/home-decor.css';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import type { AppContext, AppProps } from 'next/app';
import { Provider } from 'react-redux';
// import Fonts from '@/styles/Fonts';
// import {
//   hideLogin,
//   setShowFistSignUp,
//   showLoginModal,
//   showSignUp,
// } from '@/store/features/loginSlice';
import App from 'next/app';
import { useEffect, useRef } from 'react';
import { Bounce, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// import dynamic from 'next/dynamic';
import { userService } from '@/services/userService';
import {
  getCartProducts,
  syncCartFromLocalStorage,
} from '@/store/features/cartSlice';
import { useRouter } from 'next/router';
// import { PagesProgressBar as ProgressBar } from 'next-nprogress-bar';
import { Toaster } from '@/components/ui/toaster';
import {
  setIsUserAuthorized,
  setUserDetails,
} from '@/store/features/userSlice';
import { getCookie, setCookie } from 'cookies-next';

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
  initialReduxState: RootState;
  isMobile: boolean;
};
// const Fonts = dynamic(() => import('@/styles/Fonts'), { ssr: true });

// const CART_COOKIE_KEY = 'woodenstreetCartItems';
// const CART_LOCAL_KEY = 'woodenstreetCartItems';

// const clearStorageOnUpdate = () => {
//   if (typeof window === 'undefined') return;

//   const currentBuildId = window.__NEXT_DATA__.buildId;
//   const storedBuildId = localStorage.getItem('app_version');
//   if (storedBuildId !== currentBuildId) {

//     const rawCart = getCookie(CART_COOKIE_KEY);
//     if (rawCart) {
//       try {
//         const decoded = decodeURIComponent(rawCart);
//         JSON.parse(decoded);
//         localStorage.setItem('cart_backup', decoded);
//       } catch (e) {
//         console.warn('Invalid cart cookie format, not backing up', e);
//       }
//     }

//     deleteCookie(CART_COOKIE_KEY, { path: '/' });

//     // Restore from localStorage if backup is valid
//     const backup = localStorage.getItem('cart_backup');
//     if (backup) {
//       try {
//         JSON.parse(backup); // validate
//         setCookie(CART_COOKIE_KEY, encodeURIComponent(backup), {
//           path: '/',
//           maxAge: 30 * 24 * 60 * 60,
//           secure: process.env.NODE_ENV === 'production',
//         });
//         localStorage.removeItem('cart_backup'); // Clean up
//       } catch {
//         console.warn('Corrupted cart backup, skipping restore');
//         localStorage.removeItem('cart_backup');
//       }
//     }
//     // Update stored version
//     localStorage.setItem('app_version', currentBuildId);
//   }
// };

// export const migrateCartCookieToLocalStorage = () => {
//   if (typeof window === 'undefined') return;

//   const rawCart = getCookie(CART_COOKIE_KEY);
//   if (!rawCart) return;

//   try {
//     const decoded = decodeURIComponent(rawCart);
//     const parsed = JSON.parse(decoded);

//     if (Array.isArray(parsed)) {
//       localStorage.setItem(CART_LOCAL_KEY, JSON.stringify(parsed));
//       deleteCookie(CART_COOKIE_KEY, { path: '/' });
//       console.log('✅ Cart migrated from cookie to localStorage.');
//     } else {
//       console.warn('🚫 Cart cookie is not a valid array. Skipping migration.');
//     }
//   } catch (error) {
//     console.warn('❌ Failed to parse cart cookie. Skipping migration.', error);
//   }
// };

const MyApp = ({ Component, pageProps, isMobile }: AppPropsWithLayout) => {
  // Use the layout defined at the page level, if available
  const router = useRouter();
  const isUserAuthorized = store.getState().user.authorized;
  // const currentUrl = router.asPath;
  const getLayout = Component.getLayout ?? ((page) => page);
  // const getIsSignupOpen =
  //   typeof window !== 'undefined' && window.sessionStorage.getItem('signup');
  const currentUrlRef = useRef(router.asPath);

  useEffect(() => {
    const dispatch = store.dispatch;

    dispatch(syncCartFromLocalStorage());

    // migrateCartCookieToLocalStorage()
    // clearStorageOnUpdate()
  }, []);

  // const handleSignupOpen = () => {
  //   store.dispatch(showLoginModal());
  //   store.dispatch(hideLogin());
  //   store.dispatch(showSignUp());
  // };
  useEffect(() => {
    const token = getCookie('woodenstreetUserAuthToken');
    const isAuthenticated = getCookie('isUserAuthenticated');
    const loginInfo = localStorage.getItem('loginTime');
    if (loginInfo) {
      setCookie('isUserAuthenticated', true);
    }

    if (token && isAuthenticated) {
      const customerDetails = localStorage.getItem('customerDetails');
      if (customerDetails) {
        store.dispatch(setUserDetails(JSON.parse(customerDetails)));
        store.dispatch(setIsUserAuthorized(true));
        userService.checkTokenExpire(); // Restart session timer
      }
    }
  }, []);
  useEffect(() => {
    currentUrlRef.current = router.asPath;
  }, [router.asPath]);

  // const layoutRoutes: string[] = ['cart', 'guest', 'payment'];
  // const isNonLayoutPath = layoutRoutes.some((v) => currentUrl.includes(v));
  // useEffect(() => {
  //   if (!getIsSignupOpen) {
  //     const timer = setTimeout(() => {
  //       const currentUrl = currentUrlRef.current; // Use the latest URL from the ref
  //       const isNonLayoutPath = layoutRoutes.some((v) =>
  //         currentUrl.includes(v)
  //       );
  //       if (
  //         !store?.getState()?.loginModal?.showModal &&
  //         !store?.getState()?.user?.authorized &&
  //         !isNonLayoutPath &&
  //         !getCookie('isUserAuthenticated')
  //       ) {
  //         if (!isMobile) handleSignupOpen();
  //         else store.dispatch(setShowFistSignUp());
  //         sessionStorage.setItem('signup', 'true');
  //       }
  //     }, 10000);

  //     return () => clearTimeout(timer);
  //   }
  // }, [getIsSignupOpen]);

  useEffect(() => {
    const handler = () => {
      userService.checkTokenExpire();
    };

    window.addEventListener('load', handler);

    return () => document.removeEventListener('load', handler);
  }, []);

  useEffect(() => {
    if (isUserAuthorized) store.dispatch(getCartProducts());
  }, [router, isUserAuthorized]);

  useEffect(() => {
    // Disable right-click on all images globally
    const handleContextMenu = (event: MouseEvent) => {
      if (event.target instanceof HTMLImageElement) {
        event.preventDefault();
      }
    };

    // Add the event listener when the component is mounted
    document.addEventListener('contextmenu', handleContextMenu);

    // Clean up the event listener when the component is unmounted
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
    };
  }, []);
  // const getLayout = Component.getLayout ?? ((page) => <Layout isMobile={isMobile}>{page}</Layout>);

  return getLayout(
    <Provider store={store}>
      <ReduxWrapper>
        {/* <Fonts /> */}
        <Component {...pageProps} isMobile={isMobile} />
        <Toaster />
        <ToastContainer
          position="top-right"
          autoClose={6000}
          hideProgressBar
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          limit={2}
          transition={Bounce}
        />
        {/* <ProgressBar
          height="4px"
          color="#f4601e"
          options={{ showSpinner: false }}
          shallowRouting
        /> */}
      </ReduxWrapper>
    </Provider>,
    pageProps
  );
};

MyApp.getInitialProps = async (appContext: AppContext) => {
  const appProps = await App.getInitialProps(appContext);
  const userAgent = appContext.ctx.req
    ? appContext.ctx.req.headers['user-agent']
    : navigator.userAgent;
  const isMobile = /mobile|tablet|iPad|Android/i.test(userAgent || '');

  // Set cookies with SameSite=Strict to prevent third-party cookies (only on the server-side)
  if (appContext.ctx.res) {
    appContext.ctx.res.setHeader(
      'Set-Cookie',
      'mySecureCookie=value; SameSite=Strict; HttpOnly; Secure; Path=/'
    );
  }

  return { ...appProps, isMobile };
};

export default MyApp;
