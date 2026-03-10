import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const CalculateBanner = () => {
  return (
    <>
      <div className='container-fluid'>
        <Link href={'/modular-kitchen-cost-calculator'} className='my-10 hidden md:block rounded-sm' target='_blank' aria-label='Kitchen Calculator Banner'>
          <Image src="/images/module-kitchen/kitchen-calculator-banner.jpg"
            width={1300}
            height={400}
            alt=''
            className='rounded-sm mx-auto'
          />
        </Link>
        {/* For Mobile */}
        <Link href={'/modular-kitchen-cost-calculator'} className='my-5 block md:hidden rounded-sm' target='_blank' aria-label='Kitchen Calculator Banner Mobile'>
          <Image src="/images/module-kitchen/kitchen-m-banner.jpg"
            width={1300}
            height={400}
            alt=''
            className='rounded-sm'
          />
        </Link>
      </div>
    </>
  );
};

export default CalculateBanner;
