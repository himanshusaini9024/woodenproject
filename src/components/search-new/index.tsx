import React from 'react';
import ProductCard from './productCard';
import SidebarFilter from './sidebar/SidebarFilter';
import styles from './style.module.scss';

interface SearchNewPageProps {
  data: {
    searchMetaData?: {
      queryParams?: {
        q?: string;
      };
    };
    response?: {
      numberOfProducts?: number;
      products?: any[];
    };
    stats?: any;
  };
  sideBarFilter: any;
  handleFilterChange: (
    filterKey: string,
    filterValue: string,
    filterName: string
  ) => void;
  filters: any;
  isChecked: any;
  setSortBy: (value: string) => void;
  sortBy: string;
  isMobile: boolean;
  onProductClick: (url: string) => void;

}

const SearchNewPage: React.FC<SearchNewPageProps> = ({
  data,
  sideBarFilter,
  handleFilterChange,
  filters,
  isChecked,
  setSortBy,
  sortBy,
  isMobile,
  onProductClick
  }) => {
  return (
    <>
      <section className={styles.fabricsofasection}>
        <div className="container-1100">
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles['fabric-sofa-heading']}>
                <h2 className='font-pangrammedium text-font20 text-secondarytext !m-0'>
                  Search Result For{' '}
                  {`"${data?.searchMetaData?.queryParams?.q ?? 'Search'}"`}
                </h2>
                <p className='font-pangramregular text-sm text-secondary700'>{data?.response?.numberOfProducts} + Results</p>
              </div>
              <div></div>
            </div>
          </div>
        </div>
      </section>
      <div className='category-main bg-lightgrayColor md:p-0 px-1'>
        <div className={`${styles['search-wrapper']} container-fluid `}>
          <SidebarFilter
            data={sideBarFilter}
            stats={data.stats}
            onFilterChange={handleFilterChange}
            filters={filters}
            isChecked={isChecked}
            isMobile={isMobile}
            setSortBy={setSortBy}
            sortBy={sortBy}
          />

          <ProductCard
            productData={data?.response?.products}
            setSortBy={setSortBy}
            sortBy={sortBy}
            isMobile={isMobile}
            onProductClick={onProductClick}
          />

        </div>
      </div>
    </>
  );
};

export default SearchNewPage;
