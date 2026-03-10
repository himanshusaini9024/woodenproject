"use client";
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { GetServerSideProps } from 'next';
import { apiService } from '@/services/ApiService';
import { getDeviceFromHeaders } from '@/utils/getDeviceFromHeaders';
import WebStoryCategoryPage from '@/components/webstory/WebStoryCategoryPage';
import { ReactElement } from 'react';
import HocHead from '@/components/HOC/HocHead';
import Webstory from '@/components/webstory/WebStory';

export const getServerSideProps: GetServerSideProps = async (ctx) => {
    const { slug } = ctx.params as { slug: string };
    const isMobile = getDeviceFromHeaders(ctx.req.headers);
    try {
        const data: any = await apiService.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/webstory/${slug}`);
        if (data.code !== 200) {
            return { notFound: true };
        }

        return {
            props: {
                data: data?.data ?? null,
                isMobile,
                slug,
                type: data?.data?.pagetype ?? 0,
            },
        };
    } catch (error) {
        return {
            notFound: true,
        };
    }
};

interface PageProps {
    isMobile: boolean;
    data: any;
    slug: string;
    type: number;
}

const WebStorySlugPage: NextPageWithLayout<PageProps> = ({ isMobile, data, slug, type }) => {
    return (
        <>
            <HocHead seo={data?.seo} />

            {type === 1 ? (
                <Webstory data={data}/>
            ) : (
                <WebStoryCategoryPage data={data} isMobile={isMobile} slug={slug} />
            )}
        </>
    );
};


WebStorySlugPage.getLayout = function getLayout(page: ReactElement, data: any) {
    const isMobile = data?.isMobile ?? false;
    if (data?.type == 1) {
        return page;
    }
    return (
        <Layout data={{ infoData: "categoryInfo", isMobile }}>
            {page}
        </Layout>
    );
};

export default WebStorySlugPage;
