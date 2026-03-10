import { searchSvg } from './icons';
import React from 'react';
import { useSearchModal } from '@/hooks/useSearchModal';
import styles from '@/components/search-new/search/style.module.scss';
import { Command, CommandGroup, CommandList } from "@/components/ui/command"
import { PopularCategoriesSearch, RecentSearches, SearchProductsList, SuggestionList, TrendingSearches, SearchInput, ExperienceStoresSearch } from '@/components/search-new/search/common-searchUI';
import { Dialog, DialogContent, DialogDescription, DialogHeader, } from '@/components/ui/dialog';
interface Props {
  open: boolean;
  handleModal: () => void;
}

const Search: React.FC<Props> = ({ open, handleModal }) => {
  const { isModalOpen, query, setQuery, suggestions, popularProducts, visibleSuggestions, showAll, setShowAll, navigateToSearch, handleCloseModal, handleEnter,setHoverQuery }: any = useSearchModal(open, handleModal);

  return (
    <Dialog
      open={isModalOpen}
      onOpenChange={handleCloseModal}
    >
      <DialogContent className="min-w-[54rem]">
        <DialogHeader>
          <DialogDescription className="text-secondarytext font-pangramregular text-base">
            <div className='h-[600px] overflow-y-auto scrollbar-custom'>
              <div className={`${styles['container']}`}>
                <div className={styles.searchBar}>
                  {searchSvg}

                  <SearchInput query={query} setQuery={setQuery} handleEnter={handleEnter} className={styles.input} />
                  {query.trim() && suggestions.length > 0 &&
                    <>
                      <Command className="rounded-lg border shadow-md w-[98%] rounded-t-none">
                        <CommandList>
                          <CommandGroup>
                            <div className={styles.section}>
                              <SuggestionList suggestions={visibleSuggestions} navigateToSearch={navigateToSearch} showAll={showAll} setShowAll={setShowAll} showAllUI={suggestions?.length > 4} query={query} setHoverQuery={setHoverQuery}/>
                            </div>
                          </CommandGroup>
                        </CommandList>
                      </Command>
                      <div className={styles.cancelIcon} onClick={() => setQuery('')}>
                        Clear
                      </div></>}
                </div>

                <div className={styles.bottomSection}>
                  <div className={styles.leftSection}>
                    {query.trim() ? (
                      <SearchProductsList popularProducts={popularProducts} query={query} navigateToSearch={navigateToSearch} />
                    ) : (
                      <>
                        <RecentSearches navigateToSearch={navigateToSearch} />
                        <TrendingSearches navigateToSearch={navigateToSearch} />
                        <ExperienceStoresSearch navigateToSearch={navigateToSearch} />
                      </>
                    )}
                  </div>
                  {!query.trim() && <PopularCategoriesSearch navigateToSearch={navigateToSearch} />}
                </div>
              </div>
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default Search;
