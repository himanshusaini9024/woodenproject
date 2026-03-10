import ProductPriceDetails from '@/components/common/ProductPrice';
import { useRequestedSettings } from '@/hooks/useRequestedSettings';
const RequestModal = dynamic(
  () => import('@/components/common/request-call/requestModal')
);
//import { useRequestedSettings } from '@/hooks/useRequestedSettings';
import { AppDispatch } from '@/store';
import { openStoreVisitModal } from '@/store/modal/whyVisitModalContainer';
import formatCurrency from '@/utils/common';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
const Offers = dynamic(() => import('../offer'), { ssr: false });
const PriceDrop = dynamic(() => import('./price-drop'), { ssr: false });
interface Product {
  name: string;
  price: number;
  special_price: number;
  flat_off: number;
  product_id: number;
  category_id: number;
  image?: string;
  images?: any;
  handleopen: () => void;
}
const PriceDetails: React.FC<{ product: Product }> = ({ product }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { couponCode } = useRequestedSettings();
  const discountPriceFlat: number = product.special_price - product.flat_off;
  //const extraOff = product.special_price - discountPriceFlat;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleModal = (e?: any) => {
    e?.preventDefault();
    setIsModalOpen(!isModalOpen);
  };
  return (
    <>
      <div
        className={`pt-5 md:pt-0 px-[15px] pb-4 md:px-8 lg:px-0 space-y-4 text-gray-800 bg-white shadow md:shadow-none`}
      >
        {/* Deal Price + Tag */}
        {product.flat_off > 0 && (
          <div className="flex items-center gap-2">
            <label className="text-white text-font12 md:text-sm tracking-wider font-pangrammedium bg-todaydealBg px-2 py-1 rounded-radius2 inline-block">
              Deal Price
            </label>
            <div className="flex flex-col items-center">
              <span
                className={`text-font23 md:text-[25px] offerprice font-pangrammedium text-darkColor`}
              >
                {formatCurrency(discountPriceFlat)}
              </span>
            </div>
          </div>
        )}
        {/* Price Block */}
        <div className="flex items-start justify-normal gap-2 font-pangrammedium !md:mt-0">
          <ProductPriceDetails
            price={product.price}
            specialPrice={product.special_price}
            flatOff={product.flat_off}
            size="lg"
          />
          <Offers product={product} />
        </div>
        {/* Coupon Box */}
        <div className="relative !mt-[10px]">
          <div className="absolute -top-2 left-6 md:hidden">
            <svg
              width="20"
              height="9"
              viewBox="0 0 20 9"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 1L17.7942 7.75H2.20577L10 1Z"
                fill="#E1E1E1"
                stroke="#E1E1E1"
              />
            </svg>
          </div>
          <div className="relative md:hidden border border-gray-200 rounded-radius3 shadow px-3 py-3 bg-white">
            {product?.special_price > 29999 ? (
              <p className="text-secondarytext text-font13 md:text-font14 leading-5 font-pangramregular">
                Get Today’s Instant Extra Discount on This Product -
                <span
                  className="font-pangrammedium underline text-primaryBg cursor-pointer"
                  onClick={() =>
                    dispatch(
                      openStoreVisitModal({
                        isProduct: true,
                        notes: `Lead Came from Product Page ${product?.name}`,
                        productImage: product?.images[0]?.imagelarge,
                      })
                    )
                  }
                >
                  Unlock Now!
                </span>
              </p>
            ) : (
              <p className="text-secondarytext text-font13 md:text-font14 leading-5 font-pangramregular">
                Buy at This Best Price, Use Coupon Code{' '}
                <span className="font-pangrammedium">"{couponCode}"</span>
              </p>
            )}
            {/*  */}
          </div>
          {/*  */}
          {product?.special_price > 29999 ? (
            <p className="hidden md:block text-secondarytext text-sm lg:text-font15 leading-5 font-pangramregular tracking-wide">
              Get Today’s Instant Extra Discount on This Product -
              <span
                className="font-pangrammedium underline text-primaryBg cursor-pointer"
                onClick={() =>
                  dispatch(
                    openStoreVisitModal({
                      isProduct: true,
                      notes: `Lead Came from Product Page ${product?.name}`,
                      productImage: product?.images[0]?.imagelarge,
                    })
                  )
                }
              >
                {' '}
                Unlock Now!
              </span>
            </p>
          ) : (
            <p className="hidden md:block text-secondarytext text-font13 md:text-font14 leading-5 font-pangramregular">
              Buy at This Best Price, Use Coupon Code{' '}
              <span className="font-pangrammedium">"{couponCode}"</span>
            </p>
          )}
        </div>
        {/* Price Drop or Extra Offer Section */}
        {product.flat_off <= 0 && <PriceDrop product={product} />}
        {/* {product.flat_off > 0 && (
        <div className='!bg-white py-2 md:py-0'>
          <div className="md:w-3/4 px-3 py-2 rounded-sm w-11/12 mx-auto md:ml-0 font-pangramregular bg-lightgrayColor border border-secondary200">
            <div className="flex justify-between items-center">
              <div className="flex justify-start gap-2 items-center">
                <Image
                  src="/images/product-detail-new/deal-price-tag.png"
                  alt="Deal price tag"
                  width={63}
                  height={55}
                  className="-ml-4 md:ml-auto"
                />
                <p className="font-pangrammedium text-font19 text-secondarytext tracking-wide text-left">
                  Get at {formatCurrency(discountPriceFlat)}
                  {discountPriceFlat > 20000 && Number(process.env.NEXT_PUBLIC_BRAND_DISCOUNT) > 0 && (
                    <span className="block font-pangramregular text-secondary600 text-font12">With Coupons</span>
                  )}
                  <span className="block font-pangramregular text-secondary600 text-font12">Limited Time Offer!</span>
                </p>
              </div>
              <div>
                <p className="bg-successColor px-2 md:px-3 py-1.5 rounded-sm text-white font-pangrammedium tracking-wide text-font13 md:text-sm mb-1">
                  Extra {formatCurrency(extraOff)} Off
                </p>
              </div>
            </div>
          </div>
        </div>
      )} */}
      </div>
      {isModalOpen && <RequestModal onClose={handleModal} />}
    </>
  );
};
export default PriceDetails;
