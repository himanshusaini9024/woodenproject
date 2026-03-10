import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));
// import { capitalize } from 'lodash';

import menuJson from '../../../../../public/json/ws-value.json';
import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import { useDispatch } from 'react-redux';
import { hideMenu } from '@/store/features/mobileMenuSlice';
import { useRouter } from 'next/router';
import CustomLink from '@/components/CustomLink';
import WsHttpsImage from '@/components/common/WsStaticImage/WsHttpsImage';

interface Props {
  // data: any;
}
const WSValue: React.FC<Props> = () => {
  const data = menuJson;
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeBothSidebar = () => {
    setIsSidebarOpen(false);
    dispatch(hideMenu());
  };

  const redirectToFurniture = (e: any) => {
    e.preventDefault();
    setIsSidebarOpen(false);
    dispatch(hideMenu());
    router.push('/luxury-furniture');
  };

  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  return (
    <li>
      <span className='' onClick={redirectToFurniture}>
        <WsHttpsImage
          src={data.image}
          alt={data.name}
          width={80}
          height={24}
          // loading="lazy"
          quality={100}
        />
        <div>
          <span className={styles['menu-link']}> {data.name}</span>
        </div>
      </span>
      <WsSidebar
        className={styles['slider-content']}
        title={data.name}
        isOpen={isSidebarOpen}
        onClose={toggleSidebar}
        direction="left"
      >
        <div className={styles['submenu-box']}>
          <div className={styles['submenu-header']}>
            <span className={styles['close-submenu']} onClick={toggleSidebar}>
              <WsStaticImage
                src={'/images/header/close-menu-mob.svg'}
                alt="close-menu-mob"
                width={24}
                height={24}
              />
            </span>
            <span className={styles['submenu-name']}>{data.name}</span>
            <div className={styles['header-all-view']}>
              <CustomLink
                href={'/' + data.url}
                className={styles['all-view-link']}
                onClick={closeBothSidebar}
              >
                View All
              </CustomLink>
            </div>
          </div>

          <div className={styles['shop-category']}>
            <div className={styles['top-list']}>
              {data.submenu.map((submenu: any, inx: any) => (
                <div
                  className={`wdRow wdg-2 mx-0 justify-content-center ${styles['submenu-wrapper']}`}
                  key={inx}
                >
                  <div className={`wdCol-12 ${styles['product-links']}`}>
                    <span className={styles['heading']}>
                      {submenu.category}
                    </span>
                  </div>
                  {isClient &&
                    submenu.items.map((image: any, inx: number) => (
                      <div className="wdCol-3" key={inx}>
                        <CustomLink
                          href={image.url}
                          key={inx}
                          className={styles['top-pickshe-card']}
                          onClick={closeBothSidebar}
                        >
                          <div className={styles['top-picks-img']}>
                            <WsStaticImage
                              src={image.image}
                              alt={`${image.name} Online Furniture`}
                              width={192}
                              height={163}
                              // loading="lazy"
                              quality={75}
                            />
                          </div>
                          <div className={styles['top-picks-text']}>
                            <p className={styles['category-name']}>
                              {image.name}
                            </p>
                          </div>
                        </CustomLink>
                      </div>
                    ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </WsSidebar>
    </li>
  );
};

export default WSValue;
