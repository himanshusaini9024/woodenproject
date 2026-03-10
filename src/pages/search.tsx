import HocHead from '@/components/HOC/HocHead';
import BreadCrumb from '@/components/common/bread-crumb';
import SearchNewPage from '@/components/search-new';
import SearchError from '@/components/search/notFound';
import Layout from '@/layout/Layout';
import { trackEvent } from '@/utils/webEngage';
import { getCookie } from 'cookies-next';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/router';
import { ReactElement, useCallback, useEffect, useRef, useState } from 'react';
import { isMobile } from 'react-device-detect';
const cleanSearchQuery = (query: any) => {
  const decodedQuery = decodeURIComponent(query);
  const cleanedQuery = decodedQuery.replace(/[^a-zA-Z0-9\s]/g, '');
  return cleanedQuery;
};

const convertObjectToQueryString = (filters: any) => {
  return Object.entries(filters)
    .map(([key, value]) => `${key}:${String(value)}`)
    .join(' AND ');
};
// &filter=brand_uFilter:("Nike" OR "Adidas") AND material_uFilter:("leather" OR "cotton")

const SearchNew = () => {
  const [data, setData] = useState<any[]>([]);
  const [isError, setIsError] = useState(false);
  const [sideBarFilters, setSideBarFilters] = useState<any>({});
  const [selectedFilters, setselectedFilters] = useState<any>({});
  const params = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(
    cleanSearchQuery(params.get('search'))?.trim() || '*'
  );
  const [filters, setFilters] = useState<string[]>([]);
  const [parentfilters, setFiltersParent] = useState<any>({});
  const [colorObjcheck, setcolorObjcheck] = useState<any>({});
  const [sortBy, setSortBy] = useState<any>('recommended');
  const router = useRouter();
  const isBlank = !sideBarFilters || Object.keys(sideBarFilters).length === 0;

  useEffect(() => {
    const newSearchQuery = cleanSearchQuery(params.get('search'))?.trim() || '*';
    if (!sessionStorage.getItem('searchData')) {
      restoredOnce.current = false;
      setSearchQuery(newSearchQuery);
      setFilters([]);
      setselectedFilters({});
      setSortBy('recommended');
      setFiltersParent({});
      setSideBarFilters({});
    }
  }, [params.get('search')]);

  const fetchData = useCallback(async () => {
    if (!searchQuery) return;
    setIsError(false);
    const rows = 100;
    const userId = getCookie('unbxd.userId');
    const baseUrl = `${process.env.NEXT_PUBLIC_UNBXD_API_URL}/search`;
    const queryString = convertObjectToQueryString(filters);

    const buildApiUrl = (page = 1) => {
      const params = new URLSearchParams({
        q: searchQuery,
        rows: rows.toString(),
        filter: queryString,
        stats: 'sellingPrice',
        uid: userId || '',
      });

      if (page > 1) params.append('page', page.toString());
      if (sortBy && sortBy !== 'recommended' && (sortBy !== 'sellingPrice asc' || data?.response?.numberOfProducts < 100)) {
        params.append('sort', sortBy);
      }
      return `${baseUrl}?${params.toString()}`;
    };
    try {
      const response = await fetch(buildApiUrl());
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      const result = await response.json();
      const numberOfProducts = result?.response?.numberOfProducts || 0;

      if (numberOfProducts == 0) {
        setIsError(true);
        return;
      }

      if (numberOfProducts === 1 && params.get('key')) {
        const productUrl = result?.response?.products?.[0]?.productUrl;
        if (productUrl) router.push(productUrl);
        return;
      }



      if (numberOfProducts > 100 && sortBy === 'sellingPrice asc') {

        const response2 = await fetch(buildApiUrl(2));
        if (!response2.ok) throw new Error(`Page 2 HTTP error: ${response2.status}`);

        const result2 = await response2.json();
        const merged = [
          ...(result?.response?.products || []),
          ...(result2?.response?.products || []),
        ];

        const sorted = merged.sort((a, b): any => {
          if (sortBy === 'sellingPrice asc') {
            const aPrice = parseFloat(a.sellingPrice || 0);
            const bPrice = parseFloat(b.sellingPrice || 0);
            if (aPrice !== bPrice) return aPrice - bPrice;

            const aSorting = parseInt(a.sorting || 0);
            const bSorting = parseInt(b.sorting || 0);
            return bSorting - aSorting;
          }
        });

        result.response.products = sorted;
      }
      // else {
      //   //Default case: just sorting descending
      //   const sorted = result?.response?.products.sort((a, b): any => {
      //     const aSorting = parseInt(a.rating || 0);
      //     const bSorting = parseInt(b.rating || 0);
      //     return bSorting - aSorting;
      //   })
      //   result.response.products = sorted;
      // }

      if (result?.didYouMean) {
        setSearchQuery(result?.didYouMean[0]?.suggestion);
      }

      setData(result || []);
      if (result?.facets && isBlank) {
        setSideBarFilters(result.facets);
      }

      const colorObj: any = {};

      if (parentfilters) {
        Object.keys(parentfilters).forEach((key) => {
          const previousValue = colorObjcheck[key];
          if (previousValue && typeof previousValue === 'object') {
            Object.keys(previousValue).forEach((subKey) => {
              colorObj[subKey] = previousValue[subKey];
            });
          }
        });
      }

      result?.facets?.range?.list?.forEach((item: any) => {
        const name = item.displayName;
        if (!parentfilters?.[name]) colorObjcheck[name] = {};

        const counts = item?.values?.counts || [];
        for (let i = 0; i < counts.length; i += 2) {
          const value = counts[i];
          const count = counts[i + 1];

          if (!parentfilters?.[name]) {
            colorObjcheck[name][value] = count;
          }
          if (!colorObj[value]) {
            colorObj[value] = count;
          }
        }
      });

      result?.facets?.text?.list?.map((item: any) => {
        if (!parentfilters[item.displayName])
          colorObjcheck[item.displayName] = {};

        item.values.map((value: any, index: any) => {
          if (index % 2 === 0) {
            if (!parentfilters[item.displayName])
              colorObjcheck[item.displayName][value] = item.values[index + 1];
            if (!colorObj[value]) colorObj[value] = item.values[index + 1];
          }
        });
      });

      setcolorObjcheck(colorObjcheck);
      setselectedFilters(colorObj);
    } catch (error: any) {
      console.error('Error fetching search data:', error.message);
      // setData([]);
    } finally {
    }
  }, [searchQuery, filters, sortBy]);

  const handleFilterChange = (
    filterKey: string,
    filterValue: string,
    filterName: string
  ) => {
    restoredOnce.current = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (!filterKey || !filterValue) return;
    // Update parent filters
    setFiltersParent((prevFilters: any) => {
      const currentParentFilter = prevFilters[filterName] ?? [];

      const updatedParentValues = currentParentFilter.includes(filterValue)
        ? currentParentFilter.filter((value: any) => value !== filterValue)
        : [...currentParentFilter, filterValue];

      if (updatedParentValues.length === 0) {
        // Remove the key from filters when no values left in the parent filter
        const { [filterName]: _, ...newFilters } = prevFilters;
        console.log('🚀 ~ setFiltersParent ~ _:', _);
        return newFilters;
      }

      return {
        ...prevFilters,
        [filterName]: updatedParentValues,
      };
    });

    // Update individual filters
    setFilters((prevFilters: any) => {
      const currentFilter = prevFilters[filterKey] ?? '';
      const currentValues = currentFilter
        .replace(/[()"]/g, '')
        .split(' OR ')
        .filter((val: any) => val.trim() !== '');

      const updatedValues = currentValues.includes(filterValue)
        ? currentValues.filter((value: any) => value !== filterValue)
        : [...currentValues, filterValue];

      if (updatedValues.length === 0) {
        const { [filterKey]: _, ...newFilters } = prevFilters;
        console.log('🚀 ~ setFilters ~ _:', _);
        return newFilters;
      }

      let finalValues = null;

      if (filterKey === 'sellingPrice') {
        const oldPrice = updatedValues?.find((item: any) =>
          item.includes('TO')
        );
        if (oldPrice) {
          finalValues = `${filterValue}`;
        } else {
          finalValues = `${updatedValues[0]} TO ${updatedValues[1]}`;
        }
      } else {
        finalValues = `(${updatedValues.map((val: any) => `"${val}"`).join(' OR ')})`;
      }
      return {
        ...prevFilters,
        [filterKey]: finalValues,
      };
    });
  };




  const restoredOnce = useRef(false);
  useEffect(() => {
    if (!sessionStorage.getItem('searchData'))
      restoredOnce.current = false;
  }, [sortBy])

  useEffect(() => {
    if (restoredOnce.current) return;

    const cachedData = sessionStorage.getItem('searchData');
    const storedSortBy = sessionStorage.getItem('sortBy');
    const storedColorObjcheck = sessionStorage.getItem('colorObjcheck');
    const storedFilters: any = sessionStorage.getItem('filters');
    const storedParentfilters = sessionStorage.getItem('parentfilters');
    const sidebar = sessionStorage.getItem('sideBarFilters');
    const selectedFilter = sessionStorage.getItem('selectedFilters');
    const scrollY = sessionStorage.getItem('searchScrollY');

    if (cachedData) {
      try {
        setData(JSON.parse(cachedData));
        if (storedColorObjcheck) setcolorObjcheck(JSON.parse(storedColorObjcheck));
        setFilters(JSON.parse(storedFilters));
        if (storedSortBy) setSortBy(storedSortBy);
        if (sidebar) setSideBarFilters(JSON.parse(sidebar));
        if (selectedFilter) setselectedFilters(JSON.parse(selectedFilter));
        if (storedParentfilters) setFiltersParent(JSON.parse(storedParentfilters));

        // Observe the DOM for layout stability before scrolling
        const observer = new MutationObserver(() => {
          requestAnimationFrame(() => {
            if (scrollY) window.scrollTo(0, parseInt(scrollY, 10));
            observer.disconnect();
          });
          sessionStorage.removeItem('searchData');
          sessionStorage.removeItem('sortBy');
          sessionStorage.removeItem('colorObjcheck');
          sessionStorage.removeItem('filters');
          sessionStorage.removeItem('parentfilters');
          sessionStorage.removeItem('searchScrollY');
        });
        observer.observe(document.body, {
          childList: true,
          subtree: true,
        });


      } catch (err) {
        console.error('Failed to restore from sessionStorage:', err);
        fetchData(); // fallback
      }
    } else {
      fetchData();
    }

    restoredOnce.current = true;
  }, [fetchData]);



  const handleProductClick = () => {

    sessionStorage.setItem('searchScrollY', window.scrollY.toString());

    sessionStorage.setItem('searchData', JSON.stringify(data));
    sessionStorage.setItem('sortBy', sortBy);
    sessionStorage.setItem('colorObjcheck', JSON.stringify(colorObjcheck));
    sessionStorage.setItem('filters', JSON.stringify(filters));
    sessionStorage.setItem('parentfilters', JSON.stringify(parentfilters));
    sessionStorage.setItem('selectedFilters', JSON.stringify(selectedFilters));
    sessionStorage.setItem('sideBarFilters', JSON.stringify(sideBarFilters));
  };


  useEffect(() => {
    if (data?.response?.numberOfProducts != null) {
      try {
        if (typeof window.webengage !== 'undefined' && window.webengage) {
          trackEvent('Product Searched', {
            "Search Keyword": searchQuery,
            "Product Count": data?.response?.numberOfProducts ?? 0,
          });
        }
      } catch (error) {
        console.error('web engage error for search', error);
      }
    }
  }, [data, searchQuery]);
  const hocHeadData = { meta: { title: 'Search Wooden Street' } };
  const breadcrumbs = [
    { label: 'Furniture', url: '/' },
    { label: 'Search', url: `/search?search=${searchQuery}` },
  ];
  if (isError) {
    return (
      <>
        <HocHead seo={hocHeadData} />
        <BreadCrumb data={{ breadcrumb: breadcrumbs }} />
        <SearchError search={searchQuery} />
      </>
    );
  }

  return (
    <>
      <HocHead seo={hocHeadData} />
      {data?.response?.numberOfProducts ? (
        <>
          <BreadCrumb data={{ breadcrumbs }} />
          <SearchNewPage
            data={data}
            setSortBy={setSortBy}
            sortBy={sortBy}
            sideBarFilter={sideBarFilters}
            handleFilterChange={handleFilterChange}
            filters={selectedFilters}
            isChecked={filters}
            checkFilter={filters}
            isMobile={isMobile}
            searchQuery={searchQuery}
            onProductClick={handleProductClick}
          />
        </>
      ) : null}
    </>
  );
};

SearchNew.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default SearchNew;