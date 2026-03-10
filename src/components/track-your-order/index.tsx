import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { AppDispatch } from '@/store';
import { getOrderbyid } from '@/store/features/orderSlice';
import { phoneRegex, email as testEmail } from '@/utils/commonValidations';
import WsStaticImage from '../common/WsStaticImage';
import styles from './style.module.scss';
import { isNumber } from 'lodash';
import CustomLink from '../CustomLink';
const WsButton = dynamic(() => import('@/components/common/WsButton'));

interface TrackOrderProps {
  // data: React.ReactNode[];
}
const TrackOrder: React.FC<TrackOrderProps> = () => {
  const [email, setEmail] = useState('');
  const [emailType, setEmailType] = useState(true);
  const [err, setError] = useState('');
  const [orderId, setOrderId] = useState('');
  const [emailErr, setEmailErr] = useState(false);
  const [orderIdErr, setOrderIdErr] = useState(false);
  const [loading, setIsLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const handleEmail = (e: any) => {
    setError('');
    setEmailErr(false);
    const text = e.target.value.trim();
    const first = Number(text.charAt(0));
    if (!first) setEmailType(true);
    else if (isNumber(Number(text.charAt(0)))) setEmailType(false);
    if (!emailType) {
      const txt = text?.replace(/[^0-9]/g, '').slice(0, 10);
      setEmail(txt); //&& text?.length > 10
    } else setEmail(text);
  };
  // const handleLogin = (e: any) => {
  //   e.preventDefault();
  //   dispatch(showLoginModal());
  // };
  const handleOrder = (e: any) => {
    setError('');
    setOrderId(e.target.value.replace(/[^0-9]/g, '').trim());
    setOrderIdErr(false);
  };

  // Auto-trigger submission once both email and orderId are filled from the URL
  useEffect(() => {
    const { order_id } = router.query;
    if (order_id && typeof order_id === 'string' && order_id.includes('_')) {
      const [order, emailFromURL] = order_id.split('_');
      setOrderId(order);
      setEmail(emailFromURL);
      setIsAutoSubmit(true);
    }
  }, [router.query]);

  const [isAutoSubmit, setIsAutoSubmit] = useState(false);

  useEffect(() => {
    if (isAutoSubmit && email && orderId) {
      setTimeout(() => {
        handleSubmit();
        setIsAutoSubmit(false);
      }, 300);
    }
  }, [email, orderId, isAutoSubmit]);

  const handleSubmit = async () => {
    try {
      setIsLoading(true);
      let flag = false;
      if (email.trim() === '') {
        setEmailErr(true);
        flag = true;
      } else {
        let test = email.match(testEmail);
        if (!test) {
          test = email.match(phoneRegex);
          if (!test) {
            setEmailErr(true);
            flag = true;
          }
        }
      }
      if (orderId.trim() === '') setOrderIdErr(true);
      else if (!flag) {
        const post = {
          orderId,
          email: email.match(testEmail) ? email : '',
          phone: email.match(phoneRegex) ? email : '',
        };
        const text = email.match(testEmail) ? 'Email' : 'Phone';
        const response: any = await dispatch(getOrderbyid(post));
        if (response?.payload?.code === 200) {
          setIsLoading(false);
          const data = response?.payload?.data;
          if (data.details?.order_id) {
            // if (data.crm_order_id) data.details.crm_id = data.crm_order_id;
            localStorage.setItem('order', JSON.stringify(data.details));
            router.push('/track-order-by-email?orderid=' + orderId);
          } else setError(`Invalid ${text ?? 'Email'} or Order Id`);
        }
      }
    } catch (error) {
      console.error('handleSubmit ~ error:', error);
    }
    setIsLoading(false);
  };

  return (
    <>
      <section className={styles['track-order-section']}>
        <div className="container-1200">
          <div className={styles['track-order-content']}>
            <div className={styles['track-order-heading']}>
              <h1>Track Your Order</h1>
              <p>
                Know how soon will you get the product delivered at your place.
                Write your order no. and Email ID and know where your furniture
                has reached.
              </p>
            </div>
            <div className="wdRow wdg-2">
              <div className="wdCol-md-6">
                <div className={styles['track-order-form']}>
                  <div className={styles['input-group']}>
                    <label className={styles['field__label']}>
                      Order ID<span>*</span>
                    </label>
                    <input
                      type="number"
                      name="order"
                      id="order"
                      value={orderId ?? ''}
                      placeholder="Enter Your Order Id"
                      className={`${styles['field__input']}`}
                      onChange={handleOrder}
                    />
                    {orderIdErr && (
                      <p className={`${styles['error']}`}>
                        Enter Your Order Id
                      </p>
                    )}
                  </div>
                  <div className={styles['input-group']}>
                    <label className={styles['field__label']}>
                      Email/Phone <span>*</span>
                    </label>
                    <input
                      type="text"
                      id="register_email"
                      placeholder="Enter Your Email Id or Phone Number"
                      name="email"
                      value={email ?? ''}
                      className={`${styles['field__input']}`}
                      onChange={handleEmail}
                    />
                    {emailErr && (
                      <p className={`${styles['error']}`}>
                        Enter Your Email Id or Phone Number
                      </p>
                    )}
                    {err?.length > 0 && (
                      <p className={`${styles['error']}`}>{err}</p>
                    )}
                  </div>
                  <div className={styles['input-group-btn']}>
                    <WsButton
                      type="submit"
                      className={`${styles['submit-btn']} btn-primary justify-center`}
                      onClick={handleSubmit}
                      isLoading={loading}
                    >
                      <WsStaticImage
                        src={'/images/MapPinLine.svg'}
                        alt="MapPinLine"
                        width={'26'}
                        height={'26'}
                        quality={75}
                      />{' '}
                      Track Order
                    </WsButton>
                    <span className={styles.or}>OR</span>
                    <p>
                 
                            <CustomLink   className={styles['login-link']}href="/login"  >
                              Login
                            </CustomLink>
                     
                        
                      {' '}
                      & Track Order
                    </p>
                  </div>
                </div>
              </div>
              <div className="wdCol-md-6">
                <div className={styles['track-order-img']}>
                  <WsStaticImage
                    src={'/images/track-order-img.png'}
                    alt="track-order-img"
                    width={'542'}
                    height={'272'}
                    quality={75}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TrackOrder;
