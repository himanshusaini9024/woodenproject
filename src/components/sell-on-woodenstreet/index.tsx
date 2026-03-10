import { scrollToSection } from '@/utils/common';
import { useMediaQuery } from '@react-hook/media-query';
import dynamic from 'next/dynamic';
import React, { useState } from 'react';
const Faq = dynamic(() => import('./faq'));
const Banner = dynamic(() => import('./banner'));
// const FindStore = dynamic(() => import('./find-store'));
const FooterSale = dynamic(() => import('./footer-sale'));
const DetailForm = dynamic(() => import('./detail-form'));
// const DownloadApp = dynamic(() => import('./download-app'));
const GrowBusiness = dynamic(() => import('./grow-business'));
const Marketplace = dynamic(() => import('./marketplace-policy'));
const DetailFormSide = dynamic(() => import('./detail-form-side'));
const Thankyou = dynamic(() => import('@/components/common/thankyou'));
const BeneficialBusness = dynamic(() => import('./benefical-business'));
const Breadcrumbs = dynamic(() => import('@/components/common/bread-crumb'));
const NearestStore = dynamic(
  () => import('@/components/home/mobile/nearest-store-mobile')
);
const OffersMobile = dynamic(
  () => import('@/components/home/mobile/offers-mobile')
);
interface Props {
  // data?: any;
  // isMobile?: boolean;
}

const Sellonwoodenstreet: React.FC<Props> = ({}) => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [isModalOpen, setOpen] = useState(false);
  const [isOpen, setThankOpen] = useState(false);
  const toggleModal = () => {
    setOpen(!isModalOpen);
    document.body.className = document.body.className.replace(
      'overflow-add',
      ''
    );
  };
  const scrollToTop = () => {
    scrollToSection('franchise-form-top-section');
    // window.scrollTo({
    //   top: 2200,
    //   behavior: 'smooth',
    // });
  };
  const handleSell = (e?: any) => {
    e?.preventDefault();
    if (isMobile) toggleModal();
    else scrollToTop();
  };
  const handleSave = (e?: any) => {
    e?.preventDefault();
    setThankOpen(true);
    setTimeout(() => {
      setThankOpen(false);
    }, 5000);
  };
  const setThankClose = () => setThankOpen(false);
  return (
    <>
      <Breadcrumbs isSetPath />
      <Banner handleSell={handleSell} />
      <GrowBusiness handleSell={handleSell} />
      <Faq handleSell={handleSell} />
      <div id="franchise-form-top-section"></div>
      <DetailForm handleSave={handleSave} />
      <Marketplace />
      <BeneficialBusness />
      <NearestStore />
      <OffersMobile />
      {/* <FindStore /> <DownloadApp /> */}
      <FooterSale />
      {isOpen && (
        <Thankyou
          handleModal={setThankClose}
          title="for showing interest! We will get back to you shortly. for showing"
        />
      )}
      {isModalOpen && (
        <DetailFormSide
          handleCloseModal={toggleModal}
          handleSave={handleSave}
        />
      )}
    </>
  );
};

export default Sellonwoodenstreet;
