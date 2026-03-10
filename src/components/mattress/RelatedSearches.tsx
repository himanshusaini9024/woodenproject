import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomLink from '../CustomLink';
import WsImage from '../common/WsImage';
import ProductCartPrice from '../common/ProductCartPrice';
import { getProductOff } from '@/hooks/useEnhancedProduct';
import Ratings from '../common/Ratings';
import { extractProductName, extractProductType } from '@/utils/common';

export default function RelatedSearches({ items }: any) {
  if (!items) return [];
  return (
    <>
      {items?.map((group: any) => (
        <div key={group.group_id} className="bg-penguinLightColor py-7 md:py-14 border-t border-secondary200">
          <div className="container-fluid">
            <p className="capitalize font-redhatMedium text-font17 md:text-2xl tracking-wide text-secondarytext text-center pb-5">
              Explore Our Products by {group.group_name}
            </p>

            {/* MAIN TABS FOR THE GROUP */}
            <Tabs
              defaultValue={group.values[0]?.value_id.toString()}
              className="w-full bg-penguinLightColor"
            >
              {/* TAB BUTTONS */}
              <TabsList className="gap-3 md:mb-7 md:flex grid grid-cols-2 bg-penguinLightColor h-auto">
                {group.values.map((val: any) => (
                  <TabsTrigger
                    key={val.value_id}
                    value={val.value_id.toString()}
                    className="rounded-full py-2 px-6 border border-penguinColorMain 
                  bg-penguinLightColor text-penguinColor font-redhatMedium 
                  text-font12 md:text-sm tracking-wide
                  hover:bg-penguinColorMain hover:text-white
                  data-[state=active]:bg-penguinColorMain
                  data-[state=active]:text-white
                  data-[state=active]:border-penguinColorMain"
                  >
                    {val.value_name}
                  </TabsTrigger>
                ))}
              </TabsList>

              {/* TAB CONTENTS */}
              <div className="mt-8 md:mt-0">
                {group.values.map((val: any) => (
                  <TabsContent
                    key={val.value_id}
                    value={val.value_id.toString()}
                    className="block md:flex justify-between flex-wrap whitespace-nowrap md:whitespace-normal overflow-auto md:overflow-hidden -mr-2 md:mr-0 mt-0"
                  >
                    {val?.products?.slice(0, 8).map((item: any) => (
                      <CustomLink
                        href={`${process.env.NEXT_PUBLIC_BASE_URL}/${item?.url}`}
                        key={item.product_id} className='bg-white shadow-sm border border-lightgrayColor p-2 md:p-1 rounded-sm w-52 md:w-[24.5%] text-left inline-block mr-2 md:mr-0 whitespace-normal mb-1 md:mb-4 group'>
                        <figure className="overflow-hidden mb-2 rounded-sm">
                          <WsImage
                            src={item?.image}
                            alt={item?.alt}
                            title={item?.name}
                            key={`main-${item?.product_id}`}
                            width={700}
                            height={650}
                            loading="lazy"
                            quality={100}
                            className="w-auto h-auto  object-cover rounded-sm scale-100 group-hover:scale-105 transition-all duration-150"
                          />
                        </figure>

                        <p className="font-redhatMedium text-font13 md:text-font15 text-left text-secondary700 tracking-wide block pb-1 px-1 group-hover:text-penguinColor min-h-10 transition-colors duration-200">
                          {extractProductName(item.name)}
                        </p>

                        <span className="text-xs text-secondary500 font-redhatRegular mb-1 block">
                          {extractProductType(item.name)}
                        </span>
                        <ul className="flex justify-start items-center gap-2 mb-2 md:mb-3 min-h-5">
                          {item?.star > 0 && (
                            <Ratings star={item?.star} rating={item?.rating} />
                          )}
                        </ul>
                        <div className="flex gap-2 justify-start items-center text-left">
                          <ProductCartPrice
                            special_price={item.special_price}
                            price={item.price}
                            offper={getProductOff({
                              price: Number(item.price),
                              special_price: Number(item.special_price),
                            })}
                          />
                        </div>
                      </CustomLink>
                    ))}
                  </TabsContent>
                ))}
              </div>
            </Tabs>
          </div>
        </div>
      ))}
    </>
  );

};
