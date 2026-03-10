
import CustomerReview from '@/components/hotel-furniture/customer-review';
import HowItWorks from '@/components/hotel-furniture/how-it-works';
import BreadCrumb from '@/components/common/bread-crumb';
import BannerTop from '@/components/hotel-furniture/projects/BannerTop';
import ProjectsName from '@/components/hotel-furniture/projects/Projects';
import Aboutproject from '@/components/hotel-furniture/projects/Aboutproject';
import Catalogue from '@/components/hotel-furniture/Catalogue';
import { ReactElement } from 'react';
import Layout from '@/layout/Layout';
import { apiService } from '@/services/ApiService';
import type { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import HocHead from '@/components/HOC/HocHead';
import ProductCardSlider from '@/components/hotel-furniture/projects/ProductCardSlider';

type Props = {
    data: any;
    isMobile: boolean;
    error: string | null;
};

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
    const userAgent = ctx.req?.headers['user-agent'] || '';
    const isMobile = /mobile|tablet|ipad|android/i.test(userAgent);
    const slug = ctx.params?.slug as string;
    console.log("🚀 ~ constgetServerSideProps:GetServerSideProps<Props>= ~ slug:", slug)

    try {
        const response = await apiService.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/hotel-furniture/our-projects/${slug}`);
        if (response.code !== 200) {
            return {
                redirect: {
                    destination: '/404',
                    permanent: false,
                },
            };
        }

        return {
            props: {
                data: response.data,
                isMobile,
                error: null,
            },
        };
    } catch (error: any) {
        return {
            props: {
                data: null,
                isMobile,
                error: error.message,
            },
        };
    }
};

function OurprojectPageSlug({ data, error }: InferGetServerSidePropsType<typeof getServerSideProps>) {
    if (error) {
        return error
    }
    return (<>
        <HocHead seo={data.seo} />
        <BannerTop cover_img={data.cover_img} title={data.title} city={data.city} state={data.state} />
        <BreadCrumb addHome data={{ breadcrumbs: data.breadcrumbs }} />
        <Aboutproject short_desc={data.short_desc} prd_detail={data.prd_detail} />
        <ProjectsName images={data.images} />
        <ProductCardSlider products={data.products} />
        <HowItWorks />
        <CustomerReview />
        <Catalogue />
    </>);
}

OurprojectPageSlug.getLayout = function getLayout(page: ReactElement) {
    return <Layout>{page}</Layout>;
};

export default OurprojectPageSlug;
