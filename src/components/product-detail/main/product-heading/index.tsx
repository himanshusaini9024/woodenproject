import ProductSold from '@//components/product-detail/main/product-sold';
import WsModal from '@/components/common/WsModal';
import { useWishlist } from "@/hooks/useWishlist";
import { showLoginModal } from '@/store/features/loginSlice';
import dynamic from 'next/dynamic';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { ReviewRatingBadge } from '@/components/Badge';

const WriteReview = dynamic(() => import('@/components/product-detail/reviews/WriteReview'));

interface ProductSummaryProps {
  name: string;
  star: number;
  rating: number;
  productId: string;
  count?: number;
}

const ProductHeadings: React.FC<ProductSummaryProps> = ({
  name,
  star,
  rating,
  // renderStars,
  productId,
  count,
}) => {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { wished, toggleWishlist } = useWishlist(productId);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist();
  };


  const handleModal = () => {
    if (localStorage.customerDetails || isModalOpen) {
      setIsModalOpen(!isModalOpen);
    } else dispatch(showLoginModal());
  };



  return (
    <div className="bg-white py-2.5 px-[15px] lg:p-0">
      {/* <h1 className="text-base md:text-lg lg:text-font21 tracking-wide font-pangrammedium text-secondarytext">
        {extractProductName(name)}
        <span className="text-xs md:text-sm font-robotoregular tracking-wide text-secondary700 mt-[2px] block">
          {extractProductType(name)}
        </span>
      </h1> */}
      <h1 className="text-base leading-[23px] md:text-lg lg:text-font21 md:!leading-[25px] tracking-wide font-pangrammedium text-secondarytext">
        {name}
      </h1>
      <div className="flex justify-between items-center gap-4 md:gap-2 lg:gap-4 pt-3 h-9">
        {star > 0 ? (
          <ReviewRatingBadge star={star} rating={rating} />
        ) : (
          <span
            className="text-secondarytext  text-sm leading-5 tracking-wide font-pangramregular cursor-pointer"
            onClick={handleModal}
          >
            Write a review
          </span>
        )}
        <div onClick={handleClick} className="flex items-center gap-1 lg:hidden ml-auto">
          <svg width="18" height="18" viewBox="0 0 18 18" fill={wished ? '#E27A34' : 'none'} xmlns="http://www.w3.org/2000/svg">
            <path d="M9.39775 14.898L15.0953 9.2004C16.4953 7.80045 16.7018 5.49732 15.377 4.02608C15.0451 3.6565 14.6415 3.3584 14.1906 3.14997C13.7398 2.94155 13.2512 2.82717 12.7546 2.81382C12.2581 2.80047 11.7641 2.88842 11.3026 3.07231C10.8412 3.2562 10.4221 3.53218 10.0709 3.8834L9 4.95428L8.0754 4.02968C6.67545 2.62973 4.37232 2.42318 2.90108 3.74801C2.5315 4.07986 2.2334 4.48353 2.02497 4.93439C1.81655 5.38525 1.70217 5.87386 1.68882 6.37038C1.67547 6.86691 1.76342 7.36095 1.94731 7.82236C2.1312 8.28377 2.40718 8.70288 2.7584 9.05411L8.60226 14.898C8.70775 15.0035 8.85082 15.0627 9 15.0627C9.14919 15.0627 9.29226 15.0035 9.39775 14.898V14.898Z" stroke={wished ? '#E27A34' : '#515151'} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-secondarytext font-pangramregular text-[13px] tracking-wider">
            {wished ? 'In Your ' : 'Add To '} Wishlist
          </span>
        </div>

        <div className="hidden lg:block">
          <ProductSold count={count} />
        </div>
      </div>
      <WsModal
        isOpen={isModalOpen}
        onClose={handleModal}
        mainClass="write-review-modal"
        size="small"
      >
        <WriteReview />
      </WsModal>
    </div>
  );
};

export default ProductHeadings;
