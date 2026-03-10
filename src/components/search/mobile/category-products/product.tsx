import WsImage from '@/components/common/WsImage';
import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import {
  addWishlist,
  getWishData,
  removeWishlist,
} from '@/store/features/wishListsSlice';
import formatCurrency, { getDaysSinceAdded, loaderSvg } from '@/utils/common';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Rating } from 'react-simple-star-rating';
import styles from './style.module.scss';
const SimilarProducts = dynamic(() => import('./similar-products'));
const WsModal = dynamic(() => import('@/components/common/WsModal'));
const SimilarProductsModal = dynamic(
  () =>
    import(
      '@/components/category/mobile/category-products/similar-products-modal'
    )
);

interface ProductsProps {
  product: any;
  index: any;
}

const Product: React.FC<ProductsProps> = ({ product, index }) => {
  const [isSimilarModalOpen, setIsSimilarModalOpen] = useState(false);
  const [wished, setWish] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const wishlist =
    useSelector(getWishData)?.map((x: any) => x.product_id) ?? [];
  const { smilar_product_id } = product;
  const imageArray: string[] = product?.smilar_product_icon
    .split(',')
    .filter((item: string) => /\.(jpg|jpeg|png)$/i.test(item));

  const perOff = (
    ((product?.price - product?.special_price) / product?.price) *
    100
  ).toFixed(0);

  const handleCloseSimilarModal = () => {
    setIsSimilarModalOpen(false);
  };
  useEffect(() => {
    const flag = wishlist?.includes(product.product_id);
    setWish(flag);
  }, [wishlist, product]);

  const toggleWishlist = async (e: any) => {
    e.preventDefault();
    const post = { productId: `${product.product_id}` };
    if (wished) await dispatch(removeWishlist(post));
    else await dispatch(addWishlist(post));
  };
  const getBrandPath = () => {
    let brandName = product?.brand;
    brandName = brandName.toLowerCase();
    brandName = brandName.replaceAll(' ', '-');
    return `/brands/${brandName}`;
  };

  return (
    <>
      <div className="wdCol">
        <div className={styles['fabric-sofas-view-card']}>
          <div className={styles['fabric-sofas-view-img']}>
            <Link
              href={`/product/${product?.url}`}
              // target='_blank'
              // style={{ minHeight: '292px' }}
            >
              <WsImage
                src={product?.image}
                // src={`${imageBaseUrl}${product?.image}`}
                // src={`${imageBaseUrl}${addCoordinatesToImagePath(product?.image, 750, 650)}`}
                alt="hoverimg"
                quality={75}
                width={500}
                height={500}
                // loading={index < 4 ? 'eager' : 'lazy'}
                priority={index < 4 ? true : false}
                placeholder="blur"
                blurDataURL={loaderSvg}
              />
            </Link>
            {/* <div className={styles['quick-view-hover']}>
              <Link href={'#'} className="btn btn-primary quickview-btn">
                Quick View
              </Link>
            </div> */}
          </div>
          {product.sale_status != 0 && parseInt(perOff) <= 40 && (
            <div className={styles['best-seller']}>
              <label className={styles['seller-btn']}>Best Seller</label>
            </div>
          )}

          {/* {parseInt(perOff) > 40 && (
            <div className={styles['best-seller']}>
              <WsStaticImage
                src={'/images/category-new/tag.svg'}
                alt="tag"
                width={103}
                height={32}
              />
              <label>{`${perOff}%`}</label>
            </div>
          )} */}

          {getDaysSinceAdded(product?.date_added) < 90 && (
            <div className={styles.bestseller}>
              <label className={`${styles.sellerbtn} ${styles.new}`}>
                New{' '}
              </label>
            </div>
          )}

          <a
            className={`${styles['wishlist-icon']} ${!wished ? styles['wishlist-inactive-icon'] : ''}`}
            onClick={(e) => toggleWishlist(e)}
          >
            <WsStaticImage
              src={`/images/header/Wishlist-${wished ? 'img-active' : 'dark'}.svg`}
              alt="wishlist-icon.svg"
              quality={75}
              width={24}
              height={24}
            />
          </a>

          <div className={styles['fabric-sofas-view-text']}>
            <Link href={`/product/${product?.url}`}>
              <p>{product?.name}</p>
            </Link>
            <Link href={getBrandPath()}>
              <h5>{product?.brand}</h5>
            </Link>

            <h4>
              <div className={styles.price}>
                {formatCurrency(product?.special_price)}
              </div>
              <del className={styles['off-price']}>
                {formatCurrency(product?.price)}
              </del>
              {perOff != '0' && (
                <span className={styles['discount-off']}>{perOff}% off</span>
              )}
            </h4>
            <div className={styles['star-div']}>
              <ul className={styles['star-list']}>
                {product?.star > 0 && (
                  <>
                    <div className={styles['star']}>
                      {product?.star}{' '}
                      <Rating
                        iconsCount={1}
                        initialValue={1}
                        readonly
                        size={13}
                        fillColor={'#E27A34'}
                        SVGstorkeWidth={1}
                        SVGstrokeColor={'#E27A34'}
                        emptyColor={'#FFFFFF'}
                      />
                    </div>
                    {product?.rating && (
                      <li>
                        <span>({product?.rating}) </span>
                      </li>
                    )}
                  </>
                )}
              </ul>
              <SimilarProducts
                imageArray={imageArray}
                maxVisibleImages={2}
                onClick={() => setIsSimilarModalOpen(true)}
              />
            </div>
          </div>
        </div>
      </div>

      <WsModal
        isOpen={isSimilarModalOpen}
        header="Available Color & Finish"
        onClose={handleCloseSimilarModal}
        size="x-large"
        headerClass={['similar-modal-header']}
      >
        <div className={styles['similar-product-modal-body']}>
          <SimilarProductsModal productIds={smilar_product_id} />
        </div>
      </WsModal>
    </>
  );
};

export default Product;
