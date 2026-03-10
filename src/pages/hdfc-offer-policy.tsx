import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import Layout from '@/layout/Layout';
const Breadcrumbs = dynamic(() => import('@/components/common/bread-crumb'));

interface HDFCOfferInfoProps {
  data: string;
}

const HDFCOfferInfo: React.FC<HDFCOfferInfoProps> = () => {
  return (
    <>
      <Layout>
        <div className=" border-t border-secondary200 md:border-0 bg-lightgrayColor">
          {/* breadcrumb */}
          <Breadcrumbs isSetPath />

          <section className="container-fluid">
            <div className="block md:flex justify-between items-start gap-4 py-5 md:py-10">
              <div className="bg-white shadow-sm md:shadow-lg w-full md:w-1/4 rounded-sm p-3 md:p-5 pb-0 md:pb-5">
                <h3 className="hidden md:block text-lg font-redhatMedium">
                  Quick Links
                </h3>
                <div className="md:mt-4 overflow-x-auto md:overflow-hidden whitespace-nowrap md:whitespace-normal">
                  <Link
                    href="/about-us"
                    className="inline-block md:block text-sm tracking-wide text-secondarytext font-redhatMedium md:border-b border-secondary200 md:mb-4 pb-3 mr-3 md:mr-0"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/careers"
                    className="inline-block md:block text-sm tracking-wide text-secondarytext font-redhatMedium md:border-b border-secondary200 md:mb-4 pb-3 mr-3 md:mr-0"
                  >
                    Careers
                  </Link>
                  <Link
                    href="/wallet-and-cashback-policy"
                    className={`inline-block md:block text-sm tracking-wide font-redhatMedium md:border-b border-secondary200 md:mb-4 pb-3 mr-3 md:mr-0`}
                  >
                    Cashback Policy
                  </Link>
                  <Link
                    href="/media"
                    className="inline-block md:block text-sm tracking-wide text-secondarytext font-redhatMedium md:border-b border-secondary200 md:mb-4 pb-3 mr-3 md:mr-0"
                  >
                    Media
                  </Link>
                  <Link
                    href="/terms-of-use"
                    className="inline-block md:block text-sm tracking-wide text-secondarytext font-redhatMedium md:border-b border-secondary200 md:mb-4 pb-3 mr-3 md:mr-0"
                  >
                    Terms of Use
                  </Link>
                  <Link
                    href="/security-and-privacy"
                    className="inline-block md:block text-sm tracking-wide text-secondarytext font-redhatMedium md:border-b border-secondary200 md:mb-4 pb-3 mr-3 md:mr-0"
                  >
                    Security &amp; Privacy
                  </Link>
                  <Link
                    href="/return-and-refunds"
                    className="inline-block md:block text-sm tracking-wide text-secondarytext font-redhatMedium md:border-b border-secondary200 md:mb-4 pb-3 mr-3 md:mr-0"
                  >
                    Return &amp; Refund
                  </Link>
                  <Link
                    href="/payment-policy"
                    className="inline-block md:block text-sm tracking-wide text-secondarytext font-redhatMedium md:mb-4 pb-3"
                  >
                    Payment Policy
                  </Link>
                </div>
              </div>
              <div className="p-3 md:p-5 shadow-sm rounded-sm bg-white w-full md:w-3/4 mt-3 md:mt-0">
                <h1 className="font-redhatMedium text-xl tracking-wide text-secondarytext mb-6">
                  5% Instant Discount - Terms & Conditions
                </h1>
                <ul className="text-sm text-secondary700 tracking-wider font-redhatRegular list-disc pl-5 space-y-2">
                  <li className='font-pangramregular text-secondarytext tracking-wide'>Minimum Billing Rs.25,000/-</li>
                  <li className='font-pangramregular text-secondarytext tracking-wide'>Max Discount -  Rs.5,000/-</li>
                  <li className='font-pangramregular text-secondarytext tracking-wide'>Offer applicable only once per card during the campaign period.</li>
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
                  <li className='font-pangramregular text-secondarytext tracking-wide'>Offer is valid from 1st November 2025.</li>
                  <li className='font-pangramregular text-secondarytext tracking-wide'>Applicable on select HDFC Bank Credit and Debit Cards only.</li>
                  <li className='font-pangramregular text-secondarytext tracking-wide'>No other offers can be combined with this promotion.</li>
                  <li className='font-pangramregular text-secondarytext tracking-wide'>No cost emi cannot be combined with this offer</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </Layout>
    </>
  );
};

export default HDFCOfferInfo;
