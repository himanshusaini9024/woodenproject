import { ReduxWrapper } from '@/components/common/ReduxWrapper';
import useIsMobile from '@/hooks/useMediaQuery';
import store from '@/store';
import dynamic from 'next/dynamic';
import { ReactNode } from 'react';
import { Provider } from 'react-redux';
const FooterMobile = dynamic(
  () => import('./components/mobile/footer-mobile'),
  { ssr: false }
);

import { useRouter } from 'next/router';
import Footer from './components/Footer';
import Header from './components/Header';
import HeaderMobile from './components/mobile/HeaderMobile';
import Hotelheader from '@/components/hotel-furniture/Hotelheader';
import Livedemowidget from '@/components/common/Livedemowidget';
import FooterTitleMobile from '@/layout/components/mobile/footer-title-link-mobile/index';
import InteriorStrip from '@/components/interior-design/InteriorStrip';
import InteriorHeader from '@/components/interior-design/InteriorHeader';
import { isModularKitchen } from '@/components/infomation';
import WebStoryHeader from '@/components/webstory/WebStoryHeader';
import BusinessHeader from '@/components/business-modal/businessHeader';
// import ChatToggleNew from '@/components/common/ChatToggleNew';
const ChatToggleNew = dynamic(
  () => import('@/components/common/ChatToggleNew'),
  { ssr: false }
);
const Analytics = dynamic(() => import('@/utils/anylitics'), { ssr: false });
const LoginModal = dynamic(() => import('@/layout/components/login-modal'), {
  ssr: false,
});
const FreeDeliveryModalContainer = dynamic(
  () => import('@/components/modal/FreeDeliveryModalContainer'),
  { ssr: false }
);
const SimilarProductsModalContainer = dynamic(
  () => import('@/components/modal/SimilarProductsModalContainer'),
  { ssr: false }
);
const LoginModalContainer = dynamic(
  () => import('@/components/modal/LoginModalContainer'),
  { ssr: false }
);
const RequestQuoteModalContainer = dynamic(
  () => import('@/components/modal/RequestQuoteModalContainer'),
  { ssr: false }
);
const StoreVisitModalContainer = dynamic(
  () => import('@/components/modal/StoreVisitModalContainer'),
  { ssr: false }
);
const ProjectInfoModalContainer = dynamic(
  () => import('@/components/modal/ProjectInfoModalContainer'),
  { ssr: false }
);
const ConsultationInfoModalContainer = dynamic(
  () => import('@/components/modal/ConsultationInfoModalContainer'),
  { ssr: false }
);
const WhyStoreVisitModalContainer = dynamic(
  () => import(`@/components/modal/WhyStoreModalContainer`),
  { ssr: false }
);

type Props = {
  children: ReactNode & {
    props?: any;
  };
  data?: any;
  isMobile?: boolean;
};

const Layout = ({ children, data = {} }: Props) => {
  const router = useRouter();
  const { infoData = {}, error = null } = data || {};
  const clientMobile = useIsMobile();
  const isMobile = data?.isMobile ? data?.isMobile : clientMobile;

  // Normalize pathname (removes trailing slash)
  const cleanPath = router.asPath.replace(/\/+$/, '');
  const isHotelFurniturePage = cleanPath.startsWith('/hotel-furniture');
  const isWebStory = cleanPath.startsWith('/webstory');

  const isTrackOrderPage = [
    '/track-order-by-email',
    '/help-center/tickets',
  ].includes(router.pathname);

  const path = cleanPath.toLowerCase();
  const isInteriorsPage =
    path.startsWith('/home-interiors') ||
    path.includes('wardrobe-designs') ||
    path.startsWith('/hinged-wardrobes') ||
    path.startsWith('/walk-in-wardrobes') ||
    path.startsWith('/modular-kitchen-cost-calculator') ||
    path.startsWith('/interior-design') ||
    path.startsWith('/modular-wardrobe-cost-calculator') ||
    path.startsWith('/home-interiors-cost-calculator') ||
    isModularKitchen(path);

  const isBulkFurniturePage = path.startsWith('/bulk-orders');

  let activePath = '/';
  if (isHotelFurniturePage) {
    activePath = '/hotel-furniture';
  } else if (isInteriorsPage) {
    activePath = '/home-interiors';
  } else if (isBulkFurniturePage) {
    activePath = '/bulk-orders';
  }
  return (
    <Provider store={store}>
      <ReduxWrapper>
        <SimilarProductsModalContainer />
        <FreeDeliveryModalContainer />
        <RequestQuoteModalContainer />
        <StoreVisitModalContainer />
        <WhyStoreVisitModalContainer />
        {!isTrackOrderPage && !isInteriorsPage && !isBulkFurniturePage && (
          <LoginModalContainer />
        )}
        <ProjectInfoModalContainer />
        <ConsultationInfoModalContainer />
        {(!isTrackOrderPage || !isInteriorsPage || !isBulkFurniturePage) && (
          <LoginModal isMobile={isMobile} />
        )}

        <ChatToggleNew />
        <div className="common-wrapper bg-white">
          {!isMobile &&
           <InteriorStrip activePath={activePath} />
          }
        
          {isBulkFurniturePage ? (
            <BusinessHeader />
          ) : isInteriorsPage ? (
            <>
              <InteriorHeader />
            </>
          ) : isHotelFurniturePage ? (
            <Hotelheader />
          ) : isMobile ? (
            <>
              <HeaderMobile />
              {/* <WhatsappCall /> */}
            </>
          ) : isWebStory ? (
            <WebStoryHeader />
          ) : (
            <>
              <Header />
              <Livedemowidget />
            </>
          )}

          <main className={isTrackOrderPage ? 'track-order-page' : ''}>
            {children}
          </main>

          {isMobile ? (
            <>
              <FooterTitleMobile
                informationData={infoData?.data || infoData}
                error={error}
              />
              <FooterMobile />
            </>
          ) : (
            <Footer />
          )}
        </div>
        <Analytics isMobile={isMobile} />
      </ReduxWrapper>
    </Provider>
  );
};

export default Layout;
