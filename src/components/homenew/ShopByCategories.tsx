import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SectionHeader } from '@/components/ui/typography';
// import { AppDispatch } from '@/store';
// import { showMenu } from '@/store/features/mobileMenuSlice';
import NextImage from 'next/image';
import { useEffect, useRef, useState } from 'react';
// import { useDispatch } from 'react-redux';
import { MoreSvgIcon } from '../CommonSvg';
import CustomLinkIOS from '../CustomLinkIOS';

interface Category {
  id: number;
  name: string;
  href: string;
  image: string;
  alt: string;
  menuName: string;
  mobile:boolean
}

interface TabData {
  tabName: string;
  items: Category[];
}

interface ShopByCategoriesProps {
  isMobile: boolean;
  showTab: boolean;
  items: {
    title: string;
    headingtag?: string;
    subtitle?: string;
    items: TabData[];
  };
}

const s3path = process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;
const handleContextMenu = (e: React.MouseEvent) => {
  e.preventDefault();
};
const CategoryCard = ({
  item,
  isMobile,
  isVisible,
  tabIndex,
  openMenu,
  name,
}: {
  item: Category;
  isMobile?: boolean;
  isVisible: boolean;
  tabIndex?: number;
  openMenu?: string;
  name?: string;
}) =>
  openMenu == 'clickMenu' ? (
    <>
      <div
        onClick={() => {
          // Open menu
          document.getElementById('menutouch')?.click();

          if (name) {
            const interval = setInterval(() => {
              const sofaEl = document.getElementById(name);
              if (sofaEl) {
                const rect = sofaEl.getBoundingClientRect();

                // Check if element is visible in viewport
                if (rect.width > 0 && rect.height > 0) {
                  // Dispatch a native click
                  sofaEl.dispatchEvent(
                    new MouseEvent('click', { bubbles: true })
                  );
                  clearInterval(interval);
                }
              }
            }, 50);
          }
        }}
        className="flex flex-col items-center text-center rounded-lg group min-h-24 md:min-h-min"
      >
        <figure className="min-h-20 md:min-h-48 w-full overflow-hidden rounded-lg bg-lightgrayColor">
          {isVisible ? (
            <NextImage
              unoptimized
              priority={isMobile && tabIndex == 0 ? true : false}
              loading={isMobile && tabIndex == 0 ? 'eager' : 'lazy'}
              key={item.id}
              src={`${s3path}${item.image}`}
              alt={item.alt || item.name}
              width={isMobile ? 76 : 204}
              height={isMobile ? 76 : 204}
              onContextMenu={handleContextMenu}
              className="rounded-lg scale-[1.3] ml-0.5 md:ml-2 md:scale-[1.13] object-cover w-full h-[70px] md:h-auto my-auto mt-1 md:mt-3 md:group-hover:scale-[1.2] transition-all"
            />
          ) : (
            // Placeholder div with fixed size & bg color while image not loaded
            <div
              style={{
                width: isMobile ? 76 : 204,
                height: isMobile ? 76 : 204,
                backgroundColor: '#e2e8f0', // light gray placeholder
              }}
              className="rounded-lg ml-1 md:ml-2"
            />
          )}
        </figure>
        <span className="mt-1 md:mt-3 text-font10 tracking-wide md:tracking-wider md:text-sm md:uppercase font-redhatMedium text-secondarytext transition-all">
          {item.name}
        </span>
      </div>
    </>
  ) : (
    <>
      <CustomLinkIOS
        href={item.href}
        webengageEvent="Shop By Categories"
        webengageProps={{
          bannerIndex: item.id,
          'Banner Name': item.name,
          'Banner Category': 'Shop By Categories',
          section: 'Shop By Categories',
          Source: 'Home',
        }}
        className="flex flex-col items-center text-center rounded-lg group min-h-24 md:min-h-min"
      >
        <figure className="min-h-20 md:min-h-48 w-full overflow-hidden rounded-lg bg-lightgrayColor">
          {isVisible ? (
            <NextImage
              unoptimized

              priority={item.mobile ? true : false}
              loading={item.mobile ? 'eager' : 'lazy'}
              key={item.id}
              src={`${s3path}${item.image}`}
              alt={item.alt || item.name}
              width={isMobile ? 76 : 204}
              height={isMobile ? 76 : 204}
              onContextMenu={handleContextMenu}
              className="rounded-lg scale-[1.3] ml-0.5 md:ml-2 md:scale-[1.13] object-cover w-full h-[70px] md:h-auto my-auto mt-1 md:mt-3 md:group-hover:scale-[1.2] transition-all"
            />
          ) : (
            // Placeholder div with fixed size & bg color while image not loaded
            <div
              style={{
                width: isMobile ? 76 : 204,
                height: isMobile ? 76 : 204,
                backgroundColor: '#e2e8f0', // light gray placeholder
              }}
              className="rounded-lg ml-1 md:ml-2"
            />
          )}
        </figure>
        <span className="mt-1 md:mt-3 text-font10 tracking-wide md:tracking-wider md:text-sm md:uppercase font-redhatMedium text-secondarytext transition-all">
          {item.name}
        </span>
      </CustomLinkIOS>
    </>
  );

export default function ShopByCategories({
  items,
  isMobile,
  showTab = true,
}: ShopByCategoriesProps) {
  // const dispatch = useDispatch<AppDispatch>();
  // const handleShowMenu = () => dispatch(showMenu());
  const handleShowMenu = () => {
    document.getElementById('menutouch')?.click();
    // if (menuBtn) {
    //   menuBtn.click();
    //   console.log(':white_tick: Menu button auto-clicked!');
    // }
  };

  const validTabs = items.items.filter(
    (tab) => tab.items && tab.items.length > 0
  );
  const [activeTab, setActiveTab] = useState(validTabs[0].tabName);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(true);

  // useEffect(() => {
  //   if (!containerRef.current) return;

  //   const observer = new IntersectionObserver(
  //     ([entry]) => {
  //       if (entry.isIntersecting) {
  //         setIsVisible(true);
  //         observer.disconnect();
  //       }
  //     },
  //     { rootMargin: '100px' }
  //   );

  //   observer.observe(containerRef.current);

  //   return () => observer.disconnect();
  // }, []);

  useEffect(() => {
    setIsVisible(true);
    if (isMobile) {
      const preloadImages = () => {
        const allImages: string[] = [];
        validTabs[0].items.forEach((item) => {
          const fullSrc = `${s3path}${item.image}`;
          allImages.push(fullSrc);
        });

        allImages.forEach((src) => {
          const img = new Image();
          img.src = src; // Preloads the image into browser cache
        });
      };

      if (document.readyState === 'complete') {
        preloadImages();
      } else {
        window.addEventListener('load', preloadImages);
        return () => window.removeEventListener('load', preloadImages);
      }
    }
  }, [validTabs, isMobile]);

  if (!validTabs.length) return null;

  return (
    <div
      ref={containerRef}
      className="container-fluid px-0 mx-auto py-0 md:py-6"
    >
      {/* Title & subtitle only shown always since they're lightweight */}
      {items.title && (
        <SectionHeader className="hidden md:block text-center py-4">
          {items.title}
        </SectionHeader>
      )}
      {items.subtitle && (
        <p className="hidden md:block text-center text-secondary700 text-sm mb-4">
          {items.subtitle}
        </p>
      )}

      {showTab ? (
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          defaultValue={validTabs[0]?.tabName}
        >
          {/* Tab headers */}
          <div className="relative w-full flex items-center bg-home-gradient-three md:bg-transparent pt-1.5 md:pt-0">
            <TabsList className="md:bg-white bg-home-gradient-three md:bg-none overflow-x-auto md:mx-auto whitespace-nowrap rounded-none flex justify-start md:justify-center gap-2 scrollbar-hide px-3 py-0 h-10 md:max-w-full max-w-[calc(100%-48px)] md:w-full">
              {validTabs.map((tab) => (
                <TabsTrigger
                  key={tab.tabName}
                  value={tab.tabName}
                  className="p-2 md:px-6 md:py-1.5 text-sm border-b-2 border-transparent text-secondarytext tracking-wide font-redhatMedium rounded-none md:border md:border-secondary300 md:rounded-full data-[state=active]:bg-transparent data-[state=active]:text-primaryBg data-[state=active]:border-b-2 data-[state=active]:border-primaryBg data-[state=active]:md:border-b"
                >
                  {tab.tabName}
                </TabsTrigger>
              ))}
              <div className="pointer-events-none absolute right-12 top-0 h-full w-5 bg-gradient-to-l from-gray-100 to-transparent md:hidden" />
            </TabsList>

            <button
              onClick={handleShowMenu}
              className="absolute right-3 md:hidden"
              aria-label="Show Menu"
            >
              {MoreSvgIcon}
            </button>
          </div>

          {/* Tab content */}
          {validTabs.map((tab) => (
            <TabsContent
              key={tab.tabName}
              value={tab.tabName}
              className="mt-0 md:mt-2"
            >
              {/* Mobile → Carousel */}

              {}
              <Carousel
                opts={{
                  dragFree: true,

                  slidesToScroll: 2,
                  align: 'center',
                  containScroll: 'keepSnaps',
                }}
                orientation="horizontal"
                className="max-w-md w-full"
              >
                {tab.tabName === 'All' ? (
                  <CarouselContent className="grid md:hidden grid-rows-2 grid-cols-11 grid-flow-row gap-x-[5.5rem] md:gap-x-2 gap-y-3 py-4 mx-[10px]">
                    {tab.items.map((item) => (
                      <CarouselItem key={item.id} className="p-0 min-w-20">
                        <CategoryCard
                          item={item}
                          isMobile={isMobile}
                          isVisible={isVisible}
                          openMenu={item?.id}
                          name={item?.menuName}
                          id=""
                        />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                ) : (
                  <CarouselContent className="grid md:hidden grid-rows-2 grid-cols-6 grid-flow-row gap-x-[5.5rem] md:gap-x-2 gap-y-3 py-4 mx-[10px]">
                    {tab.items.map((item) => (
                      <CarouselItem key={item.id} className="p-0 min-w-20">
                        <CategoryCard
                          item={item}
                          isMobile={isMobile}
                          isVisible={isVisible}
                          openMenu={item?.id}
                          name={tab.tabName}
                          id=""
                        />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                )}
              </Carousel>

              {/* Desktop → Grid */}
              <div className="pt-8 md:px-0 hidden md:flex flex-wrap justify-start gap-y-6">
                {tab.items.map((item) => (
                  <div key={item.id} className="basis-1/6 px-2 md:px-1.5">
                    <CategoryCard
                      item={item}
                      isMobile={isMobile}
                      isVisible={isVisible}
                    />
                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      ) : (
        <div className="pb-5 md:pb-0 pt-2 md:pt-8 md:px-0">
          {!isMobile && (
            <div className="flex flex-wrap justify-start gap-y-6">
              {validTabs.flatMap((tab) =>
                tab.items.map((item) => (
                  <div
                    key={item.id}
                    className="basis-24 md:basis-1/6 px-2 md:px-1.5"
                  >
                    <CategoryCard
                      tabIndex={tab.items.indexOf(item)}
                      item={item}
                      isMobile={isMobile}
                      isVisible={isVisible}
                    />
                  </div>
                ))
              )}
            </div>
          )}

          {isMobile && (
            <Carousel
              opts={{
                dragFree: true,
                slidesToScroll: 2,
                containScroll: 'keepSnaps',
              }}
            >
              <CarouselContent className="grid md:hidden grid-rows-2 grid-cols-8 grid-flow-row gap-x-[5.5rem] md:gap-x-2 gap-y-3 py-4 mx-[10px]">
                {validTabs.flatMap((tab, index) =>
                  tab.items.map((item) => (
                    <CarouselItem key={item.id} className="p-0 min-w-20">
                      <CategoryCard
                        item={item}
                        isMobile={isMobile}
                        isVisible={isVisible}
                        tabIndex={index}
                      />
                    </CarouselItem>
                  ))
                )}
              </CarouselContent>
            </Carousel>
          )}
        </div>
      )}
    </div>
  );
}
