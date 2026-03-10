import React from 'react'
import Topsection from './Topsection';
import WorkGrid from './WorkGrid';
// import FrequentlyBlock from '../FrequentlyBlock';

type HowItWorkProps = {
    data: any;
    isMobile: boolean;
}

const HowItWorkPage: React.FC<HowItWorkProps> = () => {
    return (
        <div>
            <Topsection />
            <WorkGrid />
            {/* <div className='bg-lightgrayColor my-10'>
                <FrequentlyBlock />
            </div> */}
        </div>
    )
}

export default HowItWorkPage
