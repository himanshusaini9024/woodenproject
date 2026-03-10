import WsHttpsImage from '@/components/common/WsStaticImage/WsHttpsImage';
import { Info } from 'lucide-react';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

const LeftSideBlock = ({ data, dataSelection, setDataSelection }: any) => {
  const handleAccessoryClick = (name: string) => {
    setDataSelection((prev: any) => {
      const selected = prev.accessories || [];
      const updated = selected.includes(name)
        ? selected.filter((x: string) => x !== name)
        : [...selected, name];
      return { ...prev, accessories: updated };
    });
  };
  const selectedType = data?.section;
  const isUShaped = dataSelection.type === 'U Shaped Design';
  const isStraight = dataSelection.type === 'Straight';

  const filteredMeasurements = isUShaped
    ? data.measurements
    : Object.fromEntries(
      Object.entries(data.measurements).filter(([key]) => {
        // For non-U Shaped design, exclude 'length' and also exclude 'width' if it's Straight
        if (key === 'length') return false;
        if (isStraight && key === 'width') return false;
        return true;
      })
    );
  return (
    <div className="w-full md:w-[70%]">
      <div className=" bg-white shadow-sm rounded-xl mb-4">
        <h2 className="text-lg md:text-xl text-secondarytext tracking-wide font-redhatMedium mb-4 px-4 md:px-6 py-3 md:py-4 border-b border-secondary200">
          {data?.section}
        </h2>

        {/* Wardrobe Type Selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-4 md:mb-6 px-4 md:px-6 py-4 border-b border-secondary200">
          {data?.options?.map((item: any) => (
            <label
              key={item.name}
              className={`cursor-pointer text-center flex flex-col items-center transition ${dataSelection.type === item.name ? '' : 'border-gray-200'
                }`}
            >
              {/* Image */}
              <WsHttpsImage
                src={item.image}
                width={300}
                height={300}
                alt={item.alt}
                className="w-auto h-auto min-h-36 md:min-h-40 object-cover rounded-md"
              />

              <div className="mt-3 flex flex-col items-center">
                {/* Hidden Native Radio */}
                <input
                  type="radio"
                  id={item.name}
                  name="wardrobeType"
                  value={item.name}
                  checked={dataSelection.type === item.name}
                  onChange={() =>
                    setDataSelection(() => ({
                      type: item.name,
                      measurements: {}, // reset measurements
                      materials: {}, // reset materials
                      accessories: [], // reset accessories
                    }))
                  }
                  className="hidden peer"
                />

                {/* Custom Circle */}
                <label
                  htmlFor={item.name}
                  className="w-6 h-6 rounded-full border-2 border-primaryBg flex items-center justify-center cursor-pointer peer-checked:bg-primaryBg"
                >
                  <span className="w-3 h-3 rounded-full bg-white opacity-1 peer-checked:opacity-100"></span>
                </label>

                {/* Text below */}
                <span className="mt-2 text-base tracking-wide font-redhatMedium text-secondarytext">
                  {item.name}
                </span>
              </div>
            </label>
          ))}
        </div>

        {/* Measurement Section */}
        <h3 className="text-base md:text-xl text-secondarytext tracking-wide font-redhatMedium md:font-redhatRegular md:mb-2 px-4 md:px-6 pb-4 ">
          Select Measurements
        </h3>
        {filteredMeasurements && (
          <div className="block md:grid grid-cols-1 gap-6 px-4 md:px-6 pb-4">
            {Object.entries(filteredMeasurements).map(([key, m]: any) => {
              const selectedFeet =
                dataSelection.measurements[key]?.feet ?? m.value.feet.value;
              const selectedInch =
                dataSelection.measurements[key]?.inch ?? m?.value?.inch?.value;

              return (
                <div
                  key={key}
                  className="flex gap-3 md:gap-3 items-center mb-4 md:mb-0"
                >
                  <label className="block text-sm tracking-wide font-redhatMedium text-secondarytext w-14">
                    {m.label}
                  </label>
                  <div className="flex gap-2 mt-1 font-redhatRegular">
                    {/* Feet - Only show if type is not 'Home Type' */}
                    <select
                      value={selectedFeet}
                      onChange={(e) =>
                        setDataSelection((prev: any) => ({
                          ...prev,
                          measurements: {
                            ...prev.measurements,
                            [key]: {
                              ...prev.measurements[key],
                              feet: Number(e.target.value),
                            },
                          },
                        }))
                      }
                      className="w-20 md:w-24 border border-secondary400 rounded-sm p-2 focus:ring-orange-500 focus:border-orange-500"
                    >
                      {m.value.feet.options.map((ft: number) => (
                        <option key={ft} value={ft}>
                          {ft}
                        </option>
                      ))}
                    </select>

                    {selectedType !== 'Home Layout' && (
                      <span className="self-center mr-6">Feet</span>
                    )}

                    {/* Inch */}
                    {selectedType !== 'Home Layout' && (
                      <>
                        <select
                          value={selectedInch}
                          onChange={(e) =>
                            setDataSelection((prev: any) => ({
                              ...prev,
                              measurements: {
                                ...prev.measurements,
                                [key]: {
                                  ...prev.measurements[key],
                                  inch: Number(e.target.value),
                                },
                              },
                            }))
                          }
                          className="w-20 md:w-24 border border-secondary400 rounded-sm p-2 focus:border-secondary600"
                        >
                          {m?.value?.inch?.options.map((inch: number) => (
                            <option key={inch} value={inch}>
                              {inch}
                            </option>
                          ))}
                        </select>
                        <span className="self-center">Inch</span>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      {/* --- Cabinet and Shutter Material --- */}
      <div className="bg-white shadow-sm rounded-xl mb-4">
        <h2 className="text-base md:text-lg font-redhatMedium md:font-redhatRegular text-secondarytext md:mb-4 border-b border-gray-200 pb-2 px-4 md:px-6 py-4">
          {data.materials?.section}
        </h2>

        <div className="grid grid-cols-2 gap-4 px-4 md:px-6 py-4">
          {data.materials?.fields?.map((field: any) => {
            const selectedValue =
              dataSelection.materials?.[field.key] ?? field.value;

            return (
              <div key={field.key}>
                <label className="block text-sm md:text-base tracking-wide font-redhatRegular text-secondarytext mb-1">
                  {field.label}
                </label>
                <div className="flex items-center gap-2">
                  <select
                    value={selectedValue}
                    onChange={(e) => {
                      const newVal = e.target.value;
                      setDataSelection((prev: any) => ({
                        ...prev,
                        materials: {
                          ...prev.materials,
                          [field.key]: newVal, // store value by key
                        },
                      }));
                    }}
                    className="w-full border border-secondary400 rounded-sm tracking-wide font-redhatRegular p-2 focus:ring-orange-500 focus:border-orange-500"
                  >
                    {field.options.map((opt: string) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>

                  {field.tooltip && (
                    <div className="relative group">
                      <Info className="w-4 h-4 text-gray-400 cursor-pointer" />
                      <div className="absolute left-0 md:left-1/2 -translate-x-1/2 bottom-full mb-2 w-fit md:w-48 text-xs text-secondarytext shadow-sm bg-secondary200 font-redhatRegular tracking-wide rounded-md px-2 py-1 opacity-0 group-hover:opacity-100 pointer-events-none transition">
                        {field.tooltip}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {data?.accessories && (
        <div className=" bg-white shadow-md rounded-xl mb-4">
          {/* Title */}
          <h2 className="text-lg font-redhatMedium text-secondarytext tracking-wide mb-4 border-b border-gray-200 pb-2 px-4 md:px-6 py-4">
            {data?.accessories?.section}
          </h2>
          <div className="px-4 md:px-6 py-2 md:py-4">
            <Swiper
              slidesPerView={1.6}
              spaceBetween={12}
              navigation={true}
              breakpoints={{
                768: { slidesPerView: 1.6, spaceBetween: 10 },
                1024: { slidesPerView: 4, spaceBetween: 10 },
              }}
              modules={[Navigation]}
              className="mySwiper rounded-sm"
            >
              {data?.accessories?.items?.map((item: any) => {
                const isSelected = dataSelection.accessories.includes(
                  item.name
                );
                return (
                  <SwiperSlide key={item.name}>
                    <div
                      onClick={() => handleAccessoryClick(item.name)}
                      className={`relative overflow-hidden group rounded-md  cursor-pointer`}
                    >
                      <div
                        className={`absolute top-1 right-1 bg-${isSelected ? 'orange-500' : 'white'} rounded-sm p-1 shadow-md z-10`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-3 w-3 text-white"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-7.364 7.364a1 1 0 01-1.414 0L3.293 9.414a1 1 0 111.414-1.414L8 11.293l6.293-6.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <WsHttpsImage
                        src={item.image}
                        alt={item.alt}
                        width={500}
                        height={500}
                        className="rounded-md w-full h-auto object-cover"
                      />

                      <div className="flex items-center justify-between mt-2 px-1">
                        <p className="text-sm font-redhatRegular text-secondarytext tracking-wide">
                          {item.name}
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeftSideBlock;
