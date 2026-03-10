import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const FilterSideBar = dynamic(() => import('./filter-sidebar'));
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));
interface FilterProps {
  selected: any[];
  setCity: (val: string) => void;
  setCategories: (val: string) => void;
}

const CustomerStoriesFilter: React.FC<FilterProps> = ({
  selected,
  setCity,
  setCategories,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const handleClose = () => {
    setIsOpen(false);
  };
  const handleOpen = (e: any) => {
    e.preventDefault();
    setIsOpen(true);
  };
  return (
    <>
      <div className={styles['cust-category-filter']}>
        <a
          onClick={handleOpen}
          className={`${styles['btn-primary']} btn-primary`}
        >
          <WsStaticImage
            src={'/images/customer/SortDescending.svg'}
            quality={75}
            height={24}
            width={24}
            alt="furniture"
          />
          Sort/Filter
        </a>
      </div>

      <WsSidebar
        title="Filter"
        isOpen={isOpen}
        onClose={handleClose}
        mainSideBarClass="filter-mobile-sidebar"
      >
        <FilterSideBar
          selected={selected}
          setCategories={setCategories}
          setCity={setCity}
          onClose={handleClose}
        />
      </WsSidebar>
    </>
  );
};

export default CustomerStoriesFilter;
