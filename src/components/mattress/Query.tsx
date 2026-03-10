
import React from 'react';
import CustomLink from '@/components/CustomLink';
import WsImage from '@/components/common/WsImage';

export default function Query() {
  const data = [
    {
      image: 'data/ws-nextjs/mattress-new/find-your-mattress.jpg',
      href: 'https://www.woodenstreet.com/mattress-buying-guide',
      query: 'Can’t Find Your Mattress?',
      desc: 'Everything you must know before choosing your mattress',
      btn: 'Know Before You Buy',
    },
    {
      image: 'data/ws-nextjs/mattress-new/mattress-guide.jpg',
      href: 'https://www.woodenstreet.com/blog/mattress-size-guide',
      query: 'Mattress Size guide',
      desc: 'Find the right size for your body room and sleep style.',
      btn: 'VIEW SIZE GUIDE',
    }
  ];
  return (
    <div className="container-fluid">
      <div className="py-7 md:py-14">
        <div className="flex flex-col gap-4 md:flex-row md:justify-center md:gap-10 pt-6 md:pt-0">
          {data.map((item, index) => (
            <CustomLink
              key={index}
              href={item.href}
              className="relative rounded-radius6"
            // onClick={(e) => {
            //   if (index === 0) {
            //     e.preventDefault();
            //     setOpen(true);
            //   }
            // }}
            >
              <WsImage
                src={item.image}
                alt={item.query}
                width={100}
                height={100}
                className="w-full h-full object-cover rounded-sm group-hover:brightness-110 transition-all duration-200"
              />

              <div className='absolute bottom-2 left-2 pl-4 md:pl-7 pb-5 md:pb-10'>
                <p className='text-white font-redhatSemibold text-xl md:text-2xl tracking-wide mb-1'>{item.query}</p>
                <p className='text-white font-redhatRegular text-sm md:text-font15 tracking-wide'>{item.desc}</p>
                <span className='text-white font-redhatMedium tracking-wide uppercase text-sm md:text-base rounded-sm bg-penguinColor hover:bg-blue-900 py-2 px-4 text-center transition-colors duration-200 inline-block mt-3'>{item.btn}</span>
              </div>
            </CustomLink>
          ))}
        </div>

      </div>
    </div>
  );
}
