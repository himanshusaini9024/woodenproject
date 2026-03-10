import { AppDispatch } from '@/store';
import { outOfStockLeads } from '@/store/features/crmSlice';
import { email, phoneRegex } from '@/utils/commonValidations';
import { setCookie } from 'cookies-next';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import styles from '../../mobile/main/delivery-form/style.module.scss';

interface Product {
  product_id: string;
  category_id: string;
}

export default function OutOfStock({ product }: { product: Product }) {
  const [outTxt, setOutTxt] = useState('');
  const [outError, setError] = useState('');
  const [emailText, setEmail] = useState(false);
  const [outSubmit, setOutSubmit] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  const outOfStockSubmit = async () => {
    let emailFlag = false;
    let phoneFlag = false;
    const msg = 'Please Enter Correct Email Id!';
    const msg2 = 'Please Enter Correct Mobile Number!';
    if (outTxt.match(email)) {
      emailFlag = true;
    } else if (outTxt.match(phoneRegex)) {
      phoneFlag = true;
    }
    if (emailFlag || phoneFlag) {
      setOutTxt('');
      setOutSubmit(true);
      const post = {
        productId: product.product_id,
        categoryId: product.category_id,
        ...(emailFlag && { email: outTxt }),
        ...(phoneFlag && { phone: outTxt }),
      };
      const leadId: any = await dispatch(outOfStockLeads(post));
      if (leadId?.payload?.data?.data?.leadId) {
        setCookie('leadIdjour', leadId?.payload?.data?.data?.leadId, {
          maxAge: 1 * 24 * 60 * 60,
          path: '/',
        });
        setCookie('leadIdjourMob', post.phone, {
          maxAge: 1 * 24 * 60 * 60,
          path: '/',
        });
      }
    } else setError(emailText ? msg : msg2);
  };

  return (
    <div className={`${styles.OutStock} !m-0 !p-0`}>
      {!outSubmit ? (
        <>
          <p className="bg-primaryBg text-white p-2 text-base font-pangramregular">Currently this item is Out of Stock!</p>
          <span className="p-2 text-sm">Do you want us to let you know when it is back in stock?</span>
          <div
            className={`${styles['inputbx']} ${styles['field']} mx-2 mb-4`}
            id="myForm"
          >
            {outTxt.length > 0 && (
              <label className={styles.field__label}>Email Or Number</label>
            )}
            <input
              type="text"
              value={outTxt}
              // oninput="this.value = this.value.replace(/[^a-zA-Z0-9@.#]/g, '').replace(/(\..*)\./g, '$1');"
              placeholder="Enter email or phone no."
              className={`${styles['input']} ${styles['field__input']} ${styles['mobNumber']}`}
              onChange={(e: any) => {
                setError('');
                const val = e.target.value;
                const text = val
                  .replace(/[^a-zA-Z0-9@.]/g, '')
                  .replace(/(\..*)\./g, '$1');
                if (text?.length === 1) {
                  setEmail(!Number(text));
                  setOutTxt(text);
                } else if (!Number(text?.charAt(0))) {
                  setOutTxt(text);
                  !emailText && setEmail(true);
                } else {
                  const numericValue = text.replace(/[^0-9]/g, '');
                  if (numericValue?.length < 11) {
                    emailText && setEmail(false);
                    setOutTxt(numericValue);
                  }
                }
              }}
            />
            <button
              type="button"
              className={styles.btnStock}
              onClick={outOfStockSubmit}
            >
              Notify Me
            </button>
            {outError && <small className={styles.err}>{outError}</small>}
          </div>
        </>
      ) : (
        <span className={`${styles.thank} p-2`}>
          Thank you for submitting your details
        </span>
      )}
    </div>
  );
}
