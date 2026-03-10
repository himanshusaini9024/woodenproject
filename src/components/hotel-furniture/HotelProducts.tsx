import React from 'react'
import HowItWorks from './how-it-works'
import CustomerReview from './customer-review'
import BreadCrumb from '../common/bread-crumb';
import Products from './hotel-products/Products';
import Topsection from './hotel-products/Topsection';
import ContentCms from './content-cms';

const HotelProducts = () => {
    const breadcrumbs = [
        { label: 'Hotel Furniture', url: `/hotel-furniture` },
        { label: 'Hotel Products', url: `/hotel-furniture/hotel-products` },
    ];

    return (
        <div>
            <>
                <Topsection />
                <BreadCrumb addHome data={{ breadcrumbs: breadcrumbs }} />
                <Products />
                <HowItWorks />
                <CustomerReview />
                <ContentCms />
            </>
        </div>
    )
}

export default HotelProducts
