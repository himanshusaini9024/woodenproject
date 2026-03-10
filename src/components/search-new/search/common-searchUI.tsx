import React, { useState, useEffect, useRef } from 'react';
import { cancelSvg, reloadSvg, highStockSvg, search2Svg, rightArrowRoundSvg, StoreIconSearchSvg, rightArrowSvg } from './icons';
import styles from '@/components/search-new/search/style.module.scss';
import { trendingSearches, popularCategories } from '@/components/search-new/search/searchData';
import WsStaticImage from '@/components/common/WsStaticImage';
import WsHttpsImage from '@/components/common/WsStaticImage/WsHttpsImage';
import formatCurrency from '@/utils/common';
import Link from 'next/link';

interface RecentSearchesProps {
  navigateToSearch: (searchTerm: string, onSearch?: boolean , uniqueSearch?: string,trendingSearch?: boolean) => void;
  widgets?: string;
}

export const RecentSearches: React.FC<RecentSearchesProps> = ({ navigateToSearch, widgets }) => {
    const [recentSearches, setRecentSearches] = useState<string[]>([]);

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem('recentSearches') || '[]');
        const filtered = stored.filter((item: string) => item.length <= 50);
        setRecentSearches(filtered);
    }, []);

    const removeItem = (search: string) => {
        const updated = recentSearches.filter((item) => item !== search);
        localStorage.setItem('recentSearches', JSON.stringify(updated));
        setRecentSearches(updated);
    };

    // const clearAll = () => {
    //     localStorage.removeItem('recentSearches');
    //     setRecentSearches([]);
    // };

    if (recentSearches.length === 0) return null;

    if (widgets == 'home-page') {
        return (
            <div className='bg-white relative'>
                <ul className={`${styles.list} pt-2 !pb-0 shadow-md shadow-zinc-500 rounded-none absolute top-0 right-0 left-0 z-10 bg-white`}>
                    {recentSearches.map((search) => {
                        return (
                            <li key={search} className='md:ml-0 ml-3'>
                                <p className={`${styles.itemContent} flex gap-2 p-1 py-2 !mb-0.5 !md:mb-0  group hover:bg-[#f7f7f7] cursor-pointer font-pangramregular tracking-wide`}>
                                    {reloadSvg}
                                    <span onClick={() => navigateToSearch(search)} className="block text-font14 capitalize text-secondary600 group-hover:text-primarybg">
                                        {search}
                                    </span>
                                    <button className={styles.removeButton} onClick={() => removeItem(search)} aria-label="Remove item">
                                        {cancelSvg}
                                    </button>
                                </p>
                            </li>
                        );
                    })}
                </ul>
            </div>
        );
    }
    return (
        <div className={`${styles.section} pt-0 md:pt-5 bg-white`}>
            <p className={`${styles.heading} font-pangrammedium text-font18 text-secondarytext tracking-wide mb-3 px-4 md:px-0`}>
                Recent Search
            </p>
            <ul className={`${styles.list} flex gap-2 flex-wrap md:px-0 px-3`}>
                {recentSearches.map((search) => (
                    <li key={search} className={`${styles.item} bg-lightgrayColor cursor-pointer md:mb-1 mb-0 ml-0`}>
                        <p className={`${styles.itemContent} border border-secondary200 gap-1 p-1 rounded-radius3 !inline-flex items-center w-auto md:mb-1 !mb-0`}>
                            {reloadSvg}
                            <span onClick={() => navigateToSearch(search)} className={`${styles.text} flex-none md:text-sm text-font13`}>
                                {search}
                            </span>
                            <button className={styles.removeButton} onClick={() => removeItem(search)} aria-label="Remove item">
                                {cancelSvg}
                            </button>
                        </p>
                    </li>
                ))}
            </ul>
            {/* <button className={styles.clearAll} onClick={clearAll}>
                Clear All
            </button> */}
        </div>
    );

};



export const TrendingSearches: React.FC<RecentSearchesProps> = ({ navigateToSearch }) => {
    return <div className={`${styles.trendingSearches} md:pt-5 md:px-0 px-3 `}>
        <p className='!font-pangrammedium !text-font16 md:text-font18 !text-secondarytext tracking-wide mb-3 pt-4'>Trending Searches</p>
        <div className={`${styles.button} pb-5 md:pb-0`}>
            {trendingSearches.map((item) => (
                <Link key={item.name} onClick={() => navigateToSearch(item.url, true, item.url, true)} href={item.url} className='cursor-pointer text-secondary500 font-pangramregular flex item-center gap-2 border border-gray-300 px-2.5 py-1.5 rounded-sm text-xs leading-5 tracking-wide hover:bg-primary100'>
                    {highStockSvg}{item.name}
                </Link>
            ))}
        </div>
    </div>;
}

export const PopularCategoriesSearch: React.FC<RecentSearchesProps> = ({ navigateToSearch }) => {
    return <div className={styles.rightSection}>
        <div className='pt-5'>
            <p className='font-pangrammedium !text-font16 md:text-font18 text-secondarytext tracking-wide mb-3'>
                Popular Categories
            </p>
            <div className={`${styles.shopCategory} ${styles.popularCategories}`}>
                <div className={styles.grid}>
                    {popularCategories.map((categrory: any) => (
                        <div key={categrory?.url} className={styles.category}>
                            <div className={styles.imageContainer}>
                                <div onClick={() => navigateToSearch(categrory.url, true)} className={`${styles.imgCard} cursor-pointer`} >
                                    <div className={styles.img}>
                                        <WsStaticImage
                                            src={categrory.image}
                                            alt={`${categrory.name} -Woodenstreet`}
                                            width={100}
                                            height={100}
                                            loading="lazy"
                                            quality={100}
                                        />
                                    </div>
                                    <p className={styles['name']}>
                                        {categrory.name}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
        {/* <div className={styles.viewall}>
            <span onClick={() => navigateToSearch(`*`)}>
                View All {rightArrowSvg}
            </span>
        </div> */}
    </div>;
}


interface Suggestion {
    uniqueId: string;
    autosuggest: string;
}

interface SuggestionListProps {
    suggestions: Suggestion[];
    navigateToSearch: (searchTerm: string, onSearch?: boolean, uniqueSearch?: string) => void;
    setHoverQuery?: (v: string) => void;
    showAll: any;
    setShowAll: any;
    showAllUI: boolean;
    query: string;
}

export const SuggestionList: React.FC<SuggestionListProps> = ({ suggestions, navigateToSearch, showAll, setShowAll, showAllUI, query, setHoverQuery }) => {
    return (
        <div className='bg-white relative'>

            <ul className={`${styles.list} pt-2 !pb-0 shadow-md shadow-zinc-500 rounded-none absolute top-0 right-0 left-0 z-10 bg-white`}>

                {suggestions.map((sug, index) => {
                    const cleanText = sug.autosuggest?.includes('|') ? sug.autosuggest.split('|')[1].trim() : sug.autosuggest;
                    const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                    const highlightedText = cleanText.replace(
                        new RegExp(`(${escapedQuery})`, 'gi'),
                        '<b class="!font-pangrammedium !text-secondarytext !font-medium">$1</b>'
                    );
                    return (
                        <li key={sug.uniqueId} data-unxAsType="KEYWORD_SUGGESTION" data-unxAsSugg={cleanText} data-unxAsPrank={index} className='md:ml-0 ml-3' onMouseEnter={() => setHoverQuery?.(cleanText)}>
                            <p className={`${styles.itemContent} flex gap-2 p-1 py-2 !mb-0.5 !md:mb-0  group hover:bg-[#f7f7f7] cursor-pointer font-pangramregular tracking-wide`}
                                onClick={() => navigateToSearch(cleanText, false, sug?.autosuggest)}>
                                {search2Svg}
                                <span
                                    className="block text-font14 capitalize text-secondary600 group-hover:text-primarybg"
                                    dangerouslySetInnerHTML={{ __html: highlightedText }}
                                />
                            </p>
                        </li>
                    );
                })}
                {showAllUI && <button onClick={() => setShowAll(!showAll)} className="text-sm font-pangrammedium text-primaryBg tracking-wide pl-5 md:pl-1.5 pt-2 pb-4">
                    {showAll ? "Show Less" : "Show More"}
                </button>}
            </ul>
        </div>
    );
};

interface SearchProductsListProps {
    popularProducts: any;
    navigateToSearch: (searchTerm: string, onSearch?: boolean) => void;
    query: string;
}

export const SearchProductsList: React.FC<SearchProductsListProps> = ({ navigateToSearch, popularProducts, query }) => {
    return (
        <div className='pt-5 md:px-0 px-3'>
            <h2 className='font-pangrammedium !text-font16 text-secondarytext tracking-wide mb-4 md:pt-2 !pt-0'>
                {`Top Product Matches for "${query}"`}
            </h2>
            <div className={`${styles.shopCategory} ${styles.popularProducts}`}>
                <div className={styles.grid}>
                    {popularProducts.map((product: any, index: number) => (
                        <div key={product?.id} className={styles.category} data-productId={product.id} data-srcQuery={query} data-titleAsQuery={product.title} data-prank={index} data-type={"POPULAR_PRODUCTS"}>
                            <div className={`${styles['imageContainer']} p-2 md:p-1 border border-secondary200 rounded-radius5 md:w-[98%] w-full mb-2 hover:bg-[#fff1e6] hover:border-[#fff1e6] transition-all cursor-pointer bg-white`}>
                                <div onClick={() => navigateToSearch(product?.url, true)} className={`${styles['imgCard']} flex gap-2 justify-between items-center md:pr-2`}>
                                    <div className={`${styles['img']} w-16 flex-none`}>
                                        <WsHttpsImage
                                            src={product.image}
                                            alt={`${product.alt} - Wooden street`}
                                            width={80}
                                            height={80}
                                            loading="lazy"
                                            quality={100}
                                            className='rounded-radius3 w-full'
                                        />
                                    </div>
                                    <div className="detail w-full md:space-y-1 md:self-start md:mt-1">
                                        <p className={`${styles['name']} capitalize font-pangramregular text-font14 !leading-4 md:!leading-5 !mb-0 text-secondary700 line-clamp-2 overflow-ellipsis`}>
                                            {product.title}
                                        </p>

                                        <p className={`${styles.price} ${styles.popularProductsPrice} !text-secondarytext text-font15 leading-5 font-pangrammedium tracking-wide !mb-0 !mt-0.5`}>
                                            <b className='font-pangrammedium'>{formatCurrency(product.sellingPrice)}</b>
                                            {product.price &&
                                                <del className={`${styles['off-price']} text-font13 text-secondary500 font-pangramregular ml-1`}>
                                                    {formatCurrency(product.price)}
                                                </del>
                                            }
                                        </p>
                                    </div>
                                    {rightArrowRoundSvg}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className={`${styles.viewall} hover:bg-gray-200 transition-all`}>
                <span onClick={() => navigateToSearch(query)} className='text-sm font-pangramregular'>
                    View All {rightArrowSvg}
                </span>
            </div>
        </div>
    );
};


export const SearchInput: React.FC<any> = ({ query, setQuery, handleEnter, className }) => {
    const inputRef = useRef<HTMLInputElement>(null);
    // useEffect(() => {
    //     const handleTouchStart = () => {
    //         if (document.activeElement === inputRef.current) {
    //             inputRef.current?.blur();
    //         }
    //     };

    //     window.addEventListener('scroll', handleTouchStart, { passive: true });
    //     return () => {
    //         window.removeEventListener('scroll', handleTouchStart);
    //     };
    // }, []);

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            inputRef.current?.blur();
            handleEnter(e);
        }
    };
    return (
        <input
            ref={inputRef}
            type="text"
            placeholder={`Search Products, Color & More...`}
            className={className}
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
        />
    );
}

export const ExperienceStoresSearch: React.FC<RecentSearchesProps> = ({ navigateToSearch }) => {
    return (
        <button onClick={() =>  navigateToSearch('/offline-furniture-store', true, '/offline-furniture-store', true)}className='cursor-pointer text-primaryBg flex justify-start items-center gap-1 rounded-sm'>
            {StoreIconSearchSvg}
            <p className="font-pangrammedium !text-primaryBg text-sm hover:text-primary800 !mb-0">
                100+ Experience Stores
            </p>
        </button>
    );
}
