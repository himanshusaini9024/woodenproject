import React from 'react';
import { Button } from '../ui/button';
import { useDispatch } from 'react-redux';
import { openRequestQuoteModal } from '@/store/modal/requestQuoteModalSlice';

const Catalogue = () => {
  // const pdfUrl = `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}data/ws-nextjs/pdf/WoodenStreetB2B.pdf`;
  const dispatch = useDispatch();

  return (
    <div className="container-fluid mx-auto">
      <div className="bg-[#EBF5FB] px-5 md:px-10 py-5 md:py-8 rounded-xl my-5 md:my-10 ">
        <div className="block md:flex justify-between items-center">
          <p className="font-pangrammedium tracking-wide text-secondarytext text-font20 md:text-font26 text-center md:text-left ">
            Explore Our Full Range of Hotel Furniture
            <span className="font-pangramregular tracking-wide text-font14 text-secondary600 block mt-1 mb-5 md:mb-0">
              Download our catalogue to explore product details, finishes, and
              past projects—all in one place.
            </span>
          </p>
          <Button
            onClick={() =>
              dispatch(
                openRequestQuoteModal({
                  title: 'Explore Hotel Furniture',
                  subtitle: 'Get Free Catalogue to Explore Our Product Details',
                  cta: 'Get Free Catalogue',
                })
              )
            }
            className="md:flex justify-center md:justify-between gap-1 items-center w-full md:w-auto rounded-3xl text-center bg-primaryBg text-white font-pangrammedium tracking-wide uppercase py-3 px-5 mx-auto md:mr-0"
          >
            Get Free Catalouge
          </Button>
          {/* <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="md:flex justify-center md:justify-between gap-1 items-center w-full md:w-auto rounded-3xl text-center bg-primaryBg text-white font-pangrammedium tracking-wide uppercase py-3 px-5 mx-auto md:mr-0"
          >
            <DownloadIcon className="w-5" />
            Download Catalogue
          </a> */}
        </div>
      </div>
    </div>
  );
};

export default Catalogue;
