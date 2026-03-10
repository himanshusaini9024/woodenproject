import React, { useState } from 'react';
import styles from './style.module.scss';
import {
  Accordion,
  AccordionItem as Item,
  AccordionItemProps,
} from '@szhsin/react-accordion';
import { Field } from 'formik';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store';
import { showLogin, showLoginModal } from '@/store/features/loginSlice';
import dynamic from 'next/dynamic';
import WsStaticImage from '@/components/common/WsStaticImage';
// import { isUserAlreadyPresent } from '@/store/features/commonSlice';
import Link from 'next/link';
import { setCookie } from 'cookies-next';
const WsButton = dynamic(import('@/components/common/WsButton'), {
  ssr: false,
});
const AccordionItem: React.FC<AccordionItemProps> = ({ header, ...rest }) => (
  <Item
    {...rest}
    header={
      <>
        {header}
        <WsStaticImage
          className={styles.chevron}
          src={'/images/login-acordian-arrow.svg'}
          alt="Chevron Down"
          width={24}
          height={24}
        />
      </>
    }
    className={styles.item}
    buttonProps={{
      className: ({ isEnter }) =>
        `${styles.itemBtn} ${isEnter && styles.itemBtnExpanded}`,
    }}
    contentProps={{ className: styles.itemContent }}
    panelProps={{ className: styles.itemPanel }}
    headingTag={'p' as any}
  />
);

interface LoginOrRegisterProps {
  errors: any;
  touched: any;
  handleChange: any;
  handleContinue: any;
  values: any;
}
const isValidIndianMobile = (number: string) => {
  return /^[6-9]\d{9}$/.test(number);
};

const LoginOrRegister: React.FC<LoginOrRegisterProps> = ({
  errors,
  touched,
  handleChange,
  handleContinue,
  values,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isExist, setExist] = useState(false);
  const isContinueDisabled =
    Object.keys(touched).length == 0 ||
    errors?.firstname ||
    errors?.telephone ||
    !isValidIndianMobile(values.telephone);

  const handleMobileLogin = (e?: any) => {
    e && e?.preventDefault();
    setCookie('login-redirect', '/cart');
    dispatch(showLoginModal());
    dispatch(showLogin());
  };
  // const checkExist = async (telephone: any) => {
  //   const isExist = await dispatch(isUserAlreadyPresent(telephone)).then(
  //     (response: any) => {const result = response?.payload?.code == 200 && Object.keys(response?.payload?.data?.user).length > 0;
  //       return result;    }   );   setExist(isExist); };
  return (
    <div>
      <div
        className={`${styles['price-detail']} ${styles['card-login']} cart-login`}
      >
        <Accordion transition transitionTimeout={250}>
          <AccordionItem header="Login Or Register" initialEntered>
            <div className={styles['shipping-address-new']}>
              <div className={styles['leftcontent']}>
                <div className={styles['input-group']}>
                  <label className={styles['field__label']}>
                    Full Name <span>*</span>
                  </label>
                  <div className={styles['input-field-right']}>
                    <Field
                      type="text"
                      placeholder="Full Name"
                      name="firstname"
                      className={`${styles['field__input']}`}
                      id="register_firstname"
                      onChange={(e: any) => {
                        const text = e.target.value;
                        const str = text.replace(/[^a-zA-Z ]/g, '');
                        handleChange('firstname')(str);
                      }}
                    />
                    {errors.firstname && touched.firstname && (
                      <p
                        id="reg_form_mobile"
                        className={`${styles['error-block']} ${styles['small']}`}
                      >
                        {errors.firstname}
                      </p>
                    )}
                  </div>
                </div>
                <div className={styles['input-group']}>
                  <label className={styles['field__label']}>
                    Mobile No. <span>*</span>
                  </label>
                  <div className={styles['input-field-right']}>
                    <Field
                      type="text"
                      maxLength={10}
                      onChange={(e: any) => {
                        const text = e.target.value;
                        const numericValue = text.replace(/[^0-9]/g, '');
                        handleChange('telephone')(numericValue);
                        isExist && setExist(false);
                        // numericValue?.length === 10 && checkExist(numericValue);
                      }}
                      placeholder="Mobile No.*"
                      name="telephone"
                      className={`${styles['field__input']}`}
                      id="telephone"
                    />
                    {errors.telephone && touched.telephone && (
                      <p
                        id="reg_form_mobile"
                        className={`${styles['error-block']} ${styles['small']}`}
                      >
                        {errors.telephone}
                      </p>
                    )}
                  </div>
                </div>
                {values.isAlternateTelephone == 'true' && (
                  <div className={styles['input-group']}>
                    <label className={styles['field__label']}>
                      Alternate Mobile No <span></span>
                    </label>
                    <div className={styles['input-field-right']}>
                      <Field
                        type="text"
                        maxLength={10}
                        onChange={(e: any) => {
                          const text = e.target.value;
                          const numericValue = text.replace(/[^0-9]/g, '');
                          handleChange('alternateTelephone')(numericValue);
                        }}
                        placeholder="Alternate Mobile No."
                        name="alternateTelephone"
                        className={`${styles['field__input']}`}
                        id="alternateTelephone"
                      />
                    </div>
                  </div>
                )}
                <div className={styles['cart-login-btn']}>
                  <WsButton
                    className={`${styles['cart_btn-md']} ${styles['btn']} ${styles['btn-warning']}`}
                    onClick={handleContinue}
                    disabled={isContinueDisabled}
                  >
                    CONTINUE
                  </WsButton>
                  {isExist && (
                    <span className={styles['login_lead1']}>
                      OR
                      <Link
                        href="/"
                        onClick={handleMobileLogin}
                        className={styles['continue']}
                      >
                        LOGIN
                      </Link>
                    </span>
                  )}
                </div>
              </div>
              <div className={styles['rightcontent']}>
                <p className={styles['sm-title']}>
                  Advantages of our secure login
                </p>
                <ul>
                  <li>
                    <i>
                      <WsStaticImage
                        src={'/images/Track-Order.svg'}
                        quality={75}
                        height={24}
                        width={24}
                        alt="track"
                      />
                    </i>
                    <p>Easily Track Order</p>
                  </li>
                  <li>
                    <i>
                      <WsStaticImage
                        src={'/images/Alerts.svg'}
                        quality={75}
                        height={24}
                        width={24}
                        alt="alerts"
                      />
                    </i>
                    <p>Get Recommendations & Relevant Alerts</p>
                  </li>
                  <li>
                    <i>
                      <WsStaticImage
                        src={'/images/Rating.svg'}
                        quality={75}
                        height={16}
                        width={16}
                        alt="rating"
                      />
                    </i>
                    <p>Wishlist, Reviews, Rating & More</p>
                  </li>
                </ul>
              </div>
            </div>
          </AccordionItem>
        </Accordion>
      </div>
      <div className={`${styles['login-checkout-mobile']}`}>
        <p>For Express Checkout, Exciting Offers & More</p>
        <button
          type="button"
          className={`${styles['cart_btn-md']} ${styles['btn']} ${styles['btn-warning']}`}
          onClick={handleMobileLogin}
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default LoginOrRegister;
