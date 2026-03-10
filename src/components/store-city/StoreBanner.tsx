
import dynamic from 'next/dynamic';

import CustomLink from '@/components/CustomLink';
import { AppDispatch } from '@/store';
import { openStoreVisitModal } from '@/store/modal/storeVisitModalContainerSlice';
import { getCookie } from 'cookies-next';
import { useDispatch } from 'react-redux';
const BreadCrumbs = dynamic(() => import('@/components/common/bread-crumb'));
const WsStaticImage = dynamic(
  () => import('@/components/common/WsStaticImage')
);
interface StoreBannerProps {
  // data: React.ReactNode[];
  city: string;
  path?: string;
  details: any;
  breadcrumbs?: any;
  items?: any
}


const StoreBanner: React.FC<StoreBannerProps> = ({
  city,
  details,
  breadcrumbs
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const openOffer = (e: any) => {

    e.preventDefault();
    if (!getCookie('woodenstreetUserAuthToken')) {
      dispatch(openStoreVisitModal());

    }

  };

  const title = details?.title
    ? details?.title
    : `Namaste ${city[0]?.toUpperCase() + city?.slice(1)}`;
  // const breadcrumbs = [
  //   { label: 'Offline Furniture Stores', url: '/offline-furniture-store' },
  //   { label: city, url: path },
  // ];
  return (
    <>
      <BreadCrumbs addHome data={{ breadcrumbs }} />
      <section className="bg-[url('/images/store/store-m.jpg')] md:bg-[url('/images/store/store-bannernew.jpg')] bg-no-repeat bg-cover bg-top pt-28 md:pt-16 p-6 md:p-16 text-center md:text-left">
        <div className="container-fluid">
          <p className='text-white text-3xl md:text-5xl font-abhaylibrebold tracking-wide mb-1'>{title}</p>
          <p className='text-sm md:text-font15 text-white font-redhatRegular tracking-wide'>
            {details?.subtitle ?? 'Welcome to Our Stores'}
          </p>
          {/* <p className='block md:hidden'>
            Welcome to Woodenstreet stores
          </p> */}
          <p className='border-b border-s-zinc-50 w-14 my-5 md:ml-0 mx-auto'></p>
          {/* <p className={styles['offer-text']}>
              GET <span className='font-pangrammedium uppercase text-white'>Extra </span> UPTO
            </p> */}
          <p className='text-sm md:text-font15 text-white tracking-wide font-redhatRegular'>
            Visit Our Nearest Store & Get Extra Upto
          </p>
          <p className='text-[#FFE298] text-5xl md:text-7xl font-redhatMedium block tracking-wide my-1'>
            <b className='text-5xl md:text-7xl font-redhatMedium text-[#FFE298]'>₹</b>25,000*
          </p>
          {/* <p className={styles['text']}>
              On Shopping from Your Nearest Stores
            </p> */}
          <p className='text-white text-sm md:text-base font-redhatRegular tracking-wide mb-6'>
            Instant Discount
          </p>
          <p className='text-white block md:hidden font-redhatRegular text-sm tracking-wide'>
            On Orders Placed at Your Nearest Stores
          </p>
          {/* <div className='flex'>
            <Link
              href={`https://www.google.com/maps/search/Wood+Street+In+${city}`}
              className="btn btn-primary rounded-pill ml-0"
              target="_blank"
              onClick={(e) => {
                e.preventDefault(), scrollToSection('stores-in-city');
              }}
            >
              <MapIcon />{' '}
              Stores in {city}
            </Link>
          </div> */}
          <div className='hidden md:flex items-center'>
            <CustomLink
              href={'tel:+91-9314444747'}
              className='btn-border !m-0 !bg-white !border-white'
            >
              {' '}
              {/* <WsStaticImage
                        src={'/images/store/whatsapp-btn.svg'}
                        quality={75}
                        height={23}
                        width={23}
                        alt="furniture"
                      /> */}
              <WsStaticImage
                src={'/images/store/phone.svg'}
                quality={75}
                height={24}
                width={24}
                alt="furniture"
              />{' '}
              +91-9314444747
            </CustomLink>
            <p
              className='btn-primary btn btn-primary !ml-4 !mb-0 !mt-0 !py-3'
              style={{ cursor: 'pointer' }}
              onClick={openOffer}
            >
              Book a Visit
            </p>
          </div>
        </div>

      </section>
    </>
  );
};

export default StoreBanner;
