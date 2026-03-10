import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import { openStoreVisitModal } from '@/store/modal/storeVisitModalContainerSlice';
import { getCookie } from 'cookies-next';
import { useDispatch } from 'react-redux';
import StoreDiscount from '../homenew/StoreDiscount';

export default function StoreOfferStrip() {
    // Temporary solution – planned for refactor in upcoming sprint
    return <div className="mt-4"> <StoreDiscount /></div>;
    const dispatch = useDispatch<AppDispatch>();
    const device = getCookie('device');
    const isMobile = device === 'mobile';

    if (isMobile) return null;

    const openOffer = () => {
        if (!getCookie('woodenstreetUserAuthToken')) {
            dispatch(openStoreVisitModal());
        }
    };

    return (
        <div onClick={() => openOffer()}>
            <WsStaticImage
                width={410}
                height={105}
                quality={100}
                unoptimized
                alt="Visit Our Store"
                className='w-auto h-auto'
                src="/images/home-new1/store-mid-banner.jpg"
            />
        </div>

    );
}