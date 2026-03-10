// WSInfoSection.tsx

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { AppDispatch } from '@/store';
import { addItem, addtoCart } from '@/store/features/cartSlice';
import formatCurrency, { addCoordinatesToImagePath } from '@/utils/common';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import SimilarProductsModal from '../similarProductModal';
import styles from './style.module.scss';
// Import CSS module
interface ExtraDiscountProps {
  product?: any;
  quantity?: any;
}
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const ExtraDiscount: React.FC<ExtraDiscountProps> = ({ product, quantity }) => {
  const comboProduct = product?.similarProductDetails[0];
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const [open, setOpen] = useState(false);
  const SimilarProductsArray = product?.combop || [];
  product.smilar_product_id = product?.combop;


  const addToCartItem = async (item: any) => {
    dispatch(addItem(item));
    const post = {
      quantity: item.quantity?.toString(),
      productId: item.product_id?.toString(),
      comboId: item.comboId ? item.comboId.toString() : '0',
    };
    dispatch(addtoCart(post));
    router.push('/cart');
  };

  const handleAddToCart = (e: any) => {
    e.preventDefault();
    [comboProduct, product].map((item, index) => {
      addToCartItem({
        product_id: item.product_id,
        name: item.name,
        special_price: item.special_price,
        price: item.price,
        quantity: index == 1 ? quantity : 1,
        flat_off: item.flat_off,
        image: item.image,
        url: item.url,
        comboId: item.comboId,
      });
    });
  };

  return (
    <>
      <div className={styles['mattress-offerBox']} id="mattressAppend">
        {/* <p className={styles['offertext']}>
          <span className={styles['offerimg']}>
            <WsStaticImage
              src={'/images/category-new/extra-dis-img.svg'}
              alt="hoverimg"
              width={24}
              height={24}
            />
          </span>
          <span>Extra Discount :</span> Buy with this Bed &amp; Get
          <b> 2% Extra</b> OFF
        </p> */}
        <div className={styles['aboutmattress']}>
          <Link
            href={`/product/${comboProduct?.url}`}
            className={styles['leftside']}
          >
            <Image
              width={140}
              height={140}
              quality={75}
              // loading="lazy"
              src={`${imageBaseUrl}${addCoordinatesToImagePath(comboProduct?.image, 408, 408)}`}
              alt={comboProduct?.name}
            />
          </Link>
          <div className={styles['right']}>
            <Link
              href={`/product/${comboProduct?.url}`}
              className={styles['name']}
            >
              {comboProduct?.name}
            </Link>
            <p className={styles['offerprice']}>
              {formatCurrency(comboProduct?.special_price)}
              <del className={styles['offprice']}>
                {formatCurrency(comboProduct?.price)}
              </del>
              <span className={styles['off']}>
                {' '}
                {(
                  ((comboProduct?.price - comboProduct?.special_price) /
                    comboProduct?.price) *
                  100
                ).toFixed(0)}{' '}
                %off
              </span>
            </p>
            <section className="flex items-center justify-start gap-2 mt-2">
              <a
                className=" text-primaryBg font-pangramregular border border-primaryBg rounded-sm p-1 line-clamp-1 text-sm lg:text-base md:hidden"
                onClick={handleAddToCart}
              >
                Add to Cart
              </a>

              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger className="text-primaryBg font-pangramregular border border-primaryBg rounded-sm p-1 line-clamp-1 text-sm lg:text-base block md:hidden">
                  View Options
                </SheetTrigger>
                <SheetContent side="bottom" className="py-2 px-0">
                  <SheetHeader className="pb-2 px-4 mb-4 shadow-md">
                    <SheetTitle className="flex items-start gap-2 bg-white rounded text-left text-lg font-pangrammedium font-medium text-secondarytext">
                      Available Options
                    </SheetTitle>
                  </SheetHeader>
                  <SheetDescription>
                    <SimilarProductsModal productIds={SimilarProductsArray} />
                  </SheetDescription>
                </SheetContent>
              </Sheet>
            </section>
          </div>
        </div>
      </div>


    </>
  );
};

export default ExtraDiscount;
