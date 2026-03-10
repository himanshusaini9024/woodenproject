import React, { useState } from "react";

const FrequentlyBlockV2 = ({ data }: any) => {
  const [openIndex, setOpenIndex] = useState(0);

  if (!data || data.length === 0) return null;

  return (
    <div className="py-5 md:py-12 border-t border-secondary200">
      <div className="container-fluid">
        <div className="mb-5 md:mb-10 text-center">
          <h2 className="text-lg mb-0 md:mb-4 md:text-2xl font-redhatMedium tracking-wide md:tracking-widest text-secondarytext uppercase">
            Frequently Asked Questions
          </h2>
          <p className="w-24 border-b-2 border-primaryBg mt-2 block mx-auto"></p>
        </div>

        <ul className="bg-white shadow-sm rounded-lg divide-y divide-gray-200">
          {data.map((faq: any, index: number) => {
            const isOpen = openIndex === index;

            return (
              <li key={index}>

                {/* Question */}
                <button
                  type="button"
                  className="w-full flex justify-between items-center px-4 py-4 text-left text-sm md:text-base font-redhatMedium text-secondarytext hover:bg-gray-50"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  {faq.question}
                  <span className="text-xl">{isOpen ? "−" : "+"}</span>
                </button>

                {/* Answer (SSR Visible) */}
                <div
                  className={`faq-answer-wrapper overflow-hidden transition-all duration-500 ${isOpen ? "max-h-[500px] py-3" : "max-h-0"
                    }`}
                >
                  <div
                    className="text-secondary600 text-xs md:text-sm tracking-wide font-redhatRegular px-4"
                    dangerouslySetInnerHTML={{ __html: faq.answer }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default FrequentlyBlockV2;
