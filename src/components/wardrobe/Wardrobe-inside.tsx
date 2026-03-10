import React from 'react';
import Image from 'next/image';

const cabinetData = [
  {
    img: 'data/ws-nextjs/wardrobe-design/cabinets-1.png',
    alt: 'finishes-1',
    title: 'Long Hanging Cabinet',
    desc: 'Each section has drawers or shelves.',
  },
  {
    img: 'data/ws-nextjs/wardrobe-design/cabinets-2.png',
    alt: 'finishes-2',
    title: 'External Drawer Cabinets',
    desc: 'An External drawer storage to make everyday items handy.',
  },
  {
    img: 'data/ws-nextjs/wardrobe-design/cabinets-3.png',
    alt: 'finishes-3',
    title: 'Double Hanging Cabinet',
    desc: 'Equally divided sections for double hanging rails.',
  },
];
const AddOnData = [
  {
    img: 'data/ws-nextjs/wardrobe-design/adds-on-1.png',
    alt: 'drawer-storage',
    title: 'Drawers',
    desc: 'Unit to store necessary items. Can add 2-3 drawer sets.',
  },
  {
    img: 'data/ws-nextjs/wardrobe-design/adds-on-2.png',
    alt: 'walk-in-wardrobe',
    title: 'Shelves',
    desc: 'Placed within the cabinets as per your storage needs.',
  },
  {
    img: 'data/ws-nextjs/wardrobe-design/adds-on-4.png',
    alt: 'modular-wardrobe',
    title: 'Hanger Rails',
    desc: 'Opt from long and double fold hangers for cloths.',
  },
  {
    img: 'data/ws-nextjs/wardrobe-design/adds-on-3.png',
    alt: 'modular-wardrobe',
    title: 'Loft',
    desc: 'Storage unit present over the cabinet for seasonally-used items.',
  },
];
const AccessoriesData = [
  {
    img: 'data/ws-nextjs/wardrobe-design/wardrobe-lift.jpg',
    alt: 'wardrobe-hanging-section',
    title: 'Full-Length Hanging Section',
    desc: 'Ideal for coats, dresses, and long garments that need extra vertical space.',
  },
  {
    img: 'data/ws-nextjs/wardrobe-design/trouser-rack.jpg',
    alt: 'trouser-rack',
    title: 'Pull-Out Trouser Rack',
    desc: 'Keep your trousers neatly arranged and easily accessible with smooth sliding rails.',
  },
  {
    img: 'data/ws-nextjs/wardrobe-design/jewellery-tray.jpg',
    alt: 'drawer-organizer',
    title: 'Compartmental Drawer Organizer',
    desc: 'Smart storage for accessories, belts, and jewelry with customizable partitions.',
  },
  {
    img: 'data/ws-nextjs/wardrobe-design/locker.jpg',
    alt: 'drawer-organizer',
    title: 'Digital Locker',
    desc: 'Secure Valuable with a digital password.',
  },
];
const WhatsWardrobe = () => {
  const s3path = process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;
  return (
    <>
      {/* ===== this is slider as per figma in desk ====== */}
      <section className='py-10 md:py-15 bg-lightgrayColor'>
        <div className="container-fluid">
          <div className='text-center mb-5 md:mb-10'>
            <h2 className='text-secondarytext font-redhatMedium text-2xl md:text-3xl tracking-wide'>What’s In Your Wardrobe?</h2>
            <p className='font-redhatRegular text-sm md:text-font15 tracking-wide text-secondary600'>Explore the Varied Options for Cabinets, Accessories & More</p>
          </div>
          <div className=''>
            <h3 className='font-redhatMedium text-xl md:text-2xl tracking-wide text-secondarytext text-center mb-5'>
              The Cabinets
            </h3>
            <div className='block md:flex justify-center items-start gap-4 overflow-auto md:overflow-hidden whitespace-nowrap md:whitespace-normal'>
              {cabinetData.map((item, index) => (
                <div className='w-64 md:w-1/3 bg-white shadow-sm rounded-sm p-2 inline-block md:block mr-3 md:mr-0 mb-2 whitespace-normal align-top' key={index}>
                  <figure className='overflow-hidden rounded-sm mb-3'>
                    <Image
                      src={`${s3path}${item.img}`}
                      width={400}
                      height={100}
                      alt={item.alt}
                      className='rounded-sm w-full h-auto scale-100 transition-all hover:scale-105'
                    />
                  </figure>
                  <div className=''>
                    <h3 className='text-secondarytext font-redhatMedium tracking-wide text-base'>{item.title}</h3>
                    <p className='text-secondary600 font-redhatRegular tracking-wide text-sm min-h-10'>{item.desc}</p>
                  </div>
                </div>
              ))}

            </div>
          </div>
          {/* Add Ons section */}
          <div className='mt-3 md:mt-10'>
            <h3 className='font-redhatMedium text-xl md:text-2xl tracking-wide text-secondarytext text-center mb-5'>Add-ons</h3>
            <div className='block md:flex justify-center items-start gap-4 overflow-auto md:overflow-hidden whitespace-nowrap md:whitespace-normal'>
              {AddOnData.map((item, index) => (
                <div className='w-64 md:w-1/3 bg-white shadow-sm rounded-sm p-2 inline-block md:block mr-3 md:mr-0 mb-2 whitespace-normal align-top' key={index}>
                  <figure className='overflow-hidden rounded-sm'>
                    <Image
                      src={`${s3path}${item.img}`}
                      width={400}
                      height={100}
                      alt={item.alt}
                      className='rounded-sm md:aspect-square h-auto md:h-80 transition-all mb-3'
                    />
                  </figure>
                  <div className=''>
                    <h3 className='text-secondarytext font-redhatMedium tracking-wide text-base'>{item.title}</h3>
                    <p className='text-secondary600 font-redhatRegular tracking-wide text-sm'>{item.desc}</p>
                  </div>
                </div>
              ))}

            </div>
          </div>
          {/* Accessories section */}
          <div className='mt-3 md:mt-10'>
            <h3 className='font-redhatMedium text-xl md:text-2xl tracking-wide text-secondarytext text-center mb-5'>Accessories</h3>
            <div className='block md:flex justify-center items-start gap-4 overflow-auto md:overflow-hidden whitespace-nowrap md:whitespace-normal'>
              {AccessoriesData.map((item, index) => (
                <div className='w-64 md:w-1/3 bg-white shadow-sm rounded-sm p-2 inline-block md:block mr-3 md:mr-0 mb-2 whitespace-normal align-top' key={index}>
                  <figure className='overflow-hidden rounded-sm mb-3'>
                    <Image
                      src={`${s3path}${item.img}`}
                      width={400}
                      height={100}
                      alt={item.alt}
                      className='rounded-sm w-full md:aspect-square scale-100 transition-all hover:scale-105'
                    />
                  </figure>
                  <div className=''>
                    <h3 className='text-secondarytext font-redhatMedium tracking-wide text-base'>{item.title}</h3>
                    <p className='text-secondary600 font-redhatRegular tracking-wide text-sm min-h-10'>{item.desc}</p>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhatsWardrobe;
