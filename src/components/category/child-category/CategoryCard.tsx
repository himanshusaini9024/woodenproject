import styles from '@/components/category/child-category/style.module.scss';
import WsHttpsImage from '@/components/common/WsStaticImage/WsHttpsImage';
import CustomLink from '@/components/CustomLink';
import CustomLinkIOS from '@/components/CustomLinkIOS';
import { decodeHTMLEntities } from '@/utils/common';

interface CategoryCardProps {
  href: string;
  imageSrc: string;
  altText: string;
  title: string;
  isActive?: boolean;
  isMobile?: boolean;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  href,
  imageSrc,
  title,
  altText,
  isActive = false,
  isMobile,
}) => {

  return (
    <> {isMobile ?
      <CustomLinkIOS
        href={href}
        className={`px-2 rounded-radius3 text-center text-secondarytext mr-0 border border-secondary700 w-auto whitespace-normal mb-2 py-2 block md:mr-2 md:mb-0 ${isActive ? 'bg-primaryBg !border-[#e37a24] text-white whitespace-nowrap' : ''
          }`}
      >
        <p
          className={`text-font13 font-pangramregular capitalize tracking-wide ${isActive}
          ? 'text-white'
          : 'text-secondarytext'
          }`}
        >
          {title}
        </p>
      </CustomLinkIOS> :
      <CustomLink href={href} className={`${styles.catBlock} ${isActive && styles.activeCat} text-center inline-block overflow-hidden`}>
        <WsHttpsImage
          className={`mx-auto transition duration-200 w-24 lg:w-20'`}
          height={100}
          width={100}
          quality={100}
          src={imageSrc}
          alt={decodeHTMLEntities(altText)}
          priority
        />

        <div className={`text-center text-font13 md:min-h-[34px] font-pangramregular tracking-wide transition-all mt-1 group-hover:text-primaryBg ${isActive ? 'text-primaryBg' : 'text-secondarytext font-pangrammedium md:min-h-[34px] min-h-0'}`}>
          {title}
        </div>
      </CustomLink >}</>
  );
};

export default CategoryCard;
