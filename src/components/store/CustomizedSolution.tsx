import WsStaticImage from '@/components/common/WsStaticImage';
import dynamic from 'next/dynamic';
import CustomLink from '@/components/CustomLink';
import React, { useState } from 'react';
const RequestModal = dynamic(
  () => import('@/components/common/request-call/requestModal')
);

interface CustomizedSolutionsProps {
  // data: React.ReactNode[];
}
const imageBaseS3Url = process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL;
const CustomizedSolutions: React.FC<CustomizedSolutionsProps> = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleModal = (e?: any) => {
    e?.preventDefault();
    setIsModalOpen(!isModalOpen);
  };
  return (
    <>
      <section className='hidden md:block bg-white py-7 md:py-14'>
        <div className="container-fluid">
          <div
            className={`bg-cover bg-no-repeat rounded-radius6 px-10 py-6 bg-left md:bg-center`}
            style={{
              backgroundImage: `url(${imageBaseS3Url}/images/store/customiz-img.png)`,
            }}
          >
            <div className='py-7 md:py-14'>
              <p className='text-xl md:text-4xl font-redhatMedium tracking-wide text-yellow-500'>
                <span className='text-white block mb-1'>Looking For</span>
                Customized Solutions?{' '}
              </p>
              <p className='text-lg text-white font-redhatRegular tracking-wide mt-3'>
                Bespoke Offerings for a Space that's Uniquely Yours
              </p>
              <p className=' w-32 block border border-primaryBg mt-3'></p>
              <p className='text-white mt-10 font-redhatRegular tracking-wide text-font15 mb-5'>Talk To Our Furniture Expert Now</p>
              <div className='flex justify-start gap-5 items-start'>
                <CustomLink
                  href={'tel:+91-9314444747'}
                  className='font-redhatMedium px-4 py-3 text-secondarytext text-sm md:text-font15 bg-white rounded-md flex justify-center gap-1 items-center'
                >
                  {' '}
                  {/* <WsStaticImage
                        src={'/images/store/whatsapp-btn.svg'}
                        quality={75}
                        height={23}
                        width={23}
                        alt="furniture"
                      /> */}
                  <WsStaticImage
                    src={'/images/store/phone.svg'}
                    quality={100}
                    height={20}
                    width={20}
                    loading='lazy'
                    alt="furniture"
                  />{' '}
                  +91-9314444747
                </CustomLink>
                <p
                  className='bg-primaryBg textsm md:text-font15 tracking-wide text-white font-redhatMedium px-4 py-3.5 rounded-md'
                  style={{ cursor: 'pointer' }}
                  onClick={handleModal}
                >
                  Request A Call Back
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
      {isModalOpen && <RequestModal onClose={handleModal} />}
    </>
  );
};

export default CustomizedSolutions;
