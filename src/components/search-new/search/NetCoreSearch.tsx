import { useSearchModal } from '@/hooks/useSearchModal';
import styles from '@/layout/components/Header/style.module.scss';
import { useEffect, useState } from 'react';
import { SearchInput } from './common-searchUI';
import { NetCoreList } from './NetCoreList';

export default function NetCoreSearch() {
    const { query, setQuery, suggestions, popularProducts, navigateToSearch, handleEnter }: any = useSearchModal();
    const [showDropdown, setShowDropdown] = useState(false);
    const [firstOption, setfirstOption] = useState(false);
    const [displayedSuggestions, setDisplayedSuggestions] = useState<any[]>([]);

    useEffect(() => {
        // const fetchAliasAndSetSuggestions = async () => {
        //     if (suggestions.length > 3) {             
        //             setDisplayedSuggestions(
        //                 suggestions.map((suggestion: any) => ({
        //                     uniqueId: suggestion.uniqueId,
        //                     autosuggest: suggestion.autosuggest,
        //                     url: null,
        //                 }))
        //             )

        //     } else {
        //         setDisplayedSuggestions(
        //             popularProducts.map((product: any) => ({
        //                 uniqueId: product.id,
        //                 autosuggest: product.title,
        //                 url: product.url,
        //             }))
        //         )
        //     }
        // }

        const fetchAliasAndSetSuggestions = async () => {
            const formattedSuggestions = suggestions.map((suggestion: any) => ({
                uniqueId: suggestion.uniqueId,
                autosuggest: suggestion.autosuggest,
                url: null,
            }));

            const formattedPopular = popularProducts.map((product: any) => ({
                uniqueId: product.id,
                autosuggest: product.title,
                url: product.url,
            }));

            // Combine both: suggestions first, then popular
console.log('res',suggestions )
            setfirstOption(formattedSuggestions[0]?.autosuggest)

            setDisplayedSuggestions([...formattedSuggestions, ...formattedPopular]);
        };

        fetchAliasAndSetSuggestions()
    }, [suggestions, popularProducts]);

    return (
        <div className={`${styles.headerSearch} cursor-pointer`} onMouseLeave={() => { setShowDropdown(false); setQuery('') }}>
            <div className='border border-gray-100 px-5 py-3 rounded-xs w-full text-secondary500' onClick={() => setShowDropdown(true)}>
                <SearchInput query={query} setQuery={setQuery} handleEnter={handleEnter} className={`${styles.input} w-full`} />
            </div>
            <button
                type="button"
                aria-label="Search"
                onClick={() => {
                    if (query.trim().length > 0) {
                        navigateToSearch(query.trim(), false, firstOption);
                    }
                }}
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="11.8487" cy="10.8962" r="7.1181" stroke="#515151" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M17 16L21 20" stroke="#515151" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>
            <NetCoreList suggestions={displayedSuggestions} navigateToSearch={navigateToSearch} query={query} setShowDropdown={setShowDropdown} showDropdown={showDropdown} />
        </div>
    )
}