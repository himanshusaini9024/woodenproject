import styles from '@/components/payment-policy/payment-policy/style.module.scss';
import he from 'he';

interface TermsofUseProps {
  data: any;
}


const TermsofUse: React.FC<TermsofUseProps> = ({ data }) => {
  return (
    <div className={styles['pay-policy-right']}>
      <div className={`${styles['pay-policy-content']} font-redhatRegular`}
        dangerouslySetInnerHTML={{ __html: he.decode(data) }} />
    </div>
  );
};

export default TermsofUse;
