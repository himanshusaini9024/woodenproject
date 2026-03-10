import WsStaticImage from '@/components/common/WsStaticImage';
import CustomLink from '@/components/CustomLink';
import { AppDispatch } from '@/store';
import { getCookie } from 'cookies-next';
import { useDispatch } from 'react-redux';
import styles from './style.module.scss';
import { openStoreVisitModal } from '@/store/modal/storeVisitModalContainerSlice';
import { hideLogin, showLoginModal, showSignUp } from '@/store/features/loginSlice';
// import Image from 'next/image';

interface OfferProps {
  isMobile: any;
  items?: any;
}

const Offer: React.FC<OfferProps> = ({ isMobile, items }) => {
  const dispatch = useDispatch<AppDispatch>();
  const openOffer = (e: any) => {
    if (items.href && items.href !== '#') {
      window.open(items.href, '_blank');
      e.preventDefault();
      return;
    } else {
      e.preventDefault();
      if (!getCookie('woodenstreetUserAuthToken')) {
        if (items.lead == "storevisit") {
          dispatch(openStoreVisitModal());
        } else {
          dispatch(showLoginModal());
          dispatch(hideLogin());
          dispatch(showSignUp());
        }
      }
    }
  };
  return (
    <section className={styles.seasonsection}>
      <div className="container-fluid">
        <div className={styles.seasonimg}>
          <CustomLink href={items?.href ?? '#'} onClick={openOffer}
            webengageEvent="Banner Clicked"
            webengageProps={{
              bannerIndex: 0,
              "Banner Name": items.alt,
              'Banner Category': 'Home Banner Offer',
              "section": "Offer",
              Source: 'Home'
            }}
          >
            <WsStaticImage
              width={410}
              key={items?.image}
              height={105}
              quality={100}
              unoptimized={true}
              alt={items?.alt}
              src={`${isMobile ? items?.mimage : items?.image}`}
            />
          </CustomLink>
        </div>
      </div>
    </section>
  );
};

export default Offer;
