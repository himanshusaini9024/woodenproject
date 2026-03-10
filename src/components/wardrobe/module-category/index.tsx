import WsImage from '@/components/common/WsImage';
import { Button } from '@/components/ui/button';
import { AppDispatch } from "@/store";
import { getwardrobeProduct } from "@/store/features/commonSlice";
import { setConsultationModalState } from '@/store/modal/consultationModalSlice';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import moduleCategoryStyle from './style.module.scss';
import Link from 'next/link';
import CustomLink from '@/components/CustomLink';

interface Props {
  slug: any;
}
// onFilterChange: () => void;
const ModuleCategory: React.FC<Props> = ({ slug }) => {
  //const [isVisible, setOpen] = useState(true);
  // const [modalData, setModalData] = useState<any>({});
  const [showData, setShowData] = useState<any[]>([]);
  const dispatch = useDispatch<AppDispatch>();
  // console.log('setmodal', setModalData);

  const fetchWardrobeData = async () => {
    try {
      let category = 'all';
      if (slug?.includes('hinged')) category = 'hinged';
      else if (slug?.includes('sliding')) category = 'sliding';
      else if (slug?.includes('walk-in')) category = 'walkin';

      const result: any = await dispatch(getwardrobeProduct(category));
      const wardrobeData = result?.payload?.data?.data ?? [];
      console.log('wardrobeData', wardrobeData)
      if (!wardrobeData || wardrobeData.length === 0) {
        console.log("No wardrobe data found");
      } else {
        setShowData(wardrobeData);
      }
    } catch (error) {
      console.error("Error fetching wardrobe data:", error);
    }
  };

  useEffect(() => {
    if (slug.includes('sliding')) {
      const show = showData.filter((x: any) => x.name.includes('sliding'));
      setShowData(show);
    } else if (slug.includes('hinged')) {
      const show = showData.filter((x: any) => x.name.includes('hinged'));
      setShowData(show);
    } else if (slug.includes('walkin')) {
      const show = showData.filter((x: any) => x.name.includes('walkin'))
      setShowData(show);
    }
  }, [slug]);

  // const toggleModal = () => {
  //   setOpen(!isVisible);
  // };

  useEffect(() => {
    fetchWardrobeData()
  }, []);

  return (
    <>
      <section className={moduleCategoryStyle.moduleCategorySection}>
        <div className='container-fluid'>
          <div className={moduleCategoryStyle.moduleCategoryInner}>
            {/* <div className={moduleCategoryStyle.filterSortRow}>
              <div className="wdRow ">
                <div className="wdCol-lg-8 wdCol-md-9 wdCol-sm-12 wdCol-8">
                  <div className={moduleCategoryStyle.filterRow}>
                    <label htmlFor="">Filter By</label>
                    <ul>
                      <li className={moduleCategoryStyle.selectForm}>
                        <select>
                          <option selected>type</option>
                          <option value="1">Osssfsfne</option>
                          <option value="2">Two</option>
                          <option value="3">Three</option>
                        </select>
                      </li>
                      <li className={moduleCategoryStyle.selectForm}>
                        <select>
                          <option selected>Finish</option>
                          <option value="1">One</option>
                          <option value="2">Two</option>
                          <option value="3">Three</option>
                        </select>
                      </li>
                      <li className={moduleCategoryStyle.selectForm}>
                        <select>
                          <option selected>Color Scheme</option>
                          <option value="1">One</option>
                          <option value="2">Two</option>
                          <option value="3">Three</option>
                        </select>
                      </li>
                      <li className={moduleCategoryStyle.selectForm}>
                        <select>
                          <option selected>Storage Options</option>
                          <option value="1">One</option>
                          <option value="2">Two</option>
                          <option value="3">Three</option>
                        </select>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="wdCol-lg-4 wdCol-md-3 wdCol-sm-12 wdCol-4">
                  <div className={moduleCategoryStyle.sortRow}>
                    <label htmlFor="">Sort By</label>
                    <ul>
                      <li className={moduleCategoryStyle.selectForm}>
                        <select>
                          <option selected>Recommended </option>
                          <option value="1">Osssfsfne</option>
                          <option value="2">Two</option>
                          <option value="3">Three</option>
                        </select>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div> */}


            <div className="wdRow wdg-3">
              {showData?.map((item: any, i: number) => {
                const groupIndex = Math.floor(i / 4);
                const shouldInsertTest = (i + 1) % 4 === 0;

                return (
                  <React.Fragment key={'itm' + i}>
                    <div className="wdCol-lg-4 wdCol-md-4 wdCol-sm-6">
                      {/* ------- add .hover class for hover effect -------*/}
                      <CustomLink
                        className={moduleCategoryStyle.moduleCategoryCol}
                        href={`/modular-wardrobe-designs/${item.slug}`}
                        target='_blank'
                        aria-label='Modular Wardrobe Design Types'
                      >
                        <figure
                          className={moduleCategoryStyle.moduleCategoryImg}
                        >
                          <WsImage
                            src={item.image}
                            width={300}
                            height={100}
                            alt={item.name}
                            className='w-auto h-auto'
                          />
                          <span className={moduleCategoryStyle.quickView}>
                            QUICK VIEW
                          </span>
                        </figure>

                        <p className='font-redhatMedium tracking-wide text-secondarytext text-sm md:text-font15'>{item.name}</p>

                      </CustomLink>
                    </div>

                    {shouldInsertTest &&
                      (groupIndex % 2 === 0 ? (
                        <>
                          <div
                            className="wdCol-lg-4 wdCol-md-4 wdCol-sm-6"
                            key={`test-left-${i}`}
                          >
                            <div className="relative bg-[url('/images/interior-new/wardrobebanner.png')] bg-no-repeat bg-cover bg-bottom
                              pt-24 pb-6 rounded-xl
                              md:pt-60 md:pb-9
                              [@media(min-width:1366px)_and_(max-width:1430px)]:pt-48
                              [@media(min-width:1366px)_and_(max-width:1430px)]:pb-8">
                              <div className="text-center left-2 right-2 bottom-8 tracking-wide">
                                <p className="text-xl md:text-3xl font-redhatMedium text-white">
                                  Need a new look for <br /> your space?
                                </p>
                                <p className="text-xs md:text-base font-redhatRegular text-white mt-1">
                                  Makes interior design impossibly easy
                                </p>
                                <Button
                                  onClick={() =>
                                    dispatch(
                                      setConsultationModalState({
                                        sourceId: 86,
                                        notes:
                                          'Lead from CTA Label: Need a new look for your space?',
                                      })
                                    )
                                  }
                                  className="mt-4 bg-primaryBg text-white px-6 py-2 rounded-full hover:bg-primary700 font-redhatRegular tracking-wide"
                                >
                                  Talk To A Designer
                                </Button>
                              </div>
                            </div>
                          </div>

                        </>
                      ) : (
                        // <div
                        //   className=""
                        //   key={`test-right-${i}`}
                        // >
                        //   <div className="bg-white rounded-xl px-4 py-10 h-[420px] [@media(min-width:1366px)_and_(max-width:1430px)]:h-auto">
                        //     <p className="font-redhatMedium text-secondarytext tracking-wide text-lg md:text-2xl pb-10 [@media(min-width:1366px)_and_(max-width:1430px)]:pb-5">
                        //       The Wooden Street promise
                        //     </p>
                        //     <div className="grid grid-cols-2 sm:grid-cols-2 gap-5 md:gap-8 text-sm [@media(min-width:1366px)_and_(max-width:1430px)]:gap-4">
                        //       {Interiorfeatures.map((feature, index) => (
                        //         <div
                        //           key={index}
                        //           className="flex items-center space-x-3"
                        //         >
                        //           <Image
                        //             src={`${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${feature.icon}`}
                        //             width={30}
                        //             height={30}
                        //             alt={feature.alt}
                        //             quality={100}
                        //             className="w-10 h-10 md:w-9 md:h-9"
                        //           />
                        //           <p>
                        //             <strong className="font-redhatMedium text-darkColor text-sm md:text-base tracking-wide">
                        //               {feature.title}
                        //             </strong>
                        //             <span className="block text-font13 text-secondarytext font-redhatRegular tracking-wide">
                        //               {feature.subtitle}
                        //             </span>
                        //           </p>
                        //         </div>
                        //       ))}
                        //     </div>
                        //     <Button
                        //       onClick={() =>
                        //         dispatch(
                        //           setConsultationModalState({
                        //             sourceId: 86,
                        //             notes: 'Lead from CTA Label: Get Started',
                        //           })
                        //         )
                        //       }
                        //       className="mt-4 bg-primaryBg text-white px-6 py-3 md:mt-12 w-full rounded-full hover:bg-primary700 font-redhatRegular tracking-wide [@media(min-width:1366px)_and_(max-width:1430px)]:mt-7"
                        //     >
                        //       Get FREE Quote
                        //     </Button>
                        //   </div>
                        // </div>
                        <Link href={'/modular-wardrobe-cost-calculator'}
                          target='_blank'
                          className="wdCol-lg-4 wdCol-md-4 wdCol-sm-6"
                          key={`test-left-${i}`}
                        >
                          <div className="relative bg-[url('/images/interior-new/pricecalc-wardrobe.png')] bg-no-repeat bg-cover bg-bottom
                pt-24 pb-6 rounded-xl
                md:pt-60 md:pb-9
                [@media(min-width:1366px)_and_(max-width:1430px)]:pt-48
                [@media(min-width:1366px)_and_(max-width:1430px)]:pb-8">
                            <div className="text-center left-2 right-2 bottom-8 tracking-wide">
                              <p className="text-xl md:text-3xl font-redhatMedium text-white">
                                Wardrobe Price Estimator
                              </p>
                              <p className="text-xs md:text-base font-redhatRegular text-white mt-1">
                                Estimate the cost of your custom-built wardrobe with accurate and clear pricing.
                              </p>
                              <Button
                                onClick={() =>
                                  dispatch(
                                    setConsultationModalState({
                                      sourceId: 86,
                                      notes:
                                        'Lead from CTA Label: Need a new look for your space?',
                                    })
                                  )
                                }
                                className="mt-4 bg-primaryBg text-white px-6 py-2 rounded-full hover:bg-primary700 font-redhatRegular tracking-wide"
                              >
                                Talk To A Designer
                              </Button>
                            </div>
                          </div>
                        </Link>
                      ))}
                  </React.Fragment>
                );
              })}
            </div>


            <div className={moduleCategoryStyle.loadBtn}>
              <Link href="#" className="btn btn-primary">
                Load More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ModuleCategory;
