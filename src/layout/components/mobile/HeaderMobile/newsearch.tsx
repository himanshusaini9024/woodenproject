import React, { useState, useEffect, useRef } from 'react';
import {
    RecentSearches,
    SearchInput,
    SuggestionList,
} from '@/components/search-new/search/common-searchUI';
import { cancelSvg, searchSvg } from '@/components/search-new/search/icons';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useSearchModal } from '@/hooks/useSearchModal';

export default function NewSearch() {
   // const containerRef = useRef(null); 
    const containerRef = useRef<HTMLDivElement | null>(null);
    const { ref } = useIntersectionObserver({ threshold: 0 });

    const {
        query,
        setQuery,
        handleEnter,
        visibleSuggestions,
        navigateToSearch,
        showAll,
        setShowAll,
    } = useSearchModal();
    const [isview, setIsview] = useState(false);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
                setIsview(false);
            }
        }
    
        function handleScroll() {
            setIsview(false);
        }
    
        document.addEventListener('mousedown', handleClickOutside);
        window.addEventListener('scroll', handleScroll, true); // true to capture scroll on all ancestors
    
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            window.removeEventListener('scroll', handleScroll, true);
        };
    }, []);
    return (
        <div className="w-full px-3 bg-home-gradient-two" ref={ref}>
            <div ref={containerRef}>
                {/* Input with clear/search icon */}
                <div
                    className="flex justify-center items-center gap-2 border bg-white border-gray-300 rounded-sm px-3 py-2.5"
                    onClick={() => setIsview(true)}
                >
                    <SearchInput
                        query={query}
                        setQuery={setQuery}
                        handleEnter={handleEnter}
                        className="flex-1 text-sm !text-gray-800 placeholder-gray-400 bg-white font-pangramregular outline-none"
                    />
                    {query ? (
                        <button onClick={() => setQuery('')} className="w-5 h-5 text-gray-500">
                            {cancelSvg}
                        </button>
                    ) : (
                        <div className="w-6 h-6 self-center text-gray-500">{searchSvg}</div>
                    )}
                </div>

                {/* Results */}
                <div className="space-y-4">
                    {query.trim() && query.length > 2 && (
                        <SuggestionList
                            suggestions={visibleSuggestions}
                            navigateToSearch={navigateToSearch}
                            showAll={showAll}
                            setShowAll={setShowAll}
                            showAllUI={visibleSuggestions?.length > 4}
                            query={query}
                        />
                    )}
                    {isview && query.trim().length === 0 && (
                        <RecentSearches navigateToSearch={navigateToSearch} widgets={'home-page'} />
                    )}
                </div>
            </div>
        </div>
    );
}
