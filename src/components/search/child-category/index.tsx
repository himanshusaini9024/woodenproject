import Link from 'next/link';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
import WsImage from '@/components/common/WsImage';

interface ChildCategoryProps {
  data: any;
}

const ChildCategory: React.FC<ChildCategoryProps> = ({ data }) => {
  return (
    <div className={`wdRow justify-content-center`}>
      {data?.slice(0, 6).map((category: any, inx: any) => (
        <div key={inx} className="wdCol-lg-2 wdCol-md-3 wdCol-sm-4 wdCol-6">
          <Link href={`/${category.keyword}`} className={styles.fabricsofacard}>
            <div className={styles.fabricsofahover}>
              <div className={styles.fabricsofaimg}>
                <WsImage
                  src={category?.filter_image}
                  // src={`${imageBaseUrl}${addCoordinatesToImagePath(category.filter_image, 140, 154)}`}
                  height={154}
                  width={140}
                  quality={75}
                  alt={category.filter_image_alt}
                  // loading={'eager'}
                  priority={true}
                />
                <div className={styles.sofashover}>
                  <WsStaticImage
                    src={'/images/fabric-sofas/fill-tik.svg'}
                    alt="hoverimg"
                    quality={75}
                    width={30}
                    height={30}
                  />
                </div>
              </div>
            </div>
            <div className={styles.fabricsofatext}>
              <p>{category.name}</p>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default ChildCategory;
