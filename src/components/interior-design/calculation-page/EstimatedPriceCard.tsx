import { setConsultationModalState } from '@/store/modal/consultationModalSlice';
import { useRouter } from "next/router";
import { useDispatch } from 'react-redux';

type InteriorType = 'home' | 'kitchen' | 'wardrobe';

const EstimatedPriceCard = ({ dataSelection }: any) => {
  let leadId: number | null = null;
  const leadIds: Record<InteriorType, number> = {
    home: 48,
    kitchen: 80,
    wardrobe: 86,
  };
  const dispatch = useDispatch();

  const formatMeasurements = () => {
    if (
      !dataSelection.measurements ||
      Object.keys(dataSelection.measurements).length === 0
    ) {
      return 'Not selected';
    }
    const measurementKeys = Object.keys(dataSelection.measurements);
    const measurements = measurementKeys
      .map((key) => {
        const measurement = dataSelection.measurements[key];

        if (measurement) {
          if (
            dataSelection.type === 'Independent House' ||
            dataSelection.type === 'Villa' ||
            dataSelection.type === 'Apartment'
          ) {
            if (key === 'height') {
              // height as BHK
              return `${measurement.feet || 0} BHK`;
            }
            if (key === 'width') {
              // width as sq ft
              return `${measurement.feet || 0} sq ft`;
            }
            // For any other measurement keys, fallback to default formatting
          }
          const feet = measurement.feet || 0;
          const inch = measurement.inch || 0;

          // Convert inches to decimal feet
          // const decimalFeet = feet + (inch / 12);

          // const roundedFeet = decimalFeet.toFixed(1);

          return feet + '.' + inch + 'ft';
        }

        return null;
      })
      .filter(Boolean);
    const separator = ['Independent House', 'Villa', 'Apartment'].includes(
      dataSelection.type
    )
      ? ', '
      : ' × ';

    return measurements.length > 0
      ? measurements.join(separator)
      : 'Not selected';
  };

  // Helper function to format accessories
  const formatAccessories = () => {
    if (!dataSelection.accessories || dataSelection.accessories.length === 0) {
      return 'None selected';
    }

    if (dataSelection.accessories.length <= 2) {
      return dataSelection.accessories.join(', ');
    }

    return <>{dataSelection.accessories.join(', ')}</>;
  };

  // Helper function to get material value by key
  // const getMaterialValue = (key: string) => {
  //   console.log('dataSelection.materials', dataSelection.materials);
  //   if (!dataSelection.materials || !dataSelection.materials[key]) {
  //     return 'Not selected';
  //   }
  //   return dataSelection.materials[key];
  // };
  //   const getMaterialValue = (key: string) => {
  //     console.log('dataSelection.materials', dataSelection.materials);

  //     if (!dataSelection.materials) {
  //       return 'Not selected';
  //     }

  //     const materials = dataSelection.materials;
  //     console.log('typeof materials', typeof materials, Array.isArray(materials));
  //     // Case 1: materials is an object with keys like "Living Room", "Modular Kitchen" etc.
  //     // The values are strings representing counts or selections, e.g., '2'
  //     if (typeof materials === 'object' && !Array.isArray(materials)) {
  //       // Try to find key ignoring case and trimming spaces:
  //       const foundKey = Object.keys(materials).find(
  //         (k) => k.trim().toLowerCase() === key.trim().toLowerCase()
  //       );
  // console.log('foundKey',Object.keys(materials))
  //       if (foundKey) {
  //         const value = materials[foundKey];
  //         console.log(`Value for "${key}" (matched key "${foundKey}"):`, value);
  //         if (value !== undefined && value !== null && value !== '') {
  //           return value;
  //         }
  //       } else {
  //         console.warn(`Key "${key}" not found in materials.`);
  //       }
  //     }

  //     return 'Not selected';
  //   };
  // const getMaterialValue = (key: string) => {
  //   console.log('dataSelection.materials', dataSelection.materials);
  //   console.log('Requested key:', key);

  //   if (!dataSelection.materials) {
  //     return 'Not selected';
  //   }

  //   const materials = dataSelection.materials;
  //   console.log('typeof materials', typeof materials, Array.isArray(materials));
  //   console.log('Available keys:', Object.keys(materials));

  //   // Direct exact match check
  //   if (typeof materials === 'object' && !Array.isArray(materials)) {
  //     if (materials.hasOwnProperty(key)) {
  //       const value = materials[key];
  //       console.log(`Value for "${key}":`, value);
  //       if (value !== undefined && value !== null && value !== '') {
  //         return value;
  //       }
  //     } else {
  //       console.warn(`Key "${key}" not found exactly in materials.`);
  //     }
  //   }

  //   return 'Not selected';
  // };
  // const getMaterialValueHome = (key: string) => {
  //   // materials like { Living Room: '2', Modular Kitchen: '1' }
  //   const materials = dataSelection.materials;
  //   console.log(
  //     'materialsmaterials',
  //     materials,
  //     materials.hasOwnProperty(key),
  //     !materials || typeof materials !== 'object'
  //   );

  //   if (!materials || typeof materials !== 'object') {
  //     return 'Not selected';
  //   }
  //   const val = materials[key];
  //   const hasKey = Object.prototype.hasOwnProperty.call(materials, key);
  //   console.log('valval', hasKey, val, materials);
  //   console.log('Materials keys:', Object.keys(materials));
  //   console.log('Key passed:', `"${key}"`);
  //   console.log('Key trimmed:', `"${key.trim()}"`);
  //   console.log('Key lowercased:', `"${key.trim().toLowerCase()}"`);

  //   return materials[key] ?? 'ch';

  //   if (materials.hasOwnProperty(key)) {
  //     const value = materials[key];
  //     console.log(';valueww', value);
  //     if (value !== undefined && value !== null && value !== '') {
  //       return value;
  //     }
  //   }
  //   return 'Not selected';
  // };

  // const getMaterialValueOther = (key: string) => {
  //   // materials like { shutterMaterial: 'MDF' }
  //   const materials = dataSelection.materials;
  //   if (!materials || typeof materials !== 'object') return 'Not selected';

  //   if (materials.hasOwnProperty(key)) {
  //     const value = materials[key];
  //     if (value !== undefined && value !== null && value !== '') {
  //       return value;
  //     }
  //   }
  //   return 'Not selected';
  // };

  // Master function — call this depending on your route or usage context
  // const getMaterialValue = (key: string) => {
  //   if (!dataSelection.materials) return 'Not selected';

  //   // Assuming your route looks like "/modular-kitchen-cost-calculator" or "/home-interiors"
  //   if (path === '/home-interiors-cost-calculator') {
  //     return getMaterialValueHome(key);
  //   } else {
  //     return getMaterialValueOther(key);
  //   }
  // };
  const getHomeRoomsDetails = () => {
    const materials = dataSelection.materials;
    if (!materials || typeof materials !== 'object') return [];

    // Map the key-value pairs to { label, value } for rendering
    return Object.entries(materials).map(([key, value]) => ({
      label: key,
      value: value || 'Not selected',
    }));
  };
  const homeRoomsDetails = getHomeRoomsDetails();

  // Dynamic details based on user selection
  const details = [
    {
      label: 'Type',
      value: dataSelection.type || 'Not selected',
      highlight: true,
    },
    {
      label: 'Size',
      value: formatMeasurements(),
      highlight: true,
    },
    // {
    //   label: 'Shutter Finish',
    //   value:
    //     getMaterialValue('shutterFinish') ||
    //     getMaterialValue('finish') ||
    //     'Not selected',
    // },
    // {
    //   label: 'Shutter Material',
    //   value:
    //     getMaterialValue('shutterMaterial') ||
    //     getMaterialValue('material') ||
    //     'Not selected',
    // },
    {
      label: 'Accessories',
      value: formatAccessories(),
    },
    ...homeRoomsDetails,
  ];

  const route = useRouter();
  const urlBasedOnType: Record<InteriorType, string> = {
    home: 'home-interiors-cost-calculator',
    kitchen: 'modular-kitchen-cost-calculator',
    wardrobe: 'modular-wardrobe-cost-calculator',
  };

  for (const key in urlBasedOnType) {
    const type = key as InteriorType;
    if (route?.pathname?.includes(urlBasedOnType[type])) {
      leadId = leadIds[type];
      break;
    }
  }

  return (
    <div className="w-full md:w-[30%]">
      <div className="bg-white rounded-xl border border-secondary200 shadow-md w-full">
        <h2 className="text-lg md:text-xl tracking-wide text-secondarytext font-redhatMedium mb-2 md:mb-4 px-4 py-3 border-b border-secondary200">
          Estimated Price
        </h2>

        {/* Details */}
        <div className="divide-y divide-gray-200 text-sm">
          {/* Row for Type + Size */}
          <div className="flex justify-between py-2 px-4">
            {details
              .filter((d) => d.label === 'Type' || d.label === 'Size')
              .map((item, index) => (
                <p key={index}>
                  <span className="text-secondary600 font-redhatRegular tracking-wide mr-1 block">
                    {item.label}:
                  </span>
                  <span
                    className={
                      item.highlight
                        ? 'font-redhatMedium tracking-wide text-darkColor text-font15'
                        : 'text-secondarytext font-redhatRegular'
                    }
                  >
                    {item.value}
                  </span>
                </p>
              ))}
          </div>

          {/* Other details */}
          {details
            .filter((d) => d.label !== 'Type' && d.label !== 'Size')
            .map((item, index) => (
              <div key={index} className="py-2 px-4 flex items-center gap-3">
                <span className="text-secondarytext  font-redhatMedium tracking-wide">
                  {item.label}:
                </span>
                <span
                  className={
                    item.highlight
                      ? 'font-redhatMedium tracking-wide  text-secondarytext'
                      : 'text-secondary700 font-redhatRegular tracking-wide text-font14'
                  }
                >
                  {item.value}
                </span>
              </div>
            ))}
        </div>

        <div className="mt-4 border-t py-2 px-4 flex justify-between">
          <p className="text-secondarytext font-redhatMedium tracking-wide mr-1 block">
            Delivery Charge:
          </p>
          <p className="text-lg md:text-md text-green-600 font-redhatMedium">
            FREE*
          </p>
        </div>

        {/* Subtotal */}
        <div className="border-t pt-4 px-4 pb-5 flex justify-between">
          <p className="font-redhatMedium text-secondarytext text-lg md:text-xl">
            Sub Total
          </p>
          <p className="text-lg md:text-xl text-darkColor font-redhatMedium">
            ₹ X,XX,XXX
            <span className="text-font13 tracking-wider text-secondary500 font-redhatRegular block">
              Inclusive of all taxes
            </span>
          </p>
        </div>
      </div>

      {/* Button */}
      <button
        className="w-full tracking-wide mt-4 bg-primaryBg hover:bg-primary600 text-white py-3 md:rounded-lg text-base md:text-lg font-redhatMedium transition fixed md:relative bottom-0 left-0 right-0 rounded-none z-10"
        onClick={() => {
          dispatch(
            setConsultationModalState({
              sourceId: leadId,
              notes: `Estimated Price: ${JSON.stringify(dataSelection)}`,
            })
          );
        }}
      >
        Get Your Estimated Price
      </button>
    </div>
  );
};

export default EstimatedPriceCard;
