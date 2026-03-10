import { useWishlist } from '@/hooks/useWishlist';
import { istDate, trackEvent } from '@/utils/webEngage';
import React from 'react';

interface WishlistIconProps {
  productId: string;
  className?: string;
  iconSize?: number;
  product: any
}

const WishlistIcon: React.FC<WishlistIconProps> = ({
  productId,
  className = '',
  iconSize = 22,
  product
}) => {
  const { wished, toggleWishlist } = useWishlist(productId);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist();
    try {
      const eventName = wished ? 'Removed from Wishlist' : 'Added to Wishlist';
      if (typeof window.webengage !== 'undefined' && window.webengage) {
        trackEvent(eventName, {
          "Product ID": String(product.product_id),
          "Product Name": product.name,
          // "L1 Category Name": product.category_name_l1 ?? '',
          // "L1 Category ID": product.category_id_l1 ?? '',
          // "L2 Category Name": product.category_name_l2 ?? '',
          // "L2 Category ID": product.category_id_l2 ?? '',
          // "L3 Category Name": product.category_name_l3 ?? '',
          // "L3 Category ID": product.category_id_l3 ?? '',
          "Availability": product.availability ?? 'In Stock',
          "isBundle": product.isBundle ?? false,
          "Quantity": 1,
          "Brand": product.brand ?? '',
          "MRP": Number(product.price ?? 0),
          "List Discount": Number(product.perOff ?? 0),
          "List Price": Number(product.special_price ?? product.price),
          "Currency": 'INR',
          // "Store ID": product.storeId ?? '',
          // "Source": product.source ?? '',
          "Page URL": window.location.href,
          // "Brand ID": product.brandId ?? '',
          "action": eventName,
          "timestamp": istDate(),
          Image: [product.imageArray ?? product.image],
        })
      }
    } catch (error) {
      console.error('Webengage Event for wishlist error')
    }

  };

  return (
    <span
      onClick={handleClick}
      className={`absolute bg-[#33333340] p-1 rounded-full cursor-pointer ${className}`}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 22 22"
        className=''
        fill={wished ? '#E27A34' : 'none'}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M11.4861 18.2086L18.4499 11.2449C20.1609 9.53387 20.4133 6.71893 18.7941 4.92075C18.3885 4.46904 17.8951 4.10469 17.3441 3.84995C16.793 3.59521 16.1959 3.45542 15.589 3.4391C14.9821 3.42278 14.3783 3.53028 13.8143 3.75503C13.2504 3.97979 12.7382 4.31709 12.3089 4.74636L11 6.05522L9.86993 4.92515C8.15889 3.21409 5.34395 2.96166 3.54577 4.58089C3.09405 4.98648 2.72971 5.47986 2.47497 6.03091C2.22023 6.58196 2.08043 7.17914 2.06412 7.78601C2.0478 8.39287 2.15529 8.9967 2.38005 9.56065C2.6048 10.1246 2.94211 10.6368 3.37137 11.0661L10.5139 18.2086C10.6428 18.3376 10.8177 18.41 11 18.41C11.1823 18.41 11.3572 18.3376 11.4861 18.2086V18.2086Z"
          stroke={wished ? '#E27A34' : '#ffffff'}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
};

export default WishlistIcon;
