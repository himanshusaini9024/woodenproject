import React from 'react';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
import CustomLink from '@/components/CustomLink';
import Link from 'next/link';
import { useRouter } from 'next/router';

const CartHead: React.FC = () => {
  const router = useRouter();

  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault(); // Prevent default anchor behavior
    router.back(); // Go to the previous page
  };

  return (
    <header className={styles['cart-header']}>
      <div className="container-1200">

        <Link onClick={handleBack} className="inline-block" href="/" passHref
          style={{ marginRight: '5px', verticalAlign: 'super' }} >
          <svg
            width="37"
            height="37"
            viewBox="0 0 37 37"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{height: '32px'}}
          >
            <path
              d="M31.2188 18.5H5.78125"
              stroke="#515151"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16.1875 8.09375L5.78125 18.5L16.1875 28.9062"
              stroke="#515151"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>

        <CustomLink href="/" className={styles.logo}>
          <WsStaticImage
            src="/images/header/new-logo.svg"
            width={230}
            height={80}
            alt="Home Furniture Online"
          />
        </CustomLink>

        <div className={styles.right}>
          <p>
            <span>Have Questions? We're here to help</span>
            <br />
            Call : +91-9314444747
          </p>
        </div>
      </div>
    </header>
  );
};

export default CartHead;
