import React from 'react';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';

// interface Item {
//   name: string;
//   imgSrc: string;
//   altText: string;
// }

const MidIcon: React.FC = () => {
  const data = {
    title: 'Which Mattress Type Suits You The Best?',
    subtitle:
      'Check out which type of mattress mingles with the levels of your comfort.',
    items: [
      {
        name: 'Foam',
        imgSrc: '/images/matters/type3.jpg',
        altText: 'Foam Mattress',
      },
      {
        name: 'Memory Foam',
        imgSrc: '/images/matters/type2.jpg',
        altText: 'Memory Foam Mattress',
      },
      {
        name: 'Natural Latex',
        imgSrc: '/images/matters/type1.jpg',
        altText: 'Natural Latex Mattress',
      },
      {
        name: 'Pocket Spring',
        imgSrc: '/images/matters/type4.jpg',
        altText: 'Pocket Spring Mattress',
      },
      {
        name: 'Coir',
        imgSrc: '/images/matters/type5.jpg',
        altText: 'Coir Mattress',
      },
    ],
  };

  return (
    <div className={styles.midIcon}>
      <p className={styles.title}>{data.title}</p>
      <p className={styles.subtitle}>{data.subtitle}</p>
      <div className={styles.itemsContainer}>
        {data.items.map((item, index) => (
          <div key={index} className={styles.item}>
            <div className={styles.iconWrapper}>
              <WsStaticImage
                src={item.imgSrc}
                alt={item.altText}
                className={styles.icon}
                title={item.name}
                quality={100}
                width={198}
                height={200}
              />
            </div>
            <p className={styles.name}>{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MidIcon;
