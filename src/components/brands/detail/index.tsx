import TextExpand from '@/components/common/TextExpand';
import styles from './style.module.scss';

interface DetailProps {
  productCount: number;
  brandDetails: {
    brand_name: string;
    short_desc: string;
  }
}

const Detail: React.FC<DetailProps> = ({ brandDetails, productCount }) => {
  const { short_desc, brand_name } = brandDetails;
  return (
    <div className="wdRow">
      <div className="wdCol-lg-12">
        <div className={styles['fabric-sofa-heading']}>
          <h1>{brand_name}</h1>
          <p>{productCount} Products</p>
          {short_desc?.length > 0 &&
            <TextExpand
              content={short_desc}
              isHtml={true}
              hasSymbols
              width="100%"
            />}
        </div>
      </div>
    </div>
  );
};

export default Detail;
