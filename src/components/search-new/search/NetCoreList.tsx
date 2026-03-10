import React, { useEffect, useState } from 'react'
import styles from '@/layout/components/Header/Autocomplete/style.module.scss';
import Link from 'next/link';
import { trendingSearches } from './searchData';
interface Suggestion {
    uniqueId: string;
    autosuggest: string;
}
interface SuggestionListProps {
    suggestions: Suggestion[];
    navigateToSearch: (searchTerm: string, onSearch?: boolean, uniqueSearch?: string) => void;
    query: string;
    setShowDropdown:any;
    showDropdown:any;
}

export const NetCoreList: React.FC<SuggestionListProps> = ({ suggestions, navigateToSearch, query,setShowDropdown,showDropdown }) => {
    const [recentSearches, setRecentSearches] = useState<string[]>([]);


    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem('recentSearches') || '[]');
        const filtered = stored.filter((item: string) => item.length <= 50);
        setRecentSearches(filtered);
    }, [query]);
    if (suggestions.length == 0) {
        return <div className={`${styles.TopSearchesBox} ${!showDropdown ? styles.hidden : ''}`}>
            <div className={styles.treding}>
                <div className={styles.titlesm}>
                    Recent View
                </div>
                <ul className={styles.resent}>
                    {recentSearches?.map((search, i) => (
                        <li key={i} className='block p-3'>
                            <span onClick={() => navigateToSearch(search)} className='block text-secondary600 font-robotoregular tracking-wide'>
                                {search}
                            </span>
                        </li>
                    ))}
                </ul>
                <div className={styles.titlesm}>Trending Searches</div>
                <div className={`${styles.mostSearches} flex flex-wrap`}>
                    {trendingSearches.map((item, i) => (
                        <React.Fragment key={i}>
                            <Link
                                href={`${process.env.NEXT_PUBLIC_BASE_URL}${item.url}`}
                            >
                                {item.name}
                            </Link>
                            <br />
                            <br />
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </div>;
    }
    return (
        <div className={styles.dropdown}>
            <ul>
                {suggestions.map((sug: any, index: number) => {
                    const cleanText = sug.autosuggest?.includes('|') ? sug.autosuggest.split('|')[1].trim() : sug.autosuggest;
                    const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                    const highlightedText = cleanText.replace(
                        new RegExp(`(${escapedQuery})`, 'gi'),
                        '<b class="!font-pangrammedium !text-secondarytext !font-medium">$1</b>'
                    );
                    return (
                        <li key={sug.uniqueId} data-unxAsType="KEYWORD_SUGGESTION" data-unxAsSugg={cleanText} data-unxAsPrank={index} className='md:ml-0 ml-3'>
                            <p className={`${styles.option} !py-0 ${suggestions.length === 1 ? styles.mb10 : ''}`} onClick={() => {
                                setShowDropdown(false);
                                if (sug.url) {
                                    navigateToSearch(sug.url, true)
                                } else {
                    navigateToSearch(cleanText, false, sug?.autosuggest);
                                }
                            }}>
                                <span
                                    className="block p-2 !rounded-none text-font14 capitalize text-secondary600 group-hover:text-primarybg"
                                    dangerouslySetInnerHTML={{ __html: highlightedText }}
                                />
                            </p>
                        </li>
                    );
                })}
            </ul>
        </div>
    )
}
