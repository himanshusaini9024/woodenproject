import WsSidebar from '@/components/common/WsSidebar';
import WsStaticImage from '@/components/common/WsStaticImage';
import React from 'react';
import styles from './style.module.scss';
import { cancelSvg, leftArrowSvg, searchSvg } from '../icons';
import { useSearchModal } from '@/hooks/useSearchModal';
import { popularCategories } from '../searchData';
import { RecentSearches, SearchProductsList, SuggestionList, TrendingSearches, SearchInput, ExperienceStoresSearch } from '@/components/search-new/search/common-searchUI';
import CustomLink from '@/components/CustomLink';

interface SearchMobileProps {
  isSearchOpen: boolean;
  handleShowSearch: () => void;
  setSearchToggle: (val: boolean) => void;
  isMobile?: boolean;
}

export default function SearchSidebar({ isSearchOpen, handleShowSearch }: SearchMobileProps) {
  const { isModalOpen, query, setQuery, suggestions, popularProducts, visibleSuggestions, showAll, setShowAll, navigateToSearch, handleCloseModal, handleEnter, setIsModalOpen } = useSearchModal(isSearchOpen, handleShowSearch);
  const splitInHalf = (arr: any[]) => {
    const mid = Math.ceil(arr.length / 2);
    return [arr.slice(0, mid), arr.slice(mid)];
  };
 

  return (
    <WsSidebar
      noPad
      isOpen={isModalOpen}
      onClose={handleCloseModal}
      title={
        <React.Fragment>
          <div className={styles.searchHeader}>
            <form>
              <div className={styles.searchContainer}>
                <span className={styles['search']} onClick={handleCloseModal}>
                  {leftArrowSvg}
                </span>
                <div className={styles.searchBar}>
                  <SearchInput query={query} setQuery={setQuery} handleEnter={handleEnter} className={styles.input} />
                  {query ? <div onClick={() => setQuery('')}>{cancelSvg}</div> : searchSvg}
                </div>
              </div>
            </form>
          </div>
        </React.Fragment>
      }
    >
      <div className={styles.wrapper}>
        {query.trim() && query.length > 2 ? (
          <>
            <SuggestionList suggestions={visibleSuggestions} navigateToSearch={navigateToSearch} showAll={showAll} setShowAll={setShowAll} showAllUI={suggestions?.length > 4} query={query} />
            <SearchProductsList popularProducts={popularProducts} query={query} navigateToSearch={navigateToSearch} />
          </>
        ) : <RecentSearches navigateToSearch={navigateToSearch} />}
      </div>
      <div className='px-5 py-4 border-b border-secondary200'>
        <ExperienceStoresSearch navigateToSearch={navigateToSearch} />
      </div>
      <TrendingSearches navigateToSearch={navigateToSearch} />
      <div className={styles.wrapper}>
        <div className={styles.section}>
          <p className={`${styles['head']} !font-pangrammedium !text-font16 !text-secondarytext tracking-wide mb-3`}>Popular Categories</p>
          <div className={`${styles.content} ${styles.maincategory}`}>
          {isModalOpen &&
              splitInHalf(popularCategories).map((row: any[], i: number) => (
                <div key={i} className={styles.rowWrapper}>
                  {row.map((image: any, j: number) => (
                    <CustomLink
                      key={j}
                      href={`${process.env.NEXT_PUBLIC_BASE_URL}${image.url}`}
                      onClick={() => setIsModalOpen(false)}
                      className={styles.trendCatCard}
                    >
                      <figure>
                        <WsStaticImage
                          src={image.image}
                          alt={`${image.name} - Woodenstreet`}
                          width={100}
                          height={100}
                          priority={false}
                          quality={100}
                        />
                      </figure>
                      <p className={styles.name}>{image.name}</p>
                    </CustomLink>
                  ))}
                </div>
              ))
            }

          </div>
        </div>
      </div>
    </WsSidebar>
  );
}
