import { memo, useMemo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import { decodeHTMLEntities } from '@/utils/common';
import Product from '../category-products/product';
import WsImage from '@/components/common/WsImage';
import { useMediaQuery } from '@react-hook/media-query';
import { getFormattedWarranty } from '@/components/product-detail/main/ServiceHighlights';

interface HotSellerProps {
  data?: any;
  categoryId?: string;
}

const HotSeller: React.FC<HotSellerProps> = ({ data }) => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const sellerData = data.productDetails || [];

  // Synchronize `wished` state with `wishlist`

  // Calculate the highest discount
  const { highestDiscount, averageWarranty } = useMemo(() => {
    let maxWarranty = 0;
    let maxDiscount = 0;

    sellerData.forEach((product: any) => {
      // Calculate discount
      const discountPercentage =
        ((product.price - product.special_price) / product.price) * 100;
      maxDiscount = Math.max(maxDiscount, discountPercentage);

      // Sum warranty values if present
      if (product.warranty) {
        maxWarranty = Math.max(maxWarranty, product.warranty);
      }
    });

    const formattedWarranty = getFormattedWarranty(maxWarranty);

    return {
      highestDiscount: maxDiscount,
      averageWarranty: formattedWarranty,
    };
  }, [sellerData]);


  return (
    <div className={`!w-full bg-primary100 md:!px-6 md:py-8 py-5 mt-0 !pl-3 pr-0 md:rounded-radius6 mb-4 `}>
      <div className="wdRow items-center">
        <div className="wdCol-lg-4 wdCol-md-3 wdCol-sm-12 wdCol-12">
          <div className={`text-font20 md:text-font40 text-secondarytext tracking-wide font-pangrammedium md:font-abhaylibrebold mb-3`}>
            {data.topProductsTitle
              ? decodeHTMLEntities(data.topProductsTitle)
              : 'Hot Sellers'}
            <span className='block text-font14 md:text-font28 text-secondary600 md:text-secondarytext font-pangramregular md:font-abhaylibremedium'>
              {data.topProductsDescription
                ? decodeHTMLEntities(data.topProductsDescription)
                : 'Fast-Moving Faves'}
            </span>
          </div>
          {!isMobile && (
            <>
              <span className='border-b-2 border-primary200 w-28 mt-1 mb-6 block'></span>
              <ul className="grid grid-cols-2 gap-4">
                <li className="flex gap-2 items-center">
                  <WsImage
                    src="./images/svg/ws-services/truck.svg"
                    width={45}
                    height={45}
                    alt=""
                  />
                  <p className="font-pangrammedium text-font13 text-secondary700 tracking-wide">
                    Free<br></br> Delivery
                  </p>
                </li>
                <li className="flex gap-2 items-center">
                  <WsImage
                    src="./images/svg/ws-services/tool.svg"
                    width={45}
                    height={45}
                    alt=""
                  />
                  <p className="font-pangrammedium text-font13 text-secondary700 tracking-wide">
                    Free<br></br> Installation*
                  </p>
                </li>
                {averageWarranty != null ? <li className="flex gap-2 items-center">
                  <WsImage
                    src="./images/svg/ws-services/warranty.svg"
                    width={45}
                    height={45}
                    alt=""
                  />
                  <p className="font-pangrammedium text-font13 text-secondary700 tracking-wide">
                    {averageWarranty}
                  </p>
                </li> : null}
                <li className="flex gap-2 items-center">
                  <WsImage
                    src="./images/svg/ws-services/store.svg"
                    width={45}
                    height={45}
                    alt="Best Furniture Store in India"
                  />
                  <p className="font-pangrammedium text-font13 text-secondary700 tracking-wide">
                    100+ <br></br>Stores
                  </p>
                </li>
              </ul>
              <p className={`text-font16 font-pangrammedium bg-primaryBg text-white inline-block px-7 py-3 mt-7 rounded-radius4 tracking-wide`}>
                UPTO {highestDiscount.toFixed(0)}% OFF
              </p>
            </>

          )}

          {/* <div className={styles['subtitle']}>FREE SHIPPING AVAILABLE</div> */}

        </div>
        <div className="wdCol-lg-8 wdCol-md-9 wdCol-sm-12 wdCol-12 hotseller-slides bg-white md:bg-transparent">
          <Swiper
            slidesPerView={1.8}
            spaceBetween={5}
            navigation={true}
            keyboard={true}
            breakpoints={{
              1024: {
                slidesPerView: 2.2,
                spaceBetween: 10
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 10,
              },
            }}
            modules={[Navigation]}
            className="mySwiper"
          >
            {sellerData.map((seller: any, index: number) => (
              <SwiperSlide key={index}>
                {/* <Product product={seller} /> */}
                <Product index={index} product={seller} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default memo(HotSeller);
