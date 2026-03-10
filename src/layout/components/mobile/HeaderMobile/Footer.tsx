import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import { customerJourenyDetails } from '@/store/features/crmSlice';
// import { showLogin, showLoginModal } from '@/store/features/loginSlice';
// import { hideMenu } from '@/store/features/mobileMenuSlice';
// import { getIsUserAuthorized } from '@/store/features/userSlice';
import { getCookie } from 'cookies-next';

import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import BodyOverflowHandler from '../../BodyOverflowHandler';
import CustomLinkIOS from '@/components/CustomLinkIOS';

interface Props {
  // Define the props for your component here
}
const Footer: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  // const isUserAuthorized = useSelector(getIsUserAuthorized);
  const dispatch = useDispatch<AppDispatch>();

  // const handleAccountRedirection = (e: any) => {
  //   if (!isUserAuthorized) {
  //     e.preventDefault();
  //     dispatch(hideMenu());
  //     dispatch(showLoginModal());
  //     dispatch(showLogin());
  //   }
  // };

  const [leadId, setLeadId] = useState<string | null>(null);
  useEffect(() => {
    // Function to check and update the cookie value
    const updateLeadId = () => {
      const newLeadId: any = getCookie('leadIdjour');
      if (newLeadId !== leadId) {
        setLeadId(newLeadId);
      }
    };

    updateLeadId();

    const interval = setInterval(updateLeadId, 1500);

    return () => clearInterval(interval);
  }, [leadId]);

  useEffect(() => {
    if (!leadId) return;

    const interval = setInterval(() => {
      const mob = getCookie('leadIdjourMob');
      const journeyRaw = sessionStorage.getItem('customerJourney');
      const customerJourney = journeyRaw ? JSON.parse(journeyRaw) : [];

      if (customerJourney.length > 0) {
        const customerJourneyData = {
          lead_mobile: mob || 0,
          journeyData: customerJourney,
          lead_id: leadId,
        };
        dispatch(customerJourenyDetails(customerJourneyData));
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [dispatch, leadId]);
  const footerData = [
    {
      image: '/images/header/interior-icon.svg',
      name: 'Home Interior',
      url: '/home-interiors',
    },
    {
      image: '/images/header/Track-order.svg',
      name: 'Track Order',
      url: '/track-order-by-email',
    },
    {
      image: '/images/header/Stores-img.svg',
      name: 'Stores',
      url: '/offline-furniture-store',
    },
    {
      image: '/images/header/Franchise.svg',
      name: 'Furniture Franchise',
      url: '/furniture-franchise',
    },
    {
      image: '/images/header/Design.svg',
      name: 'Design Services',
      url: '/design-services',
    },
    { image: '/images/header/blogs.svg', name: 'Blogs', url: '/blog' },
    { image: '/images/header/abouts.svg', name: 'About Us', url: '/about-us' },
    {
      image: '/images/header/support.svg',
      name: 'Support',
      url: '/help-center',
    },
    {
      image: '/images/header/account.svg',
      name: 'My Account',
      url: '/account',
    },
  ];

  return (
    <div className="pt-5 pb-20 bg-white">
      {footerData.map((item, index) => (
        <CustomLinkIOS
          href={`${process.env.NEXT_PUBLIC_BASE_URL}${item?.url}`}
          className="flex items-center gap-4 pl-6 py-2 mb-2"
          key={index}
        >
          <WsStaticImage
            src={item.image}
            alt="wooden street - Home Interior"
            width={22}
            height={22}
            className=""
          />
          <div>
            <p className="block text-sm font-redhatRegular text-secondary700 tracking-wide">
              {item.name}
            </p>
          </div>
        </CustomLinkIOS>
      ))}
      <BodyOverflowHandler />
    </div>
  );
};

export default Footer;
