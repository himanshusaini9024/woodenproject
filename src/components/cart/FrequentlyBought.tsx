import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import ProductCardVertical from './mobile/ProductCardVertical';

type FrequentlyBoughtProps = {
  data: any;
  perc: number;
};

export function FrequentlyBought({ data, perc }: FrequentlyBoughtProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <>
        <div className="p-3 md:p-5 mb-2.5 bg-white shadow-md ring-ring ring-gray-200">
          {/* Header row with title and "View All" link */}
          <div className="flex justify-between items-center border-b  pb-3">
            <p className="text-sm md:text-base font-pangrammedium text-secondarytext max-w-64 md:max-w-full md:border-secondary200 tracking-wide">
              Customers Who Bought This Also Loved These!
            </p>

            {/* Sheet trigger aligned to the right */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger className="text-sm text-primaryBg hover:underline font-pangrammedium tracking-wide flex items-center gap-1">
                View All
                <ArrowRight className="hidden md:block w-4" />
              </SheetTrigger>

              <SheetContent className="w-full md:min-w-[500px] p-0 flex flex-col gap-0">
                <SheetHeader className="p-4 shadow">
                  <SheetTitle className="text-left text-base font-normal !text-secondarytext font-pangrammedium tracking-wide">
                    Frequently Bought Together
                  </SheetTitle>
                </SheetHeader>
                <SheetDescription className="p-2 overflow-y-auto flex-1 bg-gray-100">
                  {data?.map((product: any) => (
                    <ProductCardVertical
                      key={product.product_id}
                      item={product}
                      variant="lg"
                      onCloseModal={() => setOpen(false)}
                    />
                  ))}
                </SheetDescription>
              </SheetContent>
            </Sheet>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {data?.slice(0, 4)?.map((product: any) => (
              <ProductCardVertical key={product.product_id} item={product} />
            ))}
          </div>
          {/* <div className='flex justify-between items-start gap-10 mt-4'>
            {data?.slice(3, 5)?.map((product: any) => (
              <ProductCardVertical key={product.product_id} item={product} />
            ))}
          </div> */}
          {/* {[0, 4].map((startIndex) => (
            <div key={startIndex} className='flex justify-between items-start gap-10 mt-4'>
              {data?.slice(startIndex, startIndex + 2)?.map((product: any) => (
                <ProductCardVertical key={product.product_id} item={product} />
              ))}
            </div>
          ))} */}

          <div
            className="p-3 mb-2 text-sm mt-3 text-successColor rounded-lg bg-green-50 dark:bg-gray-800 dark:text-green-400 font-pangramregular"
            role="alert"
          >
            <svg
              className="shrink-0 inline w-4 h-4 me-3"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z"></path>
            </svg>
            Frequently bought together:
            <strong className="text-green-600 dark:text-green-300 font-semibold mx-1 text-base">
              {perc}%
            </strong>
            of customers added this along with items in your cart.
          </div>
        </div>
      </>
    </>
  );
}
