import React from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';
const WsButton = dynamic(() => import('../WsButton'));

interface WsConfirmProps {
  isOpen: boolean;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  onClose: () => void;
  confirmText?: string;
  cancelText?: string;
  title?: string;
  titleIcon?: string;
  confirmIcon?: string;
  cancelIcon?: string;
  className?: string;
}

/* 

<WsConfirm
  isOpen={isOpen}
  message="Are you sure you want to proceed?"
  onConfirm={handleConfirm}
  onCancel={handleCancel}
  onClose={handleClose}
  titleIcon="/path/to/title-icon.png"
  confirmIcon="/path/to/confirm-icon.png"
  cancelIcon="/path/to/cancel-icon.png"
/>

*/

const WsConfirm: React.FC<WsConfirmProps> = ({
  isOpen,
  message,
  onConfirm,
  onCancel,
  onClose,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  title = 'Confirmation',
  titleIcon,
  confirmIcon,
  cancelIcon,
  className,
}) => {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={`${styles.box} ${className}`}>
        {confirmIcon && (
          <Image
            src={confirmIcon}
            alt="confirm"
            className={styles.buttonIcon}
            width={58}
            height={58}
          />
        )}

        <h2 className={styles.title}>
          {titleIcon && (
            <Image
              src={titleIcon}
              alt="title"
              className={styles.titleIcon}
              width={58}
              height={58}
            />
          )}
          {title}
        </h2>

        <p className={styles.message}>{message}</p>
        <div className={styles.buttonGroup}>
          <WsButton className={`btn  ${styles.btncustom}`} onClick={onConfirm}>
            {confirmText}
          </WsButton>
          <WsButton
            className={`btn btn-light  ${styles.btncustom}`}
            variant={'light'}
            onClick={onCancel}
          >
            {cancelIcon && (
              <Image
                src={cancelIcon}
                alt="cancel"
                className={`${styles.buttonIcon}`}
                width={58}
                height={58}
              />
            )}
            {cancelText}
          </WsButton>
        </div>
        <button className={styles.closeButton} onClick={onClose}>
          ×
        </button>
      </div>
    </div>
  );
};

export default WsConfirm;
