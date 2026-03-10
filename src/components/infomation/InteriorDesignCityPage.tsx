import React from 'react'
import HeroSwiper from '@/components/interior-design/HeroSwiper';
import WhyChooseUs from '@/components/interior-design/WhyChooseUs';
import CategoryGrid from '@/components/interior-design/CategoryGrid';
import HowItWorks from '@/components/interior-design/HowitWork';
import StoresInIndia from '@/components/homenew/stores';
import InteriorsGrid from '@/components/interior-design/InteriorsGrid';
import GetEstimation from '@/components/interior-design/GetEstimation';
import HappyWords from '@/components/home/happy-words';
import GallerySlider from '@/components/interior-design/GallerySlider';
import BlogTrends from '@/components/interior-design/BlogSection';
import FrequentlyBlock from '@/components/interior-design/FrequentlyBlock';
import CategoryText from '../categories/category-text';

export default function InteriorDesignCityPage({ allData, isMobile }: any) {
    const title = allData?.description?.title || "";

    const cityName = title.includes("Interior Design ")
        ? title.replace("Interior Design ", "").trim()
        : null;
    return (
        <>
            <HeroSwiper />
            <WhyChooseUs title={cityName} />
            <CategoryGrid title={cityName} />
            <HowItWorks />
            <StoresInIndia items={allData?.store} isMobile={isMobile} />
            <InteriorsGrid data={allData?.kitchen} isMobile={isMobile} />
            <GetEstimation title={cityName} />
            <InteriorsGrid data={allData?.wardrobe} isMobile={isMobile} />
            <HappyWords items={allData?.reviews} />
            <GallerySlider title={cityName} />
            <BlogTrends data={allData?.blog} />
            <FrequentlyBlock data={allData?.faq} />
            <CategoryText items={allData?.react_datanew} />
        </>
    )
}
