import React from 'react';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';
const WsButton = dynamic(() => import('@/components/common/WsButton'));

interface RemoveCartItemConfirmProps {
  handleRemoveConfirmClose: any;
  handleRemoveConfirm: any;
}

const RemoveCartItemConfirm: React.FC<RemoveCartItemConfirmProps> = ({
  handleRemoveConfirmClose,
  handleRemoveConfirm,
}) => {
  return (
    <div className={styles['ws-cart-remove']}>
      <p>Are you sure you want to remove item from cart ?</p>
      <WsButton
        variant="light"
        className={styles['btn-cart-remove']}
        onClick={handleRemoveConfirmClose}
      >
        Cancel
      </WsButton>
      <WsButton
        variant="light"
        className={`${styles['btn-cart-remove']} ${styles['delete-cart']}`}
        onClick={handleRemoveConfirm}
      >
        Remove
      </WsButton>
    </div>
  );
};

export default RemoveCartItemConfirm;
