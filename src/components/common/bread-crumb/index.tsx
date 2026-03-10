import { generateBreadcrumbs } from '@/utils/common';
import { useRouter } from 'next/router';
import menuJson from '../../../../public/json/menu.json';
import CustomLinkIOS from '@/components/CustomLinkIOS';

interface BreadCrumbProps {
  data?: any;
  addWS?: boolean;
  addHome?: boolean;
  isSetPath?: boolean;
}

const BreadCrumb: React.FC<BreadCrumbProps> = ({
  data,
  addWS = false,
  addHome = false,
  isSetPath = false,
}) => {
  const { asPath } = useRouter();

  if (isSetPath) {
    let title = asPath
      ?.replace(/\//g, '')
      ?.replace(/-/g, ' ')
      .replace(/\b\w/g, (char: string) => char?.toUpperCase());
    // ?.replace(/-and-/g, ' & ')
    if (addWS) title += ' - WoodenStreet';
    data = { breadcrumbs: [{ label: title, url: asPath }] };
  }
  const breadcrumds = Array.isArray(data?.breadcrumbs)
    ? data?.breadcrumbs
    : data?.breadcrumbs
      ? JSON.parse(data?.breadcrumbs)
      : generateBreadcrumbs(menuJson, data?.keyword);
  return (
    <div className='category-menu py-2'>
      <div className='container-fluid mx-auto'>
        <ul className='block md:flex items-center whitespace-nowrap md:whitespace-normal overflow-auto md:overflow-hidden scrollbar-hide -mr-2 md:mr-0'>
          {(isSetPath || addHome) && (
            <li
              key="home"
              className='inline-block relative after:content-[""] after:absolute after:top-[7px] after:right-[-5px] after:w-[9px] after:h-[9px] after:bg-[url("/images/categories/menu-arrow.svg")] after:bg-no-repeat after:bg-contain last:after:content-none first:[&>a]:pl-0 [&>a:hover]:text-[#E27A34]'
            >
              <CustomLinkIOS
                href={`${process.env.NEXT_PUBLIC_BASE_URL}`}
                className="text-secondary500 text-xs inline-block tracking-wide px-2 md:px-3 font-redhatRegular"
              >
                Home
              </CustomLinkIOS>
            </li>
          )}
          {breadcrumds?.map((item: any, index: number) => {
            const label = item?.label || item?.text;
            const isLast = index === breadcrumds.length - 1;

            if (!label) return null;

            const href =
              item?.url ??
              `${process.env.NEXT_PUBLIC_BASE_URL}/${item?.href?.replace('https://www.woodenstreet.com', '')}`;

            return (
              <li
                key={index}
                className={`inline-block relative after:content-[''] after:absolute after:top-[7px] after:right-[-5px] after:w-[9px] after:h-[9px] after:bg-[url('/images/categories/menu-arrow.svg')] after:bg-no-repeat after:bg-contain last:after:content-none [&>a:hover]:text-[#E27A34] [&.active>a]:font-redhatMedium ${isLast ? 'active' : ''}`}
              >
                <CustomLinkIOS
                  rel="preload"
                  href={href}
                  className={`text-secondary500 tracking-wide text-xs inline-block px-2 md:px-3 capitalize ${isLast ? 'font-redhatMedium text-[#515151]' : 'font-redhatRegular'
                    }`}
                >
                  {label}
                </CustomLinkIOS>
              </li>
            );
          })}
        </ul>
      </div>
    </div >
  );
};

export default BreadCrumb;
