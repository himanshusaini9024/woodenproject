import CustomLink from '@/components/CustomLink';
import formatCurrency, { decodeHTMLEntities } from '@/utils/common';
import he from 'he';
interface TopProductsProps {
  data: any;
  categoryId?: string;
  slug?: string;
}

const TopProducts: React.FC<TopProductsProps> = ({ data }) => {
  const currentDate = new Date();

  // Format the date to "Month Day, Year"
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  const formattedDate = currentDate.toLocaleDateString('en-US', options);
  const cleanedDesc = decodeHTMLEntities(data?.category_description?.description);
  if (!cleanedDesc) return null;
  return (
    data?.topProducts?.length > 0 &&
    <div className="sofa-detailtable">
      <h2>{decodeHTMLEntities(data.name)} Price List</h2>
      <table border={1} cellPadding={1} cellSpacing={1}>
        <thead>
          <tr>
            <th>
              <span>Product Name</span>
            </th>
            <th>
              <span>Price</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {data?.topProducts?.map((product: any, index: any) => {
            return (
              <tr key={index}>
                <td>
                  <CustomLink
                    href={`${process.env.NEXT_PUBLIC_BASE_URL}/product/${product.url}`}
                  >
                    {he.decode(product.name)}
                  </CustomLink>
                </td>
                <td>
                  <span>{formatCurrency(product.special_price)}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <span className="data-update">
        This Data was Last Updated on {formattedDate}
      </span>
    </div>
  );
};

export default TopProducts;
