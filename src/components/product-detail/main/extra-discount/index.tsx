// WSInfoSection.tsx

import WsImage from '@/components/common/WsImage';
import WsModal from '@/components/common/WsModal';
// import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import { addItem, addtoCart } from '@/store/features/cartSlice';
import formatCurrency from '@/utils/common';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import SimilarProductsModal from '../similar-products-modal';

interface ExtraDiscountProps {
  product?: any;
  quantity?: any;
}

const ExtraDiscount: React.FC<ExtraDiscountProps> = ({ product, quantity }) => {
  const comboProduct = product.similarProductDetails[0];
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const [isSimilarModalOpen, setIsSimilarModalOpen] = useState(false);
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

  const handleAddToCart = (e?: any) => {
    e?.preventDefault();
    [comboProduct, product].map((item, index) => {
      addToCartItem({
        product_id: item.product_id,
        name: item.name,
        special_price: item.special_price,
        price: item.price,
        quantity: index === 1 ? quantity : 1,
        flat_off: item.flat_off,
        image: item.image,
        url: item.url,
        comboId: item.comboId,
      });
    });
  };

  const handleCloseSimilarModal = () => setIsSimilarModalOpen(false);

  return (
    <>
      <div className="py-2.5 pb-6" id="mattressAppend">
        {/* <p className="mb-2.5 text-base leading-5 font-pangramregular">
          <span className="align-middle mr-1 inline-block">
            <WsStaticImage
              src={'/images/category-new/extra-dis-img.svg'}
              alt="hoverimg"
              width={24}
              height={24}
            />
          </span>
          <span className="text-base font-pangrammedium tracking-wide text-primaryBg">Extra Discount :</span>{' '}
          Buy with this Bed &amp; Get <b className="text-[#4caf4f] font-[pangrammedium] font-medium">2% Extra</b> OFF
        </p> */}

        <div className="flex items-start text-left">
          <Link href={`/product/${comboProduct.url}`} className="inline-block mr-4">
            <WsImage
              src={comboProduct.image}
              key={comboProduct.image}
              customerLoader={false}
              width={140}
              height={140}
              quality={75}
              alt={comboProduct.name}
              className="max-w-[140px] rounded-[3px] h-auto"
            />
          </Link>

          <div className="flex-1">
            <Link href={`/product/${comboProduct.url}`} className="text-sm leading-5 tracking-wide text-secondarytext font-pangramregular mb-1.5 line-clamp-2">
              {comboProduct.name}
            </Link>

            <p className="text-lg text-[#333] font-pangrammedium">
              {formatCurrency(comboProduct.special_price)}
              <del className="mx-2 text-sm text-[#646464] font-[pangramregular]">
                {formatCurrency(comboProduct.price)}
              </del>
              <span className="text-[#4caf4f] text-sm">
                {(
                  ((comboProduct.price - comboProduct.special_price) / comboProduct.price) *
                  100
                ).toFixed(0)}
                % off
              </span>
            </p>

            <Link
              href="/cart"
              onClick={handleAddToCart}
              className="text-primaryBg tracking-wide px-4 py-2 border border-primaryBg rounded-[3px] inline-block font-pangrammedium mt-2.5 text-sm font-normal mr-3"
            >
              Add to Cart
            </Link>

            <button
              onClick={() => setIsSimilarModalOpen(true)}
              className="text-primaryBg tracking-wide px-4 py-2 border border-primaryBg rounded-[3px] inline-block font-pangrammedium mt-2.5 text-sm font-normal mr-3"
            >
              View Options
            </button>
          </div>
        </div>
      </div>

      <WsModal
        isOpen={isSimilarModalOpen}
        header="Available Color & Finish"
        onClose={handleCloseSimilarModal}
        size={SimilarProductsArray?.length > 2 ? 'x-large' : 'large'}
        headerClass={['similar-modal-header']}
        customMainClass="catgo-similar-modal"
      >
        <div className="min-h-[465px]">
          <SimilarProductsModal product={product} onClose={handleCloseSimilarModal} />
        </div>
      </WsModal>
    </>
  );
};

export default ExtraDiscount;
