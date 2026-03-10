import { ReactElement } from 'react';
import Layout from '@/layout/Layout';
import { apiService } from '@/services/ApiService';
import type { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import LivingRoomDesign from '@/components/interior-design/LivingRoomDesign';

type Props = {
    data: any;
    isMobile: boolean;
    error: string | null;
};

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
    const userAgent = ctx.req?.headers['user-agent'] || '';
    const isMobile = /mobile|tablet|ipad|android/i.test(userAgent);

    try {
        const response = await apiService.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/hotel-furniture`);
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

function LivingRoomDesignPage({ error }: InferGetServerSidePropsType<typeof getServerSideProps>) {
    if (error) {
        return error
    }
    return <>
        <LivingRoomDesign />
    </>;
}

LivingRoomDesignPage.getLayout = function getLayout(page: ReactElement) {
    return <Layout>{page}</Layout>;
};

export default LivingRoomDesignPage;
