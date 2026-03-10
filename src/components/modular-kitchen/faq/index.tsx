import React, { useState } from 'react';

const Faq = ({ data }: any) => {
  const [openIndex, setOpenIndex] = useState(0);
  const faqs = data?.items;
  if (!data?.items) {
    return null;
  }
  return (
    <div className='container-fluid'>


      <div className=" py-6 md:py-14 my-5 border-t border-secondary200">

        {/* Left Side */}
        <div className='mb-6'>
          <h2 className="text-xl mb-0 md:mb-4 md:text-2xl font-redhatMedium tracking-wide text-secondarytext capitalize text-center">
            Frequently Asked Questions
          </h2>
          <div className="w-32 h-0.5 bg-primaryBg mt-3 mx-auto"></div>
        </div>

        {/* Right Side */}
        <div className="md:col-span-2">
          <div className="divide-y divide-gray-200 rounded-lg bg-white shadow-sm">
            {faqs?.map((faq: any, index: number) => (
              <div key={index}>
                {/* Button */}
                <button
                  className="w-full flex items-center font-redhatMedium text-sm md:text-base tracking-wide justify-between px-2 md:px-4 py-4 text-left text-secondarytext font-medium hover:bg-gray-50 transition"
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                >
                  <h3>{faq.question}</h3>
                  <span className="text-xl">
                    {openIndex === index ? '−' : '+'}
                  </span>
                </button>

                {/* Smooth Transition */}
                <div
                  className={`px-4  overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-96 py-3' : 'max-h-0'
                    }`}
                >
                  <div
                    className="text-secondarytext text-sm tracking-wide font-redhatRegular"
                    dangerouslySetInnerHTML={{ __html: faq.answer }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Faq;