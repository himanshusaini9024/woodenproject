import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';

const TimeLessHomesTrendy: React.FC = () => {
  const openYouTubeSubscription = () => {
    window.open(
      'https://www.youtube.com/channel/UCnR6rdfp3_q73kQbj1h3Ixw?sub_confirmation=1',
      '_blank'
    );
  };
  return (
    <>
      <div className={styles['video-testimonial']}>
        {/* Start Banner */}
        <h1>Timeless Homes Trendy Makeover Powered by WoodenStreet</h1>
        <p>Home Makeover by WoodenStreet in Limited Time and Budget</p>
        <div className={styles.container}>
          <div className={styles.subscribe}>
            <Image
              src="/images/static/logo.png"
              alt="WoodenStreet Logo"
              className={styles.logo}
              width={200}
              height={200}
              quality={75}
              // loading="lazy"
            />
            <span id="subscribe_count" className={styles.subscribeCount}></span>
            <a
              onClick={openYouTubeSubscription}
              className={styles.subscribeLink}
            >
              Subscribe <small id="subscribe_count_formatted"></small>
            </a>
          </div>
          <div className={styles.videoBanner}>{/* HTML BY JS */}</div>
        </div>
      </div>

      <div className={styles.container}>
        <section className={styles.latestVideo}>
          <h2 className={styles.titleMain}>Home Makeover Highlights</h2>
          <ul className={styles.videoGallery} id="youtube_videos"></ul>
          <input
            type="hidden"
            name="video_page"
            id="video_page"
            value="1"
            className={styles.hiddenInput}
          />
        </section>
      </div>
    </>
  );
};

export default TimeLessHomesTrendy;
