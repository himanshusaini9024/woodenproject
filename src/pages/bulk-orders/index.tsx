import Layout from '@/layout/Layout';
import { apiService } from '@/services/ApiService';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { getDeviceFromHeaders } from '@/utils/getDeviceFromHeaders';
import type { GetServerSideProps } from 'next';
import { ReactElement } from 'react';

import HocHead from '@/components/HOC/HocHead';
import StoresInIndia from '@/components/homenew/stores';
import { extractAndParseSchemas } from '@/utils/categoryHelpers';
import CategoryText from '@/components/categories/category-text';
import CustomerReview from '@/components/business-modal/customer-review';
import Catalogue from '@/components/business-modal/Catalogue';
import HowItWorks from '@/components/business-modal/HowitWork';
import FrequentlyBlock from '@/components/business-modal/FrequentlyBlock';
import WhyChooseUs from '@/components/business-modal/WhyChooseUs';
import HeroSwiper from '@/components/business-modal/HeroSwiper';
import CategoryGrid from '@/components/business-modal/CategoryGrid';
import Customizable from '@/components/business-modal/Customizable';
import ClientsProjects from '@/components/business-modal/Project';

type Props = {
    data: any;
    isMobile: boolean;
};

export const getServerSideProps: GetServerSideProps = async (ctx) => {
    const isMobile = getDeviceFromHeaders(ctx.req.headers);
    try {
        const data: any = await apiService.get(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/business-furniture`
        );
        if (data.code !== 200) {
            return { notFound: true };
        }
        return {
            props: {
                data: data?.data,
                isMobile,
            },
        };
    } catch (error: any) {
        console.error(error.message);
        return {
            notFound: true,
        };
    }
};

const BusinessFurniture: NextPageWithLayout<Props> = ({ isMobile, data }) => {
    const schemaGtm = extractAndParseSchemas(data?.seo?.jsonLdData, 202);
    return (
        <>
            {/* <h1 className="sr-only">Business Furniture</h1> */}
            <HocHead seo={data?.seo} />

            <div>
                <div className="hidden md:block">
                    {/* <BreadCrumb addHome data={{ breadcrumbs: data?.breadcrumb }} /> */}
                </div>
                <HeroSwiper />
                <WhyChooseUs />
                <CategoryGrid />
                <ClientsProjects />
                <HowItWorks />
                <div className='bg-lightgrayColor'>
                    <StoresInIndia items={data?.store} isMobile={isMobile} />
                </div>
                <Customizable />
                <CustomerReview />
                <Catalogue />
                <FrequentlyBlock data={data?.faq} />
                <CategoryText items={data?.footer_content} />
            </div>
            {schemaGtm.length > 0 &&
                schemaGtm.map((schema, i) => (
                    <script
                        key={i}
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify(schema, null, 2),
                        }}
                    />
                ))}
        </>
    );
};

BusinessFurniture.getLayout = function getLayout(page: ReactElement) {
    return <Layout>{page}</Layout>;
};

export default BusinessFurniture;
