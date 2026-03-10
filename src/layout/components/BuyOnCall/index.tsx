import WsStaticImage from '@/components/common/WsStaticImage';
import React from 'react';

interface Props {
  // Define the props for your component here
}

const BuyOnCall: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  return (
    <div
      className="buy-on-phone"
      style={{ position: 'fixed', left: 0, bottom: '5%', zIndex: 2 }}
    >
      <a href="tel:9314444747">
        <WsStaticImage
          src="images/home-new1/buy-on-phone.png"
          alt="Buy On Phone"
          height="164"
          width="164"
          // loading="lazy"
          quality={75}
        />
      </a>
    </div>
  );
};

export default BuyOnCall;
