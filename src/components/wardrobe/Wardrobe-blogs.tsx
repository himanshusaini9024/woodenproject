import React from 'react';
import WsStaticImage from '@/components/common/WsStaticImage';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const wardrobeBlogsData = [
  {
    img: '/images/wardrobe/ward-blog-1.png',
    alt: 'blog-wardrobe-1',
    title: 'Wardrobes for Every Home',
    href: '/blog/wardrobes-for-every-home',
  },
  {
    img: '/images/wardrobe/ward-blog-2.png',
    alt: 'blog-wardrobe-2',
    title: '7 Clever Wardrobe Organizing Ideas to Smartly Utilize Storage',
    href: '/blog/7-clever-wardrobe-organizing-ideas-to-smartly-utilize-storage',
  },
  {
    img: '/images/wardrobe/ward-blog-3.png',
    alt: 'blog-wardrobe-3',
    title: 'Wardrobe Buying Guide',
    href: '/blog/wardrobe-buying-guide',
  },
];

const WardrobeBlogs = () => {
  return (
    <>
      <section className='py-5 md:py-14'>
        <div className="container-fluid">
          <div className='block md:flex justify-between items-center'>
            <div className='text-center md:text-left mb-5'>
              <h2 className='text-xl md:text-2xl text-secondarytext font-redhatMedium tracking-wide'>Top Wardrobe Design Blogs that Inspire</h2>
              <p className='font-redhatRegular text-secondary600 tracking-wide text-sm'>Connect Deep with the Wardrobe World </p>
            </div>
            <Link className="text-secondarytext font-redhatRegular text-sm border rounded-full border-secondary300 hidden md:flex gap-1 items-center px-3 py-2 hover:bg-lightgrayColor transition-all" href={'/blog'}>
              View More <ArrowRight className='inline-block text-secondarytext w-5 h-5' />

            </Link>
          </div>

          <div className="block md:flex justify-between gap-3 mb-5 md:mb-0  whitespace-nowrap md:whitespace-normal overflow-auto md:overflow-hidden">
            {wardrobeBlogsData.map((item, index) => (
              <div
                key={index}
                className='w-80 md:w-1/3 inline-block mr-3 md:mr-0 whitespace-normal align-top'
              >
                <a className='block' href={item.href}>
                  <WsStaticImage
                    src={item.img}
                    width={300}
                    height={100}
                    alt={item.alt}
                    className='w-full h-auto mb-2 rounded-sm'
                  />
                  <p className='text-secondarytext font-redhatMedium text-font15 tracking-wide'>{item.title}</p>
                </a>
              </div>
            ))}
          </div>
          <Link className="text-secondarytext font-redhatRegular text-sm border rounded-full border-secondary300 flex justify-center md:hidden gap-1 items-center px-3 py-2 hover:bg-lightgrayColor transition-all text-center" href={'/blog'}>
            View More <ArrowRight className='inline-block text-secondarytext w-5 h-5' />

          </Link>
        </div>
      </section>
    </>
  );
};

export default WardrobeBlogs;
