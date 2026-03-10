import React from 'react';
import { useDispatch } from 'react-redux';

import styles from './style.module.scss';
import { showLoginModal } from '@/store/features/loginSlice';
import WsStaticImage from '../common/WsStaticImage';
import CustomLink from '@/components/CustomLink';
const TrackOrder = () => {
  const dispatch = useDispatch();
  const handleLogin = (e: any) => {
    e.preventDefault();
    dispatch(showLoginModal());
  };
  return (
    <div id="content">
      <div className={`container ${styles['trackorder']}`}>
        <section className={styles['tobanner']}>
          <h1 className={styles['heading']}>Track Your Order</h1>
          <p>
            Find out the exact location of your product and
            <br /> get the relevant alerts.
          </p>
        </section>
        <section
          className={`${styles['my-account']} ${styles['pd']} ${styles['clearfix']}`}
        >
          <p className={styles['text-center']}>
            Know how soon will you get the product delivered at your place.
            Write your order no. and Email ID and know where your furniture has
            reached.
          </p>
          <article className={styles['right text-center']}>
            <p id="error_msg" />
            <form id="track_form">
              <input
                type="hidden"
                className={styles['tokinput']}
                name="token"
                defaultValue=""
              />
              <div className={styles['form-group']}>
                <input
                  type="text"
                  name="order_id"
                  id="order_id"
                  placeholder="Enter your Order ID"
                  defaultValue=""
                  maxLength={6}
                  className={styles['form-control']}
                />
              </div>
              <div className={styles['form-group']}>
                <input
                  type="text"
                  name="email"
                  id="email"
                  placeholder="Enter your Email ID or Phone no."
                  maxLength={10}
                  defaultValue=""
                  className={styles['form-control']}
                />
              </div>
              <div
                className={`${styles['form-group']} ${styles['bottom']} ${styles['clearfix']}`}
              >
                <input
                  type="submit"
                  value="Track"
                  className={`${styles['btn']} ${['pull-left']}`}
                />
                <p>
                  <small>OR</small>
                  <CustomLink
                    href="/"
                    className={styles['ticket-btn']}
                    onClick={handleLogin}
                  >
                    Login
                  </CustomLink>{' '}
                  &amp; Track Order
                </p>
              </div>
            </form>
          </article>
          <figure className={styles['pull-right']}>
            <figcaption />
            <WsStaticImage
              src={'/images/orderid-check.jpg'}
              alt="order check"
              width={528}
              height={244}
            />
          </figure>
        </section>
      </div>
      <div className={styles['clearfix']} />
    </div>
  );
};
export default TrackOrder;
