import React, { useState } from 'react';

const FrequentlyBlock = ({ data }: any) => {
  const [openIndex, setOpenIndex] = useState(0);
  if (data?.length === 0) return null;
  return (
    <div className="container-fluid py-14 my-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-7 md:py-0">
        {/* Left Side */}
        <div>
          <h2 className="text-xl mb-0 md:mb-4 md:text-2xl font-redhatMedium tracking-wide md:tracking-widest text-secondarytext uppercase md:pr-10 text-center md:text-left">
            Frequently Asked Questions
          </h2>
          {/* <p className="text-secondary700 font-redhatRegular mt-1 text-sm md:text-font15  tracking-wide text-center md:text-left">
            Discover Design Fixes, Styling Ideas & Expert Insights for Every Home
          </p> */}
          <div className="w-32 h-0.5 bg-primaryBg mt-2 mx-auto md:ml-0"></div>
        </div>

        {/* Right Side */}
        <div className="md:col-span-2">
          <div className="divide-y divide-gray-200 rounded-lg bg-white shadow-sm">
            {data?.map((faq: any, index: number) => (
              <div key={index}>
                {/* Button */}
                <button
                  className="w-full flex items-center font-redhatMedium text-sm md:text-base tracking-wide justify-between px-2 md:px-4 py-4 text-left text-secondarytext font-medium hover:bg-gray-50 transition"
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                >
                  {faq.question}
                  <span className="text-xl">
                    {openIndex === index ? '−' : '+'}
                  </span>
                </button>

                {/* Smooth Transition */}
                <div
                  className={`px-4  overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-96 py-3' : 'max-h-0'
                    }`}
                >
                  <div className="text-secondarytext text-sm tracking-wide font-redhatRegular">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FrequentlyBlock;
