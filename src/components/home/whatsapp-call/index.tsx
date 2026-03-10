import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';

interface WhatsappCallProps {
  // data: React.ReactNode[];
}
const WhatsappCall: React.FC<WhatsappCallProps> = () => {
  const whatsappLink = 'https://api.whatsapp.com/send?phone=919660096011&text=Hi, I would like to discuss about the furniture and other details. Kindly assist!';
  return (
    <>
      <Link
        href={whatsappLink}
        target="_blank"
        rel="nofollow"
        className={styles['whatsapp-call']}
      >
        <WsStaticImage
          src={'/images/whatsapp.svg'}
          alt="whatsapp"
          priority
          width={30}
          height={30}
          quality={75}
        // loading="lazy"
        />
      </Link>
    </>
  );
};

export default WhatsappCall;
