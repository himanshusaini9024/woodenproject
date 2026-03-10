import { useState } from 'react';
import dynamic from 'next/dynamic';
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));

import { decodeHTMLEntities, parseHtml } from '@/utils/common';
import styles from './style.module.scss';

interface DeliveryInstallationProps {
  data: any;
  diyGuideUrl?: boolean; // Optional prop for the DIY guide download URL
  material_code: string;
}

const DeliveryInstallation: React.FC<DeliveryInstallationProps> = ({
  data,
  diyGuideUrl,
  material_code
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      {data?.delivery_installation && (
        <div className={styles['slider-item']}>
          <div className={styles['slider-head']} onClick={toggleSidebar}>
            Delivery & Installation
          </div>
          <WsSidebar
            className={styles['slider-content']}
            title="Delivery & Installation"
            isOpen={isSidebarOpen}
            onClose={toggleSidebar}
            mainSideBarClass={'overview-sidebar-right'}
          >

            {/* Download DIY Guide Button */}
            {diyGuideUrl && (
              <>
                <a
                  href={`https://beta.woodenstreet.com/installtion_pdf/${Number(material_code)}.pdf`}
                  download={`${data?.material_code || "Installation-Instructions"}.pdf`}
                  target="_blank"
                  title="Download Installation Instructions"
                  className="bg-primaryBg text-white font-semibold py-2 px-3 rounded-lg transition-colors duration-200 flex items-center gap-2 shadow-md hover:shadow-lg"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <span className="text-sm">Assembly Instructions</span>
                </a>
                <p className="!mt-2 bg-[#ffebe1] text-[#7a3d1a] px-3 py-2 rounded-md text-sm font-semibold">
                  Hassle-Free Installation for DIY Products – Just ₹200! Let our experts handle it for you — reach out to our support team for booking.
                </p>
                </>
              )}
            <div className={styles['care-inst-details']}>
              {parseHtml(decodeHTMLEntities(data?.delivery_installation))}
            </div>
          </WsSidebar>
        </div>
      )}
    </>
  );
};

export default DeliveryInstallation;