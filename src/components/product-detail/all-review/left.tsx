import React from 'react';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';
import formatCurrency, { getSettingByKeyValue } from '@/utils/common';
import { useSelector } from 'react-redux';
import { getRequestedSettings } from '@/store/features/commonSlice';
import WsImage from '@/components/common/WsImage';
// import ShopButtons from './shop-buttons';

const ShopButtons = dynamic(() => import('./shop-buttons'), { ssr: false });

interface Props {
  product: any;
}

const LeftReview: React.FC<Props> = ({ product }) => {
  const discount = product?.special_price - product?.price;

  const requestedSettings = useSelector(getRequestedSettings);
  const coupon_code = getSettingByKeyValue(
    requestedSettings,
    'config_applycoupon'
  );

  return (
    <>
      <div className={styles['ReviewProduct']}>
        <figure className={styles['imgDiv']}>
          {product.image && (
            <WsImage
              src={product.image}
              // src={`${imageBaseUrl}${addCoordinatesToImagePath(product.image, 750, 650)}`}
              alt={product.alt}
              width={321}
              height={279}
              quality={75}
              // loading={'lazy'}
              priority={false}
              className={styles['productImage']}
            />
          )}
        </figure>
        <div className={styles['priceOff']}>
          <div className={styles['offerprice']}>
            <div className={styles['priceSection']}>
              <span className={styles['currentPrice']}>
                {formatCurrency(product.special_price - product.flat_off)}
              </span>
              <span className={styles['originalPrice']}>
                {formatCurrency(product.price)}
              </span>
              <i className={styles['tool']}>i</i>
              <div className={styles['prcDetailpopup']}>
                <label>Price details</label>
                <ul>
                  <li>
                    Maximum Retail Price
                    <span className={styles['mrp_pop']}>
                      {formatCurrency(product.price)}
                    </span>
                  </li>
                  <li>
                    <small>(incl. of all taxes)</small>
                  </li>
                  <li className={styles['retail_discount_pop']}>
                    Coupon Discount <span>{formatCurrency(discount)}</span>
                  </li>
                  {product.flat_off > 0 && (
                    <li className={styles['retail_discount_pop']}>
                      {' '}
                      Today's Deal{' '}
                      <span>- {formatCurrency(product.flat_off)}</span>
                    </li>
                  )}
                </ul>
                {coupon_code && (
                  <div className={styles['use']}>
                    Using Coupon '({coupon_code})'
                  </div>
                )}
                <div className={styles['offprc']}>
                  Offer Price{' '}
                  <span>
                    {formatCurrency(product.special_price - product.flat_off)}
                  </span>
                </div>
                <p className={styles['save']}>
                  Overall you save{' '}
                  {formatCurrency(
                    product.price - (product.special_price - product.flat_off)
                  )}{' '}
                  on this product{' '}
                </p>
              </div>
            </div>
          </div>
        </div>

        <ShopButtons product={product} quantity={1} />
      </div>
    </>
  );
};

export default LeftReview;
