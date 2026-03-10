import WsStaticImage from '@/components/common/WsStaticImage';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { decodeHTMLEntities, getLowestEMIOptions } from '@/utils/common';
import { useEffect, useRef, useState } from 'react';
import 'swiper/css';
import 'swiper/css/navigation';

import { useMediaQuery } from '@react-hook/media-query';
import dynamic from 'next/dynamic';
import SnapmintLoader from '../snapmint';
const OfferDetail = dynamic(() => import('./offer-detail'), { ssr: false });
const CountdownHoc = dynamic(
  () => import('@/components/common/count-down-hoc'),
  { ssr: false }
);

interface BankOffer {
  image: string;
}

interface Product {
  special_price: number;
  flat_off: number;
}

export const InstantDiscount = (title?: string) => (
  <Sheet>
    <SheetTrigger className="w-full h-full">
      {title ? (
        title
      ) : (
        <Card className="h-full min-w-full bg-white text-sm select-none cursor-pointer border border-primaryBglight rounded">
          <CardHeader className="p-0 space-y-0">
            <CardTitle>
              <p className="flex justify-between rounded-t items-center bg-primary100 text-sm font-pangrammedium font-medium tracking-wide p-2 line-clamp-1 text-secondarytext">
                {'InstantCart Deals'}
                <WsStaticImage
                  src="/images/svg/caret-circle-right.svg"
                  alt="arrow down icon"
                  quality={75}
                  width={20}
                  height={20}
                />
              </p>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-2">
            <CardDescription
              className="text-secondary700 text-[13px] leading-[17px] text-left tracking-wide font-pangramregular"
              dangerouslySetInnerHTML={{
                __html: decodeHTMLEntities(
                  'Get Up to &lt;span style=&quot;color:#f26522&quot;&gt;5% off&lt;/span&gt; Order Now on Our Website – Limited-Time Offer!'
                ),
              }}
            />
          </CardContent>
        </Card>
      )}
    </SheetTrigger>
    <SheetContent className="w-full md:min-w-[500px] p-0 flex flex-col gap-0">
      <SheetHeader className="p-4 shadow">
        <SheetTitle className="text-base tracking-wide !text-secondarytext font-pangramregular text-center">
          InstantCart Deals
        </SheetTitle>
      </SheetHeader>
      <SheetDescription className="px-4 py-2 overflow-y-auto flex-1">
        <p className="pb-2 text-darkColor text-lg tracking-wide font-pangrammedium">
          Terms and Condition
        </p>
        <div className="max-w-2xl mx-auto">
          <ol className="list-decimal pl-5 space-y-4 text-secondarytext font-pangramregular">
            <li className="text-sm md:text-base">
              Multiple Coupon Codes Available: Customers can choose from a range
              of coupon codes during the Instant Sale, each offering different
              benefits as per the applicable cart value or product category.
            </li>

            <div className="overflow-x-auto mt-3 mb-4">
              <table className="min-w-full border border-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                      Order Value
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                      Instant Discount
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                      Use Coupon
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200 text-center">
                  <tr>
                    <td className="px-4 py-2 text-sm border-r border-gray-200">
                      ₹ 30K - ₹ 75K
                    </td>
                    <td className="px-4 py-2 text-sm border-r border-gray-200">
                      1%
                    </td>
                    <td className="px-4 py-2 text-sm">INST21</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 text-sm border-r border-gray-200">
                      ₹ 75K - ₹ 2 Lac
                    </td>
                    <td className="px-4 py-2 text-sm border-r border-gray-200">
                      2%
                    </td>
                    <td className="px-4 py-2 text-sm">INST22</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 text-sm border-r border-gray-200">
                      ₹ 2 Lac - ₹ 4 Lac
                    </td>
                    <td className="px-4 py-2 text-sm border-r border-gray-200">
                      3%
                    </td>
                    <td className="px-4 py-2 text-sm">INST23</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 text-sm border-r border-gray-200">
                      ₹ 4 Lac & above
                    </td>
                    <td className="px-4 py-2 text-sm border-r border-gray-200">
                      5%
                    </td>
                    <td className="px-4 py-2 text-sm">INST25</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <li className="text-sm md:text-base">
              Non-Clubbed Offers: This offer cannot be combined with any other
              ongoing promotions, including:
              <ul className="list-disc pl-5 mt-2 space-y-1 font-pangrammedium">
                <li>No Cost EMI schemes</li>
                <li>Bank-specific discounts or cashback offers</li>
                <li>Any referral or loyalty programs</li>
                <li>No Offline/ No Store Discount</li>
              </ul>
            </li>

            <li className="text-sm md:text-base">
              Limited Period Offer: The Instant Sale is valid only for a limited
              time and Wooden Street reserves the right to withdraw or modify
              any coupon code without prior notice.
            </li>

            <li className="text-sm md:text-base">
              Coupon Validity: Each coupon code will have specific terms such as
              minimum cart value or applicable categories. Please refer to
              individual coupon details before use.
            </li>

            <li className="text-sm md:text-base">
              Order Modifications: If the order is cancelled or modified, the
              coupon code used shall be void for that transaction and may not be
              reissued.
            </li>
          </ol>
        </div>
      </SheetDescription>
    </SheetContent>
  </Sheet>
);

export const SnapmintCard = ({
  effectivePrice,
}: {
  effectivePrice: number;
}) => {
  const snapmintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && snapmintRef.current) {
      // initializeSnapmint();
      // Trigger snapmint refresh if data is available
      const snapmintElem = snapmintRef.current;
      if (snapmintElem && effectivePrice > 0) {
        snapmintElem.setAttribute(
          'data-snapmint-price',
          effectivePrice.toString()
        );

        // Triggering snapmint reload manually for the updated price
        window.dispatchEvent(new Event('snapmint_reload'));
      }
    }
  }, [effectivePrice]); // Re-run whenever effectivePrice changes

  return (
    <div className="relative">
      <SnapmintLoader />
      <div
        ref={snapmintRef}
        className="snap_emi_txt snapmint_lowest_emi_value cursor-pointer text-primary font-medium relative"
        data-snapmint-price={effectivePrice}
        data-snapmint-merchant_id={process.env.NEXT_PUBLIC_SNAPMINT_ID}
        style={{ margin: '0' }}
        data-snapmint-page="eligibility"
      />
    </div>
  );
};

export const HDFCOFFER = () => (
  <Sheet>
    <SheetTrigger className="w-full h-full">
      <Card className="h-full w-full bg-white text-sm select-none cursor-pointer border border-primaryBglight rounded">
        <CardHeader className="p-0 space-y-0">
          <CardTitle>
            <p className="flex justify-between rounded-t items-center bg-primary100 text-sm font-pangrammedium font-medium tracking-wide p-2 line-clamp-1 text-secondarytext">
              5% Instant Discount
              <WsStaticImage
                src="/images/svg/caret-circle-right.svg"
                alt="arrow down icon"
                quality={75}
                width={20}
                height={20}
              />
            </p>
          </CardTitle>
          <CardDescription className="p-2 text-secondary700 text-[13px] leading-[17px] tracking-wide lg:text-sm text-left text-pretty font-pangramregular">
            on HDFC Bank Credit & Debit Card EMI
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-1 p-2">
          <WsStaticImage
            src="/images/product-detail-new/hdfc-logo.png"
            alt="On HDFC Bank Credit Card EMI"
            width={30}
            height={30}
          />
        </CardContent>
      </Card>
    </SheetTrigger>

    <SheetContent className="w-full md:min-w-[500px] p-0 flex flex-col gap-0">
      <SheetHeader className="p-4 shadow">
        <SheetTitle className="text-base tracking-wide !text-secondarytext font-pangramregular text-left pl-8">
          5% Instant Discount
        </SheetTitle>
      </SheetHeader>

      <SheetDescription className="px-4 py-4 overflow-y-auto flex-1 text-sm md:text-base max-w-2xl mx-auto font-pangramregular text-darkColor tracking-wide">
        <ul className="list-disc pl-5 space-y-2">
          <li className="font-pangramregular text-secondarytext tracking-wide">
            Get an additional 5% instant discount (up to ₹5,000) on HDFC Bank
            EasyEMI transactions with a minimum order value of ₹25,000.
          </li>
          {/* <li className="font-pangramregular text-secondarytext tracking-wide">
            Max Discount - Rs.5,000/-
          </li> */}
          <li className="font-pangramregular text-secondarytext tracking-wide">
            Offer applicable only once per card during the campaign period.
          </li>
          {/* <li>
            Get an additional 5% instant discount up to ₹1,500 on using an HDFC
            Credit Card for a minimum order value of ₹25,000.
          </li>
          <li>
            Get an additional 5% instant discount up to ₹5,000 on using an HDFC
            EasyEMI Credit or Debit Card for EMI transactions on a minimum order
            value of ₹25,000.
          </li> */}
          {/* <li>Offer is valid once per customer.</li> */}
          <li className="font-pangramregular text-secondarytext tracking-wide">
            Offer valid once per customer from 1st December 2025.
          </li>
          <li className="font-pangramregular text-secondarytext tracking-wide">
            Applicable on select HDFC Bank cards only.
          </li>
          <li className="font-pangramregular text-secondarytext tracking-wide">
            No other offers can be combined with this promotion.
          </li>
          <li className="font-pangramregular text-secondarytext tracking-wide">
            No cost emi cannot be combined with this offer.
          </li>
        </ul>
      </SheetDescription>
    </SheetContent>
  </Sheet>
);

export default function BankOffers({
  product,
  completeProductDetails,
}: {
  product: Product;
  completeProductDetails: any;
}) {
  const noCostEmi = completeProductDetails?.noCostEmi;
  const easyEmi = completeProductDetails?.easyemi;
  const isMobile = useMediaQuery('(max-width: 768px)');
  const contentRef = useRef<HTMLDivElement>(null);
  const [showControls, setShowControls] = useState(false);
  const effectivePrice = product.special_price - product.flat_off;

  useEffect(() => {
    const checkOverflow = () => {
      if (!contentRef.current) return;

      const isOverflowing =
        contentRef.current.scrollWidth > contentRef.current.clientWidth;

      setShowControls(!isMobile && effectivePrice > 15000 && isOverflowing);
    };

    checkOverflow();
    window.addEventListener('resize', checkOverflow);
    return () => window.removeEventListener('resize', checkOverflow);
  }, [effectivePrice]);

  const BankLogos = (offers: BankOffer[]) => (
    <>
      <WsStaticImage
        src={'/images/product-detail-new/allbank-logo.png'}
        alt="bank logo"
        width={84}
        height={84}
        quality={75}
        priority
      />
      {offers?.length > 3 && (
        <p className="text-sm text-secondarytext font-pangrammedium">
          +{offers.length - 3}
        </p>
      )}
    </>
  );

  const EMICard = ({
    type,
    value,
    offers,
  }: {
    type: string;
    value: number | null;
    offers: BankOffer[];
  }) => (
    <Sheet>
      <SheetTrigger className="w-full h-full">
        <Card className="h-full w-full bg-white text-sm select-none cursor-pointer border border-primaryBglight rounded">
          <CardHeader className="p-0 space-y-0">
            <CardTitle>
              <p className="flex justify-between rounded-t items-center bg-primary100 text-sm font-pangrammedium font-medium tracking-wide p-2 line-clamp-1 text-secondarytext">
                {type}
                <WsStaticImage
                  src="/images/svg/caret-circle-right.svg"
                  alt="arrow down icon"
                  quality={75}
                  width={20}
                  height={20}
                />
              </p>
            </CardTitle>
            <CardDescription className="p-2 text-secondary700 text-[13px] leading-[17px] tracking-wide lg:text-sm text-left text-pretty font-pangramregular">
              {value && typeof value === 'number' && value > 0
                ? `Get it for ₹${value}/m`
                : 'EMI options available'}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-1 p-2">
            {BankLogos(offers)}
          </CardContent>
        </Card>
      </SheetTrigger>
      <SheetContent className="w-full md:min-w-[500px] p-0 flex flex-col gap-0">
        <SheetHeader className="p-4 shadow">
          <SheetTitle className="text-base tracking-wide !text-secondarytext font-pangramregular">
            EMI Options
          </SheetTitle>
        </SheetHeader>
        <SheetDescription className="p-4 overflow-y-auto flex-1">
          <OfferDetail data={offers} />
        </SheetDescription>
      </SheetContent>
    </Sheet>
  );

  const StoreDiscountCard = () => (
    <Sheet>
      <SheetTrigger className="w-full h-full">
        <Card className="h-full w-full bg-white text-sm select-none cursor-pointer border border-primaryBglight rounded">
          <CardHeader className="p-0 space-y-0">
            <CardTitle>
              <p className="flex justify-between rounded-t items-center bg-primary100 text-sm font-pangrammedium font-medium tracking-wide p-2 line-clamp-1 text-secondarytext">
                Store Discount
                <WsStaticImage
                  src="/images/svg/caret-circle-right.svg"
                  alt="arrow down icon"
                  quality={75}
                  width={20}
                  height={20}
                />
              </p>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-2">
            <CardDescription
              className="text-secondary700 text-[13px] leading-[17px] text-left tracking-wide font-pangramregular"
              dangerouslySetInnerHTML={{
                __html: decodeHTMLEntities(
                  'Get Extra upto &lt;span style=&quot;color:#f26522&quot;&gt;₹25,000*&lt;/span&gt; Instant Discount on orders placed at your nearest experience stores.'
                ),
              }}
            />
          </CardContent>
        </Card>
      </SheetTrigger>
      <SheetContent className="w-full md:min-w-[500px] p-0 flex flex-col gap-0">
        <SheetHeader className="p-4 shadow">
          <SheetTitle className="text-base tracking-wide !text-secondarytext font-pangramregular text-center">
            Store Discount
          </SheetTitle>
        </SheetHeader>
        <SheetDescription className="px-4 py-2 overflow-y-auto flex-1">
          <p className="pb-2 text-darkColor text-lg tracking-wide font-pangrammedium">
            Terms and Condition
          </p>
          <div className="max-w-2xl mx-auto">
            <ol className="list-decimal pl-5 space-y-4 text-secondarytext font-pangramregular">
              <li className="text-sm md:text-base">
                This offer is valid until the stocks last.
              </li>

              <li className="text-sm md:text-base">
                Get instant discounts on orders placed at the experience stores.
              </li>

              <div className="overflow-x-auto mt-3 mb-4">
                <table className="min-w-full border border-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                        Order Value
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                        Instant Discount
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-4 py-2 text-sm border-r border-gray-200">
                        ₹ 10K - ₹ 75K
                      </td>
                      <td className="px-4 py-2 text-sm">2%</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-sm border-r border-gray-200">
                        ₹ 75K - ₹ 1 Lac
                      </td>
                      <td className="px-4 py-2 text-sm">3%</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-sm border-r border-gray-200">
                        ₹ 1 Lac - ₹ 2 Lac
                      </td>
                      <td className="px-4 py-2 text-sm">4%</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-sm border-r border-gray-200">
                        ₹ 2 Lac - ₹ 4 Lac
                      </td>
                      <td className="px-4 py-2 text-sm">5%</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-sm border-r border-gray-200">
                        ₹ 4 Lac - ₹ 6 Lac
                      </td>
                      <td className="px-4 py-2 text-sm">6%</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-sm border-r border-gray-200">
                        ₹ 6 Lac - ₹ 8 Lac
                      </td>
                      <td className="px-4 py-2 text-sm">7%</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-sm border-r border-gray-200">
                        ₹ 8 Lac - ₹ 10 Lac
                      </td>
                      <td className="px-4 py-2 text-sm">8%</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 text-sm border-r border-gray-200">
                        ₹ 10 Lac and above
                      </td>
                      <td className="px-4 py-2 text-sm">10%</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <li className="text-sm md:text-base">
                Offer is applicable on the selected products. In the event the
                user returns any/all products in the order placed during the
                offer period, and not maintaining the minimum purchase value, as
                required to avail the Offer, he/she shall not be eligible for
                the Offer. And, the amount availed as a discount under the offer
                shall stand deducted from any refund(s) processed for the
                returned product(s).
              </li>

              <li className="text-sm md:text-base">
                Store discounts cannot be clubbed with any other discounts.
              </li>
            </ol>
          </div>
        </SheetDescription>
      </SheetContent>
    </Sheet>
  );

  // const WalletDiscountCard = () => (
  //   <Sheet>
  //     <SheetTrigger className="w-full h-full">
  //       <Card className="h-full w-full bg-white text-sm select-none cursor-pointer border border-primaryBglight rounded">
  //         <CardHeader className="p-0 space-y-0">
  //           <CardTitle>
  //             <p className="flex justify-between rounded-t items-center bg-primary100 text-sm font-pangrammedium font-medium tracking-wide p-2 line-clamp-1 text-secondarytext">
  //               Store Discount
  //               <WsStaticImage
  //                 src="/images/svg/caret-circle-right.svg"
  //                 alt="arrow down icon"
  //                 quality={75}
  //                 width={20}
  //                 height={20}
  //               />
  //             </p>
  //           </CardTitle>
  //         </CardHeader>
  //         <CardContent className="p-2">
  //           <CardDescription
  //             className="text-secondary700 text-[13px] leading-[17px] text-left tracking-wide font-pangramregular"
  //             dangerouslySetInnerHTML={{
  //               __html: decodeHTMLEntities(`Get up to <span style='color:#f26522'>₹10,000* Cashback Discount</span> on orders placed at your nearest experience stores.`),
  //             }}
  //           />
  //         </CardContent>
  //       </Card>
  //     </SheetTrigger>

  //     <SheetContent className="w-full md:min-w-[500px] p-0 flex flex-col gap-0">
  //       <SheetHeader className="p-4 shadow">
  //         <SheetTitle className="text-base tracking-wide !text-secondarytext font-pangramregular text-center">
  //           Wallet Discount
  //         </SheetTitle>
  //       </SheetHeader>

  //       <SheetDescription className="px-4 py-2 overflow-y-auto flex-1">
  //         <div className="max-w-2xl mx-auto">
  //           <p className="pb-2 text-darkColor text-lg tracking-wide font-pangrammedium">
  //             Terms & Conditions
  //           </p>

  //           <ol className="list-decimal pl-5 space-y-4 text-secondarytext font-pangramregular text-sm md:text-base">
  //             <li>This offer is valid while stocks last.</li>
  //             <li>Cashback will be credited to your WoodenStreet wallet after successfully placing an order from our store</li>
  //             <li>Cashback amount depends on your order value as per the table below:</li>
  //           </ol>

  //           {/* Cashback Table */}
  //           <div className="mt-4 text-center">
  //             <div className="overflow-x-auto">
  //               <table className="min-w-full table-auto border border-gray-200 text-sm text-left">
  //                 <thead className="bg-gray-50 text-gray-700">
  //                   <tr>
  //                     <th className="px-4 py-2 border border-gray-200 font-semibold">
  //                       Order Value (₹)
  //                     </th>
  //                     <th className="px-4 py-2 border border-gray-200 font-semibold">
  //                       Cashback Amount (₹)
  //                     </th>
  //                   </tr>
  //                 </thead>
  //                 <tbody className="bg-white text-gray-800">
  //                   {[
  //                     ['₹0 – ₹10,000', '₹200'],
  //                     ['₹10,001 – ₹20,000', '₹500'],
  //                     ['₹20,001 – ₹30,000', '₹1,000'],
  //                     ['₹30,001 – ₹50,000', '₹1,500'],
  //                     ['₹50,001 – ₹75,000', '₹2,500'],
  //                     ['₹75,001 – ₹1,00,000', '₹4,000'],
  //                     ['₹1,00,001 – ₹2,00,000', '₹5,000'],
  //                     ['₹2,00,001 – ₹5,00,000', '₹10,000'],
  //                     ['₹5,00,001 & Above', '₹25,000'],
  //                   ].map(([range, amount]) => (
  //                     <tr key={range}>
  //                       <td className="px-4 py-2 border border-gray-200">{range}</td>
  //                       <td className="px-4 py-2 border border-gray-200">{amount}</td>
  //                     </tr>
  //                   ))}
  //                 </tbody>
  //               </table>
  //             </div>
  //           </div>

  //           {/* Note */}
  //           <p className="mt-4 text-sm text-gray-600 text-left">
  //             👉 Enjoy upgraded wallet cashback benefits based on your cart value.
  //           </p>

  //           {/* T&C Link */}
  //           <div className="mt-6 text-center">
  //             <a
  //               href="/wallet-and-cashback-policy"
  //               target="_blank"
  //               rel="noopener noreferrer"
  //               className="text-primary underline text-sm font-medium"
  //             >
  //               View Full Terms & Conditions
  //             </a>
  //           </div>
  //         </div>
  //       </SheetDescription>
  //     </SheetContent>
  //   </Sheet>
  // );

  const lowestEMIValue = easyEmi?.length && getLowestEMIOptions(easyEmi);
  const lowestNoCostEMIValue =
    noCostEmi?.length && getLowestEMIOptions(noCostEmi);

  return (
    <div className="py-6 md:pl-8 md:py-0 lg:p-0 md:m-0 bg-white">
      <p className="pl-4 md:pl-0 text-base font-pangrammedium mb-2 text-secondarytext tracking-wide">
        Save Extra with Below Offers
      </p>

      <Carousel
        opts={{
          dragFree: true,
          slidesToScroll: 2,
          containScroll: 'keepSnaps',
        }}
      >
        <CarouselContent
          ref={contentRef}
          className="mx-2 md:-ml-4 md:pl-2 py-2"
        >
          <CarouselItem key="store" className="pl-2 basis-auto">
            <div className="h-full min-w-[160px] max-w-[160px]">
              {/* {WalletDiscountCard()} */}
              {StoreDiscountCard()}
            </div>
          </CarouselItem>

          {/* {effectivePrice > 15000 && (
            <CarouselItem key="HDFCOFFER" className="pl-2 basis-auto">
              <div className="h-full min-w-[160px] max-w-[180px]">
                {HDFCOFFER()}
              </div>
            </CarouselItem>
          )} */}
          <CarouselItem key="HDFCOFFER" className="pl-2 basis-auto">
            <div className="h-full min-w-[160px] max-w-[180px]">
              {HDFCOFFER()}
            </div>
          </CarouselItem>

          {effectivePrice > 25000 && (
            <CarouselItem key="no-cost" className="pl-2 basis-auto">
              <div className="h-full min-w-[160px] max-w-[180px]">
                {EMICard({
                  type: 'No Cost EMI',
                  value: lowestNoCostEMIValue,
                  offers: noCostEmi,
                })}
              </div>
            </CarouselItem>
          )}

          <CarouselItem key="easy" className="pl-2 basis-auto">
            <div className="h-full min-w-[160px] max-w-[160px]">
              {EMICard({
                type: 'Easy EMI',
                value: lowestEMIValue,
                offers: easyEmi,
              })}
            </div>
          </CarouselItem>
          <CarouselItem key="InstantDiscount" className="pl-2 basis-auto">
            <div className="h-full min-w-[180px] max-w-[180px]">
              {InstantDiscount()}
            </div>
          </CarouselItem>
          {/* {effectivePrice > 2000 && (
            <CarouselItem key="snapmint" className="pl-2 basis-auto">
              <div className="h-full min-w-[160px] max-w-[180px]">
                <SnapmintCard
                  effectivePrice={
                    product.special_price - (product.flat_off || 0)
                  }
                />
              </div>
            </CarouselItem>
          )} */}
        </CarouselContent>
        {showControls && (
          <>
            <CarouselPrevious />
            <CarouselNext />
          </>
        )}
      </Carousel>
      <div className="flex items-center text-dangerColor text-sm leading-3 mt-2 ml-4 md:ml-0 font-medium">
        <div>
          <div className="flex items-center justify-start gap-1">
            <WsStaticImage
              src={'/images/product-detail/sale-and-icon.svg'}
              alt="modal-close-img"
              width={18}
              height={18}
            />
            <CountdownHoc text="Sale Ends In" />
          </div>
        </div>
      </div>
    </div>
  );
}
