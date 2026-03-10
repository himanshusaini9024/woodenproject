import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Bounce, toast } from 'react-toastify';

import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import { addItem, addtoCart } from '@/store/features/cartSlice';
import {
  addWishlist,
  getWishData,
  removeWishlist,
} from '@/store/features/wishListsSlice';
import formatCurrency, { getDaysSinceAdded } from '@/utils/common';
import styles from './style.module.scss';
const QuickView = dynamic(() => import('./quick-view-modal'));
const SimilarProducts = dynamic(() => import('./similar-products'));
const WsImage = dynamic(() => import('@/components/common/WsImage'));
const WsModal = dynamic(() => import('@/components/common/WsModal'));
const WsRating = dynamic(() => import('./ws-rating'), { ssr: false });
const WsButton = dynamic(() => import('@/components/common/WsButton'));
const SimilarProductsModal = dynamic(() => import('./similar-products-modal'));

interface ProductsProps {
  index: any;
  product: any;
}

const Product: React.FC<ProductsProps> = ({ index, product }) => {
  const dispatch = useDispatch<AppDispatch>();
  const wishlist = useSelector(getWishData) ?? [];
  const [wished, setWish] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSimilarModalOpen, setIsSimilarModalOpen] = useState(false);

  const imageArray: string[] = product?.smilar_product_icon
    .split(',')
    .filter((item: string) => /\.(jpg|jpeg|png)$/i.test(item));

  const perOff = (
    ((product?.price - product?.special_price) / product?.price) *
    100
  ).toFixed(0);

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleCloseSimilarModal = () => {
    setIsSimilarModalOpen(false);
  };
  useEffect(() => {
    const idx = wishlist?.findIndex(
      (x: any) => x.product_id === product.product_id
    );
    setWish(idx > -1);
  }, [wishlist, product]);
  const toggleWishlist = async () => {
    const post = { productId: `${product.product_id}` };
    if (wished) await dispatch(removeWishlist(post));
    else await dispatch(addWishlist(post));
  };
  const getBrandPath = () => {
    let brandName = product?.brand;
    brandName = brandName?.toLowerCase();
    brandName = brandName?.replaceAll(' ', '-');
    return `/brands/${brandName}`;
  };

  const handleAddToCartClick = async () => {
    const item = {
      product_id: product.product_id,
      name: product.name,
      special_price: product.special_price,
      price: product.price,
      quantity: 1,
      flat_off: product.flat_off,
      image: product.image,
      url: product.url,
      productType: product?.furnitureType || '',
      primary_category: product?.primary_category || '',
      sku: product?.sku || product.product_id,
    };
    const post = {
      quantity: item.quantity?.toString(),
      productId: item.product_id?.toString(),
      comboId: '0',
    };
    dispatch(addItem(item));
    dispatch(addtoCart(post));
    toast.success(
      <div className={styles['toast-content']}>
        <div className={styles['toast-left']}>
          <WsImage
            src={item?.image}
            // src={`${imageBaseUrl}${addCoordinatesToImagePath(item.image, 100, 100)}`}
            alt="hoverimg"
            quality={75}
            width={50}
            height={50}
            // loading={'lazy'}
            priority={false}
          />
        </div>
        <div className={styles['toast-right']}>
          <span>{item.name} added to cart</span>
          <br />
          <Link href="/cart">Go to cart</Link>
        </div>
      </div>,
      {
        position: 'top-right',
        autoClose: 2000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'dark',
        transition: Bounce,
      }
    );
  };
  const altText = product?.alt || product?.name;

  return (
    <>
      <div className="wdCol">
        <div className={styles['fabric-sofas-view-card']}>
          <div className={styles['fabric-sofas-view-img']}>
            <Link
              href={`/product/${product?.url}`}
              className={
                `product-image-container` +
                ' ' +
                styles['product-image-container']
              }
            >
              <WsImage
                src={product.image}
                // src={`${imageBaseUrl}${addCoordinatesToImagePath(product?.image, 750, 650)}`}
                alt={altText}
                quality={75}
                width={500}
                height={500}
                //// loading="lazy"
                // loading={index < 5 ? 'eager' : 'lazy'}
                priority={index < 5 ? true : false}
                className={styles['product-image']}

                // placeholder="blur"
                // blurDataURL={loaderSvg}
              />
            </Link>
            <div className={styles['quick-view-hover']}>
              <WsButton
                className="btn btn-primary quickview-btn"
                // onClick={() => setIsModalOpen(true)}
                onClick={() => handleAddToCartClick()}
              >
                Add To Cart
              </WsButton>
            </div>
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
          <span onClick={toggleWishlist} className={styles['wishlist-icon']}>
            <WsStaticImage
              src={`/images/header/Wishlist-${wished ? 'img-active' : 'dark'}.svg`}
              alt="wishlist"
              quality={75}
              width={24}
              height={24}
            />
          </span>

          <div className={styles['fabric-sofas-view-text']}>
            <Link href={`/product/${product?.url}`}>
              <p>{product?.name}</p>
            </Link>
            <Link href={getBrandPath()}>
              <h5>{product?.brand}</h5>
            </Link>
            <div className={styles['star-div']}>
              <ul className={styles['star-list']}>
                {product?.star > 0 && (
                  <>
                    <WsRating stars={product?.star} />
                    {/* <Rating
                      initialValue={product?.star}
                      allowFraction={true}
                      readonly
                      size={16}
                      fillColor={'#E27A34'}
                      SVGstorkeWidth={1}
                      SVGstrokeColor={'#E27A34'}
                      emptyColor={'#FFFFFF'}
                    /> */}
                    <li>
                      <span>({product?.rating})</span>
                    </li>
                  </>
                )}
              </ul>
              <SimilarProducts
                imageArray={imageArray}
                maxVisibleImages={4}
                onClick={() => setIsSimilarModalOpen(true)}
              />
            </div>
            {product.flat_off > 0 && (
              <span className={styles['today-deal']}>Today’s Deal</span>
            )}

            <h4>
              {formatCurrency(product?.special_price)}
              <del className={styles['off-price']}>
                {formatCurrency(product?.price)}
              </del>
              {perOff != '0' && (
                <span className={styles['discount-off']}>{perOff}% off</span>
              )}
            </h4>
            {/* <ShippingInfo /> */}
          </div>
        </div>
      </div>

      <WsModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        size="x-large"
        mainClass={'quick-view-produ-modal'}
      >
        <QuickView wish={wished} product_id={product.product_id} />
      </WsModal>

      <WsModal
        isOpen={isSimilarModalOpen}
        header="Available Color & Finish"
        onClose={handleCloseSimilarModal}
        size="x-large"
        headerClass={['similar-modal-header']}
      >
        <div className={styles['similar-product-modal-body']}>
          <SimilarProductsModal
            product={product}
            onClose={handleCloseSimilarModal}
          />
        </div>
      </WsModal>
    </>
  );
};

export default Product;
