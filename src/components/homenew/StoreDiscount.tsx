import CustomLink from '@/components/CustomLink';
import { AppDispatch } from '@/store';
import { openStoreVisitModal } from '@/store/modal/storeVisitModalContainerSlice';
import { useMediaQuery } from '@react-hook/media-query';
import { useRouter } from 'next/router';
import { useDispatch } from 'react-redux';
import WsImage from '../common/WsImage';

const StoreDiscount = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  let bannerSrc;

  if (router.pathname == '/') {
    bannerSrc = isMobile
      ? 'data/ws-nextjs/discount-strip-m-1.jpg'
      : 'data/ws-nextjs/discount-strip-1.jpg';
  } else {
    bannerSrc = isMobile
      ? 'data/ws-nextjs/bookvisit-cta-m.jpg'
      : 'data/ws-nextjs/bookvisit-cta.jpg';
  }

  const bannerAlt = isMobile
    ? 'Store Discount Mobile Banner'
    : 'Store Discount Desktop Banner';

  const slug = router?.query?.slug || 'home-page';
  const handleClick = (e: React.MouseEvent) => {
    // If NOT on home page, prevent redirect and open modal instead
    if (router.pathname !== '/') {
      e.preventDefault();
      dispatch(openStoreVisitModal());
    }
  };

  return (
    <div className="container-fluid pt-8">
      <CustomLink
        onClick={handleClick}
        href="/offline-furniture-store"
        webengageEvent="Banner Clicked"
        webengageProps={{
          bannerIndex: 0,
          'Banner Name': `Store ${slug}`,
          'Banner Category': 'Store Banner Offer',
          section: 'Offer',
          Source: slug,
        }}
      >
        <WsImage
          src={bannerSrc}
          alt={bannerAlt}
          className="w-full"
          height={100}
          lazy={true}
          loading='lazy'
          width={100}
        />
      </CustomLink>
    </div>
  );
};

export default StoreDiscount;
