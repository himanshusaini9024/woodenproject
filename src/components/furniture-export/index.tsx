import React from 'react';
import dynamic from 'next/dynamic';
const ChooseUs = dynamic(() => import('./choose-us'));
const Achievements = dynamic(() => import('./achievements'));
const SupplierSlider = dynamic(() => import('./suplier-slider'));
const ServiceOffered = dynamic(() => import('./service-offered'));
const WorkPhilosophy = dynamic(() => import('./work-philosophy'));
const ExportFacility = dynamic(() => import('./export-facility'));
const FurniturExForm = dynamic(() => import('./furniture-ex-form'));
const WoodenFurniture = dynamic(() => import('./wooden-furniture'));
const FurnitureBanner = dynamic(() => import('./furniture-banner'));
const Breadcrumbs = dynamic(() => import('@/components/common/bread-crumb'));

interface Props {
  // Define the props for your component here
}

const FurnitureExportPage: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  return (
    <>
      <Breadcrumbs isSetPath />
      <FurnitureBanner />
      <FurniturExForm />
      <SupplierSlider />
      <WoodenFurniture />
      <ServiceOffered />
      <ChooseUs />
      <WorkPhilosophy />
      <Achievements />
      <ExportFacility />
    </>
  );
};

export default FurnitureExportPage;
