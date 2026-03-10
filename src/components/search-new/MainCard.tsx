import React from 'react';
import Product from '../category/category-products/product';


export default function MainCard({ product, onProductClick }: {
  product: any, onProductClick: any
}) {
  const productData = {
    product_id: parseInt(product.uniqueId),
    url: product?.productUrl?.replace('https://www.woodenstreet.com/product/', ''),
    brand: product.brand[0],
    image: product.imageUrl[0].replace('https://images.woodenstreet.de/image/', ''),
    hover_image: null,
    date_added: product.date_added,
    quantity: product.quantity,
    sale_status: null,
    price: product.price,
    special_price: product.sellingPrice,
    flat_off: product.flat_off,
    est_shipping: product.est_shipping,
    name: product.title,
    rating: product.rating,
    star: product.star,
    smilar_product_id: Array.isArray(product.smilar_product_id)
      ? product.smilar_product_id.join(',')
      : '',
    smilar_product_icon: Array.isArray(product.smilar_product_icon)
      ? product.smilar_product_icon.join(',')
      : '',
  };
  return <div onClick={() => onProductClick()}> <Product product={productData} /></div>
}
