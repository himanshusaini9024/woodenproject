// components/ReferAFriend.tsx
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

import styles from './style.module.scss';
import 'swiper/css';
import 'swiper/css/navigation';
import Link from 'next/link';
import Image from 'next/image';
import WsImage from '@/components/common/WsImage';

const ReferAFriend: React.FC = () => {
  const showLoginPopup = (message: string) => {
    alert(message); // Replace with actual popup logic
  };

  const slides = [
    {
      title: 'You Refer Friends',
      description:
        'Share referral link to your family and friends. You can share the unique referral link with max 10 contacts.',
    },
    {
      title: 'Your Friends Signup',
      description:
        'You can use the money at the time of payment of a product from Wooden Street. Only 2% of the offered price of a product will be deducted from the wallet on a minimum purchase of Rs 50,000.',
    },
    {
      title: 'You Earn Money',
      description:
        'You will earn the reward of INR 500 in your Wooden Street’s wallet.',
    },
    {
      title: 'Your Friends Earn Money',
      description:
        'Your friends will earn the reward of INR 500 in their wallets.',
    },
  ];

  return (
    <div className={styles.referafriend}>
      <section className={`${styles.container1440} ${styles.banner} clearfix`}>
        <figure>
          <a onClick={() => showLoginPopup('Refer Friend Sign-In Click')}>
            <WsImage
              className="lazy loaded"
              src="/images/referafriend/banner-left.jpg"
              alt="Refer a Friend Left Banner"
            />
          </a>
        </figure>
        <figure>
          <Link className="custom-scroll-bottom" href="/how-it-works">
            <WsImage
              className="lazy loaded"
              src="/images/referafriend/banner-right.jpg"
              alt="Refer a Friend Right Banner"
            />
          </Link>
        </figure>
        <figure className={styles.mobileBanner}>
          <a
            href="javascript:void(0);"
            onClick={() => showLoginPopup('Refer Friend Sign-In Click')}
          >
            <WsImage
              className="lazy loaded"
              src="/images/referafriend/banner-mobile.jpg"
              alt="Refer a Friend Left Banner"
            />
          </a>
        </figure>
      </section>

      <div className={`${styles.howItOptions} ${styles.container1100}`}>
        <article>
          <span>Earned So Far through Invites</span>
          <p>₹0</p>
          <a
            href="javascript:void(0);"
            onClick={() => showLoginPopup('Refer Friend Sign-In Click')}
            className={`${styles.btnRefer} ${styles.btn}`}
          >
            Refer your friend
          </a>
        </article>
        <article>
          <span>Invite Using</span>
          <ul className={styles.socialIcon}>{/* Add social icons */}</ul>
          <small>
            <a
              href="javascript:void(0);"
              onClick={() => showLoginPopup('Refer Friend Sign-In Click')}
            >
              Login
            </a>
            to see your invites
          </small>

          <ul className={styles.socialIcon}>
            <li>
              <Link href="/login">
                <Image
                  src="/mobile/images-m/referafriend/whatsapp.svg"
                  alt="Whatsapp"
                  width={45}
                  height={45}
                />
                Whatsapp
              </Link>
            </li>
            <li>
              <Link href="/login">
                <Image
                  src="/mobile/images-m/referafriend/facebook.svg"
                  alt="Facebook"
                  width={45}
                  height={45}
                />
                Facebook
              </Link>
            </li>
            <li>
              <Link href="/login">
                <Image
                  src="/mobile/images-m/referafriend/twitter.svg"
                  alt="Twitter"
                  width={45}
                  height={45}
                />
                Twitter
              </Link>
            </li>
            <li>
              <Link href="/login">
                <Image
                  src="/mobile/images-m/referafriend/email.svg"
                  alt="Gmail"
                  width={45}
                  height={45}
                />
                Gmail
              </Link>
            </li>
            {/* Uncomment if you need the copy to clipboard functionality */}
            {/* <li>
        <Link href="/login" title="Copy To Clipboard">
          <Image
            src="/mobile/images-m/referafriend/copy.svg"
            alt="Copy"
            width={24}
            height={24}
          />
          COPY
        </Link>
      </li> */}
          </ul>
        </article>
      </div>

      <section
        className={`${styles.howItWorks} ${styles.referafriends}  ${styles.container1100}`}
        id="how-it-works"
      >
        <figure className={`${styles.bannerWebHow}`}>
          <WsImage
            className="lazy loaded"
            src="/images/referafriend/refer.jpg"
            alt="How It Works"
          />
        </figure>
        <div className={styles.inner}>
          <article>
            <span>How Does it Work?</span>
            <p>
              Share the unique referral link with your family and friends to
              earn Wooden Street Money in the Wooden Street wallet. You can use
              this money at the time of purchase.
            </p>
            <a
              href="javascript:void(0);"
              onClick={() => showLoginPopup('Refer Friend Sign-In Click')}
              className={`${styles.btnRefer} ${styles.btn} ${styles.btnweb}`}
            >
              Refer your friend
            </a>
          </article>

          <figure className={`${styles.bannerWebHowMobile}`}>
            <WsImage
              className="lazy loaded"
              src="/images/referafriend/refer.jpg"
              alt="How It Works"
            />
          </figure>

          <div className={styles.sliderContainer}>
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              // navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 3000 }}
              loop={true}
              spaceBetween={30}
              slidesPerView={1}
            >
              {slides.map((slide, index) => (
                <SwiperSlide key={index}>
                  <div className={styles.slideContent}>
                    <span>{slide.title}</span>
                    <p>{slide.description}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <a
            href="javascript:void(0);"
            onClick={() => showLoginPopup('Refer Friend Sign-In Click')}
            className={`${styles.btnRefer} ${styles.btn}  ${styles.btnmobile} `}
          >
            Refer your friend
          </a>
        </div>
      </section>

      <section className={`${styles.tnc} ${styles.container1100}`}>
        <article>
          <span>FAQ</span>
          <p className={styles.title}>What is Wooden Street Money? </p>
          <p>
            Wooden Street money is the money reflected in your Wooden Street’s
            wallet by referring the sign-up link to your contacts.{' '}
          </p>
          <p className={styles.title}>
            How to use the earned Wooden Street Money?{' '}
          </p>
          <p>
            You can use the money at the time of payment of a product from
            Wooden Street. Only 2% of the offered price of a product will be
            deducted from the wallet.
          </p>
          <p className={styles.title}>How many friends can be invited?</p>
          <p>
            You can share a referral link with max 10 people to earn INR 500 in
            your Wooden Street’s wallet.{' '}
          </p>
          <p className={styles.title}>
            Where can I see my Wooden Street Money?
          </p>
          <p>
            After the successful signup of your friend, you and your friend can
            see the earned money in respective Wooden Street’s wallets. This
            money is not transferable to any bank account, debit card, and
            credit card.{' '}
          </p>
        </article>

        <button
          // onClick="showLoginPopup('refer friend Sign in click');"
          className={`${styles['btnRefer']} ${styles['btn']}`}
        >
          Refer your friend
        </button>

        <article>
          <span>Terms &amp; Conditions</span>
          <ul>
            <li>
              Referrer is an existing customer of Wooden Street, and referee is
              a person with whom the referral link is shared to sign up.{' '}
            </li>
            <li>
              Referrer can share the referral link with referee to earn INR 500
              in the wallet.{' '}
            </li>
            <li>The referral link can be shared with multiple contacts.</li>
            <li>
              However, only the first 10 contacts to open the link will receive
              the referral money.
            </li>
            <li>
              After the successful signup by referee, both referrer and referee
              will get INR 500 in their respective wallets.{' '}
            </li>
            <li>
              INR 500 will be reflected in the Wooden Street’s wallet and can
              only be used from this wallet i.e. it is not transferable to any
              bank account, credit card and debit card.{' '}
            </li>
            <li>
              At the time of purchase, referee can’t use the wallet amount at
              once.{' '}
            </li>
            <li>
              Only 2% of the offered price of a product will be deducted from
              the wallet on a minimum purchase of Rs 50,000.
            </li>
            <li>
              Referee should have a unique number and Email ID to signup on the
              website.{' '}
            </li>
          </ul>
          <p>
            Wooden Street shall hold the complete right to alter terms and
            condition at anytime without the prior information.{' '}
          </p>
        </article>
      </section>
    </div>
  );
};

export default ReferAFriend;
