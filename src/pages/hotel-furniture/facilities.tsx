
import { ReactElement } from 'react';
import Layout from '@/layout/Layout';
import Facilities from '@/components/hotel-furniture/Facilities';
import HocHead from '@/components/HOC/HocHead';

const HotelFurniturePage = () => {
    const hocHeadData = {
        meta: {
            title: "Our Furniture Manufacturing Facilities - Wooden Street",
            description:
                "Explore Wooden Street’s state-of-the-art furniture manufacturing facilities. With cutting-edge technology, skilled craftsmanship, and sustainable practices, we deliver high-quality custom furniture across India.",
        },
    };

    return (
        <>
            <HocHead seo={hocHeadData} />
            <Facilities />
        </>
    )
}


HotelFurniturePage.getLayout = function getLayout(page: ReactElement) {
    return <Layout>{page}</Layout>;
};

export default HotelFurniturePage;