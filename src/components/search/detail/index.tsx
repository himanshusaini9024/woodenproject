import styles from './style.module.scss';
import dynamic from 'next/dynamic';
const ChildCategory = dynamic(() => import('../child-category'));

interface DetailProps {
  data: any;
  count: any;
  search?: string;
}

const Detail: React.FC<DetailProps> = ({ data, count, search }) => {
  return (
    <div className="wdRow ">
      <div className="wdCol-lg-12">
        <div className={styles['fabric-sofa-heading']}>
          <h2>Search Result For {`"${search}"`}</h2>
          <p>{count} + Results</p>
          <ChildCategory data={data} />
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default Detail;
