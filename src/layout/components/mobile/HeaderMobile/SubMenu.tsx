import { AppDispatch } from '@/store';
import { hideMenu } from '@/store/features/mobileMenuSlice';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import HeaderInner from './HeaderInner';
import Image from 'next/image';
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));
const ClientOnlySubmenuContent = dynamic(
  () => import('./ClientOnlySubmenuContent'),
  {
    ssr: false,
  }
);

interface Props {
  data: any;
  click?: string;
  setClick: (id: string | null) => void;
  menuJson:any;
}

const SubMenu: React.FC<Props> = ({ data, click, setClick ,menuJson}) => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const [isMainSidebarOpen, setIsMainSidebarOpen] = useState(false);
  const [isSubmenuSidebarOpen, setIsSubmenuSidebarOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const toggleMainSidebar = () => {
    setIsMainSidebarOpen(!isMainSidebarOpen);
    setIsClient(true);
    if (!isMainSidebarOpen) {
      setClick(data.id); // Set active click when opening
    }
  };

  const closeBothSidebars = () => {
    setIsMainSidebarOpen(false);
    dispatch(hideMenu());
    setClick(null); // Reset click when closing
  };

  const handleBackButton = () => {
    setIsMainSidebarOpen(false);
    setClick(null); // Reset click when back is clicked
  };

  useEffect(() => {
    const handlePopState = () => {
      if (isMainSidebarOpen || isSubmenuSidebarOpen) {
        if (isSubmenuSidebarOpen) {
          handleBackButton();
          setIsSubmenuSidebarOpen(false);
        } else if (isMainSidebarOpen) {
          handleBackButton();
          setIsMainSidebarOpen(false);
        }

        closeBothSidebars();
      }
      if (window.history.length <= 1) {
        alert('Are you sure you want to leave?');
      }
    };

    window.addEventListener('popstate', handlePopState);

    if (isMainSidebarOpen || isSubmenuSidebarOpen) {
      // window.history.pushState(null, '', router.asPath);
    }

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [isMainSidebarOpen, isSubmenuSidebarOpen, router]);

  return (
    <li className=" bg-white rounded-sm p-1.5 shadow-md">
      <div
        id={data?.id}
        onClick={toggleMainSidebar}
        className="flex items-center text-center gap-2 justify-start"
      >
        <figure className="overflow-hidden rounded-sm min-h-14 flex-shrink-0">
          <Image
            src={data.frontImg}
            alt={`Woodenstreet Buy Online ${data.category}`}
            width={80}
            height={24}
            quality={100}
            className="w-16 h-auto text-sm font-pangramregular text-secondarytext rounded-sm"
          />
        </figure>

        <p className="text-left inline-block text-font13 text-secondarytext font-redhatMedium tracking-wide">
          {' '}
          {data.category}
        </p>
      </div>

      <WsSidebar
        className="menuNavbar"
        // title={data.category}
        isOpen={isMainSidebarOpen}
        onClose={toggleMainSidebar}
        direction="left"
      >
        <HeaderInner toggleMainSidebar={handleBackButton} />
        <ClientOnlySubmenuContent
          data={data}
          closeBothSidebars={closeBothSidebars}
          toggleMainSidebar={toggleMainSidebar}
          isClient={isClient}
          click={click}
          menuJson={menuJson}
        />
      </WsSidebar>
    </li>
  );
};

export default SubMenu;
