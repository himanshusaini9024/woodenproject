import Banner from '@/components/mattress/Banner';
import Query from '@/components/mattress/Query';
import StoresInIndia from '@/components/homenew/stores';
import Services from '@/components/mattress/services';
import MainSection from '@/components/mattress/MainSection';
import Reviews from '@/components/mattress/reviews';
import OurPromises from '@/components/mattress/OurPromises';
import RelatedSearches from '@/components/mattress/RelatedSearches';
import MattressSizes from '@/components/mattress/MattressSizes';
import ProductVideoCarousel from './homenew/ProductVideoCarousel';
import CalltoAction from './mattress/CalltoAction';

export default function CollectionsPages({ data, isMobile }: any) {

  return (
    <div>

      <Banner />

      <Services />
      <MainSection items={data} />
      {data?.productVideoCarousel && <ProductVideoCarousel items={data?.productVideoCarousel} isCollection={true} />}
      <Reviews items={data?.customerTestimonial} />
      <OurPromises />
      <MattressSizes />
      <StoresInIndia items={data?.store} isMobile={isMobile} />
      <Query />
      <CalltoAction />
      <RelatedSearches items={data?.newArrival} />
    </div>
  )
}
