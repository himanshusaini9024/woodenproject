import CategoryDescription from "@/components/category/category-description";
import CollectionsPages from "@/components/CollectionsPages";
import BreadCrumb from "@/components/common/bread-crumb";
import FrequentlyBlockV2 from "@/components/common/FrequentlyBlockV2";
import ScrollToTopButton from "@/components/common/ScrollTop";
import HocHead from "@/components/HOC/HocHead";
// import CustomerTestimonial from "@/components/infomation/CustomerTestimonial/CustomerTestimonial";
import ProductPage from "@/components/modular-kitchen/ProductPage";
import Layout from "@/layout/Layout";
import { apiService } from "@/services/ApiService";
import { NextPageWithLayout } from "@/types/NextPageWithLayout";
import { extractAndParseSchemas } from "@/utils/categoryHelpers";
import { getDeviceFromHeaders } from "@/utils/getDeviceFromHeaders";
import { generateFurnitureStoreSchema } from "@/utils/schema";
import clsx from "clsx";
import { GetServerSideProps } from "next";
import { ReactElement } from "react";

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

const ProjectPage: NextPageWithLayout = ({ type, data, error, isMobile }: any) => {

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
    const hocHeadData = {
        meta: {
            title: metaInfo?.main_title,
            description: metaInfo?.meta_description,
            keyword: metaInfo?.meta_keyword,
        },
    };

    let PageComponent: ReactElement | null = null;
    if (type === "modular-project") {
        PageComponent = <ProductPage project={data?.data || {}} />;
    } else if (type === "collections") {
        PageComponent = <CollectionsPages data={data || {}} isMobile={isMobile} />;
    }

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

                {furnitureStoreSchema && (
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: furnitureStoreSchema,
                        }}
                    />
                )}
            </HocHead>
            {type == 'modular-project' ? PageComponent : <>
                <div className="locations-wrapper">
                    <BreadCrumb addHome data={{ breadcrumbs: data?.breadcrumb }} />
                    {PageComponent}
                    <div className={clsx(
                        "content-common py-5 px-0",
                        data.react_datanew && "min-h-[440px]"
                    )}>

                        <CategoryDescription content={{ description: data.react_datanew }} />

                    </div>
                    <FrequentlyBlockV2 data={data?.faq} />
                    {/* <CustomerTestimonial items={data?.customerTestimonial} /> */}
                </div>
                {!isMobile && <ScrollToTopButton />}

            </>}
        </>
    );
};

export const getServerSideProps: GetServerSideProps = async (ctx) => {
    const { slug, project } = ctx.params as { slug: string; project?: string };
    const isMobile = getDeviceFromHeaders(ctx.req.headers);

    if (/\.(css|js|map|png|jpg|svg|ico)$/i.test(slug)) {
        return { notFound: true };
    }

    let type: string = slug;
    let apiResData: any = null;

    if (slug === "modular-kitchen-designs" || slug === "modular-wardrobe-designs") {
        type = "modular-project";
    }

    try {
        switch (type) {
            case "modular-project":
                if (!project) return { notFound: true };
                apiResData = await apiService.get(
                    `${baseUrl}/modular-project/${project}`
                );
                break;
            case "collections":
                if (!project) return { notFound: true };
                const urlAlias: any = await apiService.get(`${baseUrl}/urlAlias/${project}`);
                if (urlAlias.code !== 200) return { notFound: true };
                apiResData = await apiService.get(`${baseUrl}/information/${urlAlias.data.id}`);
                break;
            default:
                return { notFound: true };
        }

        return {
            props: {
                type,
                slug,
                isMobile,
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

ProjectPage.getLayout = function getLayout(page: ReactElement) {
    return <Layout>{page}</Layout>;
};

export default ProjectPage;
