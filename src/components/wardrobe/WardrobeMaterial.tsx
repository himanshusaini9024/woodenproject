import React from 'react';
import Image from 'next/image';

const materialsData = [
  {
    id: 1,
    img: 'data/ws-nextjs/wardrobe-design/material-new-1.png',
    title: 'Engineered Wood - MDF, HDF-HMR, PB',
    desc: 'Light-weight, affordable, huge variety and screw-holding capacity are the key features of Engineered wood.',
  },
  {
    id: 2,
    img: 'data/ws-nextjs/wardrobe-design/material-new-2.png',
    title: 'Plywood - MR, BWR, BWP',
    desc: 'High-strength, Termite-resistant and low-emission are the key features of Plywood.',
  },
];


const MaterialUsed = () => {
  const s3path = process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;
  return (
    <>
      <section className='bg-lightgrayColor py-6 md:py-14'>
        <div className='container-fluid'>

          <div className="text-center mb-10">
            <h2 className="text-xl md:text-2xl font-redhatMedium text-secondarytext tracking-wide">
              Know About the Materials We Use for Wardrobe Designs
            </h2>
            <p className="text-secondarytext text-sm md:text-font15 tracking-wide font-redhatRegular mt-1">
              Explore Different Types of Premium Quality Materials that Define Durability and Last Long!
            </p>
          </div>
          <div className="block md:flex justify-center gap-5 items-center whitespace-nowrap md:whitespace-normal overflow-auto md:overflow-hidden">
            {materialsData.map((item) => (
              <div
                key={item.id}
                className=" bg-white group p-2 mb-2 rounded-lg shadow-sm group-hover:shadow-md transition-shadow duration-300 w-72 md:w-1/3 inline-table mr-3 md:mr-0 whitespace-normal md:block"
              >
                <figure className='overflow-hidden rounded-sm'>
                  <Image
                    src={`${s3path}${item.img}`}
                    width={300}
                    height={200}
                    alt={item.title}
                    className="rounded-sm object-cover w-full md:h-full h-52  scale-100 group-hover:scale-105 transition-all duration-300 "
                  />
                </figure>
                <div >
                  <h3 className="md:text-lg text-sm font-redhatMedium text-secondarytext tracking-wide mt-1 ">{item.title}</h3>
                  <p className="text-secondary600 font-redhatRegular tracking-wide mt-1 md:text-sm text-xs whitespace-normal pb-2">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
};

export default MaterialUsed;
