import WsStaticImage from '@/components/common/WsStaticImage';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  convertInchesToCm,
  convertInchesToMeters,
  decodeHTMLEntities,
} from '@/utils/common';
import styles from './style.module.scss';
interface MerchantDetailProps {
  product: any;
  data: any;
}
const MerchantDetail: React.FC<MerchantDetailProps> = ({ product, data }) => {
 
  const productdimensionData = product?.dimensions.filter((item: any) =>
    /\((Inches|Inch|In)\)/i.test(item.dimensionlabel)
  );
  return (
    <Sheet>
      <SheetTrigger className="flex items-center justify-between w-full px-4 py-3 border-t border-b border-gray-200 text-base font-pangramregular text-secondary700 bg-white">
        Merchant Details
        <WsStaticImage
          src="/images/svg/caret-arrow.svg"
          alt="arrow down icon"
          quality={75}
          width={10}
          height={10}
        />
      </SheetTrigger>
      <SheetContent className="w-full py-2  p-0 flex flex-col gap-0">
        <SheetHeader className="p-4 mb-2 md:mb-4 shadow">
          <SheetTitle className="text-base tracking-wide !text-secondarytext font-pangramregular">
            Merchant Details
          </SheetTitle>
        </SheetHeader>
        <SheetDescription className="px-2 space-y-2 text-secondarytext font-pangramregular [&_strong]:font-pangrammedium [&_strong]:text-base [&_strong]:tracking-wide [&_ul]:pl-4 [&_ul]:space-y-3 [&_ul]:font-pangramregular [&_li]:text-sm [&_li]:leading-5 [&_li]:list-disc [&_b]:font-pangrammedium overflow-y-auto flex-1">
          <span className={styles['merchant_details']}>
            <table className={styles['table']}>
              <tbody>
                <tr className={styles['merchent-new']}> </tr>

                {data?.brand_name && (
                  <tr>
                    <td
                      className={`${styles['table-col']} ${styles['first-col']}`}
                    >
                      Brand Name:
                    </td>
                    <td className={styles['table-col']}>{data?.brand_name}</td>
                  </tr>
                )}
                {data?.manufacturer_name && (
                  <tr>
                    <td
                      className={`${styles['table-col']} ${styles['first-col']}`}
                    >
                      Merchant Name:
                    </td>
                    <td className={styles['table-col']}>
                      {data?.manufacturer_name}
                    </td>
                  </tr>
                )}
                {data?.manufacturer_address && (
                  <tr>
                    <td
                      className={`${styles['table-col']} ${styles['first-col']}`}
                    >
                      Merchant Address:
                    </td>
                    <td className={styles['table-col']}>
                      {data?.manufacturer_address}
                    </td>
                  </tr>
                )}
                {data?.country_origin && (
                  <tr>
                    <td
                      className={`${styles['table-col']} ${styles['first-col']}`}
                    >
                      Country Of Origin:
                    </td>
                    <td className={styles['table-col']}>
                      {data?.country_origin}
                    </td>
                  </tr>
                )}
                {data?.country_assembly && (
                  <tr>
                    <td
                      className={`${styles['table-col']} ${styles['first-col']}`}
                    >
                      Country Of Assembly:
                    </td>
                    <td className={styles['table-col']}>
                      {data?.country_assembly}
                    </td>
                  </tr>
                )}
                {data?.manufacturer_country && (
                  <tr>
                    <td
                      className={`${styles['table-col']} ${styles['first-col']}`}
                    >
                      Manufacturer Country:
                    </td>
                    <td className={styles['table-col']}>
                      {data?.manufacturer_country}
                    </td>
                  </tr>
                )}
                {data?.manufacturer_name && (
                  <tr>
                    <td
                      className={`${styles['table-col']} ${styles['first-col']}`}
                    >
                      Manufacturer Name:
                    </td>
                    <td className={styles['table-col']}>
                      {data?.manufacturer_name}
                    </td>
                  </tr>
                )}
                {data?.manufacturer_address && (
                  <tr>
                    <td
                      className={`${styles['table-col']} ${styles['first-col']}`}
                    >
                      Manufacturer Address:
                    </td>
                    <td className={styles['table-col']}>
                      {data?.manufacturer_address}
                    </td>
                  </tr>
                )}
                {data?.manufacturer_name && (
                  <tr>
                    <td
                      className={`${styles['table-col']} ${styles['first-col']}`}
                    >
                      Packer Name:
                    </td>
                    <td className={styles['table-col']}>
                      {data?.manufacturer_name}
                    </td>
                  </tr>
                )}
                {data?.packer_address && (
                  <tr>
                    <td
                      className={`${styles['table-col']} ${styles['first-col']}`}
                    >
                      Packer Address:
                    </td>
                    <td className={styles['table-col']}>
                      {data?.packer_address}
                    </td>
                  </tr>
                )}
                {product.name && (
                  <tr>
                    <td
                      className={`${styles['table-col']} ${styles['first-col']}`}
                    >
                      Package Detail :
                    </td>
                    <td className={styles['table-col']}> {product.name} </td>
                  </tr>
                )}
                {product.weight_kg && (
                  <tr>
                    <td
                      className={`${styles['table-col']} ${styles['first-col']}`}
                    >
                      Weight In Kg:
                    </td>
                    <td className={styles['table-col']}>
                      {' '}
                      {product.weight_kg}
                    </td>
                  </tr>
                )}
                {product.name && (
                  <tr>
                    <td
                      className={`${styles['table-col']} ${styles['first-col']}`}
                    >
                      Generic Name :
                    </td>
                    <td className={styles['table-col']}> {product.name} </td>
                  </tr>
                )}
                {productdimensionData.map((dimension: any,index:number) => {
                  return (
                      <tr key={index}>
                        <td
                          className={`${styles['table-col']} ${styles['first-col']}`}
                        >
                          {dimension.dimensionlabel.replace(
                            /Inches|Inch|In/g,
                            'Meter'
                          )}{' '}
                          Metrology:
                        </td>
                        <td className={styles['table-col']}>
                          {convertInchesToMeters(
                            decodeHTMLEntities(dimension.dimensiondata)
                          )}{' '}
                          <br />
                        </td>
                      </tr>
                  );
                })}

                {productdimensionData.map((dimension: any,index:number) => {
                  const dimensionInCm = convertInchesToCm(dimension.dimensiondata);
                  if (!dimensionInCm) return null;
                  return (
                    <tr key={index}>
                    <td
                      className={`${styles['table-col']} ${styles['first-col']}`}
                    >
                      {dimension.dimensionlabel.replace(
                        /Inches|Inch|In/g,
                        'Cm'
                      )}{' '}
                      Metrology:
                    </td>
                    <td className={styles['table-col']}>
                      {decodeHTMLEntities(dimensionInCm)} <br />
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </span>
        </SheetDescription>
      </SheetContent>
    </Sheet>
  );
};

export default MerchantDetail;
