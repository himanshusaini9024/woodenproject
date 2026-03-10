'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
interface MattressSheetsProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export default function MattressSheets({ open, setOpen }: MattressSheetsProps) {
  const [step, setStep] = useState(1);

  const next = () => setStep((p) => p + 1);
  const back = () => setStep((p) => p - 1);

  const sheet1 = [
    {
      image: '/images/mattress/sheets/sheet1-img1.png',
      title: 'Soft & plush',
      href: '',
    },
    {
      image: '/images/mattress/sheets/sheet1-img2.png',
      title: 'Medium',
      href: '',
    },
    {
      image: '/images/mattress/sheets/sheet1-img3.png',
      title: 'Firm',
      href: '',
    },
    {
      image: '/images/mattress/sheets/sheet1-img4.png',
      title: 'Not Sure',
      href: '',
    },
  ];
  const sheet2 = [
    {
      image: '/images/mattress/sheets/sheet2-img1.png',
      title: 'Side sleeper',
      href: '',
    },
    {
      image: '/images/mattress/sheets/sheet2-img2.png',
      title: 'Back sleeper',
      href: '',
    },
    {
      image: '/images/mattress/sheets/sheet2-img3.png',
      title: 'Stomach sleeper',
      href: '',
    },
    {
      image: '/images/mattress/sheets/sheet2-img4.png',
      title: 'Combination sleeper',
      href: '',
    },
  ];
  const sheet3 = [
    {
      image: '/images/mattress/sheets/sheet3-img1.png',
      title: 'Single Size Mattress',
      href: '',
    },
    {
      image: '/images/mattress/sheets/sheet3-img2.png',
      title: 'Queen Size Mattress',
      href: '',
    },
    {
      image: '/images/mattress/sheets/sheet3-img3.png',
      title: 'King Size mattress',
      href: '',
    },
    {
      image: '/images/mattress/sheets/sheet3-img4.png',
      title: 'Double Size Mattress',
      href: '',
    },
  ];

  const sheet4 = [
    { option: 'Yes, I often have back or joint pain', href: '' },
    { option: 'Sometimes, but it’s not a big issue', href: '' },
    { option: 'No, I sleep comfortably', href: '' },
  ];
  const sheet5 = [
    {
      image: '/images/mattress/sheets/sheet5-img1.png',
      title: 'Natural ',
      href: '',
    },
    {
      image: '/images/mattress/sheets/sheet5-img2.png',
      title: 'Memory foam',
      href: '',
    },
    {
      image: '/images/mattress/sheets/sheet5-img3.png',
      title: 'Hybrid',
      href: '',
    },
    {
      image: '/images/mattress/sheets/sheet5-img4.png',
      title: 'Not Sure',
      href: '',
    },
  ];

  const sheet6 = [
    { option: 'Very important', href: '' },
    { option: 'Somewhat important', href: '' },
    { option: 'Not important', href: '' },
    { option: 'Not Sure !', href: '' },
  ];

  const sheet7 = [
    { option: 'Long-lasting and supportive', href: '' },
    { option: 'Balanced comfort & durability', href: '' },
    { option: 'Ultra-plush comfort', href: '' },
  ];
  const SubmitEvent = () => {
    console.log('Submit done!');
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="p-0 overflow-y-auto "
        style={{ width: '35%', maxWidth: 'none' }}
      >
        <div className="border-b border-secondary200 pt-4 shadow-md">
          <h2 className="text-center text-penguinColor text-xl font-redhatMedium pb-4 tracking-wide">
            Find Your Perfect Mattress!
          </h2>
        </div>
        <div className="px-8 pb-10">
          {/* ------------ STEP 1 ------------ */}
          {step === 1 && (
            <>
              <div className="text-center pt-8">
                <p className="text-font21 text-secondarytext tracking-wide font-redhatMedium">
                  What's your preferred comfort level?
                </p>
                <p className="text-secondary700 font-redhatRegular tracking-wide text-sm pt-2">
                  Allows us to suggest options that match your desired level of
                  comfort, whether it's firm, plush, or somewhere in between.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-5 pt-10">
                {sheet1.map((item, i) => (
                  <label
                    key={i}
                    className="block relative bg-penguinLightColor p-2 border border-blue-400 w-full rounded-radius3 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="mattress_choice1"
                      value={item.title}
                      className="absolute top-2 right-2 w-5 h-5 accent-penguinColorMain"
                    />

                    <Image
                      width={100}
                      height={100}
                      alt="img"
                      src={item.image}
                      className="w-full h-auto rounded-radius3"
                    />
                    <p className="pt-2 pb-3 text-start text-sm text-penguinColorMain tracking-wide font-redhatRegular">
                      {item.title}
                    </p>
                  </label>
                ))}
              </div>

              <div className="pt-10 flex justify-end">
                <Button
                  onClick={next}
                  className="bg-primaryBg text-base px-10 py-1 rounded-radius5 hover:bg-primaryBg tracking-wide"
                >
                  NEXT
                </Button>
              </div>
            </>
          )}

          {/* ------------ STEP 2 ------------ */}
          {step === 2 && (
            <>
              <div className="text-center pt-8">
                <p className="text-font21 text-secondarytext tracking-wide font-redhatMedium">
                  What’s your primary sleeping position?
                </p>
                <p className="text-secondary700 font-redhatRegular tracking-wide text-sm pt-2">
                  Tell us who will be using the new mattress, and we’ll
                  recommend options tailored to their needs and preferences.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-5 pt-10">
                {sheet2.map((item, i) => (
                  <label
                    key={i}
                    className="block relative bg-penguinLightColor p-2 border border-blue-400 w-full rounded-radius3 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="mattress_choice2"
                      value={item.title}
                      className="absolute top-2 right-2 w-5 h-5 accent-penguinColorMain"
                    />

                    <Image
                      width={100}
                      height={100}
                      alt="img"
                      src={item.image}
                      className="w-full h-auto rounded-radius3"
                    />
                    <p className="pt-2 pb-3 text-start text-sm text-penguinColorMain tracking-wide font-redhatRegular">
                      {item.title}
                    </p>
                  </label>
                ))}
              </div>

              <div className="pt-10 flex justify-between items-center">
                <Button
                  variant="ghost"
                  onClick={back}
                  className="text-secondarytext font-redhatRegular text-base tracking-wide"
                >
                  <ArrowLeft /> Back
                </Button>
                <Button
                  onClick={next}
                  className="bg-primaryBg text-base px-10 py-1 rounded-radius5 hover:bg-primaryBg tracking-wide"
                >
                  NEXT
                </Button>
              </div>
            </>
          )}

          {/* ------------ STEP 3 ------------ */}
          {step === 3 && (
            <>
              <div className="text-center pt-8">
                <p className="text-font21 text-secondarytext tracking-wide font-redhatMedium">
                  What size mattress are you looking for?
                </p>
                <p className="text-secondary700 font-redhatRegular tracking-wide text-sm pt-2">
                  Understanding your preferred mattress size allows us to
                  recommend options that fit your space and sleeping needs.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-5 pt-10">
                {sheet3.map((item, i) => (
                  <label
                    key={i}
                    className="block relative bg-penguinLightColor p-2 border border-blue-400 w-full rounded-radius3 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="mattress_choice3"
                      value={item.title}
                      className="absolute top-2 right-2 w-5 h-5 accent-penguinColorMain"
                    />

                    <Image
                      width={100}
                      height={100}
                      alt="img"
                      src={item.image}
                      className="w-full h-auto rounded-radius3"
                    />
                    <p className="pt-2 pb-3 text-start text-sm text-penguinColorMain tracking-wide font-redhatRegular">
                      {item.title}
                    </p>
                  </label>
                ))}
              </div>

              <div className="pt-10 flex justify-between items-center">
                <Button
                  variant="ghost"
                  onClick={back}
                  className="text-secondarytext font-redhatRegular text-base tracking-wide"
                >
                  <ArrowLeft /> Back
                </Button>
                <Button
                  onClick={next}
                  className="bg-primaryBg text-base px-10 py-1 rounded-radius5 hover:bg-primaryBg tracking-wide"
                >
                  NEXT
                </Button>
              </div>
            </>
          )}

          {/* ------------ STEP 4 ------------ */}
          {step === 4 && (
            <>
              <div className="text-center pt-8">
                <p className="text-font21 text-secondarytext tracking-wide font-redhatMedium">
                  What size mattress are you looking for?
                </p>
                <p className="text-secondary700 font-redhatRegular tracking-wide text-sm pt-2">
                  Understanding your preferred mattress size allows us to
                  recommend options that fit your space and sleeping needs.
                </p>
              </div>

              <Image
                width={100}
                height={100}
                src={'/images/mattress/sheets/sheet4-img.jpg'}
                alt="image"
                className="w-full h-80 rounded-radius5 mt-6 block"
              />

              <div className="pt-6 flex flex-wrap">
                {sheet4.map((item, index) => (
                  <label
                    key={index}
                    className="flex items-center bg-penguinLightColor mb-2 py-2 px-2 border border-penguinColor w-full rounded-radius3 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="mattress_choice4"
                      value={item.option}
                      className="mr-2"
                      onChange={() => console.log(item.option + ' selected')}
                    />
                    <span className="font-redhatRegular text-penguinColor tracking-wide">
                      {item.option}
                    </span>
                  </label>
                ))}
              </div>

              <div className="pt-10 flex justify-between items-center">
                <Button
                  variant="ghost"
                  onClick={back}
                  className="text-secondarytext font-redhatRegular text-base tracking-wide"
                >
                  <ArrowLeft /> Back
                </Button>
                <Button
                  onClick={next}
                  className="bg-primaryBg text-base px-10 py-1 rounded-radius5 hover:bg-primaryBg tracking-wide"
                >
                  NEXT
                </Button>
              </div>
            </>
          )}

          {/* ------------ STEP 5 ------------ */}
          {step === 5 && (
            <>
              <div className="text-center pt-8">
                <p className="text-font21 text-secondarytext tracking-wide font-redhatMedium">
                  Do you prefer a natural or specialized material?
                </p>
                <p className="text-secondary700 font-redhatRegular tracking-wide text-sm pt-2">
                  Let us know your preferred mattress materials so we can
                  recommend options that best match your comfort needs and
                  sleeping habits.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-5 pt-10">
                {sheet5.map((item, i) => (
                  <label
                    key={i}
                    className="block relative bg-penguinLightColor p-2 border border-blue-400 w-full rounded-radius3 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="mattress_choice5"
                      value={item.title}
                      className="absolute top-2 right-2 w-5 h-5 accent-penguinColorMain"
                    />

                    <Image
                      width={100}
                      height={100}
                      alt="img"
                      src={item.image}
                      className="w-full h-auto rounded-radius3"
                    />
                    <p className="pt-2 pb-3 text-start text-sm text-penguinColorMain tracking-wide font-redhatRegular">
                      {item.title}
                    </p>
                  </label>
                ))}
              </div>

              <div className="pt-10 flex justify-between items-center">
                <Button
                  variant="ghost"
                  onClick={back}
                  className="text-secondarytext font-redhatRegular text-base tracking-wide"
                >
                  <ArrowLeft /> Back
                </Button>
                <Button
                  onClick={next}
                  className="bg-primaryBg text-base px-10 py-1 rounded-radius5 hover:bg-primaryBg tracking-wide"
                >
                  NEXT
                </Button>
              </div>
            </>
          )}

          {/* ------------ STEP 6 ------------ */}
          {step === 6 && (
            <>
              <div className="text-center pt-8">
                <p className="text-font21 text-secondarytext tracking-wide font-redhatMedium">
                  How important is motion isolation?
                </p>
                <p className="text-secondary700 font-redhatRegular tracking-wide text-sm pt-2">
                  Allows us to suggest options that match your desired level of
                  comfort, whether it's firm, plush, or somewhere in between.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-5 pt-11">
                {sheet6.map((item, index) => (
                  <label
                    key={index}
                    className="flex items-center bg-penguinLightColor text-sm mb-2 py-2 px-2 font-redhatRegular text-penguinColor border border-penguinColor rounded-radius3 tracking-wide cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="mattress_choice6"
                      value={item.option}
                      className="mr-2"
                      onChange={() => console.log(item.option + ' selected')}
                    />
                    <span>{item.option}</span>
                  </label>
                ))}
              </div>
              <div className="pt-10 flex justify-between items-center">
                <Button
                  variant="ghost"
                  onClick={back}
                  className="text-secondarytext font-redhatRegular text-base tracking-wide"
                >
                  <ArrowLeft /> Back
                </Button>
                <Button
                  onClick={next}
                  className="bg-primaryBg text-base px-10 py-1 rounded-radius5 hover:bg-primaryBg tracking-wide"
                >
                  NEXT
                </Button>
              </div>
            </>
          )}

          {/* ------------ STEP 7 ------------ */}
          {step === 7 && (
            <>
              <div className="text-center pt-8">
                <p className="text-font21 text-secondarytext tracking-wide font-redhatMedium">
                  What size mattress are you looking for?
                </p>
                <p className="text-secondary700 font-redhatRegular tracking-wide text-sm pt-2">
                  Understanding your preferred mattress size allows us to
                  recommend options that fit your space and sleeping needs.
                </p>
              </div>

              <Image
                width={100}
                height={100}
                src={'/images/mattress/sheets/sheet7-img.jpg'}
                alt="image"
                className="w-full h-80 mt-6 block"
              />

              <div className="pt-6 flex flex-wrap">
                {sheet7.map((item, index) => (
                  <label
                    key={index}
                    className="flex items-center bg-penguinLightColor mb-2 py-2 px-2 border border-penguinColor w-full rounded-radius3 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="mattress_choice7"
                      value={item.option}
                      className="mr-2"
                      onChange={() => console.log(item.option + ' selected')}
                    />
                    <span className="font-redhatRegular text-penguinColor tracking-wide">
                      {item.option}
                    </span>
                  </label>
                ))}
              </div>
              <div className="pt-10 flex justify-between items-center">
                <Button
                  variant="ghost"
                  onClick={back}
                  className="text-secondarytext font-redhatRegular text-base tracking-wide"
                >
                  <ArrowLeft /> Back
                </Button>
                <Button
                  onClick={SubmitEvent}
                  className="bg-primaryBg text-base px-10 py-1 rounded-radius5 hover:bg-primaryBg tracking-wide"
                >
                  SUBMIT
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
