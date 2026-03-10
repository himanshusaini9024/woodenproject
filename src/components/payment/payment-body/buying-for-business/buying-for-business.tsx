// components/BuyingForBusinessSection.tsx
import { Checkbox } from '@/components/ui/checkbox';
import {
  Collapsible,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { AppDispatch } from '@/store';
import { setGuestDetails } from '@/store/features/guestSlice';
import { useMediaQuery } from '@react-hook/media-query';
import { useRouter } from "next/router";
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import BuyingForBusinessForm from './form';

interface BuyingForBusinessProps {
  guestDetails: any;
  values: any;
}

interface GstDetails {
  companyName: string;
  companyAddress: string;
  GSTNumber: string;
  gst_sez: string | null;
}

const BuyingForBusiness: React.FC<BuyingForBusinessProps> = ({
  guestDetails,
  values,
}) => {
  const router = useRouter();
  const pathname = router.pathname;
  const dispatch = useDispatch<AppDispatch>();
  const isMobile = useMediaQuery('(max-width: 768px)');

  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState<boolean>(
    !!guestDetails?.isBuyingForBusiness || false
  );

  const resetBusinessDetails = () => {
    const updated = {
      ...values,
      GSTNumber: '',
      companyName: '',
      companyAddress: '',
      isBuyingForBusiness: false,
      gst_sez: null,
    };
    dispatch(setGuestDetails(updated));
    localStorage.setItem('guestDetails', JSON.stringify(updated));
    setChecked(false);
  };

  const handleSave = (data: GstDetails) => {
    const updated = {
      ...values,
      GSTNumber: data.GSTNumber,
      companyName: data.companyName,
      companyAddress: data.companyAddress,
      isBuyingForBusiness: true,
      gst_sez: data.gst_sez,
    };
    dispatch(setGuestDetails(updated));
    localStorage.setItem('guestDetails', JSON.stringify(updated));
    setChecked(true);
    setOpen(false);
  };

  return (
    <>
      <div className={`${pathname === '/payment'
        ? 'mb-2 px-4 py-3'
        : 'mb-0 pb-3 md:px-4'
        } flex items-center gap-3 md:py-3 mb-2 md:mb-0 md:border-b border-gray-200 bg-white shadow-sm`}>
        <Checkbox
          id="buyingForBusiness"
          checked={checked}
          onCheckedChange={(next: boolean | 'indeterminate') => {
            if (next === true) {
              guestDetails?.GSTNumber === '' && open ? setOpen(false) : setOpen(true);
            } else {
              resetBusinessDetails();
              setOpen(false);
            }
          }}
          className="h-5 w-5 shrink-0 rounded-sm border border-gray-400
        data-[state=checked]:bg-primaryBg data-[state=checked]:border-primaryBg
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-offset-2 focus-visible:ring-black"
        />
        <label
          // htmlFor="buyingForBusiness"
          onClick={() => setOpen(!open)}
          className={`${pathname === '/payment'
            ? 'my-2 text-darkColor'
            : 'mb-0 text-secondary700 md:text-darkColor'
            } "text-sm md:text-base font-pangramregular md:font-pangrammedium tracking-wide select-none"`}
        >
          Buying For Your Business Add GSTIN?
        </label>
      </div>

      {isMobile ? (
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetContent className="w-full p-0 flex flex-col">
            <SheetHeader className="p-4 shadow">
              <SheetTitle className="text-base tracking-wide text-secondarytext font-normal font-robotoregular">
                Add GST Details
              </SheetTitle>
            </SheetHeader>

            <div className="px-4 pt-5">
              <BuyingForBusinessForm
                guestDetails={guestDetails}
                onSubmit={handleSave}
                resetBusinessDetails={resetBusinessDetails}
                values={values}
                setChecked={setChecked}
              />
            </div>
          </SheetContent>
        </Sheet>
      ) : (
        <Collapsible open={open} onOpenChange={setOpen}>
          <CollapsibleContent className="bg-white p-4 shadow-lg">
            <BuyingForBusinessForm
              guestDetails={guestDetails}
              onSubmit={handleSave}
              resetBusinessDetails={resetBusinessDetails}
              values={values}
              setChecked={setChecked}
            />
          </CollapsibleContent>
        </Collapsible>

      )}
    </>
  );
};

export default BuyingForBusiness;
