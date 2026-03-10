import WsStaticImage from '@/components/common/WsStaticImage';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useState } from 'react';
import styles from './style.module.scss';
import AskExpert from '@/layout/components/AskExpert/AskExpert';
import { AppDispatch } from '@/store';
import { useDispatch } from 'react-redux';
import { openStoreVisitModal } from '@/store/modal/storeVisitModalContainerSlice';
import Liveproductdemo from '@/components/common/Liveproductdemo';

const RequestModal = dynamic(
  () => import('@/components/common/request-call/requestModal')
);

const NeedHelp = () => {
  const dispatch = useDispatch<AppDispatch>();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleModal = (e?: any) => {
    e?.preventDefault();
    setIsModalOpen(!isModalOpen);
  };

  const whatsappLink = 'https://api.whatsapp.com/send?phone=919660096011&text=Hi, I would like to discuss about the furniture and other details. Kindly assist!';

  return (
    <>
      <div className={styles['mid-strip']}>
        <div className={`${styles['flex-row']} justify-center gap-5`}>
          <p className={styles['headtitle']}>Confused? Talk to Our Expert Now</p>
          <p
            className={`${styles['requestbtn']} ${styles['reqcall-popup']} cursor-pointer`}
            onClick={() => dispatch(openStoreVisitModal())}
          >
            Book Store Visit
          </p>{' '}
          <div className="h-10 w-px bg-black" />
          {/* Or
          <Link href="tel:+91-9314444747" className={styles['call-us']}>
            <span>Call Us</span>
            <b>+91-9314444747</b>
          </Link> */}
          <Liveproductdemo />

          <div className={styles['live-chat']}>
            <span>Live Chat</span>
            <b> <AskExpert
              btnText="Talk to Experts"
            /></b>
          </div>
        </div>
        {/* mobile */}
        <div className={`${styles['flex-row-mobile']} py-4`}>
          <span className={`${styles['video-icon']} flex-none`}>
            <WsStaticImage
              src={'/images/svg/headphone.svg'}
              alt="call headphone"
              width={80}
              height={80}
            />
          </span>
          <div className={styles['schedule-content']}>
            <div className={styles['h4']}>Confused? <br></br>Talk to Our Expert Now</div>
            <p>Consult our in-store associates for any queries regarding furniture.</p>
            <div className={`${styles['schedule-btns']} space-x-2`}>
              {/* <Link
                href="tel:+91-9314444747"
                className={`${styles['schd-btn']} bg-white border border-primaryBg rounded-full px-2 py-1.5 mr-0`}
              >
                <WsStaticImage src={'/images/svg/phoneCall.svg'} alt="modal-close-img" width={22} height={22} />
                Phone Call
              </Link> */}
              <Liveproductdemo />
              <Link
                href={whatsappLink}
                className={`${styles['schd-btn']} bg-white !text-secondarytext border font-pangrammedium border-primaryBg rounded-full px-3 py-[10px] mr-0`}
                target='_blank'
                rel='noopener noreferrer'
              >
                <svg
                  width='20'
                  height='20'
                  viewBox='0 0 24 24'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  <g clipPath='url(#clip0_13842_7697)'>
                    <path
                      d='M1 23L2.4444 17.179C2.05653 16.2707 1.00973 13.6559 1.00973 11.8888C1.00973 5.88431 5.94272 1 12.0049 1C18.067 1 23 5.88431 23 11.8888C23 17.8933 18.0678 22.7776 12.0049 22.7776C10.3463 22.7776 7.86484 21.8761 6.99326 21.5384L1 23ZM6.77836 20.1756L7.07862 20.2984C7.96818 20.6608 10.5882 21.6005 12.0049 21.6005C17.4118 21.6005 21.8109 17.2441 21.8109 11.8888C21.8109 6.53351 17.4126 2.17709 12.0049 2.17709C6.59715 2.17709 2.1988 6.53351 2.1988 11.8888C2.1988 13.3939 3.28454 16.1449 3.70311 17.0779L3.84088 17.3856L2.91539 21.1183L6.77911 20.1756H6.77836Z'
                      fill='#4CAF4F'
                    />
                    <path
                      d='M15.3077 13.3969C15.0157 13.289 14.6862 13.3766 14.4901 13.6163C14.2647 13.8926 14.0393 14.1704 13.8087 14.4422C13.602 14.6863 13.2516 14.7611 12.9588 14.6294C11.417 13.939 10.3972 13.0067 9.39758 11.6649C9.20888 11.4111 9.20664 11.0644 9.39458 10.8098L9.93745 10.073C10.0767 9.88432 10.1142 9.64172 10.0393 9.42008C9.70982 8.44366 9.30847 7.10035 8.38747 6.70349C8.38597 6.70349 8.38447 6.70199 8.38297 6.70124C8.13812 6.59641 7.85134 6.65482 7.64842 6.82554C6.94381 7.41783 6.43389 7.99889 6.32607 8.99477C6.14486 10.6825 7.11903 12.2752 8.16658 13.5152C9.71356 15.3474 12.1059 17.1206 14.5582 17.3317C15.4283 17.4066 16.3081 17.2179 16.973 16.6264C17.1355 16.4819 17.2553 16.3853 17.3893 16.2138C17.4889 16.0865 17.5765 15.8791 17.6207 15.7196C17.757 15.2336 17.7353 14.9154 17.3309 14.4601C16.9086 13.9847 16.0221 13.6582 15.3077 13.3939V13.3969Z'
                      fill='#4CAF4F'
                    />
                  </g>
                  <defs>
                    <clipPath id='clip0_13842_7697'>
                      <rect
                        width='22'
                        height='22'
                        fill='white'
                        transform='translate(1 1)'
                      />
                    </clipPath>
                  </defs>
                </svg>
                Whatsapp
              </Link>
            </div>
          </div>
        </div>
        {/* mobile */}
      </div>
      {isModalOpen && <RequestModal onClose={handleModal} />}
    </>
  );
};

export default NeedHelp;
