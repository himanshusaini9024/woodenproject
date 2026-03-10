import ListItem from '@/components/product-detail/main/options/ListItem';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useMediaQuery } from '@react-hook/media-query';
import he from 'he';
import { useEffect, useMemo, useState } from 'react';
interface ProductOptionsListProps {
  productOptions?: any;
  productList?: any;
  isIcon: boolean;
  productId: number;
  level: number;
  productImage: string;
  isLevel4?: boolean;
  isMattress?: boolean;
}

const ProductOptionsList: React.FC<ProductOptionsListProps> = ({
  productOptions,
  productList,
  isIcon,
  productId,
  level,
  productImage,
  isLevel4,
  isMattress,
}) => {
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');
  const [selectedProducts, setSelectedProducts] = useState<
    Record<string, string>
  >({});
  const [openItem, setOpenItem] = useState<string>(
    level === 1 || level === 4 ? 'options' : ''
  );

  const label = useMemo(() => {
    let computedLabel =
      level === 1 && isMobile
        ? 'Color & Finishes'
        : productOptions?.[0]?.label || 'Options';
    console.log('', computedLabel?.toLowerCase() === 'storage' && isMattress);
    if (computedLabel?.toLowerCase() === 'storage' && isMattress) {
      computedLabel = 'Thickness';
    }

    return computedLabel;
  }, [level, productOptions, isMattress]);

  useEffect(() => {
    if (!productOptions || !productList) return;
    const selections: Record<string, string> = {};

    productOptions.forEach((item: any) => {
      for (const prod of item.product) {
        if (+prod.product_id === productId && item?.label) {
          const selected =
            level === 1
              ? prod.finish
              : level === 2
                ? prod.size
                : prod.option_value;
          selections[item.label] = selected;
          break;
        }
      }
    });

    setSelectedProducts(selections);
  }, [productOptions, productList, productId, level]);

  const renderSortedProducts = (item: any) => {
    // Sort by finish A → Z
    const sortedProducts = [...item.product].sort((a, b) =>
      (a.finish ?? "").localeCompare(b.finish ?? "")
    );
    return sortedProducts.map((prod: any) => {
      const productDetail = productList?.[parseInt(prod.product_id)];
      if (!productDetail) return null;

      return (
        <ListItem
          key={prod.product_id}
          product={prod}
          productDetail={productDetail}
          productId={productId}
          isIcon={isIcon}
          level={level}
          productImage={productImage}
          isLevel4={isLevel4}
        />
      );
    });
  };

  const TooltipCustom = () => {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="w-5 h-5 ml-2 border border-secondary500 text-secondarytext inline-flex items-center justify-center text-[0.75rem] leading-[18px] rounded-full lowercase align-text-bottom cursor-pointer hover:bg-orange-500 hover:text-white hover:border-primaryBg">
              i
            </span>
          </TooltipTrigger>
          <TooltipContent
            side="right"
            align="center"
            className="bg-white text-black rounded-md px-3 py-2 shadow-md border max-w-80"
          >
            <p className="text-secondary700 font-pangramregular">
              <span className="text-secondarytext font-pangrammedium">
                Ash Wood
              </span>
              <br />
              Light-colored and strong with a smooth grain—perfect for sturdy,
              stylish furniture.
            </p>
            <p className="text-secondary700 font-pangramregular mt-2">
              <span className="text-secondarytext font-pangrammedium">
                Sheesham Wood
              </span>
              <br />
              Rich, dark hardwood known for its durability and natural
              resistance to termites.
            </p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  };

  const InfoSheet = () => {
    return (
      <Sheet>
        <SheetTrigger asChild>
          <span className="w-5 h-5 ml-2 border border-secondary500 text-secondarytext inline-flex items-center justify-center text-[0.75rem] leading-[18px] rounded-full lowercase align-text-bottom cursor-pointer hover:bg-orange-500 hover:text-white hover:border-primaryBg">
            i
          </span>
        </SheetTrigger>
        <SheetContent side="bottom" className="bg-white rounded-t-2xl p-4">
          {/* <SheetHeader>
            <SheetTitle className="text-secondarytext font-pangrammedium">
              Wood Types
            </SheetTitle>
          </SheetHeader> */}
          <div className="space-y-4 text-secondary600 font-pangramregular text-sm mt-2">
            <p>
              <span className="font-pangrammedium text-darkColor">
                Ash Wood
              </span>
              <br />
              Light-colored and strong with a smooth grain—perfect for sturdy,
              stylish furniture.
            </p>
            <p>
              <span className="font-pangrammedium text-darkColor">
                Sheesham Wood
              </span>
              <br />
              Rich, dark hardwood known for its durability and natural
              resistance to termites.
            </p>
          </div>
        </SheetContent>
      </Sheet>
    );
  };

  return (
    <>
      {isMobile ? (
        <Accordion
          type="single"
          value={openItem}
          onValueChange={setOpenItem}
          collapsible
          className="md:px-0 md:mx-0 md:py-2 border-0 md:border-t border-gray-200 md:border-none border-b"
        >
          <AccordionItem value="options" className="border-none">
            <AccordionTrigger className="!no-underline mx-4">
              <div className="flex items-baseline text-left transition-all duration-250 ease-linear">
                <p className="min-w-max text-base leading-5 font-pangramregular tracking-wide text-secondary700">
                  {he.decode(label)}
                </p>
                {!!Object.keys(selectedProducts).length && (
                  <>
                    <span className="mx-0.5">:</span>
                    <span className="text-base leading-5 font-pangrammedium tracking-wide text-pretty text-darkColor ml-2">
                      {he.decode(Object.values(selectedProducts).join(', '))}
                    </span>
                    {level == 4 && (
                      <span onClick={(e) => e.stopPropagation()}>
                        <InfoSheet />
                      </span>
                    )}
                  </>
                )}
              </div>
            </AccordionTrigger>
            <AccordionContent className="pb-0">
              {productOptions?.map((item: any, index: number) => (
                <div key={index}>
                  {productOptions.length > 1 && (
                    <p className="ml-4 text-sm text-secondarytext font-pangramregular tracking-wide">
                      {he.decode(item?.label)}
                    </p>
                  )}
                  <Carousel opts={{ dragFree: true }}>
                    <CarouselContent className="mx-4 pt-2 pb-4 space-x-2">
                      {renderSortedProducts(item).map((component, idx) => (
                        <CarouselItem key={idx} className="basis-auto pl-0">
                          {component}
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                  </Carousel>
                </div>
              ))}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      ) : (
        productOptions?.map((item: any, index: number) => (
          <div key={index} className="px-8 lg:px-0">
            <p className="text-secondarytext mb-1.5 text-font15 tracking-wide font-pangramregular">
              {he.decode(isMattress ? label : item?.label)}
              {selectedProducts[item.label] && (
                <span className="font-pangrammedium">
                  {` : ${he.decode(selectedProducts[item.label])}`}
                </span>
              )}
              {level == 4 && <TooltipCustom />}
            </p>

            <Carousel
              opts={{
                dragFree: true,
                slidesToScroll: 4,
                containScroll: 'keepSnaps',
              }}
              className="w-full"
            >
              <CarouselContent className="pl-2 py-1.5">
                {renderSortedProducts(item).map((component, idx) => (
                  <CarouselItem key={idx} className="basis-auto pl-2">
                    {component}
                  </CarouselItem>
                ))}
              </CarouselContent>
              {item.product.length > 4 && (
                <>
                  <CarouselPrevious />
                  <CarouselNext />
                </>
              )}
            </Carousel>
          </div>
        ))
      )}
    </>
  );
};

export default ProductOptionsList;
