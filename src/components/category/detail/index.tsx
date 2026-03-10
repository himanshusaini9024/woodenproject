import { decodeHTMLEntities } from '@/utils/common';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';
const TextExpand = dynamic(() => import('@/components/common/TextExpand'));

interface CategoryDetailProps {
  data: any;
  isFilter: boolean;
  productCount: number;
}

const CategoryDetail: React.FC<CategoryDetailProps> = ({ data, productCount }) => {
  return (
    <div className="bg-white">
      <div className="wdRow">
        <div className="wdCol-lg-12">
          <div className={`${styles['fabric-sofa-heading']} mb-6 `} id="category-detail">
            <div className="inline-block whitespace-nowrap mb-1 ">
              <h1 className="inline-block md:block font-pangrammedium text-darkColor text-font30 mb-0 tracking-wide">
                {decodeHTMLEntities(data.name)}
              </h1>
              <span className="text-secondary600 block">
                ({productCount}{' '}
                Products)
              </span>
            </div>
            {data.category_description?.sort_description && (
              <TextExpand
                content={data.category_description?.sort_description}
                isHtml
                hasSymbols
                className={'textContainerCategory'}
              />
            )}
          </div>
          <span className="block w-24 ml-4 border-b-2 md:border-commonBorder md:border-0"></span>
        </div>
      </div>
    </div>
  );
};

export default CategoryDetail;
