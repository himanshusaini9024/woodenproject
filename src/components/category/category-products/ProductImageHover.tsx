import React from 'react';
import WsImage from '@/components/common/WsImage';
import { useMediaQuery } from '@react-hook/media-query';
import WsButton from '@/components/common/WsButton';
import { useAddToCart } from '@/hooks/useAddToCart';

function ProductImageHover({ product, index }: any) {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const { addToCart } = useAddToCart();
  return (
    <figure className="relative w-full h-full group overflow-hidden  rounded-radius2 md:rounded-radius4 m-0">
      {/* Default Image */}
      <WsImage
        src={product?.image}
        alt={product?.altText}
        title={product?.name}
        key={`main-${product?.product_id}`}
        sizes="100vw"
        fill
        quality={100}
        loading={index < 6 ? 'eager' : 'lazy'}
        className={`w-full h-full object-cover transition-opacity duration-500 ease-in-out mx-auto ${
          product?.hover_image ? 'group-hover:opacity-0' : ''
        }`}
      />
      {/* Hover Image */}
      {product?.hover_image && (
        <WsImage
          src={product?.hover_image}
          alt={product?.altText}
          title={product?.name}
          key={`hover-${product?.product_id}`}
          priority={false}
          sizes="100vw"
          lazy={true}
          fill
          quality={100}
          className="absolute top-0 left-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100"
        />
      )}
      {!isMobile && (
        <div className="absolute bottom-6 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-opacity">
          <WsButton
            className="btn !text-font14 btn-primary quickview-btn border-0 m-0 !rounded-radius2 "
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product, 1, true);
            }}
          >
            Add To Cart
          </WsButton>
        </div>
      )}
    </figure>
  );
}

export default ProductImageHover;
