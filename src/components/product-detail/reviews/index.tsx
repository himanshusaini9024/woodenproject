import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { showLoginModal } from '@/store/features/loginSlice';
import RatingSummary from './RatingSummary';
import styles from './style.module.scss';
import ReviewsSection from '@/components/product-detail/reviews/reviews';
import WriteReview from '@/components/product-detail/reviews/WriteReview';
import WsModal from '@/components/common/WsModal';
import WsButton from '@/components/common/WsButton';
import { viewGalleryModal } from '@/store/features/gallerySlice';
interface Props {
  product: any;
  mainClass?: string;
}


const Reviews: React.FC<Props> = ({ product, mainClass }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useDispatch();
  const isModalOpenFull = useSelector(viewGalleryModal);

  const handleModal = () => {
    if (localStorage.customerDetails) {
      setIsModalOpen(prev => !prev);
    } else {
      dispatch(showLoginModal());
    }
  };

  return (
    <>
      {product.review.length > 0 ? (
        <div className={`bg-white mx-auto my-3 pt-5 md:py-7 md:shadow-none shadow-md relative ${mainClass ? styles[mainClass] : ''}`} id="reviewViewerDiv">
          <div className="container-fluid px-0 md:px-2.5 md:pb-4">
            <p className="px-3 md:px-0 md:mb-4 text-base md:text-lg text-secondarytext font-pangrammedium">
              Customer Reviews{' '}
            </p>
            <p className="my-4" />
            <div className="block md:flex md:justify-between md:gap-6">
              <div className="md:w-[30%] pl-0 pr-12 mx-4 mt-7">
                <RatingSummary product={product} renderWriteReview={isModalOpenFull ? 0 : 1} handleModal={handleModal} />
              </div>
              <ReviewsSection product={product} />
            </div>
          </div>
        </div>
      ) : (
        <div className="p-10 text-center bg-lightgrayColor my-8 mx-auto">
          <div className="text-2xl font-pangrammedium">Customer Reviews</div>
          <p className="mt-1 mb-2 text-base text-gray-700">
            Share your thoughts with other customers
          </p>
          <div className="w-52 mx-auto">
            <WsButton className="w-full" onClick={handleModal}>
              Write A Review
            </WsButton>
          </div>
        </div>
      )}
      <WsModal
        isOpen={isModalOpen}
        onClose={handleModal}
        mainClass="write-review-modal"
        size="small"
      >
        <WriteReview product={product} />
      </WsModal>
    </>
  );
};

export default Reviews;
