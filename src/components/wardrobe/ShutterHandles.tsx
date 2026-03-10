import React from 'react';
import WsStaticImage from '@/components/common/WsStaticImage';
const ShutterHandles = () => {
  const shutterHandle = [
    {
      image: '/images/wardrobe/shutter-handles-1.png',
      title: 'Regular Handales',
      desc: 'Low-maintenance. Comes in various designs.',
      href: '',
    },
    {
      image: '/images/wardrobe/shutter-handles-2.png',
      title: 'Knobs',
      desc: 'Round or square shaped. Used for pull-outs.',
      href: '',
    },
  ];
  return (
    <>
      <section className="py-8 md:py-14">
        <div className="container-fluid">
          <div className="text-center mb-5">
            <h2 className="text-xl md:text-2xl text-secondarytext tracking-wide font-redhatMedium">
              Shutter Handles
            </h2>
            <p className="text-sm text-secondary600 mb-1 font-redhatRegular tracking-wide">
              For Your Convenience & Comfort
            </p>
          </div>

          <div className="mx-auto w-full flex gap-4 md:justify-center items-start whitespace-nowrap md:whitespace-normal overflow-auto md:overflow-hidden pb-2  ">
            {/* 1 */}
            {shutterHandle.map((item, index) => (
              <div
                key={index}
                className="p-2 pb-4 md:w-1/3 bg-white shadow-sm rounded-sm border border-secondary200 h-full block"
              >
                <WsStaticImage
                  src={item.image}
                  width={300}
                  height={200}
                  alt="shutter-handles-1"
                  className="w-full h-auto object-cover rounded-sm mb-1 "
                />

                <h3 className="text-base font-redhatMedium text-secondarytext tracking-wide ">
                  {item.title}
                </h3>
                <p className="text-sm text-secondary600 font-redhatRegular tracking-wide">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ShutterHandles;
