
import WsImage from '@/components/common/WsImage';
import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import {
  addWishlist,
  getWishData,
  removeWishlist,
} from '@/store/features/wishListsSlice';
import formatCurrency, {
  addCoordinatesToImagePath,
  getDaysSinceAdded,
  loaderSvg,
} from '@/utils/common';
import { getCookie } from 'cookies-next';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { memo, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
const Rating = dynamic(() => import('react-simple-star-rating').then(mod => mod.Rating), {
  ssr: false,
});
import styles from './style.module.scss';
import SimilarProductsModal from '@/components/category/category-products/similar-products-modal';
const SimilarProducts = dynamic(() => import('./similar-products'));
const WsModal = dynamic(() => import('@/components/common/WsModal'));

interface ProductsProps {
  product: any;
  index: any;
  productIds: any,
}

const Product: React.FC<ProductsProps> = ({ product, index }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isChanged, setChanged] = useState(false);
  const [wished, setWish] = useState(false);
  const wishlist =
    useSelector(getWishData)?.map((x: any) => x.product_id) ?? [];
  const [isSimilarModalOpen, setIsSimilarModalOpen] = useState(false);
  const { smilar_product_id } = product;
  const imageArray: string[] = product?.smilar_product_icon
    .split(',')
    .filter((item: string) => /\.(jpg|jpeg|png)$/i.test(item));

  const perOff = (
    ((product.price - (product.special_price - product.flat_off)) /
      product.price) *
    100
  ).toFixed(0);

  const handleCloseSimilarModal = () => {
    setIsSimilarModalOpen(false);
  };
  useEffect(() => {
    const flag = wishlist?.includes(product.product_id);
    flag !== wished && !isChanged && setWish(flag);
  }, [wishlist, product]);

  const toggleWishlist = async (e: any) => {
    e.preventDefault();
    if (getCookie('isUserAuthenticated')) {
      setWish(!wished);
      setChanged(true);
    }
    const post = { productId: `${product.product_id}` };
    if (wished) await dispatch(removeWishlist(post));
    else await dispatch(addWishlist(post));
  };
  // const getBrandPath = () => {
  //   let brandName = product?.brand;
  //   brandName = brandName.toLowerCase();
  //   brandName = brandName.replaceAll(' ', '-');
  //   return `/brands/${brandName}`;
  // };

  return (
    <>
      <div className="wdCol">
        <div className={styles['fabric-sofas-view-card']}>
          <div className={styles['fabric-sofas-view-img']}>
            <Link rel="preload" href={`/product/${product?.url}`}>
              <figure>
                <WsImage
                  src={`cache/${addCoordinatesToImagePath(product?.image, 750, 650)}`}
                  alt="hoverimg"
                  title={product?.name}
                  quality={75}
                  width={500}
                  height={500}
                  // loading={index < 4 ? 'eager' : 'lazy'}
                  priority={index < 4 ? true : false}
                  placeholder="blur"
                  blurDataURL={loaderSvg}
                  customerLoader={false}
                  key={product?.id}
                />
              </figure>
            </Link>
            {/* <div className={styles['quick-view-hover']}>
              <Link href={'#'} className="btn btn-primary quickview-btn">Quick View</Link></div> */}
          </div>
          {product.sale_status != 0 && parseInt(perOff) <= 40 && (
            <div className={styles['best-seller']}>
              <label className={styles['seller-btn']}>Best Seller</label>
            </div>
          )}
          {getDaysSinceAdded(product?.date_added) < 90 && (
            <div className={styles.bestseller}>
              <label className={`${styles.sellerbtnnew}`}>New </label>
            </div>
          )}

          <a
            rel="preload"
            // href={'#'}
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
            <Link rel="preload" href={`/product/${product?.url}`}>
              <p>{product?.name}</p>
            </Link>
            {/* <Link rel="preload" href={getBrandPath()}>
              <span className={styles.brandTitle}>{product?.brand}</span>
            </Link> */}
            {product?.flat_off > 0 && (
              <div className={styles['ship']}>
                <span className={styles['today-deal']}>Today’s Deal</span>{' '}
              </div>
            )}

            <p className={styles.priceDetails}>
              <span className={styles.price}>
                {formatCurrency(product?.special_price - product?.flat_off)}
              </span>
              <del className={styles['off-price']}>
                {formatCurrency(product?.price)}
              </del>

              {perOff != '0' && (
                <span className={styles['discount-off']}>{perOff}% off</span>
              )}
            </p>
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
                maxVisibleImages={1}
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
        position="bottom"
        mainClass={'available-color-finish'}
      >
        <div className={styles['similar-product-modal-body']}>
          <SimilarProductsModal productIds={smilar_product_id} />
        </div>
      </WsModal>
    </>
  );
};

export default memo(Product);
