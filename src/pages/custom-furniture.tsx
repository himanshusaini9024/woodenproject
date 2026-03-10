import Breadcrumbs from '@/components/common/bread-crumb';
import Banner from '@/components/custome-furniture/banner';
import ContactForm from '@/components/custome-furniture/contact-form';
import ContactModal from '@/components/custome-furniture/contactModal';
import CustomeMade from '@/components/custome-furniture/custome-made';
import CustomizeProduct from '@/components/custome-furniture/customize-product';
import Faq from '@/components/custome-furniture/faq';
import HappyWords from '@/components/custome-furniture/happy-words';
import LuxuryInteriors from '@/components/custome-furniture/luxury-Interiors';
import Manufacture from '@/components/custome-furniture/manufacture';
import BannerMobile from '@/components/custome-furniture/mobile/banner-mobile';
import CustomeMadeMobile from '@/components/custome-furniture/mobile/custome-made-mobile';
import CustomizeProductMobile from '@/components/custome-furniture/mobile/customize-product-mobile';
import FaqMobile from '@/components/custome-furniture/mobile/faq-mobile';
import ManufactureMobile from '@/components/custome-furniture/mobile/manufacture-mobile';
import ProjectLogoMobile from '@/components/custome-furniture/mobile/project-logo-mobile';
import ProjectLogo from '@/components/custome-furniture/project-logo';
import WhyChoose from '@/components/custome-furniture/why-choose';
import HocHead from '@/components/HOC/HocHead';
import NearestStore from '@/components/home/mobile/nearest-store-mobile';
import OffersMobile from '@/components/home/mobile/offers-mobile';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { useMediaQuery } from '@react-hook/media-query';
import { ReactElement, useState } from 'react';

interface props {
  data: any;
}

const Customefurniture: NextPageWithLayout<props> = (
  {
    /* Destructure props here */
  }
) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };
  const thankVisibility = () => {
    setIsModalOpen(!isModalOpen);
  };

  const hocHeadData = {
    meta: {
      title: `Custom Furniture - Buy Custom Made Furniture Online India`,
      description:
        'Custom Furniture Online - Buy Custom Made Furniture in India. Select and Customize Our Wide Range of Custom Sofa, Dining, Bed, Chairs, Tables & Cabinets @ WoodenStreet.',
    },
  };


  return (
    <>
      <HocHead seo={hocHeadData} />
      <Breadcrumbs isSetPath />
      {isMobile ? (
        <>
          <div className="mobile-wrapper">
            <BannerMobile handleModal={toggleVisibility} />
            <WhyChoose
              isVisible={isVisible}
              isModalOpen={isModalOpen}
              handleModal={toggleVisibility}
              thankVisibility={thankVisibility}
            />
            <CustomeMadeMobile />
            <CustomizeProductMobile handleModal={toggleVisibility} />
            <ProjectLogoMobile />
            <LuxuryInteriors />
            <ManufactureMobile />
            <FaqMobile />
            <NearestStore />
            <OffersMobile />
          </div>
        </>
      ) : (
        <>
          <div className="sofa-set-wrapper">
            <Banner handleModal={toggleVisibility} />
            <WhyChoose
              isVisible={isVisible}
              isModalOpen={isModalOpen}
              handleModal={toggleVisibility}
              thankVisibility={thankVisibility}
            />
            <CustomeMade />
            <CustomizeProduct handleModal={toggleVisibility} />
            <ContactForm
              handleModal={toggleVisibility}
              thankVisibility={thankVisibility}
            />
            <ProjectLogo />
            <LuxuryInteriors />
            <Manufacture />
            <Faq />
            <HappyWords />
            <ContactModal
              isVisible={isVisible}
              handleModal={toggleVisibility}
              thankVisibility={thankVisibility}
            />
          </div>
        </>
      )}
    </>
  );
};

Customefurniture.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default Customefurniture;
