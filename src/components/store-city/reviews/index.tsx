import {
   Carousel,
   CarouselContent,
   CarouselItem,
} from '@/components/ui/carousel';
import { SectionHeader, TypographyP } from '@/components/ui/typography';
import { useMediaQuery } from '@react-hook/media-query';
import React from 'react';

const reviews = [
   {
      name: 'Ranganath Guru',
      image: null, // No image, use initials or avatar
      review:
         'It was my dream to get the best interiors for my house, and after careful consideration and talking to multiple vendors over the months,',
   },
   {
      name: 'Deepika R',
      image: 'https://via.placeholder.com/50',
      review:
         'It was my dream to get the best interiors for my house, and after careful consideration and talking to multiple vendors over the months, I chose Pepperfry to do the magic. From the',
   },
   {
      name: 'Ranganath Guru',
      image: 'https://via.placeholder.com/50',
      review:
         'It was my dream to get the best interiors for my house, and after careful consideration and talking to multiple vendors over the months, I chose Pepperfry to do the magic.',
   },
];

const Reviews = () => {
   const isMobile = useMediaQuery('(max-width: 768px)');

   return (
      <div className="md:px-10 py-4 md:py-6 max-w-7xl mx-auto text-center bg-gray-100 md:bg-white">
         <SectionHeader className="text-2xl md:font-medium font-abhaylibreregular font-semibold tracking-wider text-secondarytext">Review Summary</SectionHeader>
         <div className="text-orange-500 text-xl mb-6">★★★★★</div>
         {isMobile ? (
            <Carousel>
               <CarouselContent className="ml-4 mr-6 mb-4 space-x-4">
                  {reviews.map((review, idx) => (
                     <CarouselItem
                        key={idx}
                        className="bg-white px-6 py-4 max-w-72 md:rounded md:border shadow border-secondary200 text-left transition duration-300"
                     >
                        <div className="flex items-center gap-3 mb-3">
                           {/* <img
                              src={review.image}
                              alt={review.name}
                              className="w-10 h-10 rounded-full object-cover"
                           /> */}

                           <div>
                              <TypographyP className="font-semibold tracking-wider">
                                 {review.name}
                              </TypographyP>
                              <div className="text-orange-500 text-sm">★★★★★</div>
                           </div>
                        </div>
                        <TypographyP className="text-gray-700 font-pangramregular text-sm">
                           {review.review}
                        </TypographyP>
                     </CarouselItem>
                  ))}
               </CarouselContent>
            </Carousel>
         ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
               {reviews.map((review, idx) => (
                  <div
                     key={idx}
                     className="bg-white p-6 rounded-lg border border-secondary200 shadow text-left hover:shadow-lg transition duration-300"
                  >
                     <div className="flex items-center gap-3 mb-3">
                        {/* <img
                           src={review.image}
                           alt={review.name}
                           className="w-10 h-10 rounded-full object-cover"
                        /> */}

                        <div>
                           <TypographyP className="font-semibold tracking-wider text-sm">
                              {review.name}
                           </TypographyP>
                           <div className="text-orange-500 text-sm">★★★★★</div>
                        </div>
                     </div>
                     <TypographyP className="text-gray-700 text-xs">
                        {review.review}
                     </TypographyP>
                  </div>
               ))}
            </div>
         )}

         {/* Buttons */}
         <div className="flex justify-center gap-6 font-pangrammedium">
            <button className="px-5 py-3 md:order-2 tracking-wider bg-primaryBg text-white rounded hover:bg-primaryBg transition">
               SUBMIT A REVIEW
            </button>
            <button className="px-5 py-3 border tracking-wider border-primaryBg text-primaryBg rounded hover:bg-orange-50 transition">
               VIEW ALL
            </button>
         </div>
      </div>
   );
};

export default Reviews;
