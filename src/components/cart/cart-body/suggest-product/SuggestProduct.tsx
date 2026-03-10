import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import ProductCardSmall from '@/components/common/ProductCardSmall';
import { useUnbxdRecommendations } from '@/hooks/useUnbxdRecommendations';

const CATEGORIES = ['All Categories', 'Living Room', 'Bed Room', 'Dining Room', 'Study Room', 'Mattress', 'Outdoor'];

const getCatParam = (label: string) => {
  if (label === 'All Categories') return 'sofa beds'; // default fallback
  return encodeURIComponent(label);
};

export default function SuggestProduct() {
  const [activeCat, setActiveCat] = useState('sofa beds'); // default category
  const { data, loading, error } = useUnbxdRecommendations({
    pageType: 'CATEGORY',
    categoryLevels: {
      catlevel1Name: encodeURIComponent(activeCat),
    },
  });
  return null;
  return (
    <div className="mb-4 bg-primary100">
      <h2 className="p-3 md:px-36 font-pangrammedium text-base md:text-xl">
        {data?.widgetTitle}
      </h2>
      <div className="overflow-x-auto whitespace-normal scrollbar-hide">
        <div className="mx-3 md:mx-0 space-x-1">
          {CATEGORIES.map((label) => (
            <Button
              key={label}
              variant={getCatParam(label) === activeCat ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveCat(getCatParam(label))}
              className="rounded-full border-primaryBg text-primaryBg hover:bg-primaryBg hover:text-white text-xs md:text-base px-4"
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      {loading ? (
        <p className="p-4">Loading...</p>
      ) : error ? (
        <p className="p-4 text-red-500">Error: {error}</p>
      ) : (
        <div className="overflow-x-auto whitespace-normal scrollbar-hide">
          <div className="grid grid-flow-col auto-cols-[calc(50vw-1.8rem)] gap-2 grid-rows-2 md:grid-rows-1 md:auto-cols-[200px] lg:auto-cols-[240px]">
            {data?.[0]?.products.map((item: any) => (
              <div key={item.product_id} className="w-full">
                <ProductCardSmall item={item} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
