import MidBanner from '@/components/categories/mid-banner';
import TopBanner from '../top-banner';
// import SeatingEssential from '@/components/categories/seating-essential';
import PopularSofa from '@/components/categories/popular-sofa-set';

import CategoryText from '@/components/categories/category-text';
import CustomerStories from '@/components/categories/customer-stories';
import NearestStore from '@/components/home/mobile/nearest-store-mobile';
import { isArray } from 'lodash';
import BlogInspire from '../Blogs-Inspire';
import BrandDescription from '../brand-description';
import BuyingGuide from '../buying-guide';
import BuyingGuideVideo from '../buying-guide-video/BuyingGuideVideo';
import CategoryDescription from '../category-description';
import ExploreMore from '../explore-more';
import Faq from '../faq';
import FinestBrand from '../finest-brand';
import LargeDecorating from '../large-decorating';
import LovebleBrands from '../loveable-brands';
import BlogInspireMobile from '../mobile/blogs-Inspire';
import CategoryDescriptionMobile from '../mobile/category-description';
import ExploreMoreMobile from '../mobile/explore-more';
import LargeDecoratingMobile from '../mobile/large-decorating';
import RecommendedBrandsMobile from '../mobile/recomnded-brand';
import SeatingEssentialMobile from '../mobile/seating-essential';
import Offer from '../Offer';
import RecommendedBrands from '../recomnded-brand';
import SeatingEssential from '../seating-essential';
import TitleBanner from '../TitleBanner';
import BreadCrumb from '@/components/common/bread-crumb';
import CustomerTestimonial from '../CustomerTestimonial/CustomerTestimonial';

interface CategoryInformationNewProps {
  data: any;
  isMobile: any;
  slug: string;
  react_datanew: any;
  short_desc?: string | null;
  allData?: any;
}

const CategoryInformationNew: React.FC<CategoryInformationNewProps> = ({
  data,
  isMobile,
  slug,
  react_datanew,
  short_desc,
  allData
}) => {
  // let showData = data; if (typeof data === 'string') showData = JSON.parse(data);
  const componentMap: any = {
    'top-banner-image': TopBanner,
    emi: MidBanner,
    'category-description': CategoryDescription,
    'popular-picks': PopularSofa,
    'seating-essential': SeatingEssential,
    offer: Offer,
    'set-budget': LargeDecorating,
    'category-info': CategoryText,
    'customer-stories': CustomerStories,
    'title-banner': TitleBanner,
    'top-blogs': BlogInspire,
    'explore-more': ExploreMore,
    'customer-faq-list': Faq,
    'loveable-brands': LovebleBrands,
    'recommended-brands': RecommendedBrands,
    'brand-desc': BrandDescription,
    'finest-brand': FinestBrand,
    guide: BuyingGuide,
    'buying-guide-video': BuyingGuideVideo,
  };

  const componentMapMobile: any = {
    'top-banner-image': TopBanner,
    emi: MidBanner,
    'category-description': CategoryDescriptionMobile,
    'popular-picks': PopularSofa,
    'seating-essential': SeatingEssentialMobile,
    offer: Offer,
    'set-budget': LargeDecoratingMobile,
    'category-info': CategoryText,
    'customer-stories': CustomerStories,
    'title-banner': TitleBanner,
    'top-blogs': BlogInspireMobile,
    'explore-more': ExploreMoreMobile,
    'customer-faq-list': Faq,
    'loveable-brands': LovebleBrands,
    'recommended-brands': RecommendedBrandsMobile,
    'brand-desc': BrandDescription,
    'finest-brand': FinestBrand,
    guide: BuyingGuide,
    'buying-guide-video': BuyingGuideVideo,
  };

  const currentComponentMap = isMobile ? componentMapMobile : componentMap;
  let emiRendered = false;

  return (
    <div>
      <BreadCrumb addHome data={{ breadcrumbs: allData?.breadcrumb }} />
      {isArray(data) &&
        data?.map((section: any, index: number) => {
          let Component = currentComponentMap[section.component];
          if (section.component === "emi") {
            if (emiRendered) return null; // skip duplicates
            emiRendered = true; // allow only first
          }
          if (section?.component == 'category-info' && react_datanew) {
            section.section = react_datanew;
          }
          // Special handling for customer-stories (testimonial vs fallback)
          if (section.component === 'customer-stories') {
            if (allData?.customerTestimonial?.reviews?.length) {
              Component = CustomerTestimonial;
              section.section = allData.customerTestimonial;
            } else {
              Component = CustomerStories;
            }
          }
          if (section?.component == 'category-description' && short_desc) {
            const descriptionToUse = short_desc || section.section.description;
            const modifiedSection = {
              ...section,
              section: {
                ...section.section,
                title: allData?.description?.title,
                description: descriptionToUse,
              },
            };

            section = modifiedSection;
          }
          if (Component) {
            return (
              <Component
                key={index}
                slug={slug}
                items={section.section}
                isMobile={isMobile}
              />
            );
          }

          return null;
        })}
      <NearestStore />
    </div>
  );
};

export default CategoryInformationNew;
