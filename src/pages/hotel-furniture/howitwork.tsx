import { ReactElement } from 'react';
import Layout from '@/layout/Layout';
import Workpage from '@/components/hotel-furniture/how-it-works/indexpage';
import HocHead from '@/components/HOC/HocHead';

const HotelFurniturePage = () => {
    const hocHeadData = {
        meta: {
            title: "How It Works - Hotel Furniture at Wooden Street",
            description:
                "Discover how Wooden Street makes furniture shopping easy – from customization and design to manufacturing and doorstep delivery across India. Simple. Smart. Seamless.",
        },
    };

    return (
        <>
            <HocHead seo={hocHeadData} />
            <Workpage />
        </>
    )
}
HotelFurniturePage.getLayout = function getLayout(page: ReactElement) {
    return <Layout>{page}</Layout>;
};

export default HotelFurniturePage