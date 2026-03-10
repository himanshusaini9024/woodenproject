import Link from 'next/link';
import React from 'react';
import style from './style.module.scss';

interface Props {
  isMobile: boolean;
  // Define the props for your component here
}

const Cta: React.FC<Props> = ({
  isMobile,
  /* Destructure props here */
}) => {
  return (
    <div className={style.btnbox}>
      <p className={style.titleHead}>
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          className="inline-block"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z"
            stroke="#e57200"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
          <path
            d="M12 8.4375C12.3107 8.4375 12.5625 8.18566 12.5625 7.875C12.5625 7.56434 12.3107 7.3125 12 7.3125C11.6893 7.3125 11.4375 7.56434 11.4375 7.875C11.4375 8.18566 11.6893 8.4375 12 8.4375Z"
            fill="#e57200"
          ></path>
          <path
            d="M11.25 11.25H12V16.5H12.75"
            stroke="#e57200"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
        </svg>{' '}
        Do you still have any questions or complaints?
      </p>
      <span>
        If you cannot find what you are looking for, you can contact us, we will
        get back to you shortly!
      </span>
      <Link href="/support-form" className={style.btn}>
        contact us
      </Link>
      {isMobile && (
        <Link
          href="help-center/tickets?default=create"
          className={style.btn}
          style={{ marginLeft: '5px' }}
          prefetch={true}
        >
          Ticket
        </Link>
      )}
    </div>
  );
};

export default Cta;
