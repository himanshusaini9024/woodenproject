import { useAddToCart } from '@/hooks/useAddToCart';
import { getProductOff } from '@/hooks/useEnhancedProduct';
// import { apiService } from '@/services/ApiService';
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
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
} from '../ui/sheet';

// Simulated fetch API
// const fetchProductDetails = async (productId: string) => {
//     // Replace with your actual API call:
//     const productRes: any = await apiService.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/product-detail/${productId?.replace('product/', '')}`, '', '', true);
//     if (productRes.code !== 200) {
//         return null;
//     }

//     const productData = productRes.data;
//     const imageBaseUrl = `data/ws-nextjs/homenew-${process.env.NEXT_PUBLIC_APP_MODE}`;
//     return {
//         product_id: productData?.product_id,
//         name: productData?.name,
//         url: productData?.url,
//         image: productData?.image,
//         alt: productData?.alt,
//         quantity: productData?.quantity,
//         price: productData?.price,
//         special_price: productData?.special_price,
//         flat_off: productData?.flat_off,
//         star: productData?.star,
//         rating: productData?.rating,
//         video: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${imageBaseUrl}/product-carousel/${productData.product_id}.mp4`,
//         thumbnail: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${imageBaseUrl}/product-carousel/${productData.product_id}.png`,
//         dimensions: productData?.dimensions?.slice(0, 5) || {}
//     };
// };

export default function ProductVideoCarousel({ items }: any) {
    const { addToCart } = useAddToCart();
    const [open, setOpen] = useState(false);
    // const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
    const [productData, setProductData] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const isMobile = useMediaQuery('(max-width: 768px)');
    const handleOpenProduct = (productId: string) => {
        // setSelectedProductId(productId);
        const matchedProduct = items?.products?.find(
            (product: any) => product.url == productId
        );
        setProductData(matchedProduct || null);
        setOpen(true);
        setLoading(false);
    };

    // useEffect(() => {
    //     if (selectedProductId) {
    //         setLoading(true);
    //         fetchProductDetails(selectedProductId).then((data) => {
    //             setProductData(data);
    //             setLoading(false);
    //         });
    //     }
    // }, [selectedProductId]);

    return (
        <>
            <div className="container-fluid mx-auto bg-lightgrayColor rounded-lg ">
                <div className="py-5 md:p-7">
                    <h3 className="mb-4 md:mb-6 text-lg md:text-2xl tracking-wide font-redhatMedium text-secondarytext">{items?.title}</h3>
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
                                    <div className="h-80 md:h-full rounded object-fill overflow-hidden">
                                        <LazyVideo
                                            src={item.video}
                                            poster={item.thumbnail}
                                            className="w-full md:h-[400px] md:min-h-[400px] cursor-pointer overflow-hidden -mt-20 md:mt-auto"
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

                                    <p className="pt-2 px-1 my-1 mb-2 min-h-12 md:min-h-12 text-sm md:text-sm font-medium font-redhatRegular tracking-wide text-secondarytext line-clamp-2">
                                        {item.name}
                                    </p>

                                    <ul className="flex justify-start items-center gap-2 mb-3">
                                        {item?.star > 0 && (
                                            <Ratings star={item?.star} rating={item?.rating} />
                                        )}
                                    </ul>
                                    <ProductCartPrice
                                        special_price={item.special_price}
                                        price={item.price}
                                        offper={getProductOff({
                                            price: Number(item.price),
                                            special_price: Number(item.special_price),
                                        })}
                                    />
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
                                            {/* <ul className="text-sm text-gray-700 space-y-1 font-pangramregular">
                                                {productData.dimensions?.map((item: any, index: number) => (
                                                    <li key={index}>
                                                        <strong className="font-pangrammedium text-secondarytext inline-block mb-1 w-48 capitalize">
                                                            {item.dimensionlabel}:
                                                        </strong>{' '}
                                                        <span
                                                            dangerouslySetInnerHTML={{ __html: item.dimensiondata }}
                                                        />
                                                    </li>
                                                ))}
                                            </ul> */}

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
