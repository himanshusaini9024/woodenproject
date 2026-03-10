import React, { useState } from 'react';
// const FAQ = ({ data }: any) => {
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

    const data = [
      {question:"Hello", answer:"It's a static code"}
    ];
  return (
    <div className="container-fluid">
      <h2 className="font-redhatMedium text-secondarytext text-font17 md:text-2xl text-center pt-5 md:pt-0 pb-8 md:pb-20">
        Frequently Asked Questions
      </h2>

      <div className=" divide-y divide-gray-200 rounded-lg bg-white shadow-sm md:px-32 px-2 pb-10 md:pb-20">
        {data?.map((faq: any, index: number) => (
          <>
          <div key={index} className=''>
            {/* Button */}
            <button
              className=" w-full flex items-center font-redhatMedium text-sm md:text-base tracking-wide justify-between px-2 md:px-4 py-4 text-left text-secondarytext font-medium hover:bg-gray-50 transition"
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            >
              {faq.question}
              <span className="text-xl">{openIndex === index ? '−' : '+'}</span>
            </button>

            {/* Smooth Transition */}
            <div
              className={`px-4  overflow-hidden transition-all duration-500 ease-in-out ${
                openIndex === index ? 'max-h-96 py-3' : 'max-h-0'
              }`}
            >
              <div className="text-secondarytext text-sm tracking-wide font-redhatRegular">
                {faq.answer}
              </div>
            </div>
           
          </div>
          <p className='border-b border-secondary200'></p>
          </>
        ))}
      </div>
       
    </div>
  );
};

export default FAQ;
