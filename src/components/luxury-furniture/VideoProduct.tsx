import { useMediaQuery } from '@react-hook/media-query';
import CustomLink from '../CustomLink';
import LazyVideo from '../LazyVideo';

const VideoProduct = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  return (
    <div className="container-fluid">
      <section className="bg-[#6F5B42] px-5 md:px-12 py-7 md:py-14 rounded-xl">
        {!isMobile ? (
          <div className="flex justify-between gap-12 items-center">
            <div className="w-4/5">
              <LazyVideo
                src={`${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/ws-nextjs/luxury-production/product-video.mp4`}
                poster={`${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/ws-nextjs/luxury-production/thum-video.png`}
                className="w-full md:h-[500px] md:min-h-[500px] cursor-pointer overflow-hidden rounded-lg"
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
            <div className="w-2/5">
              <p className="font-abhaylibrebold text-white text-font40 tracking-wide w-80">
                More than Just Furniture
                <span className=" text-lg tracking-wide block pt-2 font-pangramregular mb-5 text-slate-200">
                  An experience you can see, feel, and connect with.
                </span>
              </p>
              <CustomLink
                href={'/luxury-sofas'}
                className="text-center inline-flex justify-start gap-2 text-font15 text-white font-pangrammedium tracking-wide border border-white px-6 py-3 rounded-3xl mt-5"
              >
                Explore Products
              </CustomLink>
            </div>
          </div>
        ) : (
          <>
            <div className="w-full">
              <p className="font-abhaylibremedium text-white text-font20 text-center tracking-wider">
                More than Just Furniture
                <span className="capitalize text-font12 pt-1 block font-pangramregular text-slate-200">
                  An experience you can see, feel, and connect with.
                </span>
              </p>
            </div>
            <div className="w-full mt-5">
              <LazyVideo
                src={`${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/ws-nextjs/luxury-production/product-video.mp4`}
                poster={`${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/ws-nextjs/luxury-production/thum-video.png`}
                className="w-full md:h-[500px] md:min-h-[500px] cursor-pointer overflow-hidden rounded-lg"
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
            <CustomLink
              href={'/luxury-sofas'}
              className="text-center py-2 px-3 max-w-56 text-white  block font-pangrammedium border mx-auto rounded-3xl  uppercase tracking-wider mt-5"
            >
              Explore Products
            </CustomLink>
          </>
        )}
      </section>
    </div>
  );
};

export default VideoProduct;
