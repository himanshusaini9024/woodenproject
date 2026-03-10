import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import CustomerTestimonial from '../infomation/CustomerTestimonial/CustomerTestimonial';
import FrequentlyBlock from './FrequentlyBlock';
import CategoryText from '../categories/category-text';
import BlogTrends from '../interior-design/BlogSection';
const Banner = dynamic(() => import('./banner'));
const SelectType = dynamic(() => import('./SelectType'));
const HowItWorks = dynamic(() => import('./HowitWork'));
const Consultation = dynamic(() => import('./Consultation'));
const MaterialUsed = dynamic(() => import('./WardrobeMaterial'));
const ShutterTypes = dynamic(() => import('./ShutterTypes'));
const WhatsWardrobe = dynamic(() => import('./Wardrobe-inside'));
const ShutterHandles = dynamic(() => import('./ShutterHandles'));
const ModuleCategory = dynamic(() => import('./module-category'));
const ShutterFinishes = dynamic(() => import('./ShutterFinish'));
const Thankyou = dynamic(() => import('@/components/common/thankyou'));
const NearestStore = dynamic(
  () => import('@/components/home/mobile/nearest-store-mobile')
);
const OffersMobile = dynamic(
  () => import('@/components/home/mobile/offers-mobile')
);
interface Props {
  data?: any;
  isMobile?: boolean;
  // Define the props for your component here
}

const WardrobePage: React.FC<Props> = ({ data }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isThankOpen, setIsModalOpen] = useState(false);
  //const isMobile = useMediaQuery('only screen and (max-width: 767px)');

  const toggleVisibility = (e?: any) => {
    e && e?.preventDefault();
    setIsVisible(!isVisible);
  };
  const thankVisibility = () => {
    if (isThankOpen) setIsModalOpen(false);
    else {
      setIsVisible(!isVisible);
      setIsModalOpen(true);
      setTimeout(() => {
        setIsModalOpen(false);
      }, 4000);
    }
  };

  const jsonData = data?.react_data ? JSON.parse(data?.react_data) : [];
  const getObjectByComponent = (componentName: any) => {
    let section = jsonData?.find((item: any) => item.component === componentName)?.section || null;
    if (componentName == 'category-description' && data?.short_desc) {
      const descriptionToUse = data?.short_desc || section.description;
      section = {
        ...section,
        description: descriptionToUse,
      };
    }
    if (componentName == 'category-info' && data?.react_datanew) {
      section = data?.react_datanew;
    }
    return section;
  };
  return (
    <>
      <Banner
        slug={data.slug}
        modalVisible={isVisible}
        handleModal={toggleVisibility}
        thankVisibility={thankVisibility}
      />
      <SelectType data={data} />
      <ModuleCategory handleModal={toggleVisibility} slug={data.slug} />
      <Consultation handleModal={toggleVisibility} />
      <HowItWorks handleModal={toggleVisibility} />
      <MaterialUsed />
      <ShutterTypes />
      <ShutterFinishes />
      <ShutterHandles />
      <WhatsWardrobe />
      <BlogTrends data={data?.blog} />
      <CustomerTestimonial items={data?.customerTestimonial} />
      <CategoryText items={getObjectByComponent('category-info')} />
      <FrequentlyBlock data={data?.faq} />
      <NearestStore />
      <OffersMobile />
      {isThankOpen && (
        <Thankyou handleModal={thankVisibility} mainClass="writeReviewmodal" />
      )}
    </>
  );
};

export default WardrobePage;
