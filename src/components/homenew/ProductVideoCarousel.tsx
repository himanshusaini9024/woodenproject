import { useAddToCart } from '@/hooks/useAddToCart';
import { getProductOff } from '@/hooks/useEnhancedProduct';
import { useMediaQuery } from '@react-hook/media-query';
import { ArrowLeft } from 'lucide-react';
import React, { useState } from 'react';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Loading } from '../category/category-products/ProductUIHelpers';
import ProductCartPrice from '../common/ProductCartPrice';
import Ratings from '../common/Ratings';
import WsImage from '../common/WsImage';
import CustomLink from '../CustomLink';
import LazyVideo from '../LazyVideo';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from '../ui/dialog';
import { Sheet, SheetClose, SheetContent, SheetDescription } from '../ui/sheet';
import { SectionHeader } from '../ui/typography';
import clsx from 'clsx';

export default function ProductVideoCarousel({ items, isCollection }: any) {
  const { addToCart } = useAddToCart();
  const [open, setOpen] = useState(false);
  const [productData, setProductData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const isMobile = useMediaQuery('(max-width: 768px)');
  const handleOpenProduct = (productId: string) => {
    const matchedProduct = items?.products?.find(
      (product: any) => product.url == productId
    );
    setProductData(matchedProduct || null);
    setOpen(true);
    setLoading(false);
  };

  return (
    <>
      <div
        className={clsx(
          'container-fluid mx-auto rounded-lg',
          items?.bgColor ? `bg-${items?.bgColor}` : 'bg-lightgrayColor'
        )}
      >
        <div className="py-5 md:p-7">
          <SectionHeader
            className={clsx(
              items?.algin ? `text-${items?.algin}` : 'mb-4 md:mb-6'
            )}
          >
            {items?.title}
          </SectionHeader>
          {items?.subtitle && (
            <p className="text-center md:px-0 font-redhatRegular text-secondary500 text-sm tracking-wider md:tracking-wide pb-5 md:pb-8">
              {items?.subtitle}
            </p>
          )}
          <Swiper
            slidesPerView={1.4}
            spaceBetween={10}
            navigation={!isMobile}
            modules={[Navigation]}
            breakpoints={{
              998: {
                slidesPerView: 3,
                spaceBetween: 10,
                allowTouchMove: false,
              },
              1366: {
                slidesPerView: 4.5,
                spaceBetween: 10,
                allowTouchMove: false,
              },
            }}
          >
            {items?.products?.map((item: any) => (
              <SwiperSlide key={item?.product_id}>
                <div
                  onClick={() => handleOpenProduct(item.url)}
                  className="bg-white rounded-sm shadow-md p-1 mb-3 relative block w-full text-left"
                >
                  <div
                    className={`${isCollection ? 'h-full' : 'h-80'} md:h-full rounded object-fill overflow-hidden`}
                  >
                    <LazyVideo
                      src={item.video}
                      poster={item.thumbnail}
                      className={`w-full md:h-${isCollection ? 450 : 400} md:min-h-[400px] cursor-pointer overflow-hidden -mt-20 md:mt-auto`}
                      onClick={(e) => {
                        const video = e.currentTarget;
                        if (video.paused) {
                          video.play();
                        } else {
                          video.pause();
                        }
                      }}
                    />
                  </div>
                  {!isCollection && (
                    <>
                      <p className="pt-2 px-1 my-1 mb-2 min-h-12 md:min-h-12 text-sm md:text-sm font-medium font-redhatRegular tracking-wide text-secondarytext line-clamp-2">
                        {item.name}
                      </p>

                      {item?.star > 0 && (
                        <Ratings
                          star={item?.star}
                          rating={item?.rating}
                          className="mb-3"
                        />
                      )}

                      <ProductCartPrice
                        special_price={item.special_price}
                        price={item.price}
                        offper={getProductOff({
                          price: Number(item.price),
                          special_price: Number(item.special_price),
                        })}
                      />
                    </>
                  )}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {isMobile ? (
        <Sheet open={open} onOpenChange={(open) => setOpen(open)}>
          <SheetContent
            side="right"
            close={false}
            className="w-full p-0 overflow-y-auto border-none"
          >
            <SheetDescription className="p-0">
              {loading ? (
                <div className="md:p-10 text-center text-lg font-medium">
                  <Loading />
                </div>
              ) : productData ? (
                <div className="relative">
                  <LazyVideo
                    src={productData.video}
                    poster={productData.thumbnail}
                    className="h-full w-full"
                    onClick={(e) => {
                      const video = e.currentTarget;
                      if (video.paused) {
                        video.play();
                      } else {
                        video.pause();
                      }
                    }}
                  />
                  <SheetClose className="z-30">
                    <ArrowLeft className="absolute left-4 top-4 h-6 w-6 text-white" />
                  </SheetClose>
                  <div className="absolute -bottom-5 left-0 bg-white shadow-lg mx-5 p-2 rounded-lg flex justify-between gap-2 items-start">
                    <WsImage
                      src={productData?.image}
                      alt={productData?.alt}
                      title={productData?.name}
                      key={`main-${productData?.product_id}`}
                      width={100}
                      height={100}
                      quality={100}
                      className={`rounded-sm w-18 h-18`}
                    />
                    <div>
                      <h2 className="text-sm tracking-wide font-pangramregular text-secondarytext line-clamp-1 text-ellipsis">
                        {productData.name}
                      </h2>
                      <ProductCartPrice
                        special_price={productData.special_price}
                        price={productData.price}
                        offper={getProductOff({
                          price: Number(productData.price),
                          special_price: Number(productData.special_price),
                        })}
                      />
                      <div className="flex items-center gap-2 pt-0 !mt-0">
                        <button
                          className="bg-primaryBg text-white p-2 text-xs rounded-md font-redhatMedium w-1/2"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            addToCart(productData, 1, true);
                            setOpen(false);
                          }}
                        >
                          Add To Cart
                        </button>
                        <CustomLink
                          webengageEvent="Reel Product Clicked"
                          webengageProps={{
                            'Banner Name': productData.name,
                            'Banner Category': 'Home Banner Reel',
                            section: 'Reel',
                            Source: 'Home',
                          }}
                          href={`${process.env.NEXT_PUBLIC_BASE_URL}/${productData?.url}`}
                          className="text-sm text-secondarytext text-center font-redhatMedium tracking-wide p-1 rounded-md w-1/2"
                        >
                          View Details
                        </CustomLink>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-6 text-center">No product data found.</div>
              )}
            </SheetDescription>
          </SheetContent>
        </Sheet>
      ) : (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-3xl p-4">
            <DialogHeader>
              <DialogDescription>
                {loading ? (
                  <div className="p-10 text-center text-lg font-medium">
                    <Loading />
                  </div>
                ) : productData ? (
                  <div className="flex flex-col items-start md:flex-row bg-white  overflow-hidden">
                    <LazyVideo
                      src={productData.video}
                      poster={productData.thumbnail}
                      className="w-full h-full md:h-[500px] rounded-lg cursor-pointer"
                      onClick={(e) => {
                        const video = e.currentTarget;
                        if (video.paused) {
                          video.play();
                        } else {
                          video.pause();
                        }
                      }}
                    />
                    <div className="w-full md:w-[88%] pl-5 space-y-3 md:pb-5">
                      <figure className="overflow-hidden rounded-lg">
                        <WsImage
                          src={productData?.image}
                          alt={productData?.alt}
                          title={productData?.name}
                          key={`main-${productData?.product_id}`}
                          width={500}
                          height={550}
                          quality={100}
                          className={`w-full rounded-lg`}
                        />
                      </figure>
                      <h2 className="text-font14 md:text-base font-redhatMedium tracking-wide text-secondarytext">
                        {productData.name}
                      </h2>
                      <ProductCartPrice
                        special_price={productData.special_price}
                        price={productData.price}
                        offper={getProductOff({
                          price: Number(productData.price),
                          special_price: Number(productData.special_price),
                        })}
                      />

                      <div className="flex items-center gap-4 pt-4 !mt-0">
                        <button
                          className="bg-primaryBg text-white px-4 py-2 text-base rounded-md font-redhatMedium w-1/2"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            addToCart(productData, 1, true);
                          }}
                        >
                          Add To Cart
                        </button>
                        <CustomLink
                          href={`${process.env.NEXT_PUBLIC_BASE_URL}/${productData?.url}`}
                          className="text-base text-center font-redhatMedium text-secondarytext tracking-wide px-4 py-2 rounded-md w-1/2"
                        >
                          View Details
                        </CustomLink>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 text-center">No product data found.</div>
                )}
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
