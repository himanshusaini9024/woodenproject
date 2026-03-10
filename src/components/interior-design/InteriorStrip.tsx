import styles from '@/layout/components/DiscountStrip/style.module.scss';
import RightLinks from '@/layout/components/DiscountStrip/right-links';
import CustomLink from '../CustomLink';

// const links = [
//     {
//         src: '/images/header/stores.svg',
//         alt: 'Find a Store',
//         text: 'Find a Store',
//     },
//     {
//         src: '/images/header/TrackOrder.svg',
//         alt: 'Woodenstreet Track Order',
//         text: 'Track Order',
//     },
//     {
//         href: '/help-center',
//         src: '/images/header/help-center.svg',
//         alt: 'Woodenstreet help center',
//         text: 'Help Center',
//     },
// ];

const InteriorStrip = ({ activePath }: any) => {
  const topHeaderLinks = [
    { href: '/', label: 'Furniture' },
    { href: '/home-interiors', label: 'Home Interiors' },
    { href: '/bulk-orders', label: 'Bulk Order' },
  ];

  return (
    <div className={styles.topheaderSection}>
      <div className="container-fluid">
        <div className={styles.topheaderInner}>
          <ul className={styles.topheaderLeft}>
            {topHeaderLinks.map((link) => {
              const isActive = activePath === link.href;
              return (
                <li key={link.href}>
                  <CustomLink
                    href={link.href}
                    className={`text-sm font-redhatRegular tracking-wide transition-all hover:underline ${
                      isActive ? 'text-primaryBg' : '!text-secondarytext'
                    }`}
                  >
                    {link.label}
                  </CustomLink>
                </li>
              );
            })}
          </ul>
          {/* <ul className={styles.topheaderRight}>
                        {links.map(({ href, src, alt, text, }, index) => (
                            <li key={index}>
                                <CustomLink
                                    href={href || (text === 'Track Order' ? trackHref : '#')}
                                    className={styles.topheaderLinks}
                                >
                                    <Image
                                        src={src}
                                        alt={alt}
                                        width={20}
                                        height={20}
                                        loading="eager"
                                        priority
                                        className='!w-5 !h-5 inline-block'
                                    />
                                    <p>{text}</p>
                                </CustomLink>
                            </li>
                        ))}
                    </ul> */}
          <RightLinks />
        </div>
      </div>
    </div>
  );
};

export default InteriorStrip;
