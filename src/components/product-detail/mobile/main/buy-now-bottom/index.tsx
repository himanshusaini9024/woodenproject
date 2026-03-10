import { useAddToCart } from '@/hooks/useAddToCart';
import { useEnhancedProduct } from '@/hooks/useEnhancedProduct';
import formatCurrency, { calculateEmi } from '@/utils/common';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import styles from './style.module.scss';

interface BuyNowProps {
  product: any;
}

const BuyNow: React.FC<BuyNowProps> = ({ product }) => {
  const [scrollY, setScrollY] = useState(0);
  const enhancedProduct = useEnhancedProduct(product);
  const { addToCart, wasJustAdded } = useAddToCart();
  const isAdded = wasJustAdded(parseInt(enhancedProduct.product_id));
  const isOutOfStock = enhancedProduct?.quantity <= 0;
  useEffect(() => {
    window.addEventListener('scroll', () => {
      setScrollY(window.scrollY);
    });
    return () => window.removeEventListener('scroll', () => { });
  }, []);

  console.log("🚀 ~ isOutOfStock:", isOutOfStock)
  return (
    <>
      <section
        className={`${styles['buy-now-bottom']} ${scrollY > 3000 ? styles['stick'] : ''}`}
      >
        <div className={styles['shop-btn']}>
          {isAdded ? (
            <Link
              href={'/cart'}
              className={`${styles['buy-now']} ${isOutOfStock ? styles['disabled'] : ''}`}
              onClick={(e) => {
                if (isOutOfStock) {
                  e.preventDefault();
                }
              }}
            >
              Go To Cart
            </Link>
          ) : (
            <>
              <a
                className={`${styles['buy-now']} ${styles['button-Add-Cart']} ${styles['cart-new']} ${isOutOfStock ? styles['disabled'] : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  if (!isOutOfStock) addToCart(enhancedProduct, 1, true);
                }}
                title={isOutOfStock ? 'Item Out of Stock' : ''}
              >
                <svg
                  width="30"
                  height="28"
                  viewBox="0 0 30 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10 28C11.1046 28 12 27.1046 12 26C12 24.8954 11.1046 24 10 24C8.89543 24 8 24.8954 8 26C8 27.1046 8.89543 28 10 28Z"
                    fill="#515151"
                  ></path>
                  <path
                    d="M24 28C25.1046 28 26 27.1046 26 26C26 24.8954 25.1046 24 24 24C22.8954 24 22 24.8954 22 26C22 27.1046 22.8954 28 24 28Z"
                    fill="#515151"
                  ></path>
                  <path
                    d="M4.9806 0.8039C4.93527 0.577207 4.81279 0.373224 4.63401 0.226658C4.45522 0.0800915 4.23118 -3.72129e-06 4 1.29674e-10H0V2H3.18L7.0194 21.1961C7.06473 21.4228 7.18721 21.6268 7.36599 21.7733C7.54478 21.9199 7.76882 22 8 22H26V20H8.82L8.02 16H26C26.2275 16 26.4482 15.9224 26.6257 15.7801C26.8032 15.6377 26.9268 15.4391 26.9762 15.217L29.2445 5H27.1971L25.1982 14H7.62L4.9806 0.8039Z"
                    fill="#515151"
                  ></path>
                  <path
                    d="M18 4V0H16V4H12V6H16V10H18V6H22V4H18Z"
                    fill="#515151"
                  ></path>
                </svg>
              </a>
              <a
                className={`${styles['buy-now']} ${styles['button-pay-Now']} ${styles['cart-new']} ${isOutOfStock ? styles['disabled'] : ''}`}
                onClick={(e) => {
                  if (isOutOfStock) {
                    e.preventDefault(); // Prevent the link from working if out of stock
                  } else {
                    addToCart(enhancedProduct, 1, false);
                  }
                }}
              >
                Pay with EMI{' '}
                <small>
                  From{' '}
                  {formatCurrency(calculateEmi(product.special_price - product.flat_off))}{' '}
                  /month
                </small>
              </a>
            </>
          )}
          <Link
            href={'/cart'}
            className={`${styles['buy-now']} ${styles['button-Buy-Now']} ${isOutOfStock ? styles['disabled'] : ''}`}
            onClick={(e) => {
              if (isOutOfStock) {
                e.preventDefault(); // Prevent the link from working if out of stock
              } else {
                addToCart(enhancedProduct, 1, false);
              }
            }}
          >
            Buy Now
          </Link>
        </div>

      </section>
    </>
  );
};

export default BuyNow;
