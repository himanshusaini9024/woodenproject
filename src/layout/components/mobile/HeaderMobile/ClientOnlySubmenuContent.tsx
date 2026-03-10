// components/ClientOnlySubmenuContent.tsx
import React from 'react';
import { useRouter } from 'next/router';
import TabNavigation from './TabNavigation';

interface Props {
  data: any;
  closeBothSidebars: () => void;
  toggleMainSidebar: () => void;
  isClient: boolean;
  click?: string
  menuJson:any
}



// const AccordionItem: React.FC<AccordionItemProps & { header: any }> = ({
//   header,
//   ...rest
// }) => (
// <Item
//   {...rest}
//   header={
//     <>
//       <div>
//         {capitalize(header?.category)}
//         {header?.new && (
//           <span
//             style={{
//               background: '#ec0909',
//               color: '#fff',
//               fontSize: '10px',
//               lineHeight: '14px',
//               marginLeft: '4px',
//               padding: '1px 3px',
//               borderRadius: '3px',
//             }}
//           >
//             {header?.new}
//           </span>
//         )}
//       </div>
//       <WsStaticImage
//         className={styles.chevron}
//         src={'/images/chevron-down.svg'}
//         alt="Chevron Down"
//         width={24}
//         height={24}
//       />
//     </>
//   }
//   className={styles.item}
//   buttonProps={{
//     className: ({ isEnter }) =>
//       `${styles.itemBtn} ${isEnter && styles.itemBtnExpanded}`,
//   }}
//   contentProps={{ className: styles.itemContent }}
//   panelProps={{ className: styles.itemPanel }}
//   headingTag={'p' as any}
// />
// );
const ClientOnlySubmenuContent: React.FC<Props> = ({
  isClient, toggleMainSidebar, closeBothSidebars, click,menuJson
}) => {

 
  
    
  const router = useRouter();
  const fullNavBar: string[] = [
    '/',
    '/sofas',
    '/living-room-furniture',
    '/bedroom-furniture',
    '/dining-room-furniture',
    '/storage-furniture',
    '/study-room-furniture',
    '/penguin-mattress',
    '/home-decors',
    '/lamps-and-lighting',
    '/home-furnishing',
    '/outdoor-furniture',
    '/furniture-sale',
  ];

  const currentPath = router.asPath.split('?')[0];
  const isHome = fullNavBar.includes(currentPath);
  return (
    (isHome || isClient) && (
      <TabNavigation closeBothSidebars={closeBothSidebars} toggleMainSidebar={toggleMainSidebar} click={click} menuData={menuJson} />
    )
  );
};

export default ClientOnlySubmenuContent;
