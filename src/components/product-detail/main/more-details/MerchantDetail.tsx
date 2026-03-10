import {
  convertInchesToCm,
  convertInchesToMeters,
  decodeHTMLEntities,
} from '@/utils/common';
import dynamic from 'next/dynamic';
import React, { useState } from 'react';
import styles from './style.module.scss';
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));

interface MerchantDetailProps {
  product: any;
  data: any;
}
const MerchantDetail: React.FC<MerchantDetailProps> = ({ product, data }) => {

  const productdimensionData = product?.dimensions.filter((item: any) =>
    /\((Inches|Inch|In)\)/i.test(item.dimensionlabel)
  );

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const staticMerchantData: Record<string, string> = {
    brand_name: 'Wooden Street',
    address: 'Khasra no. 210/211, Village Narnadi, Boranada, industrial park, Boranada, Jodhpur, Rajasthan, 342012',
    country_origin: 'PRC',
    imported_marketed_by: 'The Woodenstreet Furnitures Pvt. Ltd.',
  };

  const infoFields = [
    { label: 'Brand Name', key: 'brand_name' },
    { label: 'Imported and Marketed by', key: 'imported_marketed_by' },
    { label: 'Address', key: 'address' },
    { label: 'Merchant Name', key: 'manufacturer_name' },
    { label: 'Country Of Origin', key: 'country_origin' },
    { label: 'Country Of Assembly', key: 'country_assembly' },
    { label: 'Manufacturer Country', key: 'manufacturer_country' },
    { label: 'Packer Name', key: 'manufacturer_name' },
    { label: 'Merchant Address', key: 'manufacturer_address' },
    { label: 'Packer Address', key: 'packer_address' },
  ];

  const productFields = [
    { label: 'Package Detail', value: product?.name },
    { label: 'Weight In Kg', value: product?.weight_kg },
    { label: 'Generic Name', value: product?.name },
  ];

  const merchantData = product?.merchant_detail_id === 521 ? staticMerchantData : data;
  return (
    <div className={styles['slider-item']}>
      <div className={styles['slider-head']} onClick={toggleSidebar}>
        Merchant Details
      </div>
      <WsSidebar
        className={styles['slider-content']}
        title="Merchant Details"
        isOpen={isSidebarOpen}
        onClose={toggleSidebar}
        mainSideBarClass={'overview-sidebar-right'}
      >
        <span className={styles['merchant_details']}>
          <table className={styles['table']}>
            <tbody>
              {infoFields.map(
                ({ label, key }) =>
                  merchantData?.[key] && (
                    <tr key={`${key}-${label}`}>
                      <td className={`${styles['table-col']} ${styles['first-col']}`}>
                        {label}:
                      </td>
                      <td className={styles['table-col']}>{merchantData[key]}</td>
                    </tr>
                  )
              )}

              {productFields.map(
                ({ label, value }, i) =>
                  value && (
                    <tr key={`product-field-${i}`}>
                      <td className={`${styles['table-col']} ${styles['first-col']}`}>
                        {label}:
                      </td>
                      <td className={styles['table-col']}>{value}</td>
                    </tr>
                  )
              )}

              {productdimensionData?.map((dimension: any, index: number) => {
                const cmValue = convertInchesToCm(dimension.dimensiondata);
                const mValue = convertInchesToMeters(dimension.dimensiondata);
                const labelBase = dimension.dimensionlabel.replace(/Inches|Inch|In/g, '').replace(/\(\s*\)/g, '').trim();

                return (
                  <React.Fragment key={`dim-${index}`}>
                    {cmValue && (
                      <tr>
                        <td className={`${styles['table-col']} ${styles['first-col']}`}>
                          {labelBase} (Cm) Metrology:
                        </td>
                        <td className={styles['table-col']}>{decodeHTMLEntities(cmValue)}</td>
                      </tr>
                    )}
                    {mValue && (
                      <tr>
                        <td className={`${styles['table-col']} ${styles['first-col']}`}>
                          {labelBase} (Meter) Metrology:
                        </td>
                        <td className={styles['table-col']}>{decodeHTMLEntities(mValue)}</td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}

            </tbody>
          </table>
        </span>
      </WsSidebar>
    </div>
  );
};

export default MerchantDetail;
