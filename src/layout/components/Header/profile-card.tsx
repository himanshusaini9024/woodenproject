import Link from 'next/link';
import React from 'react';
import styles from './style.module.scss';

import { useDispatch } from 'react-redux';

import { userService } from '@/services/userService';
import {
  hideForgot,
  hideLogin,
  showLoginModal,
  showSignUp,
} from '@/store/features/loginSlice';
import { trackEvent } from '@/utils/webEngage';
import { getCookie } from 'cookies-next';
import { useRouter } from 'next/router';

interface Props {
  // Define the props for your component here
}

const ProfileCard: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const isUserAuthorized = getCookie('isUserAuthenticated');

  const handleLoginModal = () => {
    dispatch(showLoginModal());
    dispatch(hideForgot());
  };

  const handleRegisterModal = (e: any) => {
    e.preventDefault();
    dispatch(showLoginModal());
    dispatch(hideLogin());
    dispatch(hideForgot());
    dispatch(showSignUp());
  };

  const handleOrderLink = (e: any) => {
    e.preventDefault();
    router.push('/order-history');
  };


  return (
    <>
      {!isUserAuthorized && (
        <>
          <div className={styles.profileCardtop}>
            <span onClick={handleLoginModal} className={styles.signinbtn}>
              Sign in
            </span>
            <p>
              New customer?{' '}
              <a href='#' onClick={(e) => handleRegisterModal(e)}>Start here</a>
            </p>
          </div>
          <hr />
        </>
      )}
      <div className={styles.profileCardmiddle}>
        <ul className={styles.profileList}>
          <li>
            {isUserAuthorized ? (
              <Link className={styles['profile-link']} href="/account-edit">
                My Profile
              </Link>
            ) : (
              <p className={styles['profile-link']} onClick={handleLoginModal}>
                My Profile
              </p>
            )}
          </li>
          <li>
            {isUserAuthorized ? (
              <a href='#' className={styles['profile-link']} onClick={handleOrderLink}>
                My Orders
              </a>
            ) : (
              <p className={styles['profile-link']} onClick={handleLoginModal}>
                My Orders
              </p>
            )}
          </li>
          <li>
            {isUserAuthorized ? (
              <Link className={styles['profile-link']} href="/wishlist">
                My Wishlist
              </Link>
            ) : (
              <p className={styles['profile-link']} onClick={handleLoginModal}>
                My Wishlist
              </p>
            )}
          </li>
          <li>
            {isUserAuthorized ? (
              <Link className={styles['profile-link']} href="/address-book">
                Saved Address
              </Link>
            ) : (
              <p className={styles['profile-link']} onClick={handleLoginModal}>
                Saved Address
              </p>
            )}
          </li>
          <li>
            {isUserAuthorized ? (
              <Link className={styles['profile-link']} href="/transactions">
                Wallet
              </Link>
            ) : (
              <p className={styles['profile-link']} onClick={handleLoginModal}>
                Wallet
              </p>
            )}
          </li>
          <hr />
          {!isUserAuthorized && (
            <li>
              <Link
                href={`${process.env.NEXT_PUBLIC_BASE_URL}/track-order-by-email`}
                className={styles['profile-link']}
              >
                Track order
              </Link>
            </li>
          )}
          <li>
            <Link href={`${process.env.NEXT_PUBLIC_BASE_URL}/help-center`} className={styles['profile-link']}>
              Help Desk
            </Link>
          </li>
          {isUserAuthorized && (
            <li>
              <Link
                className={styles['profile-link']}
                href="/"
                onClick={(e: any) => {
                  e.preventDefault();
                  if (typeof window.webengage !== 'undefined' && window.webengage) {
                    trackEvent('Logout Clicked')
                    window.webengage.user.logout()
                  }
                  userService.logout();
                }}
              >
                Logout
              </Link>
            </li>
          )}
        </ul>
      </div>
    </>
  );
};

export default ProfileCard;