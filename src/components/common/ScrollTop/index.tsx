import React, { useEffect, useState } from 'react';

const ScrollToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > 700);
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed border border-secondary200 rounded-sm shadow-sm bottom-36 right-5 z-20 cursor-pointer p-2 w-16 h-16 bg-white  transition-opacity duration-300 ease-in-out flex flex-col items-center justify-center"
        >
          <svg
            className="w-6 h-6 mb-1"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 20.25V3.75"
              stroke="#515151"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5.25 10.5L12 3.75L18.75 10.5"
              stroke="#515151"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-xs leading-3 uppercase text-secondary700 font-normal font-pangramregular">
            Top
          </span>
        </button>
      )}
    </>
  );
};

export default ScrollToTopButton;
