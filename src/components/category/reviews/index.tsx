// components/ReviewBlock.tsx
import WsStaticImage from '@/components/common/WsStaticImage';
import formatCurrency, {
  addCoordinatesToImagePath,
  decodeHTMLEntities,
  isEmptyObject,
} from '@/utils/common';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import React from 'react';
import styles from './style.module.scss';
import CustomLink from '@/components/CustomLink';

const Review = dynamic(() => import('./review'), {
  ssr: false,
});
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

type ReviewBlockProps = {
  category?: any;
  reviews?: any;
};

const ReviewBlock: React.FC<ReviewBlockProps> = ({ reviews, category }) => {
  if (!reviews || reviews.length === 0) {
    return null;
  }
  const filteredProducts: any = reviews?.filter((product: any) => {
    const { helpful_review, recent_review } = product;
    return !isEmptyObject(helpful_review) && !isEmptyObject(recent_review);
  });

  return (
    <div className={styles['review-section']}>
      <div className={styles['review-inner']}>
        <div className="container-fluid mx-sm-0">
          <div className={styles['review-content']}>
            <div className={styles['review-top']}>
              <p className="title">
                Reviews for Popular {decodeHTMLEntities(category)}
              </p>
            </div>
            <div className={styles['review-middle']}>
              {filteredProducts
                ?.filter((product: any) => product.rating > 0)
                .slice(0, 6)
                .map((product: any, index: any) => (
                  <div key={index} className={styles['review-card-row']}>
                    {product.rating > 0 && (
                      <div className={styles['review-wrapper']} key={index}>
                        <div className="wdRow">
                          <div className="wdCol-lg-4 wdCol-md-6 wdCol-12">
                            <div className={styles['review-card']}>
                              <CustomLink
                                href={`/product/${product.url}`}
                                className={styles['prodct-image']}
                              >
                                <Image
                                  src={`${imageBaseUrl}${addCoordinatesToImagePath(product.image, 750, 650)}`}
                                  alt={product.name}
                                  quality={75}
                                  width={350}
                                  height={350}
                                />
                              </CustomLink>
                              <div className={styles['prodct-text']}>
                                <ul className={styles['detail-product']}>
                                  <li>
                                    <CustomLink
                                      href={`/product/${product.url}`}
                                      className={styles['product-name']}
                                    >
                                      {product.name}
                                    </CustomLink>
                                  </li>
                                  <li>
                                    <div className={styles['rating-div']}>
                                      <span className={styles['rating-green']}>
                                        {product.star}
                                        <WsStaticImage
                                          src={
                                            '/images/category/star-white.svg'
                                          }
                                          alt="star"
                                          width={16}
                                          height={16}
                                          quality={75}
                                        />
                                      </span>
                                      <span className={styles['rating-text']}>
                                        {' '}
                                        ({product.rating})
                                      </span>
                                    </div>
                                  </li>
                                  <li className={styles['price']}>
                                    <p>
                                      <strong>
                                        {formatCurrency(product.special_price)}
                                      </strong>
                                      <del className={styles['off-price']}>
                                        {formatCurrency(product.price)}
                                      </del>
                                      <span className={styles['discount-off']}>
                                        {(
                                          ((product.price -
                                            product.special_price) /
                                            product.price) *
                                          100
                                        ).toFixed(0)}
                                        % off
                                      </span>
                                    </p>
                                  </li>
                                  <li>
                                    {' '}
                                    <div className={styles['brand']}>
                                      {' '}
                                      Brand : {product.brand}
                                    </div>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                          <div className="wdCol-lg-4 wdCol-md-6 wdCol-12">
                            <Review
                              title="Most Helpful Review"
                              review={product.helpful_review[0]}
                            />
                          </div>
                          <div
                            className={`wdCol-lg-4 wdCol-md-6 wdCol-12 ${styles['review-last-card']}`}
                          >
                            <Review
                              title="Recent Review"
                              review={product.recent_review[0]}
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewBlock;
