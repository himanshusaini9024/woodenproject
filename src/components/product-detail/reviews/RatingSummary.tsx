import Ratings from '@/components/common/Ratings';
import WsStaticImage from '@/components/common/WsStaticImage';

interface RatingSummaryProps {
  product: {
    star: number;
    star5?: number;
    star4?: number;
    star3?: number;
    star2?: number;
    star1?: number;
    rating?: number;
    total_review?: number;
  };
  handleModal: () => void;
  renderWriteReview?: number
}

const RatingSummary: React.FC<RatingSummaryProps> = ({
  product,
  handleModal,
  renderWriteReview = 1
}) => {
  const ratings = [
    { star: 5, percent: product?.star5 },
    { star: 4, percent: product?.star4 },
    { star: 3, percent: product?.star3 },
    { star: 2, percent: product?.star2 },
    { star: 1, percent: product?.star1 },
  ];

  return (
    <div>
      {/* Average Rating */}
      <div className="flex justify-start items-center gap-2">
        <p className="text-darkColor text-5xl self-start font-pangrammedium">
          {product.star}
        </p>

        <section className="w-full">
          <div className=" font-bold text-black">
            <Ratings star={product.star} rating={product.rating} />
          </div>

          <p className="text-base font-pangramregular text-gray-600">
            {product?.rating && <>{product?.rating} Ratings &amp; </>}
            {product?.total_review && <>{product?.total_review} Reviews</>}
          </p>

          {renderWriteReview === 1 &&
            <button
              className="text-primaryBg text-base font-pangramregular mt-2 underline"
              onClick={handleModal}
            >
              Write A Review
            </button>
          }
        </section>
      </div>

      {/* Write a Review */}

      {/* Rating Breakdown */}
      <div className="mt-4 space-y-2 text-sm text-gray-700">
        {ratings.map(({ star, percent }) => (
          <div
            key={star}
            className="flex items-center gap-4 font-pangrammedium"
          >
            <span className="flex items-center gap-1">
              {star}

              <WsStaticImage
                src={`/images/svg/star.svg`}
                alt="star icon"
                quality={75}
                width={16}
                height={16}
              />
            </span>
            <div className="flex-1 bg-gray-200 h-2 rounded overflow-hidden">
              <div
                className="bg-orange-500 h-2 rounded"
                style={{ width: `${percent}%` }}
              ></div>
            </div>
            <span className="w-8 text-left font-pangramregular">
              {percent}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RatingSummary;
