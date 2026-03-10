// components/Skeleton.js
// import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
// import styles from './style.module.scss';
// import WsStaticImage from '@/components/common/WsStaticImage';
import Skeleton from 'react-loading-skeleton';

const FilterSkeleton = () => {
  return (
    <>
      {/* Skeleton for Filter Bar */}
      <div style={{ display: 'flex' }}>
        <Skeleton
          height={35}
          width={100}
          borderRadius={50}
          style={{ marginRight: '100px' }}
        />

        <Skeleton
          height={35}
          width={120}
          borderRadius={50}
          style={{ marginRight: '10px' }}
        />
        <Skeleton
          height={35}
          width={100}
          borderRadius={50}
          style={{ marginRight: '10px' }}
        />
        <Skeleton
          height={35}
          width={100}
          borderRadius={50}
          style={{ marginRight: '10px' }}
        />
        <Skeleton
          height={35}
          width={100}
          borderRadius={50}
          style={{ marginRight: '10px' }}
        />
        <Skeleton height={35} width={120} borderRadius={50} />
      </div>

      {/* <ul className={styles.filterleft}>
        <li>
          <span className={`${styles.filterbtn} ${styles.active}`}>
            Sort By
            <WsStaticImage
              src="/images/fabric-sofas/filterarrow.svg"
              alt="hoverimg"
              quality={75}
              width={24}
              height={24}
            />
          </span>
        </li>

        <li key="11112">
          <span>Filter By</span>
        </li>

        {['Price Range'].map((item, index) => (
          <li key={index}>
            <span className={`${styles.filterbtn}`}>
              {item}
              <WsStaticImage
                src="/images/fabric-sofas/filterarrow.svg"
                alt="hoverimg"
                quality={75}
                width={24}
                height={24}
              />
            </span>
          </li>
        ))}

        <li key="11113">
          <span className={styles.filterbtn}>
            More Filter
            <WsStaticImage
              src="/images/fabric-sofas/more-filter.svg"
              alt="hoverimg"
              quality={75}
              width={24}
              height={24}
            />
          </span>
        </li>
      </ul> */}
    </>
  );
};

export default FilterSkeleton;
