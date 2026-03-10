import Link from 'next/link';
import React from 'react';
import styles from '@/components/infomation/MattressBedding/mattress-type/mattress-type.module.scss';
import CustomLink from '@/components/CustomLink';
import WsHttpsImage from '@/components/common/WsStaticImage/WsHttpsImage';

const mattressData = {
  title: 'Our Unique Mattresses. Proven Deeper Sleep.',
  subtitle:
    'Every Penguin mattress uses our kind pressure relief, support, adaptability, and cooling.',
  products: [
    {
      name: 'Ortho Zen',
      firmness: 'Firm Feel',
      description: 'Firm Support, Spinal Alignment, and Orthopedic Comfort',
      image:
        `${process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL}/images/penguin/ortho-zen-look.jpg`,
      reviews: 103,
      price: {
        starting_from: '₹11,390',
        original_price: '₹19,902',
        discount: '43% OFF',
      },
      features: [
        'AeroWAVE™ Technology',
        'High-GSM Knitted Fabric Cover ensures smooth, firm support.',
        'Adaptive Memory Layer & charcoal infusion improve airflow & moisture control.',
      ],
      product_url:
        'product/penguin-sleep-ortho-zen-mattress-advanced-contour-support-technology-premium-340-gsm-knitted-fabric-removable-cover-anti-skid-base-firmer-feel-for-advanced-back-pain-relief-10-year-warranty-6-inch-king-size-78-72',
    },
    {
      name: 'Dream Lux',
      firmness: 'Medium Firm',
      description: 'Pressure Relief, Airflow, and Supportive Adaptability',
      image:
        `${process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL}/images/penguin/dream-lux.jpg`,
      reviews: 52,
      price: {
        starting_from: '₹10,449',
        original_price: '₹18,258',
        discount: '43% OFF',
      },
      features: [
        'AeroWAVE™ Technology',
        'Charcoal Infused High Resilience Layer provide ergonomic support.',
        'Adaptive Memory Layer and charcoal infusion enhance airflow and moisture control.',
      ],
      product_url:
        'product/penguin-sleep-dream-lux-mattress-advanced-contour-support-technology-visco-pro-memory-foam-premium-340-gsm-knitted-fabric-removable-cover-anti-skid-base-medium-firm-feel-for-ergonomic-support-10-year-warranty-6-inch-queen-size-78-60',
    },
    {
      name: 'Bamboo Bliss',
      firmness: 'Soft Firm',
      description: 'Cooling, Breathable, Ultra-soft with Plush Comfort',
      image:
        `${process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL}/images/penguin/bamboo-bliss.jpg`,
      reviews: 70,
      price: {
        starting_from: '₹14,153',
        original_price: '₹24,731',
        discount: '43% OFF',
      },
      features: [
        'Latex Pinhole Technology',
        'UltraSoft Plush & bamboo fabric provide luxurious comfort.',
        'Latex pinhole & charcoal foam ensure balanced, lasting, and pressure-relieving support.',
      ],
      product_url:
        'product/wooden-street-penguin-bamboo-bliss-mattress-10-year-warranty-roll-packed-king-size-78x72x6-inches-green',
    },
  ],
  cta: {
    label: 'Explore All Mattress',
    url: '/mattress-online',
  },
};

const MattressTypes = () => {
  return (
    <div className={`${styles.container} p-0`}>
      <div className={styles.headingblock}>
        <p className={styles.headTitle}>{mattressData?.title}</p>
        <p className={styles.subtitle}>{mattressData?.subtitle}</p>
      </div>
      <div className={styles['card-wrpr']}>
        {mattressData.products?.map((mattress, index) => (
          <div key={index} className={styles.card}>
            <span className={styles.feelTag}>{mattress.firmness}</span>
            <figure>
              <WsHttpsImage
                src={mattress.image}
                alt={'mattress'}
                className={'w-auto h-auto'}
                width={496}
                height={430}
                quality={75}
                priority
              />
            </figure>
            <div className={styles.cardContent}>
              <p className={styles.rating}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    width="22"
                    height="22"
                    viewBox="0 0 22 22"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M11.1819 16.1032L15.4154 18.7853C15.9566 19.1282 16.6284 18.6183 16.4679 17.9866L15.2447 13.175C15.2103 13.041 15.2144 12.9 15.2565 12.7682C15.2986 12.6364 15.3771 12.5192 15.4829 12.43L19.2792 9.27023C19.778 8.85505 19.5206 8.0272 18.8797 7.98561L13.922 7.66385C13.7884 7.65431 13.6603 7.60703 13.5526 7.52751C13.4449 7.448 13.362 7.33953 13.3136 7.21472L11.4645 2.55838C11.4143 2.42592 11.3249 2.31187 11.2083 2.23139C11.0917 2.15092 10.9534 2.10782 10.8117 2.10782C10.67 2.10782 10.5317 2.15092 10.4151 2.23139C10.2984 2.31187 10.2091 2.42592 10.1588 2.55838L8.30978 7.21472C8.26133 7.33953 8.17843 7.448 8.07072 7.52751C7.96301 7.60703 7.83493 7.65431 7.7014 7.66385L2.74364 7.98561C2.10276 8.0272 1.8453 8.85505 2.34412 9.27023L6.14045 12.43C6.24624 12.5192 6.32472 12.6364 6.36686 12.7682C6.40899 12.9 6.41307 13.041 6.37863 13.175L5.2443 17.6372C5.0516 18.3952 5.85785 19.0071 6.50723 18.5957L10.4414 16.1032C10.5521 16.0327 10.6805 15.9953 10.8117 15.9953C10.9428 15.9953 11.0713 16.0327 11.1819 16.1032Z"
                      fill="#FFAA00"
                    />
                  </svg>
                ))}
                <span>{mattress.reviews} Reviews</span>
              </p>
              <p className={styles.title}>{mattress.name}</p>
              <p className={styles.description}>{mattress.description}</p>

              <div className={styles.price}>
                <p className={styles.pricefrom}>Starting From</p>
                <p className={styles.priceDetails}>
                  <b>{mattress.price.starting_from}</b>
                  <del>{mattress.price.original_price}</del>
                  <span className="discount">{mattress.price.discount}</span>
                </p>
              </div>

              <ul className={styles.features}>
                {mattress.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>

              <div className={styles.mattressAvail}>
                <ul>
                  <li>Size</li>
                  <li>
                    <a href={`${process.env.NEXT_PUBLIC_BASE_URL}/${mattress?.product_url}`}>King</a>
                  </li>
                  <li>
                    <a href={`${process.env.NEXT_PUBLIC_BASE_URL}/${mattress?.product_url}`}>Queen</a>
                  </li>
                </ul>
                <ul>
                  <li>Height</li>
                  <li>
                    <a href={`${process.env.NEXT_PUBLIC_BASE_URL}/${mattress?.product_url}`}>6 Inch</a>
                  </li>
                  <li>
                    <a href={`${process.env.NEXT_PUBLIC_BASE_URL}/${mattress?.product_url}`}>8 Inch</a>
                  </li>
                </ul>
              </div>
              <Link
                href={`${process.env.NEXT_PUBLIC_BASE_URL}/${mattress?.product_url}`}
                className={styles.shopNow}
              >
                SHOP NOW
              </Link>
            </div>
          </div>
        ))}
      </div>
      <CustomLink
        href={`${process.env.NEXT_PUBLIC_BASE_URL}${mattressData?.cta?.url}`}
        className={styles.explore}
      >
        {mattressData?.cta?.label}
      </CustomLink>
    </div>
  );
};

export default MattressTypes;
