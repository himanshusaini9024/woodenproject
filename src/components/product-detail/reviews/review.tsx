import Ratings from '@/components/common/Ratings';
import WsStaticImage from '@/components/common/WsStaticImage';
import LazyLoadComponent from '@/components/lazyLoad/lazyLoad';
import { convertDate, encodeUrlSegments } from '@/utils/common';
import Image from 'next/image';

interface Props {
  review: any;
  handleModal: (inx: number) => void;
}

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const Review: React.FC<Props> = ({ review, handleModal }) => {
  const images = review.product_images;
  const openModalWithReviewData = (inx: number) => {
    handleModal(inx);
  };

  const [reviwer, address] = review.author.split(',');

  return (
    <li className="m-4 border-b border-gray-200 last:border-white">
      <div className="space-y-2 pb-4">
        {/* Images */}
        {images && (
          <div className="flex gap-2 mb-2">
            {images?.map(
              (image: string, inx: number) =>
                image?.trim() !== '' && (
                  <div
                    key={inx}
                    onClick={() => openModalWithReviewData(inx)}
                    className="relative w-24 h-24 rounded overflow-hidden cursor-pointer"
                  >
                    <LazyLoadComponent>
                      <Image
                        loading="lazy"
                        src={`${imageBaseUrl?.replaceAll('/cache', '')}${encodeUrlSegments(image)}`}
                        alt="review"
                        quality={75}
                        fill
                        style={{ objectFit: 'cover' }}
                      />
                    </LazyLoadComponent>
                  </div>
                )
            )}
          </div>
        )}

        {/* Star Rating */}
        <Ratings star={review.rating} />
        {/* Title */}
        {/* <p className="font-semibold text-black">Ideal Mattress for Us</p> */}

        {/* Review Text */}
        <p className="text-sm tracking-wide md:text-base text-secondarytext font-pangramregular">
          {review.text}
        </p>

        {/* Author & Meta */}
        <div className="flex flex-wrap items-center justify-between mt-2">
          <div className="space-y-3">
            <span className="text-base text-secondarytext font-pangrammedium capitalize">
              {reviwer}
            </span>
            <span className="text-base text-gray-500 font-pangramregular ml-2">
              {address}
            </span>
            <span className="flex items-center gap-1 text-secondarytext font">
              <WsStaticImage
                src={`/images/svg/verified.svg`}
                alt="star icon"
                quality={75}
                width={16}
                height={16}
              />
              Verified Buyer
              <span
                className="ml-1 text-sm
               text-secondary600"
              >
                {convertDate(review?.date_added, 'DD MMM YYYY')}
              </span>
            </span>
          </div>
        </div>
      </div>
    </li>
  );
};

export default Review;
