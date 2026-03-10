import React, { useState } from 'react';
// import dynamic from 'next/dynamic';
import styles from './style.module.scss';
// const WsButton = dynamic(() => import('@/components/common/WsButton'));
import Image from 'next/image';
import { addCoordinatesToImagePath, replaceImages } from '@/utils/common';
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

interface BookModalProps {
  isOpen: boolean;
  handleFastClose: any;
  product: any;
  onBookNowClick: any;
}

const BookModal: React.FC<BookModalProps> = ({
  handleFastClose,
  isOpen,
  product,
  onBookNowClick,
}) => {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    onBookNowClick();
    handleFastClose();
    setLoading(false);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className={` ${styles['store-block-flex']}`}>
      <div className={styles['product-image']}>
        <Image
          src={`${imageBaseUrl}${addCoordinatesToImagePath(replaceImages(product?.image), 408, 408)}`}
          alt="media"
          height={111}
          width={111}
        />
      </div>
      <div className={styles['Bookstore-block']}>
        <p className={styles['head']}>Get Extra</p>
        {/* <p className={styles['offer']}>UPTO 10% OFF</p> */}
        <p className='font-pangrammedium text-primaryBg text-xl'>Upto ₹25,000* Instant Discount</p>

        <p className={styles['subtitle']}>
          Visit our nearest store and avail an extra cashback on this product.
        </p>

        <div className={styles['book-store-visit']}>
          <button
            type="submit"
            disabled={loading}
            className={styles['btn-visit']}
            onClick={handleClick}
          >
            BOOK A VISIT{' '}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M3.125 10H16.875"
                stroke="#ffffff"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
              <path
                d="M11.25 4.375L16.875 10L11.25 15.625"
                stroke="#ffffff"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookModal;
