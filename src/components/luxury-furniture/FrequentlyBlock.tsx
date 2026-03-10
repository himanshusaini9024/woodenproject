import React, { useState } from 'react';

const FrequentlyBlock = ({  }: any) => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqData = [
    {
      question:
        '1. What makes Wooden Street’s luxury furniture different from regular furniture?',
      answer:
        'Luxury furniture at Wooden Street is all about amazing craftsmanship and detail. Every piece here is made from solid wood, finished by hand, and built for bringing comfort along with beautiful looks. It is not just furniture it is something that can add character to the overall look of your home. ',
    },
    {
      question:
        '2. Can I customize luxury furniture designs to match my home interiors? ',
      answer:
        'Yes, you can easily make it your own. As at Wooden Street you get the option to choose from a wide variety, where you can choose from different colors, finishes and size as per your needs and requirements.   ',
    },
    {
      question:
        '3. Does Wooden Street provide delivery and installation for luxury furniture? ',
      answer:
        'Yes, once your furniture is ready, our team will deliver it and install it for free at the place you want it to be installed. ',
    },
    {
      question:
        '4. What are the most popular categories in the luxury furniture collection? ',
      answer:
        'People often go for our luxury sofas, elegant beds, dining sets, wardrobes, TV units, and even home temples. Each one blends style and comfort beautifully. ',
    },
    {
      question:
        '5. How do I maintain luxury wooden furniture for long-lasting beauty? ',
      answer:
        'It’s simple, you need to wipe it regularly with the help of a soft cloth, as this is going to keep it away from direct sunlight and water, and make the use of wood polish once in a while. A little care goes a long way as it is going to make the product new and last long.  ',
    },
  ];
  return (
    <div className="container-fluid py-6 md:py-14 my-5 border-t border-secondary200">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-7 md:py-0">
        {/* Left Side */}
        <div>
          <h2 className="text-xl mb-0 md:mb-4 md:text-2xl font-redhatMedium tracking-wide md:tracking-widest text-secondarytext uppercase md:pr-10 text-center md:text-left">
            Frequently Asked Questions
          </h2>
          <p className="text-secondary700 font-redhatRegular mt-1 text-sm md:text-font15  tracking-wide text-center md:text-left">
            Discover Design Fixes, Styling Ideas & Expert Insights for Every
            Home
          </p>
          <div className="w-32 h-0.5 bg-primaryBg mt-8 mx-auto md:ml-0"></div>
        </div>

        {/* Right Side */}
        <div className="md:col-span-2">
          <div className="divide-y divide-gray-200 rounded-lg bg-white shadow-sm">
            {faqData?.map((faq: any, index: number) => (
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
                  className={`px-4  overflow-hidden transition-all duration-500 ease-in-out ${
                    openIndex === index ? 'max-h-96 py-3' : 'max-h-0'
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
