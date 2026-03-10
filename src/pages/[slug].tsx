import Category from '@/components/category';
import Information, { isModularKitchen } from '@/components/infomation';
import Location from '@/components/location';
import Layout from '@/layout/Layout';
import { apiService } from '@/services/ApiService';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import type { GetServerSideProps } from 'next';
import { ParsedUrlQuery } from 'querystring';
import { ReactElement } from 'react';
import ErrorPage from './404';

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

const components: any = {
  category: Category,

  information: Information,

  location: Location,
};

interface Params extends ParsedUrlQuery {
  slug: string;
}

interface HomeProps {
  type: any;
  id: string;
  apiResData: any;
  slug: string;
  isMobile: boolean;
  error: string | null;
  stores?: any;
  query?: any;
  filters: any;
  filterData?: any;
  kitchenData?: any;
}

const handleRedirect = (
  // type: ComponentType | 'product',
  type: any,
  keyword: string,
  newUrl: string
) => {
  if (type === 'product') {
    return {
      redirect: {
        permanent: true,
        destination: newUrl ? `/product/${newUrl}` : `/product/${keyword}`,
      },
    };
  }
  if (type === 'lookcat' || type === 'looks') {
    return {
      redirect: {
        permanent: true,
        destination: `/design-ideas/${keyword}`,
      },
    };
  }
  return {
    redirect: {
      permanent: true,
      destination: newUrl ? `/${newUrl}` : `/${keyword}`,
    },
  };
};

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const query = ctx.query as Params;
  const { slug } = query;
  if (/\.(css|js|map|png|jpg|svg|ico)$/i.test(slug)) {
    return {
      notFound: true,
    };
  }
  const isMobile = /mobile|tablet|iPad|Android/i.test(
    ctx.req?.headers['user-agent'] || navigator.userAgent
  );
  let stores: any = null;

  if (slug === 'home') {
    return {
      redirect: {
        permanent: true,
        destination: '/',
      },
    };
  }

  try {
    const aliasData: any = await apiService.get(`${baseUrl}/urlAlias/${slug}`);
    if (aliasData.code !== 200) {
      return {
        notFound: true,
      };
    }

    const { type, id, keyword, new_url } = aliasData.data as {
      type: any;
      id: string;
      keyword: string;
      new_url: string;
    };
    if (
      new_url ||
      type == 'product' ||
      type === 'lookcat' ||
      type === 'looks'
    ) {
      return handleRedirect(type, keyword, new_url);
    }

    if (slug?.includes("furniture-store") && slug.split("-").length < 4) {
      const city = slug.replace(/furniture-|store-/g, "");

      const storeRes: any = await apiService.get(
        `getStoreLocation?location=${city}`,
        "",
        "",
        false
      );

      if (storeRes?.code === 200) {
        const rows = storeRes?.data?.rows ?? [];

        // Keep only stores with coordinates
        stores = rows.filter((store: any) => store.latitude && store.longitude);

        // Find first store with matching city and at least one bannertype=1
        const match = rows.find(
          (row: any) =>
            row.city?.toLowerCase() === city.toLowerCase() &&
            row.mid1_banner_image?.some((img: any) => img?.bannertype === "1")
        );

        // Extract the first bannertype=1 banner
        const details =
          match?.mid1_banner_image?.find((img: any) => img?.bannertype === "1") ||
          {};

        if (stores.length > 0) {
          stores[0].details = details;
        }
      }
    }

    let apiResData: any = null;
    const filterProducts: any = null;
    let filterData: any = null;
    const filters: any = [];

    switch (type) {
      case 'information':
        apiResData = await apiService.get(`${baseUrl}/information/${id}`);
        if (apiResData?.data?.is_collection === 1) {
          return {
            redirect: {
              permanent: false,
              destination: `/collections/${slug}`,
            },
          };
        }
        break;
      case 'location':
        apiResData = await apiService.get(`${baseUrl}/location/${id}`);
        break;
      case 'category':
        apiResData = await apiService.get(
          `${baseUrl}/category/${id}`,
          '',
          '',
          false
        );
        break;
    }

    if (
      filterProducts?.data?.products?.rows?.length > 0
      // ||
      // (type === 'category' && filterProducts?.data?.products?.rows)
    )
      apiResData['data']['products'] = filterProducts.data.products.rows;
    filterData = filterProducts?.data || {};

    if (isModularKitchen(slug)) {
      const kitchenProductRes: any = await apiService.get(
        `${baseUrl}/getKitchenProduct/all`
      );
      apiResData.kitchenData = kitchenProductRes?.data?.data || [];
    }
    return {
      props: {
        type,
        id,
        apiResData,
        slug,
        filters,
        error: null,
        filterData,
        isMobile,
        stores,
        query: ctx.query,
      },
    };
  } catch (error) {
    return {
      notFound: true,
    };
  }
};

const Page: NextPageWithLayout<HomeProps> = ({
  type,
  id,
  apiResData,
  slug,
  error,
  isMobile,
  stores,
  query,
  filterData,
  filters,
}) => {
  const NewComponent = components[type];

  if (type === '404') {
    return <ErrorPage />;
  }

  return (
    <>
      {NewComponent && (
        <NewComponent
          slug={slug}
          data={apiResData.data}
          id={id}
          type={type}
          isMobile={isMobile}
          stores={stores}
          initQuery={query}
          filters={filters}
          filterData={filterData}
          key={slug}
        />
      )}
      {error && <p>{error}</p>}
    </>
  );
};

Page.getLayout = function getLayout(page: ReactElement, data: any) {
  return <Layout data={data}>{page}</Layout>;
};

export default Page;
