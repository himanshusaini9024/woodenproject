import React from 'react'
import HowItWorks from './how-it-works'
import CustomerReview from './customer-review'
import Topsection from './our-projects/Topsection';
import ProjectList from './our-projects/ProjectList';
import BreadCrumb from '../common/bread-crumb';
import Catalogue from './Catalogue';
import HocHead from '@/components/HOC/HocHead';

const Ourproject = ({ data }: any) => {

    return (
        <>
            <HocHead seo={data.seo} />
            <Topsection />
            <BreadCrumb addHome data={{ breadcrumbs: data.breadcrumbs }} />
            <ProjectList project={data.allProjects}/>
            <HowItWorks />
            <CustomerReview />
            <Catalogue />
        </>
    )
}

export default Ourproject
