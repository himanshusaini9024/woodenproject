import { useMediaQuery } from '@react-hook/media-query';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';

import { apiService } from '@/services/ApiService';
import { showLoginModal } from '@/store/features/loginSlice';
import {
  encodeUrlSegments,
  extractProductName,
  extractProductType,
} from '@/utils/common';
import { useDispatch } from 'react-redux';
import { Swiper as SwiperType } from 'swiper/types';
import RatingSummary from '../reviews/RatingSummary';
import styles from './style.module.scss';
const Review = dynamic(() => import('./review'));
// const WsBar = dynamic(() => import('@/components/common/WsBar'));
const WsModal = dynamic(() => import('@/components/common/WsModal'));
const ReviewImageSlider = dynamic(() => import('./ReviewImageSlider'));
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));
const FullPageLoader = dynamic(
  () => import('@/components/common/WsLoader/FullPageLoader')
);
const WriteReview = dynamic(
  () => import('@/components/product-detail/reviews/WriteReview')
);
interface Props {
  product: any;
  slug: null;
}

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const RightReview: React.FC<Props> = ({ product, slug }) => {
  const { asPath } = useRouter();
  const [id, setId] = useState(0);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [reviews, setReviews] = useState<any>([]);
  const [reviewList, setReviewList] = useState([]);
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);
  const dispatch = useDispatch();
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const getImg = () => {
    const imgData = [];
    for (let i = 0; i < reviews?.length; i++) {
      const images = reviews[i]?.product_images;
      if (images && images?.[0]?.trim() !== '')
        imgData.push({ id: reviews[i]?.review_id, image: images[0] });
      if (imgData.length === 4) break;
    }
    return imgData;
  };
  const images = getImg();
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleWriteReviewModal = () => {
    if (localStorage.customerDetails || isModalOpen) {
      console.log('write review');
      setIsWriteModalOpen(!isWriteModalOpen);
      // setModalOpen(!isModalOpen);
    } else dispatch(showLoginModal());
  };
  const handleModal = (j: number, inx: any) => {
    let row = 0;
    for (let i = 0; i < reviews?.length; i++) {
      if (reviews[i].review_id !== inx) {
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
    let row = 0;
    if (inx === 0) handleOpenModal(0, id);
    else {
      for (let i = 0; i < inx; i++) {
        const images = reviews[i]?.product_images?.filter(
          (img: any) => img != ''
        );
        row += images?.length ?? 0;
      }
      handleOpenModal(row, id);
    }
  };
  const handleOpenModal = (inx: number = 0, id?: number) => {
    setIsModalOpen(true);
    setIndex(inx);
    setId(id ?? 0);
    slideTo(inx);
  };

  const handleSwiper = (swiper: SwiperType) => {
    setSwiperInstance(swiper);
  };

  const slideTo = (index: any) => {
    if (swiperInstance) {
      swiperInstance.slideTo(index);
    }
  };

  const fetchReviews = async (page: number = 1, limit: number = 5) => {
    setLoading(true);
    const result = await apiService.get<any>(
      `allProductReview/${slug}?page=${page}&limit=${limit}`
    );
    if (result?.code === 200 && result.data?.reviews) {
      setReviews(result.data.reviews);
      setReviewList(result.data.reviews.slice(0, 9));
      setTotalPages(result.data.pagination.totalPages); // Store total pages from API
      setCurrentPage(page); // Update current page
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setLoading(false);
      return;
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchReviews(currentPage);
  }, [currentPage]);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      fetchReviews(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      fetchReviews(currentPage - 1);
    }
  };

  if (loading) return <FullPageLoader />;

  return (
    <>
      <div className={styles['proName']}>
        <Link href={asPath?.replace('/all-reviews', '')}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="20"
            viewBox="0 0 26.488 22.074"
          >
            <path
              d="M33.385,21.933H11.367L19.8,13.9a1.1,1.1,0,1,0-1.523-1.6L8.647,21.475a2.207,2.207,0,0,0,.019,3.141l9.61,9.153a1.1,1.1,0,1,0,1.523-1.6l-8.466-8.03H33.385a1.1,1.1,0,0,0,0-2.207Z"
              transform="translate(-8 -12)"
              fill="#707070"
            ></path>
          </svg>
        </Link>
        <span>
          {extractProductName(product.name)} {extractProductType(product.name)}{' '}
          - Customer Reviews
        </span>
      </div>
      <div className="max-w-md my-6">
        <RatingSummary product={product} handleModal={handleWriteReviewModal} />
      </div>   
      {images?.length > 0 && (
        <div className={styles['reviewimages']}>
          <span>Reviews with images</span>
          <ul className={styles['reviewImg']}>
            {images?.slice(0, 4).map((a: any, index: number) => (
              <li
                className={styles['custimage']}
                key={index}
                style={{ position: 'relative' }}
                onClick={() => handleImgModal(index, a.id)}
              >
                <Image
                  src={`${imageBaseUrl?.replaceAll('/cache', '')}${encodeUrlSegments(a.image)}`}
                  alt="review"
                  quality={75}
                  // loading="lazy"
                  fill
                  style={{ objectFit: 'cover' }}
                />

                {product.total_review > 4 && index === 3 && (
                  <label>+{reviews.length}</label>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
      <>
        <ul className={styles['custmReview']}>
          {reviewList?.map((review: any, index: number) => (
            <Review
              review={review}
              key={index}
              handleModal={(i) => handleModal(i, review.review_id)}
            />
          ))}
        </ul>
        {totalPages > 1 && (
          <div className={styles.preNextBtn}>
            <button onClick={handlePrevPage} disabled={currentPage === 1}>
              Previous
            </button>
            <span>{`Page ${currentPage} of ${totalPages}`}</span>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        )}
        <WsModal
          isOpen={isWriteModalOpen}
          onClose={handleWriteReviewModal}
          mainClass="write-review-modal"
          size="small"
        >
          <WriteReview product={product} />
        </WsModal>
      </>

      {!isMobile ? (
        <WsModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          size="large"
        >
          <ReviewImageSlider
            onSwiper={handleSwiper}
            reviews={reviews}
            index={index}
            id={id}
            isMobile={isMobile}
          />
        </WsModal>
      ) : (
        <WsSidebar isOpen={isModalOpen} onClose={handleCloseModal} title="">
          <ReviewImageSlider
            onSwiper={handleSwiper}
            reviews={reviews}
            index={index}
            id={id}
            isMobile={isMobile}
          />
        </WsSidebar>
      )}
    </>
  );
};

export default RightReview;
