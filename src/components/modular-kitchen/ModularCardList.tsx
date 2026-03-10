import { Button } from '@/components/ui/button';
import { AppDispatch } from '@/store';
import { getKitchenProduct } from '@/store/features/commonSlice';
import { setConsultationModalState } from '@/store/modal/consultationModalSlice';
import React, { useCallback, useEffect, useMemo, useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import WsHttpsImage from '../common/WsStaticImage/WsHttpsImage';
import CustomLink from '../CustomLink';
import { useRouter } from 'next/router';

// Category mapping for better maintainability
const CATEGORY_MAP: Record<string, string> = {
  island: 'island',
  'l-shape': 'lshaped',
  'u-shape': 'ushaped',
  parallel: 'parallel',
  straight: 'straight',
};

const ITEMS_PER_PAGE = 7;
const LOAD_DELAY = 1000; // 2 seconds

export default function ModularCardList() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const [allKitchenData, setAllKitchen] = useState<any[]>([]);
  const [displayedItems, setDisplayedItems] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerTarget = useRef<HTMLDivElement>(null);
  const slug = router?.asPath || "";

  // Memoize category determination
  const category = useMemo(() => {
    if (!slug) return 'all';
    for (const [key, value] of Object.entries(CATEGORY_MAP)) {
      if (slug.includes(key)) return value;
    }
    return 'all';
  }, [slug]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result: any = await dispatch(getKitchenProduct(category));
        if (result?.payload?.code === 200) {
          const fetchedData = result?.payload?.data?.data || [];

          // Reset state whenever category changes
          setAllKitchen(fetchedData);
          setDisplayedItems(fetchedData.slice(0, ITEMS_PER_PAGE));
          setCurrentPage(1);
          setHasMore(fetchedData.length > ITEMS_PER_PAGE);

          // Reset loading
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Fetch failed:", error);
      }
    };

    fetchData();
  }, [category, dispatch]);

  const loadMoreItems = useCallback(() => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);

    setTimeout(() => {
      const nextPage = currentPage + 1;
      const startIndex = currentPage * ITEMS_PER_PAGE;
      const endIndex = startIndex + ITEMS_PER_PAGE;
      const newItems = allKitchenData.slice(startIndex, endIndex);

      if (newItems.length > 0) {
        setDisplayedItems(prev => [...prev, ...newItems]);
        setCurrentPage(nextPage);
        setHasMore(endIndex < allKitchenData.length);
      } else {
        setHasMore(false);
      }

      setIsLoading(false);
    }, LOAD_DELAY);
  }, [currentPage, allKitchenData, isLoading, hasMore]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    if (!observerTarget.current) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore && !isLoading) {
        loadMoreItems();
      }
    });

    const target = observerTarget.current;
    observer.observe(target);

    return () => observer.disconnect();
  }, [loadMoreItems, category]);

  const handleTalkToDesigner = useCallback(() => {
    dispatch(
      setConsultationModalState({
        sourceId: 80,
        notes: 'Lead from CTA Label: Get Started',
      })
    );
  }, [dispatch]);

  const renderPromoBanner = useCallback((groupIndex: number) => {
    const isEvenGroup = groupIndex % 2 === 0;

    if (isEvenGroup) {
      return (
        <div className="wdCol-lg-4 wdCol-md-4 wdCol-sm-6 group">
          <div className="bg-no-repeat relative bg-cover bg-center pt-24 pb-6 rounded-md md:bg-bottom md:pt-40 md:pb-12 bg-[url('/images/interior-new/kitchenbanner.png')]">
            <div className="text-center left-2 right-2 bottom-8 tracking-wide">
              <p className="text-xl md:text-3xl md:px-5 font-redhatMedium text-white">
                Need a new look for your space?
              </p>
              <p className="text-xs md:text-base font-redhatRegular text-white mt-1">
                Makes interior design impossibly easy
              </p>
              <Button
                onClick={handleTalkToDesigner}
                className="mt-4 bg-primaryBg text-white px-6 py-2 rounded-full group-hover:bg-primary700 font-redhatRegular tracking-wide"
              >
                Talk To A Designer
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="wdCol-lg-4 wdCol-md-4 wdCol-sm-6 group">
        <div className="bg-no-repeat relative bg-cover bg-bottom pt-24 pb-10 rounded-xl md:bg-bottom md:pt-44 md:pb-12 bg-[url('/images/interior-new/pricecalcbanner.png')]">
          <div className="text-center left-2 right-2 bottom-8 tracking-wide">
            <p className="text-xl md:text-3xl font-redhatMedium text-white">
              Kitchen Price Estimator
            </p>
            <p className="text-xs md:text-base font-redhatRegular text-white mt-1 px-5">
              Get an instant cost estimate for your modular kitchen — customized to your layout, materials, and finishes.
            </p>
            <CustomLink
              href="/modular-kitchen-cost-calculator"
              target="_blank"
              className="mt-4 inline-block w-auto bg-primaryBg text-white px-6 py-2 rounded-full group-hover:bg-primary700 font-redhatRegular tracking-wide transition-all"
            >
              Calculate now
            </CustomLink>
          </div>
        </div>
      </div>
    );
  }, [handleTalkToDesigner]);

 

  return (
    <section className='bg-lightgrayColor py-8 md:pb-10'>
      <div className="container-fluid">
        <div className="wdRow wdg-3">
          {displayedItems?.map((item: any, i: number) => {
            const groupIndex = Math.floor(i / 4);
            const shouldInsertBanner = (i + 1) % 4 === 0;

            return (
              <React.Fragment key={`key-${item.id}-${i}`}>
                <div className="wdCol-lg-4 wdCol-md-4 wdCol-sm-6">
                  <div className='bg-white p-1 shadow-md rounded-sm group cursor-pointer'>
                    <div className='group relative'>
                      <figure className='overflow-hidden rounded-sm relative mb-2'>
                        <WsHttpsImage
                          src={`${process.env.NEXT_PUBLIC_IMAGE_BASE_URL?.replaceAll('cache/', '')}${item?.image}`}
                          quality={75}
                          width={810}
                          height={702}
                          className='w-full h-full md:h-80 object-cover rounded-sm scale-100 group-hover:brightness-105 group-hover:scale-110 transition-all ease-in-out duration-200'
                          alt={`${item.name} - Wooden street`}
                          loading={i < 6 ? 'eager' : 'lazy'}
                        />
                      </figure>
                      <CustomLink href={`/modular-kitchen-designs/${item.slug}`} className='bg-primaryBg text-white text-sm font-redhatMedium tracking-wide rounded-full px-4 py-2 mx-auto text-center max-w-32 absolute bottom-14 md:bottom-0 left-0 right-0 md:hidden group-hover:bottom-14 group-hover:block'>
                        Quick View
                      </CustomLink>
                      <p className='font-redhatMedium text-sm tracking-wide text-secondarytext pb-1 px-0.5'>
                        {item.name}
                      </p>
                    </div>
                  </div>
                </div>
                {shouldInsertBanner && renderPromoBanner(groupIndex)}
              </React.Fragment>
            );
          })}
        </div>

        {/* Loading Spinner */}
        {isLoading && (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primaryBg"></div>
          </div>
        )}

        {/* Intersection Observer Target */}
        <div ref={observerTarget} className="h-4" />

        {/* End of List Message */}
        {!hasMore && displayedItems.length > 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500 font-redhatRegular">
              You've reached the end of the list
            </p>
          </div>
        )}
      </div>
    </section>
  );
}