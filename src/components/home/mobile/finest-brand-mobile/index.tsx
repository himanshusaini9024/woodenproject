import WsStaticImage from '@/components/common/WsStaticImage';
import dynamic from 'next/dynamic';
import React from 'react';
import styles from './style.module.scss';
// import Image from 'next/image';
import CustomLink from '@/components/CustomLink';
import { getRequestedSettings } from '@/store/features/commonSlice';
import { getSettingByKeyValue, updateImageVersion } from '@/utils/common';
import { useSelector } from 'react-redux';
import ShopRoomsMobile from '../shop-rooms-mobile';

const Description = dynamic(
  () => import('../../mobile/finest-brand-mobile/description'),
  { ssr: false }
);

interface FinestBrandMobileProps {
  items: any;
}

const FinestBrandMobile: React.FC<FinestBrandMobileProps> = ({ items }) => {
  const postersData = [
    {
      href: 'deal-of-the-day',
      ariaLabel: 'Bedroom Furniture',
      imgSrc: '/images/home-new1/diwali-special-banner.jpg',
      alt: 'buy wooden furniture in India',
      title: 'New Launches',
    },
    {
      href: 'mattress-online',
      ariaLabel: 'Mattress Online',
      imgSrc: '/images/home-new1/mattress-early2-m.jpeg',
      alt: 'Mattress online',
      title: 'New Launches',
    },
  ];

  const requestedSettings = useSelector(getRequestedSettings);
  const imgVer = getSettingByKeyValue(requestedSettings, 'config_imgvrsn');
  items.items = updateImageVersion(items?.items, 'v', imgVer);

  return (
    <>
      <section className={styles.finestbrandmobsection}>
        <div className={styles.finestbrandmobinner}>
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles.finestbrandheading}>
                <div className={styles.headingNew}>
                  <h2> India's Finest Online Furniture Brand</h2>
                </div>

                <Description description={items?.description} />
              </div>
            </div>
          </div>
          <div className={styles.finestbrandcontent}>
            <div className="wdRow">
              {postersData.map((poster, index) => (
                <div
                  className={`wdCol-lg-12 ${index === 1 ? '!mt-[5px]' : ''}`}
                  key={index}
                >
                  <CustomLink
                    href={poster.href}
                    className={styles.finestbrandcard}
                    aria-label={poster.ariaLabel}

                    webengageEvent="Banner Clicked"
                    webengageProps={{
                      bannerIndex: index,
                      "Banner Name": poster.alt,
                      'Banner Category': 'Home  Brand Banner',
                      "section": "Brand Banner",
                      Source: 'Home'
                    }}
                  >
                    <div className={styles.finestbrandimg}>
                      <WsStaticImage
                        src={`${poster.imgSrc}?v=${imgVer}`}
                        alt={poster.alt ?? 'image'}
                        title={poster.title}
                        width={585}
                        height={508}
                        quality={75}
                      />
                    </div>
                  </CustomLink>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <ShopRoomsMobile />
    </>
  );
};

export default FinestBrandMobile;
