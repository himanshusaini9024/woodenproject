import CategoryDescription from "@/components/category/category-description";
import CollectionsPages from "@/components/CollectionsPages";
import BreadCrumb from "@/components/common/bread-crumb";
import FrequentlyBlockV2 from "@/components/common/FrequentlyBlockV2";
import ScrollToTopButton from "@/components/common/ScrollTop";
import HocHead from "@/components/HOC/HocHead";
import JsonLdRenderer from "@/components/JsonLdRenderer";
import Layout from "@/layout/Layout";
import { apiService } from "@/services/ApiService";
import { NextPageWithLayout } from "@/types/NextPageWithLayout";
import { extractAndParseSchemas } from "@/utils/categoryHelpers";
import { getCityFromHeaders, getDeviceFromHeaders, getPincodeFromHeaders } from "@/utils/getDeviceFromHeaders";
import { generateBreadcumbSchema, generateFaqSchema, generateFurnitureStoreSchema, generateListItemSchema } from "@/utils/schema";
import clsx from "clsx";
import { GetServerSideProps } from "next";
import { ReactElement } from "react";

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

const Page: NextPageWithLayout = ({ data, error, isMobile, city, pincode }: any) => {

    if (error) {
        return (
            <div>
                <h1>Error Loading Page</h1>
                <p>{error}</p>
            </div>
        );
    }

    const metaInfo = data.description;
    const schemaGtm = extractAndParseSchemas(data?.description?.schema_gtm, data?.inforamtion_id);
    const furnitureStoreSchema = generateFurnitureStoreSchema(data);
    const faqSchema = generateFaqSchema(data?.faq);
    const listItemSchema = generateListItemSchema(
        data?.topSelling?.length > 10
            ? data.topSelling.slice(0, 10)
            : data.topSelling
    );

    const breadcrumbSchema = generateBreadcumbSchema(JSON.parse(data?.breadcrumb));
    const hocHeadData = {
        meta: {
            title: metaInfo?.main_title,
            description: metaInfo?.meta_description,
            keyword: metaInfo?.meta_keyword,
            image: data?.topSelling[0]?.image ? `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${data?.topSelling[0]?.image}` : null,
        },
        jsonLdData: {
            faqSchema: faqSchema,
            listItemSchema: listItemSchema,
            breadcrumbSchema: breadcrumbSchema,
            furnitureStoreSchema: furnitureStoreSchema
        },
    };

    let storeMessage = "Please share the nearest store";
    if (pincode && city) {
        storeMessage = `Please share the nearest store. City: ${city}, Pincode: ${pincode}.`;
    }
    const whatsappMessage = encodeURIComponent(storeMessage);
    const whatsappLink = `https://api.whatsapp.com/send?phone=919314444747&text=${whatsappMessage}`;
    data = { whatsappLink, ...data };

    return (
        <>
            <HocHead seo={hocHeadData}>
                {schemaGtm.length > 0 &&
                    schemaGtm.map((schema, index) => (
                        <script
                            key={index}
                            type="application/ld+json"
                            dangerouslySetInnerHTML={{
                                __html: JSON.stringify(schema, null, 2),
                            }}
                        />
                    ))}
            </HocHead>
            <div className="locations-wrapper">
                <BreadCrumb addHome data={{ breadcrumbs: data?.breadcrumb }} />
                <CollectionsPages data={data || {}} isMobile={isMobile} />
                <div className={clsx(
                    "content-common py-5 px-0",
                    data.react_datanew && "min-h-[440px]"
                )}>

                    <CategoryDescription content={{ description: data.react_datanew }} />

                </div>
                <FrequentlyBlockV2 data={data?.faq} />
                {/* <CustomerTestimonial items={data?.customerTestimonial} /> */}
            </div>
            <JsonLdRenderer jsonLdData={hocHeadData?.jsonLdData} />

            {!isMobile && <ScrollToTopButton />}
        </>
    );
};

export const getServerSideProps: GetServerSideProps = async (ctx) => {
    const { page } = ctx.params as { page?: string };
    const isMobile = getDeviceFromHeaders(ctx.req.headers);
    const city = getCityFromHeaders(ctx.req.headers);
    const pincode = getPincodeFromHeaders(ctx.req.headers);


    try {
        if (!page) return { notFound: true };
        const urlAlias: any = await apiService.get(`${baseUrl}/urlAlias/${page}`);
        if (urlAlias.code !== 200) return { notFound: true };
        const apiResData: any = await apiService.get(`${baseUrl}/information/${urlAlias.data.id}`);
        if (apiResData?.data?.is_collection != 1) return { notFound: true };
        return {
            props: {
                isMobile,
                pincode: pincode,
                city: city,
                data: apiResData?.data || null,
                error: null,
            },
        };
    } catch (err: any) {
        return {
            notFound: true,
        };
    }
};

Page.getLayout = function getLayout(page: ReactElement) {
    return <Layout>{page}</Layout>;
};

export default Page;
