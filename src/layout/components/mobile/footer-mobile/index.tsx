import WsStaticImage from '@/components/common/WsStaticImage';
import CustomLink from '@/components/CustomLink';
import Link from 'next/link';
import React from 'react';
import styles from './style.module.scss';

interface FooterMobileProps {
  // data: React.ReactNode[];
}
const FooterMobile: React.FC<FooterMobileProps> = () => {
  const companyContents = [
    {
      title: 'About Us',
      href: 'about-us',
    },
    {
      title: 'Career',
      href: 'careers',
    },
    {
      title: 'Media',
      href: 'media',
    },
    {
      title: 'Get in Touch',
      href: 'support-form',
    },
    {
      title: 'Customer Stories',
      href: 'customer-stories',
    },
    {
      title: 'Investor Relations',
      href: 'investor-relations',
    },
    {
      title: 'Blog',
      href: 'blog/',
    },
  ];
  const shopByRoomsContents = [
    {
      title: 'Living Room',
      href: 'living-room-furniture',
    },
    {
      title: 'Bedroom',
      href: 'bedroom-furniture',
    },
    {
      title: 'Dining Room',
      href: 'dining-room-furniture',
    },
    {
      title: 'Storage',
      href: 'storage-furniture',
    },
    {
      title: 'Outdoor',
      href: 'outdoor-furniture',
    },
    {
      title: 'Home Decor',
      href: 'home-decors',
    },
  ];
  const mediaLinks = [
    {
      imageSrc: '/images/footer/insta.svg',
      alt: 'Wooden Street Instagram profile',
      link: 'https://www.instagram.com/woodenstreet/',
    },
    {
      imageSrc: '/images/footer/facebook.svg',
      alt: 'Wooden Street Facebook profile',
      link: 'https://www.facebook.com/woodenstreet/',
    },
    {
      imageSrc: '/images/footer/twitter.svg',
      alt: 'Wooden Street twitter profile',
      link: 'https://x.com/Wooden_street',
    },
    {
      imageSrc: '/images/footer/pin.svg',
      alt: 'Wooden Street Pinterest profile',
      link: 'https://in.pinterest.com/woodenstreet/',
    },
    {
      imageSrc: '/images/footer/youtube.svg',
      alt: 'Wooden Street Youtube profile',
      link: 'https://www.youtube.com/c/woodenstreetofficial/',
    },
    {
      imageSrc: '/images/footer/linkdin.svg',
      alt: 'Wooden Street linkedin profile',
      link: 'https://www.linkedin.com/company/wooden-street/',
    },
  ];

  const paths = ['/account', '/media', '/about-us'];
  if (paths.some((path) => window?.location?.pathname.includes(path))) {
    return <></>;
  }

  return (
    <>
      <section className={styles.footermobsection}>
        <div className="container-1240 px-sm-0">
          <div className={styles.footerTop}>
            <div className="wdRow">
              <div className="wdCol-6">
                <ul className={styles.footermenu}>
                  <li>
                    <span className={styles.subheading}>Company</span>
                  </li>
                  {companyContents.map((content, i) => (
                    <li key={i}>
                      <CustomLink
                        webengageEvent="Footer Clicked"
                        webengageProps={{
                          linkLabel: content.title,
                        }}
                        href={`${process.env.NEXT_PUBLIC_BASE_URL}/${content.href}`}
                        className={styles.footermenuLink}
                        key={i}
                      >
                        {content.title}
                      </CustomLink>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="wdCol-6">
                <ul className={`${styles.footermenu} ${styles.border0}`}>
                  <li>
                    <span className={styles.subheading}>Shop By Room</span>
                  </li>
                  {shopByRoomsContents.map((content, i) => (
                    <li key={i}>
                      <CustomLink
                        webengageEvent="Footer Clicked"
                        webengageProps={{
                          linkLabel: content.title,
                        }}
                        href={`${process.env.NEXT_PUBLIC_BASE_URL}/${content.href}`}
                        className={styles.footermenuLink}
                      >
                        {content.title}
                      </CustomLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className={styles['footer-middle']}>
            <div className={styles['footer-name']}>Trusted By</div>
            <div className={styles['footer-name-logo']}>
              <Link
                className={styles['footer-logo-link']}
                href={'/footer/qro.pdf'}
                rel="noreferrer"
              >
                <div
                  style={{
                    width: '50px',
                    height: '50px',
                    position: 'relative',
                  }}
                >
                  <WsStaticImage
                    src="/images/footer/Qro-logo.png"
                    alt="Quality Research Organization - Certification of Registration"
                    fill
                    style={{ objectFit: 'contain' }}
                  />
                </div>
              </Link>
              <Link
                className={`${styles['footer-logo-link']} ${styles['footer-uk-link']}`}
                href={'/footer/ukcert.pdf'}
                rel="noreferrer"
              >
                <div
                  style={{
                    width: '50px',
                    height: '50px',
                    position: 'relative',
                  }}
                >
                  <WsStaticImage
                    src={'/images/footer/Ukcert-logo.png'}
                    alt="Certification - Verification of Compliance of BIFMA"
                    fill
                    style={{ objectFit: 'contain' }}
                  />
                </div>
              </Link>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <span>Follow us</span>
            <ul className={styles.footersocial}>
              {mediaLinks.map((media, i) => (
                <li key={i}>
                  <Link href={media.link} rel="nofollow noreferrer">
                    {' '}
                    <WsStaticImage
                      src={media.imageSrc}
                      alt={media.alt}
                      width={30}
                      height={30}
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <p>
              © 2015-{new Date().getFullYear()} woodenstreet.com. All rights
              reserved.
            </p>
          </div>

          <div className={styles.footerBottom}>
            <div className={styles.footerRegisteredOffice}>
              <b>Registered Office</b>
              <br />
              <b>The Woodenstreet Furniture's Pvt.Ltd.-</b>
              <br />
              <span>101-104, Luhadia Tower,</span>
              <span>Ashok Marg, C Scheme, Jaipur-302001.</span>
              <br />
              <b>CIN: </b>
              <span>U36100RJ2015PTC047992</span>
            </div>
          </div>
        </div>
      </section>
      {/* {!['/', '/product/[slug]'].includes(pathname) && <CategoryFooterMobile />} */}
    </>
  );
};

export default FooterMobile;
