import WsStaticImage from '@/components/common/WsStaticImage';
import { Button } from '@/components/ui/button';
import { userService } from '@/services/userService';
import { hideLoginModal, resetLoginModal } from '@/store/features/loginSlice';
import { getCookie } from '@/utils/common';
import { GoogleOAuthProvider, useGoogleLogin } from '@react-oauth/google';
import { deleteCookie } from 'cookies-next';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import styles from './style.module.scss';
import { setLoginModalState } from '@/store/modal/loginNewModalSlice';

const Social: React.FC<{ newLoginModal?: boolean }> = ({ newLoginModal }) => {

  const dispatch = useDispatch();

  useEffect(() => {
    // Load Facebook SDK when component mounts
    const loadFacebookSDK = () => {
      if (typeof window !== 'undefined' && !window.FB) {
        const script = document.createElement('script');
        script.src = 'https://connect.facebook.net/en_US/sdk.js';
        script.async = true;
        script.onload = () => {
          window.FB.init({
            appId: process.env.NEXT_PUBLIC_FACEBOOK_APP_ID as string,
            cookie: true,
            xfbml: true,
            version: 'v12.0',
          });
        };
        document.body.appendChild(script);
      }
    };

    loadFacebookSDK();
  }, []);

  return (
    <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_ID as string}>
      <div className={styles['social-wrap']} id="social_login_wrap">
        {newLoginModal ?
          <GoogleLoginButton dispatch={dispatch} newLoginModal={newLoginModal} /> :
          <>
            <p>OR Continue With </p>
            <GoogleLoginButton dispatch={dispatch} newLoginModal={newLoginModal} />
          </>
        }


        {/* <FacebookLoginButton dispatch={dispatch} /> */}
      </div>
    </GoogleOAuthProvider>
  );
};

// Google Login Button Component
const GoogleLoginButton: React.FC<{ dispatch: any, newLoginModal?: boolean }> = ({ dispatch, newLoginModal }) => {
  const router = useRouter();

  const login = useGoogleLogin({
    flow: 'auth-code',
    onSuccess: (codeResponse) => {
      userService
        .loginWithSocial({
          code: codeResponse.code,
          type: 'google',
        })
        .then((res) => {
          if (res?.code === 200) {
            dispatch(resetLoginModal());
            dispatch(hideLoginModal());
            const loginredirect = getCookie('login-redirect')
            if (loginredirect) {
              deleteCookie('login-redirect')
              router.push(loginredirect)
            }
            dispatch(setLoginModalState(false));
          }
        });
    },
    onError: (errorResponse) => console.log(errorResponse),
  });

  if (newLoginModal) {
    return (
      <Button
        variant="outline"
        id="google_plus_login"
        aria-label="google"
        onClick={() => login()}
        className="w-full border-secondary300 rounded-sm text-base"
      >
        <WsStaticImage
          src={'/images/login/googleplus.svg'}
          alt="Google"
          width={20}
          height={20}
        />
        Google
      </Button>)
  }
  return (
    <a
      className={styles['btn-google']}
      id="google_plus_login"
      aria-label="google"
      onClick={(e) => {
        e.preventDefault();
        login();
      }}
    >
      <WsStaticImage
        src={'/images/login/googleplus.svg'}
        alt="Google"
        width={24}
        height={24}
      />
    </a>
  );
};

export const FacebookLoginButton: React.FC<{ dispatch: any }> = ({
  dispatch,
}) => {
  const handleFacebookLogin = () => {
    if (typeof window !== 'undefined' && (window as any).FB) {
      (window as any).FB.getLoginStatus((response: any) => {
        if (response.status === 'connected') {
          console.log('User is already logged in', response);
        } else {
          (window as any).FB.login(
            (response: any) => {
              if (response.authResponse) {
                const { accessToken } = response.authResponse;
                userService
                  .loginWithSocial({
                    code: accessToken,
                    type: 'facebook',
                  })
                  .then((res) => {
                    if (res?.code === 200) {
                      dispatch(resetLoginModal());
                      dispatch(hideLoginModal());
                    }
                  });
              } else {
                console.error('User cancelled login or failed.');
              }
            },
            { scope: 'public_profile,email' }
          );
        }
      });
    }
  };

  return (
    <a
      className={`${styles['btn-facebook']} ${styles['mr-0']}`}
      target="_self"
      aria-label="facebook"
      onClick={(e) => {
        e.preventDefault();
        handleFacebookLogin();
      }}
    >
      <WsStaticImage
        src={'/images/login/facebook.svg'}
        alt="Facebook"
        width={24}
        height={24}
      />
    </a>
  );
};

export default Social;
