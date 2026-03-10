import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useDispatch, useSelector } from 'react-redux';

import { AppDispatch } from '@/store';
import styles from './style.module.scss';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
import formatCurrency, {
  extractProductName,
  extractProductType,
} from '@/utils/common';
import {
  addWishlist,
  removeWishlist,
  getWishData,
} from '@/store/features/wishListsSlice';
import WsStaticImage from '@/components/common/WsStaticImage';
// const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

interface MainDetailProps {
  product: any;
}
const MainDetail: React.FC<MainDetailProps> = ({ product }) => {
  const [wished, setWish] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const wishlist =
    useSelector(getWishData)?.map((x: any) => x.product_id) ?? [];
  useEffect(() => {
    const flag = wishlist?.includes(product.product_id);
    setWish(flag);
  }, [product, wishlist]);
  const handleWishlist = async (product_id: number) => {
    const post = { productId: `${product_id}` };
    if (wished) await dispatch(removeWishlist(post));
    else await dispatch(addWishlist(post));
  };

  const perOff = (
    ((product.price - product.special_price) / product.price) *
    100
  ).toFixed(0);

  return (
    <div className={styles['product-detail-card']}>
      <h1 className={styles['product-name']}>
        {extractProductName(product.name)}{' '}
        <small>{extractProductType(product.name)}</small>
      </h1>
      <div className={styles['totalcustomer']}>
        {product.star && (
          <span className={styles['reviewViewer']}>
            <p className={styles['rating-m']}>
              {product.star} <span className="fa fa-star"></span>
            </p>
            {product.rating && <>{product.rating} &amp; </>}
            {product.total_review && <>{product.total_review} Reviews</>}
          </span>
        )}
        <WsButton
          className={styles['add-wishlist']}
          onClick={() => handleWishlist(product.product_id)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill={wished ? '#E27A34' : 'none'}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11.4861 18.2086L18.4499 11.2449C20.1609 9.53387 20.4133 6.71893 18.7941 4.92075C18.3885 4.46904 17.8951 4.10469 17.3441 3.84995C16.793 3.59521 16.1959 3.45542 15.589 3.4391C14.9821 3.42278 14.3783 3.53028 13.8143 3.75503C13.2504 3.97979 12.7382 4.31709 12.3089 4.74636L11 6.05522L9.86993 4.92515C8.15889 3.21409 5.34395 2.96166 3.54577 4.58089C3.09405 4.98648 2.72971 5.47986 2.47497 6.03091C2.22023 6.58196 2.08043 7.17914 2.06412 7.78601C2.0478 8.39287 2.15529 8.9967 2.38005 9.56065C2.6048 10.1246 2.94211 10.6368 3.37137 11.0661L10.5139 18.2086C10.6428 18.3376 10.8177 18.41 11 18.41C11.1823 18.41 11.3572 18.3376 11.4861 18.2086V18.2086Z"
              stroke={wished ? '#E27A34' : '#646464'}
              strokeLinecap="round"
              strokeLinejoin="round"
            ></path>
          </svg>
          {wished ? 'In Your ' : 'Add To '} Wishlist
        </WsButton>
      </div>

      <div className={styles['all-option-ajax']}></div>

      <div className={styles['pricedetail']}>
        <div className={styles['usecoupon']}>
          <span className={styles['offer-price']}>Offer Price </span>
          <span className={styles['offerprice']}>
            {formatCurrency(product.special_price)}{' '}
            <del className={styles['offprice']}>
              {' '}
              {formatCurrency(product.price)}
            </del>{' '}
          </span>
          <span className={styles['off']}>{perOff}% off</span>{' '}
        </div>
      </div>

      <div className={styles['pro-coupon']}>
        <WsStaticImage
          width={545}
          height={80}
          quality={75}
          //loading="eager"
          priority
          src={'/images/offer/productcoupon-mobile.jpg?v=30'}
          className={styles['Offercoupon']}
          alt="Coupon Offer"
        />
      </div>
    </div>
  );
};

export default MainDetail;
