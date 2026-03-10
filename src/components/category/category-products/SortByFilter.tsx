import { getSelectedFilters, setActiveFilter, setIsClearAllFilter, setSelectedFilters } from '@/store/features/filterSlice';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';



export default function SortByFilter({ slug }: any) {
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState('Recommended');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const selectedFilters = useSelector(getSelectedFilters);
  const options = [
    {
      label: 'Recommended',
      value: 'best_seller-desc',
      isChecked: selectedFilters.sort === 'p.best_seller',
    },
    {
      label: 'Price (Low to High)',
      value: 'price-asc',
      isChecked: selectedFilters.sort === 'p.price_low' && selectedFilters.order === 'ASC',
    },
    {
      label: 'Price (High to Low)',
      value: 'price-desc',
      isChecked: selectedFilters.sort === 'p.price_high' && selectedFilters.order === 'DESC',
    },
    {
      label: 'Latest',
      value: 'product_id-desc',
      isChecked: selectedFilters.sort === 'p.latest_true',
    },
    {
      label: 'Fast Shipping',
      value: 'speed_shipping-desc',
      isChecked: selectedFilters.sort === 'p.fastShipping_true',
    },
  ];

  useEffect(() => {
    const selectedOption = options.find((opt) => opt.isChecked);
    if (selectedOption) {
      setLabel(selectedOption.label);
    } else {
      setLabel('Recommended');
    }
  }, [selectedFilters]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  const selectedLabel = label || 'Sort By';

  const dispatch = useDispatch();
  const router = useRouter();
  const handleSortChange = (value: string) => {
    dispatch(setIsClearAllFilter(false));
    dispatch(setActiveFilter('Sort By'));

    let sort = '';
    let order = '';

    switch (value) {
      case 'best_seller-desc':
        sort = 'p.best_seller';
        order = 'DESC';
        break;
      case 'price-asc':
        sort = 'p.price_low';
        order = 'ASC';
        break;
      case 'price-desc':
        sort = 'p.price_high';
        order = 'DESC';
        break;
      case 'product_id-desc':
        sort = 'p.latest_true';
        order = 'DESC';
        break;
      case 'speed_shipping-desc':
        sort = 'p.fastShipping_true';
        order = 'DESC';
        break;
      default:
        break;
    }

    const newQuery = {
      ...selectedFilters,
      sort,
      order,
    };

    // Clean up if sort/order is empty (not likely here but safe)
    if (!sort) delete newQuery.sort;
    if (!order) delete newQuery.order;

    dispatch(setSelectedFilters(newQuery));

    router.replace(
      {
        pathname: slug,
        query: newQuery,
      },
      undefined,
      { shallow: true }
    );
  };

  return (
    <div className="flex items-center gap-2" >
      <span className="text-secondarytext text-font16 font-pangrammedium tracking-wide">
        Sort By :
      </span>
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center justify-between min-w-[202px] px-4 py-3 tracking-wide bg-lightgrayColor rounded-full shadow-sm text-secondarytext text-font14 font-pangramregular focus:outline-none hover:bg-gray-200 transition-all"
        >
          {selectedLabel}
          <svg className="w-4 h-4 ml-2" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M5.23 7.21a.75.75 0 011.06.02L10 11.584l3.71-4.354a.75.75 0 111.14.976l-4.25 5a.75.75 0 01-1.14 0l-4.25-5a.75.75 0 01.02-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        {open && (
          <ul className="absolute z-10 mt-2 w-full tracking-wide bg-white text-font14 border border-gray-300 rounded-md shadow-lg overflow-hidden font-pangramregular">
            {options.map(({ label, value, isChecked }) => (
              <li key={value}>
                <button
                  onClick={() => {
                    setLabel(label);
                    setOpen(false);
                    handleSortChange(value);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm ${isChecked ? 'bg-primary400 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                    }`}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
