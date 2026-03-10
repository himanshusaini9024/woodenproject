import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { useMediaQuery } from '@react-hook/media-query';
import FAQNew from './faq-new/page';
// const Faq = dynamic(() => import('./faq'));
const Store = dynamic(() => import('./store'));
const Banner = dynamic(() => import('./banner'));
const Partner = dynamic(() => import('./partner'));
const Stories = dynamic(() => import('./top-stories'));
const StoreLayout = dynamic(() => import('./store-layout'));
const OurStrength = dynamic(() => import('./our-strength'));
const ContactModal = dynamic(() => import('./contactModal'));
const GrowBusiness = dynamic(() => import('./grow-business'));
const HomeSolution = dynamic(() => import('./home-solution'));
const SuccessStory = dynamic(() => import('./success-story'));
const BusinessModal = dynamic(() => import('./business-modal'));
const Thankyou = dynamic(() => import('@/components/common/thankyou'));
const OffersMobile = dynamic(() => import('../home/mobile/offers-mobile'));
const Breadcrumbs = dynamic(() => import('@/components/common/bread-crumb'));
const NearestStore = dynamic(
  () => import('../home/mobile/nearest-store-mobile')
);
interface Props {
  data?: any;
  isMobile?: boolean;
}

const Franchise: React.FC<Props> = ({}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isThankOpen, setIsModalOpen] = useState(false);
  const isMobile = useMediaQuery('only screen and (max-width: 991px)');

  const toggleVisibility = (e?: any) => {
    e?.preventDefault();
    setIsVisible(!isVisible);
  };
  const setThankVisibility = () => {
    setIsVisible(false);
    setIsModalOpen(!isThankOpen);
  };
  return (
    <section className="">
      <Breadcrumbs isSetPath />
      <Banner
        handleModal={toggleVisibility}
        setThankOpen={setThankVisibility}
      />
      <GrowBusiness />
      <Stories />
      <Store />
      <Partner handleModal={toggleVisibility} />
      <StoreLayout />
      <HomeSolution handleModal={toggleVisibility} />
      <OurStrength handleModal={toggleVisibility} />
      <BusinessModal />
      <SuccessStory isMobile={isMobile} />
      {/* <Faq /> */}
      <FAQNew />
      <NearestStore />
      <OffersMobile />
      {isMobile && (
        <ContactModal isVisible={isVisible} handleModal={toggleVisibility} />
      )}
      {isThankOpen && (
        <Thankyou
          btn="Close"
          handleModal={setThankVisibility}
          mainClass="writeReviewmodal"
        />
      )}
    </section>
  );
};

export default Franchise;
