import React from 'react';
import Link from 'next/link';
import mediaStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const Filter = () => {
  return (
    <>
      <div className={mediaStyle['filter-media']}>
        <div className={mediaStyle['header']}>
          <Link href="#" className={mediaStyle['back-btn']}>
            <WsStaticImage
              src={'/images/media/arrow-left.svg'}
              alt="Back"
              width={24}
              height={24}
            />
          </Link>
          <h5>Filter</h5>
        </div>
        <div className={mediaStyle['filter-body']}>
          <div className={mediaStyle['filter-main']}>
            <div className={mediaStyle['filter-name']}>
              <Link href="#" className={mediaStyle['active']}>
                By Topic
                <WsStaticImage
                  src={'/images/media/check.svg'}
                  alt="Check"
                  width={17}
                  height={17}
                />
              </Link>
              <Link href="#">Years</Link>
            </div>
            <div className={mediaStyle['filter-content']}>
              <label htmlFor="filter1">
                <input type="radio" id="filter1" name="filter" />
                Most Recent
              </label>
              <label htmlFor="filter2">
                <input type="radio" id="filter2" name="filter" />
                Oldest
              </label>
              <label htmlFor="filter3">
                <input type="radio" id="filter3" name="filter" />
                Maximum Views
              </label>
              <label htmlFor="filter4">
                <input type="radio" id="filter4" name="filter" />
                Minimum Views
              </label>
            </div>
          </div>
        </div>
        <div className={mediaStyle['footer']}>
          <div className={mediaStyle['footer-group']}>
            <Link href="#" className={mediaStyle['cancle-btn']}>
              Close
            </Link>
            <Link href="#" className={mediaStyle['save-btn']}>
              Apply
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Filter;
