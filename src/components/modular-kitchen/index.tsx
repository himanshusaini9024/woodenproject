import { useMediaQuery } from '@react-hook/media-query';
import dynamic from 'next/dynamic';
import React, { useState } from 'react';
import CalculateBanner from './CalculateBanner';
import CustomerTestimonial from '../infomation/CustomerTestimonial/CustomerTestimonial';
import SelectType from './SelectType';
import ModularCardList from '@/components/modular-kitchen/ModularCardList';
import FrequentlyBlock from '../interior-design/FrequentlyBlock';
import BlogTrends from '../interior-design/BlogSection';
import CategoryText from '../categories/category-text';
const Banner = dynamic(() => import('./BannerKitchen'));
const Handles = dynamic(() => import('./Handles'));
const Finishes = dynamic(() => import('./Finishes'));
const HowItWorks = dynamic(() => import('./HowitWork'));
const CounterTops = dynamic(() => import('./CounterTops'));
const Consultation = dynamic(() => import('./Consultation'));
const MaterialUsed = dynamic(() => import('./MaterialUsed'));
const KitchenBrands = dynamic(() => import('./KitchenBrands'));
const HappyCustomers = dynamic(() => import('./HappyCustomers'));
const Thankyou = dynamic(() => import('@/components/common/thankyou'));
const ConsultationKitchen = dynamic(() => import('./ConsultationKitchen'));
interface Props {
  data?: any;
  isMobile: boolean;
}

const ModularKitchenPage: React.FC<Props> = ({ data }) => {
  /* if (!isMobile) */
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');
  const [isVisible, setIsVisible] = useState(false);
  const [isThankOpen, setIsModalOpen] = useState(false);

  const slug = data.slug;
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
        modalVisible={isVisible}
        handleModal={toggleVisibility}
        thankVisibility={thankVisibility}
        data={getObjectByComponent('top-banner-image')}
        key={'banner' + data?.id}
        slug={slug}
        title={data?.description?.title}
      />

      <SelectType
        data={data}
        isMobile={isMobile}
        textData={getObjectByComponent('category-description')}
      />
      <ModularCardList />
      <HappyCustomers />
      <Consultation handleModal={toggleVisibility} data={data} />
      <KitchenBrands data={data} />
      <HowItWorks handleModal={toggleVisibility} />
      <MaterialUsed data={data} />
      <CalculateBanner />
      <Finishes />
      <Handles />
      <CounterTops />
      <ConsultationKitchen handleModal={toggleVisibility} />
      <BlogTrends data={data?.blog} />
      <CustomerTestimonial items={data?.customerTestimonial} />
      <CategoryText items={getObjectByComponent('category-info')} />
      <FrequentlyBlock data={data?.faq} />
      {isThankOpen && (
        <Thankyou handleModal={thankVisibility} mainClass="writeReviewmodal" />
      )}
    </>
  );
};

export default ModularKitchenPage;
