import Fancybox from '@/components/common/fancybox';
import WsStaticImage from '@/components/common/WsStaticImage';
import Link from 'next/link';
import React, { useMemo, useState } from 'react';

const projectdata = [
  { id: '1', image: '/images/product-detail-new/packaging2.jpg', category: 'logistic' },
  { id: '2', image: '/images/product-detail-new/store1.jpg', category: 'Stores' },
  { id: '3', image: '/images/product-detail-new/store2.jpg', category: 'Stores' },
  { id: '4', image: '/images/product-detail-new/packaging3.jpg', category: 'logistic' },
  { id: '5', image: '/images/product-detail-new/store3.jpg', category: 'Stores' },
  { id: '6', image: '/images/product-detail-new/packaging4.jpg', category: 'logistic' },
  { id: '7', image: '/images/product-detail-new/packaging5.jpg', category: 'logistic' },
  { id: '8', image: '/images/product-detail-new/packaging6.jpg', category: 'logistic' },
  { id: '9', image: '/images/product-detail-new/store4.jpg', category: 'Stores' },
  { id: '10', image: '/images/product-detail-new/warehouse8.jpg', category: 'manufacture' },
  { id: '11', image: '/images/product-detail-new/warehouse10.jpg', category: 'manufacture' },
  { id: '12', image: '/images/product-detail-new/warehouse11.jpg', category: 'manufacture' },
  { id: '13', image: '/images/product-detail-new/warehouse6.jpg', category: 'manufacture' },
  { id: '14', image: '/images/product-detail-new/warehouse3.jpg', category: 'manufacture' },
  { id: '15', image: '/images/product-detail-new/warehouse4.jpg', category: 'manufacture' },
  { id: '16', image: '/images/product-detail-new/packaging1.jpg', category: 'logistic' },
  { id: '17', image: '/images/product-detail-new/store5.jpg', category: 'Stores' },
  { id: '18', image: '/images/product-detail-new/store6.jpg', category: 'Stores' },
  { id: '19', image: '/images/product-detail-new/warehouse5.jpg', category: 'manufacture' },
  { id: '20', image: '/images/product-detail-new/warehouse6.jpg', category: 'manufacture' },
  { id: '21', image: '/images/product-detail-new/warehouse7.jpg', category: 'manufacture' },
  { id: '22', image: '/images/product-detail-new/store7.jpg', category: 'Stores' },
  { id: '23', image: '/images/product-detail-new/store8.jpg', category: 'Stores' },
  { id: '24', image: '/images/product-detail-new/store9.jpg', category: 'Stores' },
];


const tabToCategoryMap: Record<string, string> = {
  Manufacture: 'manufacture',
  'Logistic & Warehouse': 'logistic',
  Stores: 'Stores',
};

const tabs = Object.keys(tabToCategoryMap);

const Gallery = () => {
  const [activeTab, setActiveTab] = useState<string>('Manufacture');

  const filteredImages = useMemo(() => {
    const category = tabToCategoryMap[activeTab];
    return projectdata.filter((item) => item.category === category);
  }, [activeTab]);

  return (
    <section id="gallery" className='py-5 md:py-20 border-t border-secondary200'>
      <div className='container-fluid mx-auto'>
        <h2 className='font-pangrammedium text-font20 md:text-font24 tracking-wide text-secondarytext mb-4 text-center'>
          Photo Gallery
        </h2>

        {/* Tabs */}
        <ul className='tabination text-center mb-8 md:flex justify-center flex-wrap block overflow-auto md:overflow-hidden whitespace-nowrap md:whitespace-normal scrollbar-hide'>
          {tabs.map((tab) => (
            <li
              key={tab}
              role="button"
              onClick={() => setActiveTab(tab)}
              className={`inline-block font-pangramregular border rounded-3xl px-3 py-2 mr-1 md:mr-3 mb-2 cursor-pointer transition-colors ${activeTab === tab
                ? 'border-primaryBg text-primaryBg'
                : 'border-secondary400 text-secondary700'
                }`}
            >
              {tab}
            </li>
          ))}
        </ul>

        {/* Image Grid */}

        <Fancybox
          options={{
            Carousel: { infinite: false },
            Hash: false,
          }}
        >
          <div className='project-list flex flex-wrap gap-1 md:gap-2 items-start'>
            {filteredImages.map((item) => (

              <Link
                href={`${process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL || ''}${item.image}`}
                key={item.id}
                data-fancybox='gallery'

                className='w-[49%] md:w-[32.5%] mb-0 md:mb-1 block'
              >
                <WsStaticImage
                  src={item.image}
                  alt='Project'
                  width={500}
                  height={500}
                  className='rounded-sm mb-1 md:mb-4'
                />
              </Link>

            ))}
          </div>
        </Fancybox>
      </div>
    </section >
  );
};

export default Gallery;