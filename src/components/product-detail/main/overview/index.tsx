import {
  capitalize,
  convertInchesToCm,
  decodeHTMLEntities,
  // scrollToSection,
} from '@/utils/common';
import styles from './style.module.scss';
import React from 'react';

interface OverviewProps {
  product: any;
}

const Overview: React.FC<OverviewProps> = ({ product }) => {
  return (
    <div className={styles['overview']}>
      <p className={styles['title']}>Product Overview</p>
      <ul className={styles['detail-prolist']}>
        {product?.dimensions?.map((dimension: any, index: number) => {
          const isInInches = dimension.dimensionlabel
            .toLowerCase()
            .includes('inch');
          const dimensionInCm = isInInches
            ? convertInchesToCm(dimension.dimensiondata)
            : null;
          return (
            <React.Fragment key={index}>
              <li>
                <span className={styles['product-attr']}>
                  {capitalize(dimension.dimensionlabel)}
                </span>
                <span className={styles['product-value']}>
                  {decodeHTMLEntities(capitalize(dimension.dimensiondata))}{' '}
                  <br />
                </span>
              </li>
              {dimensionInCm && (
                <li>
                  <span className={styles['product-attr']}>
                    {capitalize(
                      dimension.dimensionlabel
                        ?.toLowerCase()
                        .replace(/\b(inches|inch|in)\b/gi, 'cm')
                        .replace(/\bdimension\b/gi, 'Dimension')
                    )}
                  </span>

                  <span className={styles['product-value']}>
                    {decodeHTMLEntities(dimensionInCm)} <br />
                  </span>
                </li>
              )}
            </React.Fragment>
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
