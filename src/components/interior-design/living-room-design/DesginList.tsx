import { Button } from '@/components/ui/button';
import Image from 'next/image';
import React from 'react';
import { Interiorfeatures } from '../WhyChooseUs';

const items = [
  {
    id: 1,
    image: '/images/interior-new/livingroomdesign1.jpg',
    title: 'Modern Living Room with Neutral Tones and Cozy Sofa Set',
  },
  {
    id: 2,
    image: '/images/interior-new/livingroomdesign2.jpg',
    title: 'Scandinavian-Inspired Living Room with Wooden Accents',
  },
  {
    id: 3,
    image: '/images/interior-new/livingroomdesign3.jpg',
    title: 'Luxury Living Space with Elegant Blue and Beige Interiors',
  },
  {
    id: 4,
    image: '/images/interior-new/livingroomdesign4.jpg',
    title:
      'Contemporary Living Room with Minimalist Design and Bright Lighting',
  },
];

const DesignList = () => {
  return (
    <div className="bg-lightgrayColor py-14">
      <div className="container-fluid">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item: any, index: number) => (
            <React.Fragment key={item.id}>
              {/* Normal Card */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden relative group p-1">
                <div className="relative">
                  <Image
                    width={400}
                    height={500}
                    src={item.image}
                    alt={item.title}
                    className="w-full h-auto object-cover rounded-xl"
                  />
                  {/* Hover Button */}
                  <button className="absolute group-hover:bottom-5 bottom-1 right-0 left-0 bg-primaryBg font-redhatMedium text-sm tracking-wide text-white p-2 rounded-full opacity-0 inline-block max-w-40 w-auto mx-auto group-hover:opacity-100 transition-all">
                    Get A Quote
                  </button>
                </div>
                <h3 className="text-sm md:text-base font-redhatRegular tracking-wide text-secondarytext px-2 py-4">
                  {item.title}
                </h3>
              </div>

              {/* Banner Card (after 4th card) */}
              {index === items.length - 1 && (
                /* Living room bg mid banner  */
                <div className="bg-no-repeat relative bg-cover rounded-xl bg-[url('/images/interior-new/midbanner-1.png')]">
                  <div className="absolute text-center left-2 right-2 bottom-8 tracking-wide ">
                    <p className="text-lg md:text-3xl font-redhatMedium text-white">
                      Need a new look for <br></br> your space?
                    </p>
                    <p className="text-xs md:text-base font-redhatRegular text-white mt-1">
                      Makes interior design impossibly easy
                    </p>
                    <Button className="mt-4 bg-primaryBg text-white px-6 py-2 rounded-full hover:bg-primary700 font-redhatRegular tracking-wide">
                      Talk To A Designer
                    </Button>
                  </div>
                </div>
              )}

              {/* {index === items.length - 1 && (
                                <div className="bg-no-repeat relative bg-cover rounded-xl bg-[url('/images/interior-new/midbanner-2.png')]">
                                    <div className='absolute text-center left-2 right-2 bottom-8 tracking-wide '>
                                        <p className="text-lg md:text-3xl font-redhatMedium text-white">
                                            See. Touch. Experience
                                        </p>
                                        <p className="text-xs md:text-base font-redhatRegular text-white mt-1">
                                            Come to our Experience Centre and<br></br> get a look and feel of what we do!
                                        </p>
                                        <Button className="mt-4 bg-primaryBg text-white px-6 py-2 rounded-full hover:bg-primary700 font-redhatRegular tracking-wide">
                                            Let's meet
                                        </Button>
                                    </div>
                                </div>
                            )} */}
              {index === items.length - 1 && (
                /* Store background mid banner  */
                <div className="bg-white p-5 rounded-lg shadow-md">
                  <p className="text-lg md:text-2xl font-redhatMedium text-secondarytext pt-3 pb-5">
                    The Wooden Street promise
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-2 gap-5 md:gap-8 text-sm pt-5">
                    {Interiorfeatures.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <Image
                          src={`${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${feature.icon}`}
                          width={30}
                          height={30}
                          alt={feature.alt}
                          quality={100}
                          className="w-10 h-10 md:w-9 md:h-9"
                        />
                        <p>
                          <strong className="font-redhatMedium text-darkColor text-sm md:text-base tracking-wide">
                            {feature.title}
                          </strong>
                          <span className="block text-font13 text-secondarytext font-redhatRegular tracking-wide">
                            {feature.subtitle}
                          </span>
                        </p>
                      </div>
                    ))}
                  </div>

                  <Button className="mt-20 bg-primaryBg text-font15 text-white px-6 block py-3 rounded-full hover:bg-primary700 tracking-wide w-full font-redhatMedium h-auto">
                    Get FREE Quote
                  </Button>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DesignList;
