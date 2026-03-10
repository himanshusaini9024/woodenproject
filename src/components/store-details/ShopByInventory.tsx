import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SectionHeader } from '@/components/ui/typography';
import { getProductOff } from '@/hooks/useEnhancedProduct';
import { apiService } from '@/services/ApiService';
import formatCurrency from '@/utils/common';
import { useEffect, useState } from 'react';
import CustomLink from '../CustomLink';
import Ratings from '../common/Ratings';
import WsImage from '../common/WsImage';

interface ShopByCategoriesProps {
  sap_store_code: string;
  isMobile: boolean;
}

//const s3path = process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;
const ProductCard = ({ item }: any) => (
  <CustomLink
    href={`${process.env.NEXT_PUBLIC_BASE_URL}/${item?.url}`}
    className="bg-white rounded-lg shadow-md p-1.5 md:mb-3 relative block ml-0.5"
    webengageEvent="Product Carousel"
    webengageProps={{
      'Banner Name': item?.alt,
      'Banner Category': 'Product Carousel',
      section: 'Product Carousel ',
      Source: 'Home',
    }}
  >
    <figure className="bg-lightgrayColor min-h-40">
      <WsImage
        src={item?.image}
        alt={item?.alt}
        title={item?.name}
        key={`main-${item?.product_id}`}
        width={700}
        height={650}
        quality={100}
        className={`w-auto h-auto transition-opacity duration-500 ease-in-out mx-auto rounded-lg`}
      />
    </figure>
    <p
      title={`${item?.store_qty}  Store`}
      className="px-1 mt-2 mb-2 min-h-8 md:min-h-10 text-font13 md:text-sm font-medium font-pangramregular tracking-wide text-secondarytext line-clamp-2 text-ellipsis overflow-hidden"
    >
      {item.name}
    </p>
    <div className="mb-2 md:mb-3 min-h-5">
      {item?.star > 0 && <Ratings star={item?.star} rating={item?.rating} />}
    </div>

    <div className="flex justify-normal items-center mb-2 md:mb-3">
      <span className="text-secondarytext text-font17 md:text-font17 font-pangrammedium">
        {formatCurrency(item.special_price)}
      </span>
      {item.price - item.special_price > 0 && (
        <del className="text-xs md:text-sm text-secondary500 font-pangramregular mx-[6px]">
          {formatCurrency(item.price)}
        </del>
      )}
      {getProductOff({
        price: +item.price,
        special_price: +item.special_price,
      }) > 0 && (
          <span className="text-successColor text-sm md:text-sm font-pangrammedium tracking-wide flex items-center">
            {`${getProductOff({
              price: +item.price,
              special_price: +item.special_price,
            })}%`}
            Off
          </span>
        )}
    </div>
  </CustomLink>
);

export default function ShopByInventory({
  sap_store_code,
  isMobile,
}: ShopByCategoriesProps) {
  //const dispatch = useDispatch<AppDispatch>();
  const [items, setItems] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  //const [showTab, setShowTab] = useState(true); // Adjust if needed
  //const s3path = process.env.NEXT_PUBLIC_S3_PATH || "";

  //const handleShowMenu = () => dispatch(showMenu());

  // ✅ Fetch inventory on mount
  useEffect(() => {
    const fetchInventory = async () => {
      setLoading(true);
      setError(null);
      try {
        const res: any = await apiService.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/crm/get-stock-inventory/${sap_store_code}`
        );
        if (res.code == 200) {
          setItems(res.data);
        } else {
          setError(res.data.message || 'Failed to fetch inventory');
        }
      } catch (err: any) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchInventory();
  }, [sap_store_code]);

  if (loading) {
    return (
      <div className="text-center py-10 text-gray-500">
        Loading stock inventory...
      </div>
    );
  }

  if (error && !items) {
    return null
  }

  if (!items) return null;

  const validTabs = items.items.filter(
    (tab: any) => tab.items && tab.items.length > 0
  );
  if (!validTabs.length) return null;

  return (
    <section className="bg-lightgrayColor pt-5 md:pt-0">
      <div className="container-fluid px-0 mx-auto pt-5 md:py-10">
        {items.title && (
          <SectionHeader className="block text-center md:py-2 text-secondarytext tracking-wide font-redhatMedium">
            {items.title}
          </SectionHeader>
        )}
        {items.subtitle && (
          <p className="block text-center font-redhatRegular tracking-wider text-secondary700 text-sm md:mb-4">
            {items.subtitle}
          </p>
        )}

        <Tabs defaultValue={validTabs[0]?.tabName}>
          {/* Tab headers */}
          <div className="relative w-full md:flex items-center pt-1.5 md:pt-0 px-3 md:px-0">
            <TabsList className="h-14 pt-5 relative whitespace-nowrap overflow-x-auto gap-2 md:h-14 flex justify-start md:pb-3 scrollbar-hide">
              {validTabs.map((tab: any) => (
                <TabsTrigger
                  key={tab.tabName}
                  value={tab.tabName}
                  className="bg-white px-3 py-1.5 md:px-6 md:py-1.5 text-sm border-b-2 border-transparent text-secondarytext tracking-wide font-pangrammedium border border-secondary300 rounded-full data-[state=active]:bg-transparent data-[state=active]:text-primaryBg data-[state=active]:border-b-1 data-[state=active]:border-primaryBg data-[state=active]:md:border-b"
                  onClick={(e) => {
                    // scroll active tab into view
                    e.currentTarget.scrollIntoView({
                      inline: 'center',
                      block: 'nearest',
                      behavior: 'smooth',
                    });
                  }}
                >
                  {tab.tabName}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* <button
                        onClick={handleShowMenu}
                        className="absolute right-3 md:hidden"
                    >
                        {MoreSvgIcon}
                    </button> */}
          </div>

          {/* Tab content */}
          {validTabs.map((tab: any) => (
            <TabsContent key={tab.tabName} value={tab.tabName} className="mt-2">
              {/* Mobile → Carousel */}
              <Carousel
                opts={{
                  dragFree: true,
                  slidesToScroll: 2,
                  containScroll: 'keepSnaps',
                }}
              >
                <CarouselContent className="grid md:hidden justify-start grid-rows-2 grid-flow-col gap-3 mx-3 mb-3">
                  {tab.items.map((item: any) => (
                    <CarouselItem key={item.id} className="p-0 w-52">
                      <ProductCard item={item} isMobile={isMobile} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
              {/* Desktop → Grid */}
              <div className="pt-5">
                <div className="hidden md:grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-2">
                  {tab.items.map((item: any) => (
                    <div key={item.id} className="">
                      <ProductCard item={item} />
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
