import Image from 'next/image';
import React from 'react';
import styles from './style.module.scss';

// interface MattressItem {
//   href: string;
//   imgSrc: string;
//   name: string;
//   tag: string;
// }

const MattressComfort: React.FC = () => {
  const data = {
    title: 'Select your Level of Comfort',
    subtitle: 'Check out what level of mattress firmness fits right for you!',
    backgroundImage: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/Divya/mattress-girl-bg.png`,
    items: [
      {
        href: 'mattress-online',
        imgSrc: '/images/matters/firm-mattress.png',
        name: 'Firm Mattress',
        tag: '60 Option',
      },
      {
        href: 'mattress-online?catid=548&filter=61-1209&sort=p.best_seller&order=DESC',
        imgSrc: '/images/matters/medium-firm.png',
        name: 'Medium Firm Mattress',
        tag: '150 Option',
      },
      {
        href: 'soft-mattress',
        imgSrc: '/images/matters/soft-mattress.png',
        name: 'Soft Mattress',
        tag: '80 Option',
      },
    ],
  };

  return (
    <div className={styles.mattressComfort}>
      <div className={styles.container}>
        <div className={styles.titleSection}>
          <h2 className={styles.title}>{data.title}</h2>
          <p className={styles.subtitle}>{data.subtitle}</p>
        </div>
        <figure className={styles.figure}>
          <Image
            src={data.backgroundImage}
            alt="Comfort Background"
            className={styles.backgroundImage}
            // loading="lazy"
            quality={100}
            width={895}
            height={610}
          />
        </figure>
        <div className={styles.mattresslist}>
          {data.items.map((item, index) => (
            <a key={index} href={item.href} className={styles.item}>
              <Image
                src={item.imgSrc}
                alt={item.name}
                className={styles.itemImage}
                // loading="lazy"
                quality={100}
                width={198}
                height={168}
              />
              <p className={styles.name}>{item.name}</p>
              <span className={styles.tag}>{item.tag}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MattressComfort;
