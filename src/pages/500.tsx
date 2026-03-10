import React, { ReactElement } from 'react';
import styles from '@/components/404/style.module.scss';

import Layout from '@/layout/Layout';
import WsStaticImage from '@/components/common/WsStaticImage';
import TopPicksMobile from '@/components/home/mobile/top-picks-mobile';
import { useMediaQuery } from '@react-hook/media-query';
import CustomLink from '@/components/CustomLink';
import HocHead from '@/components/HOC/HocHead';
import TopPicks from '@/components/top-picks';

const Error500Page = () => {
  const hocHeadData = {
    meta: {
      title: 'Oops! Something went wrong.',
      description: 'Oops! Something went wrong.',
    },
  };
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <>
      <HocHead seo={hocHeadData} />
      <div className={styles['cart-body']}>
        <div className={`${styles['cart-empty-section']}`}>
          <section className={`${styles['error']} ${styles['cart-empty']}`}>
            <div className="container-1240">
              <div className={styles['cart-empty-content']}>
                <div className={styles['cart-empty-img']}>
                  <WsStaticImage
                    src={'/images/common/500.jpg'}
                    height={316}
                    width={500}
                    //loading="eager"
                    priority
                    quality={75}
                    alt="empty cart"
                    title="empty cart"
                  />
                </div>
                <CustomLink href="/" className={styles['commen_btn']}>
                  Back To Home
                </CustomLink>
              </div>
            </div>
          </section>
          {isMobile ? <TopPicksMobile /> : <TopPicks />}
        </div>
      </div>
    </>
  );
};

Error500Page.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default Error500Page;
