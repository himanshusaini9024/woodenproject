import dynamic from 'next/dynamic';
import React from 'react';
import styles from './style.module.scss';
const WsButton = dynamic(() => import('@/components/common/WsButton'));

interface RemoveCartItemConfirmProps {
  handleRemoveConfirmClose: any;
  handleRemoveConfirm: any;
}

const RemoveWishlistItemConfirm: React.FC<RemoveCartItemConfirmProps> = ({
  handleRemoveConfirmClose,
  handleRemoveConfirm,
}) => {
  return (
    <div className={styles['ws-cart-remove']}>
      <p>Are you sure you want to remove item from wishlist ?</p>

      <div className={styles.buttonGroup}>
        <WsButton
          variant="light"
          className={`btn  ${styles.btncustom} ${styles.cancelButton}`}
          // className={styles['btn-cart-remove']}
          onClick={handleRemoveConfirmClose}
        >
          Cancel
        </WsButton>
        <WsButton
          // variant="light"
          // className={`${styles['btn-cart-remove']} ${styles['delete-cart']}`}
          className={`btn btn-light  ${styles.btncustom}`}
          onClick={handleRemoveConfirm}
        >
          Remove
        </WsButton>
      </div>
    </div>
  );
};

export default RemoveWishlistItemConfirm;
