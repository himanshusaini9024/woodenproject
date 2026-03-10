import WsStaticImage from '@/components/common/WsStaticImage';
import {
  hideLogin,
  showLogin,
  showLoginModal,
  showSignUp,
} from '@/store/features/loginSlice';
import { hideMenu } from '@/store/features/mobileMenuSlice';
import { getCookie } from 'cookies-next';
import React from 'react';
import { useDispatch } from 'react-redux';
import styles from './style.module.scss';
// import { useRouter } from 'next/router';
import CustomLink from '@/components/CustomLink';
import { setLoginModalState } from '@/store/modal/loginNewModalSlice';

interface Props {
  toggleMainSidebar?: any
  // Define the props for your component here
}
const HeaderInner: React.FC<Props> = (
  {
    toggleMainSidebar }
) => {
  const dispatch = useDispatch();
  // const router = useRouter();
  const isUserAuthorized = getCookie('isUserAuthenticated');
  const handleCloseMenu = () => {
    dispatch(hideMenu());
  };

  const handleLoginMenu = () => {
    handleCloseMenu();
    dispatch(
      setLoginModalState({
        showSocials: true,
      })
    );
  };

  const handleLoginModal = () => {
    handleCloseMenu();
    dispatch(showLoginModal());
    dispatch(showLogin());
  };
  const handleRegisterModal = (e: any) => {
    handleCloseMenu();
    e.preventDefault();
    dispatch(showLoginModal());
    dispatch(hideLogin());
    dispatch(showSignUp());
  };
  const handleAccountRedirect = () => {
    handleCloseMenu();
    window.location.href = '/account';
  };

  return (
    <div className={styles['menu-header-inner']}>
      <span className={styles['closemenu']} onClick={() => {
        if (toggleMainSidebar) {
          toggleMainSidebar()
        } else {
          handleCloseMenu()
        }
      }}>
        <WsStaticImage
          src={'/images/header/close-menu-mob.svg'}
          alt="close-menu-mob"
          width={24}
          height={24}
        />
      </span>
      <CustomLink href={`${process.env.NEXT_PUBLIC_BASE_URL}/`} className={styles['mobile-logo']}>
        {' '}
        <WsStaticImage
          src={'/images/header/mob-logo.svg'}
          alt="mob-logo"
          width={118}
          height={21}
        />
      </CustomLink>
      {isUserAuthorized ? (
        <div className={styles['header-login']}>
          <p
            className={styles['login-link']}
            onClick={handleAccountRedirect}
          // onClick={handleRegisterModal}
          >
            My Account
          </p>
        </div>
      ) : (
        <div className={styles['header-login']}>

          {
            true ? <p className={styles['login-link']} onClick={() => handleLoginMenu()}>
              Login / Signup
            </p> : <>
              <p className={styles['login-link']} onClick={handleRegisterModal}>
                Register
              </p>
              <span className={styles['login-link']}> / </span>
              <p className={styles['login-link']} onClick={handleLoginModal}>
                Login{' '}
              </p>
            </>
          }

        </div>
      )}
    </div>
  );
};

export default HeaderInner;
