import React from 'react'
import Topsection from './facilities/Topsection'
import AboutManufacture from './facilities/About'
import HowItWorks from './how-it-works'
import Gallery from './facilities/Gallery'
import BreadCrumb from '../common/bread-crumb'

const Facilities = () => {
    const breadcrumbs = [
        { label: 'Hotel Furniture', url: `/hotel-furniture` },
        { label: 'Facilities', url: `/hotel-furniture/facilities` },
    ];
    return (
        <div>
            <Topsection />
            <BreadCrumb addHome data={{ breadcrumbs: breadcrumbs }} />
            <AboutManufacture />
            <Gallery />
            <HowItWorks />
        </div>
    )
}

export default Facilities
