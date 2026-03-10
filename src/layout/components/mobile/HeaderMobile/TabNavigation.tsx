'use client';
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import CustomLinkIOS from '@/components/CustomLinkIOS';

interface Props {
  closeBothSidebars: () => void;
  toggleMainSidebar: () => void;
  click?: string;
  menuData: any;
}

const TabNavigation: React.FC<Props> = ({
  closeBothSidebars,
  click,
  menuData,
}) => {
  const [activeTab, setActiveTab] = useState<string>('');
  const itemRefs = useRef<{ [key: string]: HTMLLIElement | null }>({});
  const rightPanelRef = useRef<HTMLDivElement | null>(null);

  /** 🟢 1. Fetch menu data only once */

  /** 🟢 2. Update activeTab when click prop or data changes */
  useEffect(() => {
    if (menuData.length > 0 && click) {
      console.log('🔄 Force setting active tab from click:', click);
      setActiveTab(''); // reset first to break potential stale state
      // small delay ensures React processes reset before setting again
      setTimeout(() => setActiveTab(click), 0);
    }
  }, [click, menuData]);

  /** 🟢 3. Scroll into view on activeTab change */
  useEffect(() => {
    const activeItem = itemRefs.current[activeTab];
    if (activeItem) {
      activeItem.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest', // keeps within container
      });
    }
    if (rightPanelRef.current) {
      rightPanelRef.current.scrollTo({
        top: 0,
        behavior: 'auto', // or 'smooth' if you want a smooth scroll reset
      });
    }
  }, [activeTab]);

  /** 🟢 4. Find the currently active data item */
  const activeData = menuData.find((item: any) => item.id === activeTab);
  /** 🟢 5. Debug log to track state updates */
  useEffect(() => {
    console.log(
      '⚙️ ActiveTab:',
      activeTab,
      '| Click Prop:',
      click,
      '| ActiveData:',
      activeData?.category
    );
  }, [activeTab, click, activeData]);

  return (
    <div className="flex h-dvh bg-white border border-gray-200 shadow-sm overflow-hidden">
      {/* LEFT SIDE MENU */}
      <div className="w-1/4 bg-secondary200 overflow-y-auto pb-20 scrollbar-hide">
        <ul className="flex flex-col !mt-0">
          {menuData.map((data: any) => (
            <li
              key={data.id}
              ref={(el) => (itemRefs.current[data.id] = el)}
              className="text-center relative justify-center gap-1 transition-all duration-200 my-2 ml-0"
            >
              <div
                className={`relative transition-all duration-200 rounded-sm before:content-[''] before:absolute before:left-0 before:top-0 before:h-14 before:w-0 before:border-l-[6px] before:border-solid before:rounded-tr-sm before:rounded-br-sm before:border-transparent ${
                  activeTab === data.id
                    ? 'before:border-l-primaryBg'
                    : 'hover:bg-secondary200'
                }`}
                onClick={() => {
                  setActiveTab(data.id);
                }}
              >
                <figure className="bg-white mx-3 py-3 px-2 rounded-md">
                  {click && (
                    <Image
                      src={data.image}
                      alt={data.category}
                      width={32}
                      height={32}
                      loading="lazy"
                      quality={100}
                      className="relative object-contain mx-auto"
                    />
                  )}
                </figure>
              </div>

              <span
                className={`text-xs font-redhatMedium tracking-wide transition-all mt-1 px-3 block ${
                  activeTab === data.id ? 'text-primaryBg' : 'text-secondary700'
                }`}
              >
                {data.category}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* RIGHT SIDE CONTENT */}
      <div
        ref={rightPanelRef}
        className="w-3/4 h-dvh overflow-y-auto px-3 pb-20 scrollbar-hide"
      >
        {/* Top Picks */}
        <div className=" bg-[#F3F3F8] my-5 p-3 pb-0 rounded-lg">
          <CustomLinkIOS
            className="flex justify-between items-center pb-1 mb-2"
            href={`/${activeData?.url || ''}`}
            onClick={closeBothSidebars}
          >
            <p className="!font-abhaylibremedium !text-lg !mb-0 tracking-wide !text-secondarytext italic ">
              {activeData?.category}
            </p>
            <ChevronRight className="text-secondary600 w-6 h-6" />
          </CustomLinkIOS>
          <div className="grid grid-cols-3 gap-2">
            {activeData?.images?.map((image: any, inx: number) => (
              <CustomLinkIOS
                href={image.url}
                className="inline-block mb-2 text-center w-full"
                key={inx}
                onClick={closeBothSidebars}
                webengageEvent={'Menu Clicked'}
                webengageProps={{
                  bannerIndex: inx,
                  'Banner Name': image.name,
                  section: 'Menu',
                  Source: 'Mobile',
                }}
              >
                <Image
                  src={
                    image.image.startsWith('http')
                      ? image.image
                      : `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${image.image.replace(/^\/+/, '')}`
                  }
                  alt={`${image.name} Top Picks`}
                  width={192}
                  height={163}
                  quality={100}
                  className="rounded-lg mx-auto mb-1"
                />
                <p className="!text-font11 !text-secondarytext !font-redhatRegular !tracking-wide">
                  {image.name}
                </p>
              </CustomLinkIOS>
            ))}
          </div>
        </div>

        {activeData ? (
          activeData.menus && activeData.menus.length > 0 ? (
            <>
              {activeData.menus.map((menu, index) => (
                <div
                  key={index}
                  className="mb-5 border-b border-secondary200 pb-5"
                >
                  <p className="!text-font13 !tracking-wide !font-redhatMedium mb-3 !text-darkColor">
                    {menu.category || 'Untitled Category'}
                  </p>

                  {menu.items && menu.items.length > 0 ? (
                    <div className="grid grid-cols-3 gap-2">
                      {menu.items.map((item, id) => (
                        <CustomLinkIOS
                          key={id}
                          href={item.url || '#'}
                          className="block text-center mb-1"
                          onClick={closeBothSidebars}
                        >
                          <Image
                            src={
                              item.image.startsWith('http')
                                ? item.image
                                : `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${item.image.replace(/^\/+/, '')}`
                            }
                            alt={item.alt ?? 'menu item image'}
                            width={100}
                            height={100}
                            loading="lazy"
                            className="object-cover rounded-lg mx-auto mb-1 w-full h-20"
                          />
                          <p className="!text-font11 text-secondarytext font-redhatRegular tracking-wide text-center">
                            {item.name}
                          </p>
                        </CustomLinkIOS>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-secondary400">
                      No items available
                    </p>
                  )}
                </div>
              ))}
            </>
          ) : (
            <p className="text-secondary400 text-sm">
              No subcategories available for this section.
            </p>
          )
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400 text-sm">
            Select a menu item to view details
          </div>
        )}
      </div>
    </div>
  );
};

export default TabNavigation;
