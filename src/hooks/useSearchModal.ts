import { decodeHTMLEntities } from '@/utils/common';
import he from 'he';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
interface Suggestion {
  uniqueId: string;
  autosuggest: string;
}

interface PopularProduct {
  id: string;
  url: string;
  image: string;
  alt: string;
  title: string;
  sellingPrice: number;
  price: number | null;
}

export function useSearchModal(open?: boolean, handleModal?: () => void) {
  const router = useRouter();

  const [query, setQuery] = useState('');
  const [hoverQuery, setHoverQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [popularProducts, setPopularProducts] = useState<PopularProduct[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(open);
  const [showAll, setShowAll] = useState(false);

  const MAX_VISIBLE = 5;
  const visibleSuggestions = showAll
    ? suggestions
    : suggestions.slice(0, MAX_VISIBLE);

  const handleRecentSearch = (searchTerm: string, onSearch?: boolean) => {
    if (onSearch) return;
    if (searchTerm.length > 50) return;
    const stored: string[] = JSON.parse(
      localStorage.getItem('recentSearches') || '[]'
    );
    const updated = [
      searchTerm,
      ...stored.filter((item) => item !== searchTerm),
    ].slice(0, 5);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  const navigateToSearch = async (
    searchTerm: string,
    onSearch?: boolean,
    uniqueSearch?: string,
    trendingSearch?: boolean
  ) => {
    setIsModalOpen(false);
    handleRecentSearch(searchTerm.trim(), onSearch);
    console.log(uniqueSearch, 'onSearch');

    try {
      const resp = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/search/${uniqueSearch?.toLowerCase()}`
      );
      console.log('resp', resp);
      const data = resp.ok ? await resp.json() : null;
      const { keyword, new_url, url } = data.data;

      if (new_url || keyword || url) {
        router.push(
          `${process.env.NEXT_PUBLIC_BASE_URL}/${new_url || url || keyword}`
        );
      } else if (trendingSearch === true) {
          router.push(`${process.env.NEXT_PUBLIC_BASE_URL}${searchTerm}`);
        } else {
        router.push(
          `/search?search=${encodeURIComponent(searchTerm.trim().toLowerCase())}`
        );
      }
    } catch (error) {
      if (
        searchTerm?.toLowerCase().startsWith('https') ||
        searchTerm?.toLowerCase().startsWith('http')
      ) {
        window.location.href = encodeURI(searchTerm.trim().toLowerCase());
      } else if (trendingSearch === true) {
        //  href={`${process.env.NEXT_PUBLIC_BASE_URL}${item.url}`}
        router.push(`${process.env.NEXT_PUBLIC_BASE_URL}${searchTerm}`);
      } else {
        router.push(
          `/search?search=${encodeURIComponent(searchTerm.trim().toLowerCase())}`
        );
      }
    }

    // if (onSearch) {
    //   if (searchTerm.includes("https://www.woodenstreet.com/")) {
    //     router.push(`${process.env.NEXT_PUBLIC_BASE_URL}/${searchTerm.replace("https://www.woodenstreet.com/", "")}`);
    //   } else {
    //     router.push(`${process.env.NEXT_PUBLIC_BASE_URL}/${searchTerm}`);
    //   }

    // } else {

    // }
    handleModal?.();
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    handleModal?.();
  };

  const handleEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && query.trim().length > 0) {
      e.preventDefault();
      console.log('suggestions', suggestions);
      navigateToSearch(query.trim(), false, suggestions[0]?.autosuggest);
    }
  };

  useEffect(() => {
    setIsModalOpen(open);
    setQuery('');
  }, [open]);

  useEffect(() => {
    const fetchSuggestions = async () => {
      setSuggestions([]);
      setPopularProducts([]);
      const trimmedQuery = query.trim();
      if (trimmedQuery.length < 2) return;

      const baseUrl = `${process.env.NEXT_PUBLIC_UNBXD_API_URL}/autosuggest`;
      const params = new URLSearchParams({
        q: trimmedQuery,
        'popularProducts.count': '4',
        'popularProducts.fields':
          'title,sellingPrice,imageUrl,price,discount,flat_off,badge,badge1,productUrl,alt',
        'inFields.count': '5',
        'keywordSuggestions.count': '5',
        'promotedSuggestion.count': '5',
        'popularProducts.sort': 'popularity(uniqueId)desc',
      });

      const searchApi = `${process.env.NEXT_PUBLIC_UNBXD_API_URL}/search`;
      const searchApiParams = new URLSearchParams({
        q: trimmedQuery,
        rows: '4',
        fields:
          'title,sellingPrice,imageUrl,price,discount,flat_off,badge,badge1,productUrl,alt',
      });

      try {
        const res = await fetch(`${baseUrl}?${params}`);
        const data = await res.json();

        const allowedDoctypes = [
          'PROMOTED_SUGGESTION',
          'TOP_SEARCH_QUERIES',
          'KEYWORD_SUGGESTION',
          'IN_FIELD',
        ];

        const seen = new Set<string>();

        const filteredSuggestions: Suggestion[] = (
          data?.response?.products || []
        )
          .filter((item: any) => allowedDoctypes.includes(item.doctype))
          .sort(
            (a: any, b: any) =>
              allowedDoctypes.indexOf(a.doctype) -
              allowedDoctypes.indexOf(b.doctype)
          )
          .map((item: any) => ({
            uniqueId: item.uniqueId,
            autosuggest: he
              .decode(he.decode(decodeHTMLEntities(item.autosuggest)))
              .replaceAll('amp;', ''),
          }))
          .filter((item: any) => {
            if (seen.has(item.autosuggest.toLowerCase())) return false;
            seen.add(item.autosuggest.toLowerCase());
            return true;
          })
          .slice(0, 9);
        const popular: PopularProduct[] = (data?.response?.products || [])
          .filter((item: any) => item.title)
          .slice(0, 6)
          .map((item: any) => ({
            id: item.uniqueId,
            url: item.productUrl,
            image: item.imageUrl[0],
            alt: item.alt,
            title: item.title,
            sellingPrice: item.sellingPrice - (item.flat_off || 0),
            price: item.discount !== 0 ? item.price : null,
          }));

        setSuggestions(filteredSuggestions);
        setPopularProducts(popular);
        if (popular.length == 0) {
          const resSearch = await fetch(`${searchApi}?${searchApiParams}`);
          const dataSearch = await resSearch.json();
          if (dataSearch?.response?.numberOfProducts) {
            const fallBackpopular: PopularProduct[] = (
              dataSearch?.response?.products || []
            ).map((item: any) => ({
              id: item.uniqueId,
              url: item.productUrl,
              image: item.imageUrl[0],
              alt: item.alt,
              title: item.title,
              sellingPrice: item.sellingPrice - (item.flat_off || 0),
              price: item.discount !== 0 ? item.price : null,
            }));
            setPopularProducts(fallBackpopular);
          }
        }
      } catch (err) {
        console.error('Error fetching suggestions:', err);
      }
    };

    fetchSuggestions();
  }, [query]);

  useEffect(() => {
    const fetchHoverQuerySuggestions = async () => {
      const trimmedQuery = hoverQuery.trim();
      if (trimmedQuery.length < 2) return;
      const baseUrl = `${process.env.NEXT_PUBLIC_UNBXD_API_URL}/autosuggest`;
      const params = new URLSearchParams({
        q: trimmedQuery,
        'popularProducts.count': '4',
        'popularProducts.fields':
          'title,sellingPrice,imageUrl,price,discount,flat_off,badge,badge1,productUrl,alt',
        'inFields.count': '15',
        'keywordSuggestions.count': '15',
        'popularProducts.sort': 'popularity(uniqueId)desc',
      });

      const searchApi = `${process.env.NEXT_PUBLIC_UNBXD_API_URL}/search`;
      const searchApiParams = new URLSearchParams({
        q: trimmedQuery,
        rows: '4',
        fields:
          'title,sellingPrice,imageUrl,price,discount,flat_off,badge,badge1,productUrl,alt',
      });

      try {
        const res = await fetch(`${baseUrl}?${params}`);
        const data = await res.json();

        const popular: PopularProduct[] = (data?.response?.products || [])
          .filter((item: any) => item.title)
          .slice(0, 6)
          .map((item: any) => ({
            id: item.uniqueId,
            url: item.productUrl,
            image: item.imageUrl[0],
            alt: item.alt,
            title: item.title,
            sellingPrice: item.sellingPrice - (item.flat_off || 0),
            price: item.discount !== 0 ? item.price : null,
          }));

        setPopularProducts(popular);
        if (popular.length == 0) {
          const resSearch = await fetch(`${searchApi}?${searchApiParams}`);
          const dataSearch = await resSearch.json();
          if (dataSearch?.response?.numberOfProducts) {
            const fallBackpopular: PopularProduct[] = (
              dataSearch?.response?.products || []
            ).map((item: any) => ({
              id: item.uniqueId,
              url: item.productUrl,
              image: item.imageUrl[0],
              alt: item.alt,
              title: item.title,
              sellingPrice: item.sellingPrice - (item.flat_off || 0),
              price: item.discount !== 0 ? item.price : null,
            }));
            setPopularProducts(fallBackpopular);
          }
        }
      } catch (err) {
        console.error('Error fetching suggestions:', err);
      }
    };

    fetchHoverQuerySuggestions();
  }, [hoverQuery]);
  return {
    isModalOpen,
    setIsModalOpen,
    query,
    setQuery,
    suggestions,
    popularProducts,
    visibleSuggestions,
    showAll,
    setShowAll,
    navigateToSearch,
    handleCloseModal,
    handleEnter,
    setHoverQuery,
  };
}