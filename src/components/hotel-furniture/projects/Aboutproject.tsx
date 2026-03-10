import React from 'react'

export default function Aboutproject({ short_desc,prd_detail }: any) {
    return (
        <div className='py-5 md:py-10 hotel-furniture-content'>
            <div className='container-fluid mx-auto'>
                <p className='font-pangrammedium text-font20 md:text-font24 tracking-wide text-secondarytext mb-4'>
                    About Project
                </p>
                <div className='font-pangramregular text-secondary600 tracking-wide mb-5 leading-5 text-font13 md:text-base' dangerouslySetInnerHTML={{ __html: short_desc }} />
                <div className='font-pangramregular text-secondary700 tracking-wide mb-5' dangerouslySetInnerHTML={{ __html: prd_detail }} />
            </div>            
        </div>
    )
}
