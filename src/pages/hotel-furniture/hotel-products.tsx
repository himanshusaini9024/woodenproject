
import { ReactElement } from 'react';
import Layout from '@/layout/Layout';
import HotelProducts from '@/components/hotel-furniture/HotelProducts';
import HocHead from '@/components/HOC/HocHead';

const HotelFurniturePage = () => {

    const hocHeadData = {
        meta: {
          title: "Hotel Furniture Solutions - Custom Hospitality Furniture | Wooden Street",
          description:
            "Upgrade your hotel with custom furniture from Wooden Street. From room sets to lobby decor, we offer premium hotel furniture solutions designed for style, durability, and functionality.",
        },
      };
      

    return (
        <>
            <HocHead seo={hocHeadData} />
            <HotelProducts />;
        </>
    )
}


HotelFurniturePage.getLayout = function getLayout(page: ReactElement) {
    return <Layout>{page}</Layout>;
};

export default HotelFurniturePage;