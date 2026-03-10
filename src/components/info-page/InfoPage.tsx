import { ReactElement } from 'react';
import HocHead from '@/components/HOC/HocHead';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import CustomLink from '@/components/CustomLink';
import { useRouter } from 'next/router';
import BreadCrumb from '@/components/common/bread-crumb';
import NearestStore from '@/components/home/mobile/nearest-store-mobile';
import OffersMobile from '@/components/home/mobile/offers-mobile';
import TermsofUse from '@/components/terms-of-use/terms-of-use';
import styles from '@/components/payment-policy/payment-policy/style.module.scss';

interface InfoPageProps {
  apiResData: any;
  isMobile: boolean;
  isFlutterApp: boolean;
}

const quickLinks = [
  { href: '/about-us', label: 'About Us' },
  { href: '/careers', label: 'Careers' },
  { href: '/media', label: 'Media' },
  { href: '/terms-of-use', label: 'Terms of use' },
  { href: '/security-and-privacy', label: 'Security & Privacy' },
  { href: '/return-and-refunds', label: 'Return & Refund' },
  { href: '/payment-policy', label: 'Payment Policy' },
];

const InfoPage: NextPageWithLayout<InfoPageProps> = ({
  apiResData,
  isMobile,
  isFlutterApp,
}) => {
  const router = useRouter();
  const currentPath = router.pathname;

  const hocHeadData = {
    meta: {
      title: apiResData?.data?.description?.title,
      keyword: apiResData?.data?.description?.meta_keyword,
      description: apiResData?.data?.description?.meta_description,
    },
  };

  const contentFinal = isMobile
    ? apiResData?.data?.description?.description_mobile || apiResData?.data?.description?.description_new
    : apiResData?.data?.description?.description_new

  return (
    <>
      {!isFlutterApp && <HocHead seo={hocHeadData} />}

      <div className={`pay-policy-wrapper ${isFlutterApp ? 'flutter-disable-clicks' : ''}`}>

        {!isFlutterApp && (
          <BreadCrumb addHome data={{ breadcrumbs: apiResData?.data?.breadcrumb }} />
        )}

        <section className={styles['pay-policy-section']}>
          <div className="container-fluid px-sm-0">
            <div className={styles['pay-policy-inner']}>

              {!isFlutterApp && (
                <div className={styles['pay-policy-left-menu']}>
                  <div className={styles['pay-policy-menu-title']}>
                    <h3>Quick Links</h3>
                  </div>
                  <ul className={styles['pay-policy-menu']}>
                    {quickLinks.map(({ href, label }) => (
                      <li key={href}>
                        <CustomLink
                          href={href}
                          className={`${styles['policy-menu-link']} ${currentPath === href ? styles['active'] : ''
                            }`}
                        >
                          {label}
                        </CustomLink>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <TermsofUse
                data={contentFinal}
              />
            </div>
          </div>
        </section>
      </div>

      {!isFlutterApp && isMobile && (
        <>
          <NearestStore />
          <OffersMobile />
        </>
      )}
    </>
  );
};

InfoPage.getLayout = function getLayout(page: ReactElement, data: any) {
  if (data?.isFlutterApp) return <>{page}</>;
  return <Layout>{page}</Layout>;
};

export default InfoPage;
