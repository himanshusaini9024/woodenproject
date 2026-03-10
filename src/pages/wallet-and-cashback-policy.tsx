import { GetServerSideProps } from 'next';
import InfoPage from '@/components/info-page/InfoPage';
import { apiService } from '@/services/ApiService';
import { getDeviceFromHeaders } from '@/utils/getDeviceFromHeaders';

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

// STATIC ID FOR THIS PAGE
const PAGE_ID = 428;

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const isFlutterApp = ctx.query.app === "flutter";
  const isMobile = getDeviceFromHeaders(ctx.req.headers);

  try {
    const apiResData = await apiService.get(`${baseUrl}/information/${PAGE_ID}`);

    return {
      props: {
        apiResData,
        isMobile,
        isFlutterApp,
      },
    };
  } catch (error) {
    return {
      props: {
        apiResData: null,
        isMobile,
        isFlutterApp,
      },
    };
  }
};

export default InfoPage;
