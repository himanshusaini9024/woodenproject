import { memo, useEffect, useState } from 'react';
import { AppDispatch } from '@/store';
import {
  addWishlist,
  getWishData,
  removeWishlist,
} from '@/store/features/wishListsSlice';
import formatCurrency, {
  addCoordinatesToImagePath,
  decodeHTMLEntities,
  getDaysSinceAdded,
} from '@/utils/common';
import dynamic from 'next/dynamic';
import { useDispatch, useSelector } from 'react-redux';
import { Rating } from 'react-simple-star-rating';
import styles from './style.module.scss';
const SimilarProducts = dynamic(() => import('./similar-products'));
const WsModal = dynamic(() => import('@/components/common/WsModal'));
const SimilarProductsModal = dynamic(() => import('./similar-products-modal'));
import WsImage from '@/components/common/WsImage';
import WsStaticImage from '@/components/common/WsStaticImage';
import CustomLink from '@/components/CustomLink';
import { getCookie } from 'cookies-next';
import Image from 'next/image';

interface ProductsProps {
  product: any;
  index: any;
}
const Product: React.FC<ProductsProps> = ({ product, index }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [wished, setWish] = useState(false);
  const [isChanged, setChanged] = useState(false);
  const wishlist =
    useSelector(getWishData)?.map((x: any) => x.product_id) ?? [];
  const [isSimilarModalOpen, setIsSimilarModalOpen] = useState(false);
  const { smilar_product_id } = product;
  const imageArray: string[] = product.smilar_product_icon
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
    if (getCookie('isUserAuthorized')) {
      setWish(!wished);
      setChanged(true);
    }
    const post = { productId: `${product.product_id}` };
    if (wished) await dispatch(removeWishlist(post));
    else await dispatch(addWishlist(post));
  };

  const ShippingInfo = () => {
    let shippingMessage;
    switch (true) {
      case product?.quantity >= 9:
        shippingMessage = 'Ships in 2 Days';
        break;
      case product?.quantity > 7 && product?.quantity < 9:
        shippingMessage = 'Ships in 7 Days';
        break;
      case product?.est_shipping !== '' &&
        product?.est_shipping < 10 &&
        product?.est_shipping >= 1:
        shippingMessage = `Ships in ${product?.est_shipping} Days`;
        break;
      default:
        shippingMessage = null;
    }

    return (
      shippingMessage && (
        <div className="flex items-center gap-1 mt-2">
          <WsStaticImage
            src={'/images/category-new/ship.svg'}
            alt="ship icon"
            width={21}
            height={20}
          />{' '}
          <span className="text-primaryBg text-font14"> {shippingMessage}</span>
        </div>
      )
    );
  };

  return (
    <>
      <div className="wdCol">

        <CustomLink href={`product/${product.url}`}>
          {index <= 7 ? (
            <WsImage
              src={`cache/${addCoordinatesToImagePath(product?.image, 750, 650)}`}
              alt={product?.alt || product?.name}
              title={product?.name}
              quality={75}
              width={213}
              height={190}
              key={product?.product_id}
              customerLoader={false}
            />
          ) : (
            <WsImage
              src={`cache/${addCoordinatesToImagePath(product?.image, 750, 650)}`}
              alt={product?.alt || product?.name}
              title={product?.name}
              quality={75}
              width={213}
              height={190}
              classNameCls={'lazy-loading'}
              priority={index < 8 ? true : false}
              key={product?.product_id}
              customerLoader={false}
            />
          )}
        </CustomLink>


        {getDaysSinceAdded(product?.date_added) < 90 && (
          <div className={styles['best-seller']}>
            <label className={`${styles['sellerbtnnew']}`}>New</label>
          </div>
        )}

        {!(getDaysSinceAdded(product?.date_added) < 90) &&
          product?.quantity > 10 &&
          parseInt(perOff) <= 40 && (
            <div className={styles['best-seller']}>
              <label className={styles['seller-btn']}>Best Seller</label>
            </div>
          )}
        <a
          className={`${styles['wishlist-icon']} ${!wished ? styles['wishlist-inactive-icon'] : ''}`}
          onClick={(e) => toggleWishlist(e)}
        >
          <Image
            src={`/images/header/Wishlist-${wished ? 'img-active' : 'dark'}.svg`}
            alt="wishlist-icon.svg"
            quality={75}
            width={24}
            height={24}
          />
        </a>
        <CustomLink href={`/product/${product.url}`}>
          <h3>{decodeHTMLEntities(product?.name)}</h3>
        </CustomLink>

        {product?.flat_off > 0 && (
          <div className={`${styles['today-deal-div']}`}>
            <span className={styles['today-deal']}>Today’s Deal</span>{' '}
          </div>
        )}

        <p className={styles['productDetails']}>
          <span className={styles.price}>
            {formatCurrency(product?.special_price - product?.flat_off)}
          </span>

          <del className={styles['off-price']}>
            {formatCurrency(product.price)}
          </del>
          {perOff != '0' && (
            <span className={styles['discount-off']}>{perOff}% off</span>
          )}
        </p>

        <div className={styles['star-div']}>
          <ul className={styles['star-list']}>
            {product.star > 0 && (
              <>
                <div className={styles['star']}>
                  {product.star}{' '}
                  <Rating
                    iconsCount={1}
                    initialValue={1}
                    readonly
                    size={11}
                    fillColor={'#F9763A'}
                    SVGstorkeWidth={1}
                    SVGstrokeColor={'#F9763A'}
                    emptyColor={'#FFFFFF'}
                  />
                </div>
                {product.rating && (
                  <li>
                    <span>({product.rating}) </span>
                  </li>
                )}
              </>
            )}
          </ul>

          {imageArray?.length > 0 && (
            <SimilarProducts
              imageArray={imageArray}
              maxVisibleImages={2}
              onClick={() => setIsSimilarModalOpen(true)}
            />
          )}
        </div>
        <ShippingInfo />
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
