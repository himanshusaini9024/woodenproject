import WsImage from '@/components/common/WsImage';
import WsSidebar from '@/components/common/WsSidebar';
import WsStaticImage from '@/components/common/WsStaticImage';
import { LocationSvgIcon } from '@/components/CommonSvg';
import CustomLink from '@/components/CustomLink';
import styles from '@/components/product-detail/main/delivery-form/style.module.scss';
import useIsMobile from '@/hooks/useMediaQuery';
import { calculateDistance, getWhatsappStoreLink } from '@/utils/common';
import React, { useState } from 'react';

export const renderDistance = (store: any) => {
    const dist = store?.distance ?? getDistance(store);
    return dist ? (<b className={styles.distance}>Approx {dist} Km Away</b>) : null;
};

export const getDistance = (store: any) => {
    const { latitude, longitude, wlat = 23.0225, wlong = 72.5714 } = store;
    if (latitude && longitude) {
        return calculateDistance(Number(latitude), Number(longitude), wlat, wlong);
    }
    return false;
};
export default function StoreSideBar({ storeData, handlePinSearch, pincode, pinErrorMessage, inventory }: any) {
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    if (!storeData) return null;
    const firstStore = storeData[0];
    const stockQty = firstStore?.sap_store_code
        ? inventory?.[firstStore.sap_store_code]
        : null;
    const handleSidebar = (e?: any) => {
        e.preventDefault();
        setSidebarOpen(!isSidebarOpen);
    };
    if (!firstStore) return null;
    return (
        <>
            <ul className={styles['nearestStore']}>
                <li className={`${styles['prevent']} pl-6 mb-4 text-primaryBg`}>
                    <span className={styles['head']}>Visit Our Nearest Experience Store :</span>
                    {LocationSvgIcon}
                </li>
              
                <li className={styles['sorting']}>
                    <div>
                        {renderDistance(firstStore)}
                        <p className={styles['address']}>
                            {firstStore?.store_name}
                            <span className={styles['addressdetail']}>
                                {firstStore?.store_address}
                            </span>
                        </p>
                        {stockQty !== null && stockQty !== undefined && (
                            <p className='flex gap-1.5 items-center !mb-0 pt-1.5 text-secondarytext tracking-wide font-pangramregular'>
                                <span className='w-2.5 h-2.5 bg-successColor rounded-full animate-pulse inline-block'></span>
                                Available on display
                            </p>
                        )}
                        <button className={`${styles['btnmore']} !rounded`} onClick={handleSidebar}>
                            View All Stores
                        </button>
                    </div>
                    {firstStore?.store_thumb && (
                        <WsImage
                            src={firstStore.store_thumb}
                            alt="store-image"
                            width={140}
                            height={90}
                            className={styles['store-img']}
                            quality={100}
                        />
                    )}
                </li>
            </ul >
            {isSidebarOpen &&
                <WsSidebar
                    isOpen={isSidebarOpen}
                    onClose={handleSidebar}
                    title={<TitleBar handlePinSearch={handlePinSearch} pincode={pincode} pinErrorMessage={pinErrorMessage} />}
                    className={'delivery-all-stores-sidebar'}
                >
                    <SideBar storeLocation={storeData} inventoryRecords={inventory} />
                </WsSidebar>
            }
        </>
    )
}

interface TitleBarProps {
    pincode: string;
    handlePinSearch: (e: React.ChangeEvent<HTMLInputElement>) => void;
    pinErrorMessage: string;
}

export const TitleBar: React.FC<TitleBarProps> = ({ pincode, handlePinSearch, pinErrorMessage }) => {
    return (
        <div className={styles.sliderhead}>
            <p>Search by pincode</p>
            <div className={styles.field}>
                <span className={styles.currentLoc}>
                    <WsStaticImage
                        src="/images/header/gps.svg"
                        alt="Current Location"
                        width={18}
                        height={18}
                        priority
                    />
                </span>
                <input
                    type="number"
                    name="Search"
                    placeholder="Enter Pincode"
                    className={styles.field__input}
                    maxLength={6}
                    id="storeSliderPin"
                    autoComplete="off"
                    value={pincode}
                    onChange={handlePinSearch}
                />
                {pinErrorMessage && (
                    <p className={styles.pinError}>
                        {pinErrorMessage}
                    </p>
                )}
            </div>
        </div>
    );
};

export const SideBar = ({ storeLocation, inventoryRecords }: any) => {
    const isMobile = useIsMobile();

    return (
        <div className={styles.storeSlider}>
            <div className={styles['deliver-div']}>
                <div className={styles.delivertooltip}>
                    <ul className={styles.nearestStore}>
                        {storeLocation?.map((item: any, i: number) => {
                            const stockQty = item?.sap_store_code
                                ? inventoryRecords?.[item.sap_store_code]
                                : null;

                            return (
                                <li key={i} className={styles['liSorting']}>
                                    <div className={styles['flex']}>
                                        <CustomLink href={`/${item?.store_url}`} className='' target='_blank'>
                                            {item?.store_thumb && (
                                                <WsImage
                                                    src={item.store_thumb}
                                                    alt="store-image"
                                                    width={140}
                                                    height={90}
                                                    className={styles['store-img']}
                                                    quality={100}
                                                    sizes="100vw"
                                                    key={item?.store_thumb}
                                                />
                                            )}
                                        </CustomLink>
                                        <div className="w-1/2 md:w-full">
                                            <p className={styles['address']}>
                                                <CustomLink target='_blank' href={`/${item?.store_url}`}>
                                                    {item?.store_name}
                                                </CustomLink>
                                                <span className={styles['addressdetail']}>
                                                    {item?.store_address}
                                                </span>
                                                {renderDistance(item)}
                                            </p>

                                            {/* ✅ Show Inventory if available */}
                                            {stockQty !== null && stockQty !== undefined && (
                                                <p className='flex gap-1.5 items-center !mb-0 pt-1.5 text-secondarytext tracking-wide'>
                                                    <span className='w-2.5 h-2.5 bg-successColor rounded-full animate-pulse inline-block'></span>
                                                    Available on display
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <p className={styles['flex-box']}>
                                        <CustomLink
                                            target='_blank'
                                            href={isMobile ? getWhatsappStoreLink(item?.store_name) : item?.store_map}
                                            className={`${styles.direction} flex items-center justify-center`}
                                        >
                                            <WsStaticImage
                                                src={isMobile ? '/images/svg/whatsapp.svg' : '/images/store/direct-location.svg'}
                                                alt="location"
                                                width={18}
                                                height={18}
                                                priority
                                            />
                                            Get Direction
                                        </CustomLink>
                                        <a href="tel:+91-9314444747" className={`${styles.storeNum} flex items-center justify-center`}>
                                            <WsStaticImage src={'/images/header/phone.svg'} alt="phone" width={18} height={18} priority />
                                            <span>+91-9314444747</span>
                                        </a>
                                    </p>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </div>
    );
};
