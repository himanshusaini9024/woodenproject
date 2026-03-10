import React from 'react';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';
import WsStaticImage from '../WsStaticImage';
const WsModal = dynamic(() => import('@/components/common/WsModal'));
const WsButton = dynamic(() => import('@/components/common/WsButton'));

interface ThankyouProps {
  title?: string;
  btn?: string;
  mainClass?: string;
  handleModal: () => void;
}
const Thankyou: React.FC<ThankyouProps> = ({
  btn,
  title,
  mainClass,
  handleModal,
}) => {
  return (
    <WsModal
      size="small"
      isOpen={true}
      onClose={handleModal}
      mainClass={mainClass ?? ''}
    >
      <div className={styles.thankyoumodal}>
        <div className={styles.successmsg}>
          <WsStaticImage
            alt="thankypo"
            src={'/images/footer/tick.gif'}
            height={70}
            width={70}
            className='mx-auto block'
          />
          <span>Thank you!</span>
          <p>
            {title ?? 'for showing your interest in Woodenstreet.'}
            <WsButton onClick={handleModal}>
              {btn ?? 'Continue Shopping'}
            </WsButton>
          </p>
        </div>
      </div>
    </WsModal>
  );
};

export default Thankyou;
