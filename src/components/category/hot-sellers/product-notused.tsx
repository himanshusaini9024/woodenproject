// import { getCookie } from 'cookies-next';
// import dynamic from 'next/dynamic';
// import { memo, useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';

// import CustomLink from '@/components/CustomLink';
// import { AppDispatch } from '@/store';
// import { addItem, addtoCart } from '@/store/features/cartSlice';
// import {
//   addWishlist,
//   getWishData,
//   removeWishlist,
// } from '@/store/features/wishListsSlice';
// import formatCurrency, { addCoordinatesToImagePath } from '@/utils/common';
// import Image from 'next/image';
// import { useRouter } from 'next/router';

// const WsImage = dynamic(() => import('@/components/common/WsImage'));

// interface ProductsProps {
//   product: any;
// }

// const Product: React.FC<ProductsProps> = ({ product }) => {
//   const router = useRouter();
//   const dispatch = useDispatch<AppDispatch>();
//   const [isChanged, setChanged] = useState(false);
//   const [wished, setWish] = useState<boolean>(false);
//   const [isAddedToCart, setIsAddedToCart] = useState(false);

//   const wishlist =
//     useSelector(getWishData)?.map((x: any) => x.product_id) ?? [];

//   useEffect(() => {
//     const flag = wishlist?.includes(product?.product_id);
//     flag !== wished && !isChanged && setWish(flag);
//   }, [wishlist, product]);
//   const toggleWishlist = async () => {
//     if (getCookie('isUserAuthenticated')) {
//       setWish(!wished);
//       setChanged(true);
//     }
//     const post = { productId: `${product?.product_id}` };
//     if (wished) await dispatch(removeWishlist(post));
//     else await dispatch(addWishlist(post));
//   };

//   const handleAddToCartClick = async () => {
//     if (isAddedToCart) {
//       router.push('/cart');
//     } else {
//       const item = {
//         product_id: product.product_id,
//         name: product.name,
//         special_price: product.special_price,
//         price: product.price,
//         quantity: 1,
//         flat_off: product.flat_off,
//         image: product.image,
//         url: product.url,
//         productType: product?.furnitureType || '',
//         primary_category: product?.primary_category || '',
//         sku: product?.sku || product.product_id,
//       };

//       const post = {
//         quantity: item.quantity?.toString(),
//         productId: item.product_id?.toString(),
//         comboId: '0',
//       };

//       dispatch(addItem(item));
//       dispatch(addtoCart(post));
//       setIsAddedToCart(true);
//     }
//   };

//   const perOff = (
//     ((product.price - (product.special_price - product.flat_off)) /
//       product.price) *
//     100
//   ).toFixed(0);
//   return (
//     <>
//       <div className={styles.hotsellercard}>
//         <div className={styles.hotsellerimg}>
//           <CustomLink href={`/product/${product.url}`}>
//             <WsImage
//               src={`cache/${addCoordinatesToImagePath(product?.image, 750, 650)}`}
//               alt={product.name}
//               width={500}
//               height={500}
//               quality={75}
//               key={product?.product_id}
//             />
//           </CustomLink>
//           <a
//             className={styles['wishlist-icon']}
//             onClick={() => toggleWishlist()}
//           >
//             <Image
//               src={`/images/header/Wishlist-${
//                 wished ? 'img-active' : 'dark'
//               }.svg`}
//               alt="wishlist-icon"
//               quality={75}
//               width={24}
//               height={24}
//             />
//           </a>
//           <div className={styles['quick-view-hover']}>
//             <button
//               id="button-cart-buy-now"
//               className="btn btn-primary quickview-btn"
//               onClick={() => handleAddToCartClick()}
//               style={{ cursor: 'pointer' }}
//             >
//               {isAddedToCart ? 'Go To Cart' : 'Add to Cart'}
//             </button>
//           </div>
//         </div>
//         <div className='hotsellertext>
//           <CustomLink href={`/product/${product.url}`}>
//             <p>{product.name}</p>
//           </CustomLink>
//           <div className={styles['product-other-details']}>
//             {product?.flat_off > 0 ? (
//               <div className={styles['ship']}>
//                 <span className={styles['today-deal']}>Today’s Deal</span>
//               </div>
//             ) : (
//               <span className={styles['blank-space']}></span>
//             )}
//             <div className={styles['product-price']}>
//               <span className={styles['prices']}>
//                 {formatCurrency(product?.special_price - product?.flat_off)}
//               </span>
//               <del className={styles['off-price']}>
//                 {formatCurrency(product.price)}
//               </del>
//               {perOff != '0' && (
//                 <span className={styles['discount-off']}>{perOff}% off</span>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default memo(Product);
