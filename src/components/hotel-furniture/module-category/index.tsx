import Link from 'next/link';
import React, { } from 'react';
import moduleCategoryStyle from './style.module.scss';
import { ArrowRight } from 'lucide-react';
import { hotelproductsData } from '../hotel-products/Products';
import ProductUICard from '../hotel-products/ProductUICard';

const ModuleCategory = () => {
  return (
    <>
      <section className={`${moduleCategoryStyle.moduleCategorySection} py-10 md:py-20 border-secondary200 border-b `}>
        <div className='container-fluid mx-auto'>
          <div className='md:flex justify-between items-center pb-5 md:pb-10 px-3'>
            <div>
              <h2 className='font-pangrammedium text-center md:text-left  text-font20 md:text-font24 tracking-wide text-secondarytext'>Explore Popular Categories</h2>
              <p className='font-pangramregular text-secondary600 text-center md:text-left tracking-wide mt-1 text-font13 md:text-font15'>Create The Best Of Beauty and Comfort for Your Space</p>
              <span className='w-20 mx-auto md:ml-0 border border-primaryBg block mt-3'></span>
            </div>
            <Link href='/hotel-furniture/hotel-products' className='hidden py-2 px-4 font-pangrammedium text-secondary600 border-secondary400 rounded-radius15 text-font14 md:flex items-center gap-2 border hover:bg-lightgrayColor'>
              View All
              <ArrowRight className='text-secondary600 w-5 h-5 font-pangramregular'></ArrowRight>
            </Link>
          </div>


          <div className="flex flex-wrap justify-start gap-3 md:gap-0">
            {hotelproductsData?.slice(0, 8).map((data) => (
              <ProductUICard key={data.id} data={data} />
            ))}
          </div>
          <Link href='/hotel-furniture/hotel-products' className='md:hidden py-2 px-4 font-pangrammedium text-secondary600 border-secondary400 rounded-radius15 text-font14 flex mt-5 justify-center mx-auto max-w-60 items-center gap-2 border hover:bg-lightgrayColor'>
            View All
            <ArrowRight className='text-secondary600 w-5 h-5 font-pangramregular'></ArrowRight>
          </Link>
        </div>
      </section>
    </>
  );
};

export default ModuleCategory;
