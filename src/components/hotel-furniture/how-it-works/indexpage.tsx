import React from 'react'
import Topsection from './Topsection'
import BreadCrumb from '@/components/common/bread-crumb'
import Workgrid from './Workgrid'
import Catalogue from '../Catalogue'

const Workpage = () => {
    const breadcrumbs = [
        { label: 'Hotel Furniture', url: `/hotel-furniture` },
        { label: 'How it Work', url: `/hotel-furniture/howitwork` },
    ];
    return (
        <div>
            <Topsection />
            <BreadCrumb addHome data={{ breadcrumbs: breadcrumbs }} />
            <Workgrid />
            <Catalogue />
        </div>
    )
}

export default Workpage
