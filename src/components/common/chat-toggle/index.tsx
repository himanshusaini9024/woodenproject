import React, { useState } from 'react';
import styles from './chat-toggle.module.scss';
import Link from 'next/link';
// import dynamic from 'next/dynamic';
import AskExpert from '@/layout/components/AskExpert/AskExpert';
// import LoginModal from '@/layout/components/login-modal';
import RequestModal from '../request-call/requestModal';

// const ScrollToTopButton = dynamic(
//   () => import('@/components/common/ScrollTop'),
//   { ssr: false }
// );

const whatsappSvg = (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clipPath="url(#clip0_13861_7020)">
      <path
        d="M0.833313 19.1668L2.03698 14.316C1.71376 13.5591 0.841425 11.3801 0.841425 9.9075C0.841425 4.90376 4.95224 0.833496 10.004 0.833496C15.0558 0.833496 19.1666 4.90376 19.1666 9.9075C19.1666 14.9112 15.0564 18.9815 10.004 18.9815C8.62191 18.9815 6.55402 18.2302 5.8277 17.9488L0.833313 19.1668ZM5.64861 16.8132L5.89883 16.9155C6.64013 17.2175 8.82345 18.0006 10.004 18.0006C14.5098 18.0006 18.1758 14.3702 18.1758 9.9075C18.1758 5.44475 14.5105 1.8144 10.004 1.8144C5.49761 1.8144 1.83231 5.44475 1.83231 9.9075C1.83231 11.1617 2.73709 13.4542 3.0859 14.2317L3.20072 14.4882L2.42947 17.5988L5.64924 16.8132H5.64861Z"
        fill="white"
      />
      <path
        d="M12.7564 11.1643C12.5131 11.0744 12.2385 11.1475 12.075 11.3471C11.8872 11.5774 11.6994 11.8089 11.5072 12.0354C11.335 12.2388 11.0429 12.3012 10.799 12.1914C9.51418 11.6161 8.66431 10.8392 7.83129 9.72102C7.67405 9.50949 7.67218 9.22058 7.8288 9.00843L8.28119 8.39442C8.39725 8.23718 8.42845 8.03501 8.36605 7.85031C8.09149 7.03663 7.75704 5.9172 6.98954 5.58649C6.98829 5.58649 6.98704 5.58524 6.98579 5.58461C6.78175 5.49726 6.54276 5.54593 6.37366 5.6882C5.78649 6.18177 5.36156 6.66598 5.2717 7.49588C5.1207 8.90235 5.9325 10.2296 6.80546 11.2629C8.09461 12.7898 10.0883 14.2674 12.1318 14.4433C12.8569 14.5057 13.5901 14.3485 14.1442 13.8555C14.2796 13.7351 14.3794 13.6546 14.4911 13.5117C14.5741 13.4057 14.6471 13.2328 14.6839 13.0999C14.7975 12.6949 14.7794 12.4297 14.4424 12.0504C14.0905 11.6541 13.3517 11.3821 12.7564 11.1618V11.1643Z"
        fill="white"
      />
    </g>
    <defs>
      <clipPath id="clip0_13861_7020">
        <rect
          width="18.3333"
          height="18.3333"
          fill="white"
          transform="translate(0.833313 0.833496)"
        />
      </clipPath>
    </defs>
  </svg>
);

const callIcon = (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7.22471 9.75133C7.87302 11.0767 8.94739 12.1462 10.2758 12.7885C10.3729 12.8346 10.4804 12.8545 10.5877 12.8464C10.6949 12.8383 10.7982 12.8024 10.8874 12.7422L12.8433 11.438C12.9298 11.3803 13.0293 11.3451 13.1328 11.3356C13.2364 11.3261 13.3407 11.3426 13.4362 11.3835L17.0954 12.9517C17.2197 13.0045 17.3234 13.0963 17.3911 13.2132C17.4587 13.3301 17.4865 13.4658 17.4702 13.5999C17.3546 14.5049 16.913 15.3367 16.2282 15.9396C15.5434 16.5425 14.6624 16.8751 13.75 16.8751C10.9321 16.8751 8.22956 15.7557 6.23699 13.7631C4.24442 11.7706 3.125 9.06806 3.125 6.25014C3.12505 5.33777 3.45765 4.45671 4.06053 3.77192C4.66341 3.08712 5.49523 2.64556 6.40023 2.5299C6.53431 2.51368 6.67002 2.54146 6.78693 2.60908C6.90384 2.67669 6.99561 2.78046 7.04841 2.90476L8.61798 6.5671C8.65858 6.66183 8.67512 6.76513 8.66614 6.8678C8.65715 6.97047 8.62291 7.06932 8.56647 7.15556L7.26676 9.14147C7.2076 9.23081 7.17263 9.33396 7.16526 9.44085C7.15789 9.54775 7.17837 9.65472 7.22471 9.75133V9.75133Z"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ChatIcon = (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3.19421 13.1951C2.35557 11.7814 2.06187 10.1101 2.36826 8.49515C2.67466 6.88018 3.56007 5.4326 4.85823 4.42425C6.15639 3.4159 7.77801 2.91613 9.41858 3.0188C11.0591 3.12146 12.6058 3.81949 13.7681 4.98181C14.9305 6.14414 15.6285 7.6908 15.7312 9.33136C15.8338 10.9719 15.3341 12.5936 14.3257 13.8917C13.3174 15.1899 11.8698 16.0753 10.2549 16.3817C8.63989 16.6881 6.96862 16.3944 5.55486 15.5558L5.55488 15.5557L3.22356 16.2218C3.1271 16.2494 3.02504 16.2506 2.92793 16.2255C2.83082 16.2003 2.74221 16.1496 2.67128 16.0787C2.60035 16.0078 2.54967 15.9192 2.52451 15.822C2.49935 15.7249 2.50061 15.6229 2.52817 15.5264L3.19426 13.1951L3.19421 13.1951Z"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.63049 16.4899C8.96232 17.4319 9.49892 18.2886 10.2017 18.9982C10.9044 19.7079 11.7558 20.2529 12.6945 20.594C13.6332 20.935 14.6358 21.0636 15.6302 20.9706C16.6246 20.8775 17.586 20.5651 18.4451 20.0558L18.4451 20.0557L20.7764 20.7218C20.8729 20.7494 20.9749 20.7506 21.072 20.7255C21.1692 20.7003 21.2578 20.6496 21.3287 20.5787C21.3996 20.5078 21.4503 20.4192 21.4755 20.3221C21.5006 20.2249 21.4994 20.1229 21.4718 20.0264L20.8057 17.6951L20.8058 17.6951C21.3976 16.697 21.7222 15.5632 21.7483 14.4031C21.7743 13.243 21.5009 12.0958 20.9545 11.0721C20.4081 10.0485 19.6071 9.18288 18.6288 8.55891C17.6504 7.93494 16.5278 7.57365 15.3691 7.50989"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const chatWithUs = (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6.09261 15.73L3.52724 17.8865C3.43613 17.9631 3.32505 18.0121 3.20706 18.0277C3.08907 18.0433 2.96907 18.0249 2.86118 17.9747C2.75329 17.9244 2.66199 17.8444 2.59802 17.744C2.53405 17.6437 2.50006 17.5271 2.50006 17.4081V5C2.50006 4.83424 2.56591 4.67527 2.68312 4.55806C2.80033 4.44085 2.9593 4.375 3.12506 4.375H16.8751C17.0408 4.375 17.1998 4.44085 17.317 4.55806C17.4342 4.67527 17.5001 4.83424 17.5001 5V15C17.5001 15.1658 17.4342 15.3247 17.317 15.4419C17.1998 15.5592 17.0408 15.625 16.8751 15.625H6.3806L6.09261 15.73Z"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7.50006 8.75H12.5001"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7.50006 11.25H12.5001"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const ChatToggle = ({ isMobile }: { isMobile: boolean }) => {
  console.log('🚀 ~ ChatToggle ~ isMobile:', isMobile);
  const whatsappLink ='https://api.whatsapp.com/send?phone=919660096011&text=Hi, I would like to discuss about the furniture and other details. Kindly assist!';
  const [menuVisible, setMenuVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleMenu = () => {
    setMenuVisible(!menuVisible);
  };

  const handleModal = (e?: any) => {
    e?.preventDefault();
    setIsModalOpen(!isModalOpen);
  };

  return (
    <>
      <div className={styles['floating-menu']}>
        <div
          className={`${styles['menu-items']} ${menuVisible ? styles['show'] : ''}`}
        >
          <Link href={whatsappLink} className={styles['whatsapp']} rel="nofollow">
            <span>{whatsappSvg}</span>
            Whatsapp
          </Link>
          <Link href="/" className={styles['chat']}>
            <AskExpert
              svgIcon={chatWithUs}
              btnText="Chat with us"
            />
          </Link>
          <Link href="/" className={styles['call']} onClick={handleModal}>
            <span>{callIcon}</span>
            Request CallBack
          </Link>
        </div>

        <div
          className={`${styles['chat-button']} ${menuVisible ? styles['rotate'] : ''}`}
          onClick={toggleMenu}
        >
          {ChatIcon}
        </div>
      </div>
      {/* <ScrollToTopButton /> */}

      {isModalOpen && <RequestModal onClose={handleModal} />}
    </>
  );
};

export default ChatToggle;
