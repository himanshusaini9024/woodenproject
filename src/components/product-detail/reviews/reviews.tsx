import WsImage from '@/components/common/WsImage';
import WsStaticImage from '@/components/common/WsStaticImage';
import { encodeUrlSegments } from '@/utils/common';
import { useMediaQuery } from '@react-hook/media-query';
import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import { Swiper as SwiperType } from 'swiper/types';
import CustomLink from '@/components/CustomLink';
import LazyLoadWrapper from '@/components/lazyLoad/LazyLoadWrapper';
const Review = dynamic(() => import('./review'));
const WsModal = dynamic(() => import('@/components/common/WsModal'));
const ReviewImageSlider = dynamic(() => import('./ReviewImageSlider'));
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));
interface Props {
  product: any;
}

const ReviewsSection: React.FC<Props> = ({ product }) => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [reviews, setReviews] = useState<any>([]);
  const [reviewList, setReviewList] = useState(
    product?.review.slice(0, 5) || []
  );
  const [images, setImages] = useState([]);

  useEffect(() => {
    setReviews(product?.review);
    setReviewList(product?.review.slice(0, 5));
  }, [product.product_id]);

  useEffect(() => {
    const newImages = reviews.reduce((acc: any, review: any) => {
      const reviewImages = review?.product_images;
      if (reviewImages?.length > 0 && reviewImages[0] !== '') {
        acc.push({ id: review.review_id, image: reviewImages[0] });
      }
      return acc;
    }, []);
    setImages(newImages);
  }, [reviews]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [id, setId] = useState(0);

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  const handleModal = (j: number, inx: any) => {
    let row = 0;
    for (let i = 0; i < reviews?.length; i++) {
      if (reviews[i]?.review_id !== inx) {
        const images = reviews[i]?.product_images?.filter(
          (img: any) => img != ''
        );
        row += images?.length ?? 0;
      } else {
        row += j;
        break;
      }
    }
    handleOpenModal(row, inx);
  };
  const handleImgModal = (inx: number = 0, id: number) => {
    let row = inx;
    if (inx === 0) handleOpenModal(0, id);
    else {
      let cnt = 0;
      for (let i = 0; i < product?.reviews; i++) {
        if (i === 0) row = 0;
        const images = product.reviews[i]?.product_images?.filter(
          (img: any) => img != ''
        );
        if (images) {
          row += images?.length ?? 1;
          if (cnt == i) break;
          cnt++;
        }
      }
      handleOpenModal(row, id);
    }
  };
  const handleOpenModal = (inx: number = 0, id: number) => {
    setIsModalOpen(true);
    setIndex(inx);
    setId(id);
    slideTo(inx);
  };

  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  const handleSwiper = (swiper: SwiperType) => {
    setSwiperInstance(swiper);
  };

  const slideTo = (index: any) => {
    if (swiperInstance) {
      swiperInstance.slideTo(index);
    }
  };

  return (
    <div className="w-full md:w-[70%]">
      {images?.length > 0 && (
        <div className="mt-4 md:mx-4">
          <p className="text-base md:text-lg font-medium font-pangrammedium text-secondarytext px-4 py-2 md:px-0">
            Reviewed by customers
          </p>
          <ul className="flex gap-2 overflow-x-auto scrollbar-hide px-4 md:px-0">
            {images?.map((image: any, index: number) => (
              <li
                key={image.id}
                onClick={() => handleImgModal(index, image.id)}
                className="relative w-[147px] h-[128px] md:w-40 md:h-40 flex-shrink-0 rounded overflow-hidden cursor-pointer"
              >
                <LazyLoadWrapper>
                  <div className="relative w-[147px] h-[128px] md:w-40 md:h-40">
                    <WsImage
                      src={encodeUrlSegments(image.image)}
                      alt="review"
                      key={image.id}
                      quality={75}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                </LazyLoadWrapper>
                {product.total_review > 4 && index === 4 && (
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <span className="text-white text-font15 font-medium font-pangrammedium">
                      +{product.total_review} <br /> Review
                    </span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <ul>
        {reviewList?.map((review: any, index: number) => (
          <Review
            review={review}
            key={review?.review_id || index}
            handleModal={(i) => handleModal(i, review.review_id)}
          />
        ))}
      </ul>

      <CustomLink
        href={`${product?.url}/all-reviews`}
        aria-label="All Reviews"
        className="flex justify-center md:justify-start items-center gap-2 font-pangrammedium pb-4 md:ml-4 text-primaryBg text-font15 md:text-lg"
      >
        VIEW ALL REVIEW
        <WsStaticImage
          src={`/images/svg/arrow-right.svg`}
          alt="star icon"
          quality={75}
          width={20}
          height={20}
        />
      </CustomLink>

      {!isMobile ? (
        <WsModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          size="large"
          mainClass="review-image-modal"
        >
          <ReviewImageSlider
            id={id}
            index={index}
            slug={product.url}
            reviews={reviews}
            onSwiper={handleSwiper}
            isMobile={isMobile}
          />
        </WsModal>
      ) : (
        <WsSidebar isOpen={isModalOpen} onClose={handleCloseModal} title="">
          <ReviewImageSlider
            id={id}
            index={index}
            slug={product.url}
            reviews={reviews}
            onSwiper={handleSwiper}
            isMobile={isMobile}
          />
        </WsSidebar>
      )}
    </div>
  );
};

export default ReviewsSection;
