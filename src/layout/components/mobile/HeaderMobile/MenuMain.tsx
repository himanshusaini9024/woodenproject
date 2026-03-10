import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
// import React, { useEffect, useState } from 'react';
import menuJson from '../../../../../public/json/mm-menu.json';
const SubMenu = dynamic(() => import('./SubMenu'));
//const WSValue = dynamic(() => import('./ws-value'));
// import { commonService } from '@/services/commonService';

interface MenuItem {
  id: string;
  category: string;
  image: string;
  url?: string;
  images?: {
    name: string;
    url?: string;
    image: string;
    alt?: string;
  }[];
  menus?: {
    category: string;
    items: {
      name: string;
      image: string;
      alt?: string;
      url?: string;
    }[];
  }[];
}

const MenuMain: React.FC = (
) => {
  const [activeClick, setActiveClick] = useState<string | null>(null);
     const [menuData, setMenuData] = useState<MenuItem[]>([]);
 useEffect(() => {
     const formatted = Array.isArray(menuJson)
        ? menuJson
        : Object.entries(menuJson).map(([key, value]: any) => ({
            id: key,
            ...value,
          }));
       setMenuData(formatted);
 })
  return (
    <ul className="grid grid-cols-2 gap-x-2 gap-y-3 bg-[#F3F3F8] p-3 mx-2 rounded-sm">
      {menuJson.map((menu: any) => (
        <SubMenu
          data={menu}
          key={menu?.id}
          click={activeClick === menu.id ? activeClick : null}
          setClick={setActiveClick}
          menuJson={menuData}
        />
      ))}
      {/* <WSValue /> */}
    </ul>
  );
};

export default MenuMain;
