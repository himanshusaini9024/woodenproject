import {
  capitalize,
  decodeHTMLEntities,
  scrollToSection,
} from '@/utils/common';
import styles from './style.module.scss';

interface OverviewProps {
  product: any;
}

const Overview: React.FC<OverviewProps> = ({ product }) => {
  const convertInchesToCm = (dimension: any) => {
    if (dimension) {
      const inchRegex =
        /(\d+(\.\d+)?)\s*L\s*x\s*(\d+(\.\d+)?)\s*W\s*x\s*(\d+(\.\d+)?)/i;
      const match = dimension.match(inchRegex);

      if (match) {
        const [, L, , W, , H] = match;
        const L_cm = (parseFloat(L) * 2.54).toFixed(2);
        const W_cm = (parseFloat(W) * 2.54).toFixed(2);
        const H_cm = (parseFloat(H) * 2.54).toFixed(2);
        return `${L_cm} L x ${W_cm} W x ${H_cm} H cm`;
      }
    }
    return null;
  };

  const tabs = [
    { name: 'Product Detail', href: 'productDetails' },
    { name: 'Review', href: 'reviewViewerDiv' },
    { name: 'About WoodenStreet', href: 'wsInfoSection' },
  ];

  return (
    <div className={`${styles['overview']} !p-0`}>
      <div className="shadow bg-white">
        <ul className="flex space-x-6 last:px-4 overflow-x-auto whitespace-nowrap scroll-smooth scrollbar-hide">
          {tabs.map((tab) => (
            <li
              key={tab.name}
              className={`py-4 ml-4 text-font14 first:ml-0 font-pangramregular tracking-wide text-darkColor first:text-primaryBg first:text-font15`}
            >
              <button onClick={() => scrollToSection(tab.href)}>
                {tab.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <p
        className={`${styles['title']} my-4 px-4 !font-pangrammedium !text-base !text-black tracking-wide`}
      >
        Specifications
      </p>
      <ul className={`${styles['detail-prolist']} !px-4`}>
        {product.dimensions.map((dimension: any, index: number) => {
          const isInInches = dimension.dimensionlabel
            .toLowerCase()
            .includes('inch');
          const dimensionInCm = isInInches
            ? convertInchesToCm(dimension.dimensiondata)
            : null;
          return (
            <li key={index}>
              <span
                className={`${styles['product-attr']} font-pangramregular !text-sm tracking-wide`}
              >
                {capitalize(dimension.dimensionlabel)}
              </span>
              <span
                className={`${styles['product-value']} font-pangramregular !text-sm tracking-wide`}
              >
                {decodeHTMLEntities(capitalize(dimension.dimensiondata))}
                {dimensionInCm && ` ( ${dimensionInCm} )`}
              </span>
            </li>
          );
        })}

        {/* {product.star > 0 && (
          <li className={styles['custom-scroll-bottom']}>
            <span className={styles['product-attr']}>Ratings</span>
            <span
              className={styles['product-value']}
              onClick={() => scrollToSection('reviewViewerDiv')}
            >
              {product.star && (
                <span className={styles['reviewViewer']}>
                  <small className={styles['rating-m']}>
                    {product.star} <span className="fa fa-star"></span>
                  </small>
                  {product.rating && <>{product.rating} Ratings &amp; </>}
                  {product.total_review && <>{product.total_review} Reviews</>}
                </span>
              )}
            </span>
          </li>
        )} */}
      </ul>
    </div>
  );
};
export default Overview;
