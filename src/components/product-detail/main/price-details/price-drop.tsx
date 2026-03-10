import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AppDispatch } from '@/store';
import { Form, Formik } from 'formik';
import * as yup from 'yup';
import { usePopStateHandlerforForms } from '@/hooks/useMobileFilter';
import { addPriseDropLeads } from '@/store/features/crmSlice';
import { phoneRegex } from '@/utils/commonValidations';
import { useMediaQuery } from '@react-hook/media-query';
import { useState } from 'react';
import { useDispatch } from 'react-redux';

export interface Product {
  name: string;
  price: number;
  special_price: number;
  flat_off: number;
  product_id: number;
  category_id: number;
  handleopen: () => void;
}

const initialValues = {
  name: '',
  price: '',
  phone: '',
};

const validationSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required('Please provide valid name')
    .matches(/^[a-zA-Z. ]+$/, 'Please Enter valid first name'),
  phone: yup
    .string()
    .trim()
    .nullable()
    .required('Please provide 10 digit mobile number')
    .matches(phoneRegex, 'Phone number is not valid')
    .test('len', 'Phone number must be exactly 10 characters', (val: any) => {
      return val?.length === 10;
    }),
  price: yup.number().required('Please provide Valid Price'),
});

export default function PriceDrop({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const [isShowThank, setShowThank] = useState(false);
  const [outError, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [dropData, setFormData] = useState<any>(null);
  const isMobile = useMediaQuery('(max-width: 768px)');
  const dispatch = useDispatch<AppDispatch>();
  const handleSubmit = async (
    formData: any,
    {
      setSubmitting,
      resetForm,
    }: { setSubmitting: (isSubmitting: boolean) => void; resetForm: () => void }
  ) => {
    setLoading(true);
    try {
      setSubmitting(false);
      const post = {
        ...formData,
        leadbaseprice: product.price,
        productId: product.product_id,
        categoryId: product.category_id,
      };
      setFormData(formData);
      await dispatch(addPriseDropLeads(post))
        .then((res: any) => {
          if (res?.payload?.code == 200) {
            resetForm();
            setOpen(false);
            setFormData(formData);
            setTimeout(() => {
              setShowThank(true);
              setTimeout(() => setShowThank(false), 10000);
            }, 500);
          } else setError(res?.payload?.message || 'Something went wrong!!');
        })
        .catch((error: any) => {
          setError(error.message || 'Something went wrong!!');
        });
    } catch (error) {
      console.log('Account edit error', error);
    }
    setLoading(false);
  };

  usePopStateHandlerforForms({
    active: open,
    onClose: () => setOpen(false),
  });
  usePopStateHandlerforForms({
    active: isShowThank,
    onClose: () => setShowThank(false),
  });
  return (
    <>
      {isShowThank && (
        <Dialog
          open={isShowThank}
          onOpenChange={(open) => {
            if (!open) setShowThank(false);
          }}
        >
          <DialogTrigger className="text-secondarytext font-pangramregular">
            Price Drop, <span className="text-primaryBg">Notify Me!</span>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="text-primaryBg font-pangrammedium text-lg font-medium">
                Notification
              </DialogTitle>
              <p className="mb-4" />
              <DialogDescription className="text-secondarytext font-pangramregular text-base">
                You have successfully subscribed for product
                <br />
                <b className="text-primaryBg">{product?.name}</b> on price{' '}
                <b>₹{dropData?.price ?? ''}</b>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      )}

      {isMobile ? (
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="text-secondarytext font-pangramregular text-sm lg:text-base block md:hidden">
            Price Drop,{' '}
            <span className="text-primaryBg font-pangrammedium md:font-pangramregular underline">
              Notify Me!
            </span>
          </SheetTrigger>
          <SheetContent side="bottom" className="p-0">
            <SheetHeader className="px-4 py-2 shadow-md">
              <SheetTitle className="flex items-start gap-2 bg-white rounded text-left text-lg font-pangrammedium font-medium text-secondarytext">
                Price Drop Alert
              </SheetTitle>
            </SheetHeader>
            <SheetDescription className="p-4">
              <p className="text-base leading-5 text-secondarytext font-normal font-pangramregular pb-4">
                Be the first one to know when the price of this product drops!
              </p>
              {
                <PriceDropForm
                  onSubmit={handleSubmit}
                  loading={loading}
                  outError={outError}
                />
              }
            </SheetDescription>
          </SheetContent>
        </Sheet>
      ) : (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger className="text-secondarytext tracking-wide font-pangramregular md:text-font14 !md:mt-5">
            Price Drop,{' '}
            <span className="text-primaryBg font-pangrammedium underline">
              Notify Me!
            </span>
          </DialogTrigger>
          <DialogContent className="rounded ">
            <DialogHeader>
              <DialogTitle>
                <div className="flex items-start gap-2 bg-white rounded">
                  <div>
                    <svg
                      width="72"
                      height="63"
                      viewBox="0 0 80 63"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M33.2026 55.1255C46.2504 55.1255 56.8276 44.5482 56.8276 31.5005C56.8276 18.4528 46.2504 7.87549 33.2026 7.87549C20.1549 7.87549 9.57764 18.4528 9.57764 31.5005C9.57764 44.5482 20.1549 55.1255 33.2026 55.1255Z"
                        stroke="#515151"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="15.225"
                        cy="25.225"
                        r="14.825"
                        fill="white"
                        stroke="white"
                        strokeWidth="0.8"
                      />
                      <path
                        d="M8 27.3208L14.975 34.2958L21.95 27.3208"
                        stroke="#E27A34"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M15.7441 17L14.9751 34.2956"
                        stroke="#E27A34"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M30.7656 22.5039H42.0391V22.5273C41.375 23.5508 41 24.0977 40.9141 24.168H37.9023C38.3164 24.6523 38.5977 25.2422 38.7461 25.9375H41.957C41.9961 25.9453 42.0156 25.9609 42.0156 25.9844C41.2969 27.0625 40.9297 27.6016 40.9141 27.6016H38.8281C38.7812 28.1562 38.5156 28.8242 38.0312 29.6055C37.3906 30.3945 36.7773 30.9062 36.1914 31.1406C35.0977 31.6641 34.0508 31.9258 33.0508 31.9258V31.9492C33.0508 32.0273 35.3125 34.7109 39.8359 40H36.8477C32.4414 34.8672 30.2383 32.2891 30.2383 32.2656V30.707L30.2617 30.6484C30.6523 30.7031 31.1094 30.7305 31.6328 30.7305C34.1016 30.7305 35.6367 29.9297 36.2383 28.3281C36.332 28.0938 36.3789 27.8516 36.3789 27.6016H29.6758C29.6445 27.6016 29.6289 27.5859 29.6289 27.5547C30.3711 26.4766 30.75 25.9375 30.7656 25.9375H36.0859V25.9141C35.7812 25.2969 35.1914 24.8164 34.3164 24.4727C33.6914 24.2695 33.1289 24.168 32.6289 24.168H29.6523V24.1094C30.3711 23.0391 30.7422 22.5039 30.7656 22.5039Z"
                        fill="#515151"
                      />
                    </svg>
                  </div>

                  <div>
                    <p className="text-lg font-pangrammedium font-medium text-primaryBg">
                      Price Drop Alert
                    </p>
                    <p className="text-base leading-5 text-secondarytext font-normal font-pangramregular">
                      Be the first one to know when the price of this product
                      drops!
                    </p>
                  </div>
                </div>
              </DialogTitle>
              <DialogDescription>
                <div className="mt-6">
                  {
                    <PriceDropForm
                      onSubmit={handleSubmit}
                      loading={loading}
                      outError={outError}
                    />
                  }
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}

const PriceDropForm = ({ onSubmit, loading, outError }) => {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({ errors, touched, handleChange }) => (
        <Form className="space-y-4" autoCapitalize="off" id="login_form_pop">
          {/* Name */}
          <div>
            <Label htmlFor="name" className="hidden">
              Name*
            </Label>
            <Input
              id="name"
              name="name"
              placeholder="Name*"
              onChange={(e) => {
                const text = e.target.value.replace(/[^a-zA-Z ]/g, '');
                handleChange('name')(text);
              }}
              className={errors.name && touched.name ? 'border-red-500' : ''}
            />
            {errors.name && touched.name && (
              <p className="text-sm text-red-500 mt-1">{errors.name}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <Label htmlFor="phone" className="hidden">
              Phone*
            </Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Phone*"
              onChange={(e) => {
                const text = e.target.value.replace(/[^0-9]/g, '');
                text.length < 11 && handleChange('phone')(text);
              }}
              className={errors.phone && touched.phone ? 'border-red-500' : ''}
            />
            {errors.phone && touched.phone && (
              <p className="text-sm text-red-500 mt-1">{errors.phone}</p>
            )}
          </div>

          {/* Target Price */}
          <div>
            <Label htmlFor="price" className="hidden">
              Target Price
            </Label>
            <Input
              id="price"
              name="price"
              placeholder="Target Price"
              onChange={(e) => {
                const text = e.target.value.replace(/[^0-9]/g, '');
                text.length < 11 && handleChange('price')(text);
              }}
              className={errors.price && touched.price ? 'border-red-500' : ''}
            />
            {errors.price && touched.price && (
              <p className="text-sm text-red-500 mt-1">{errors.price}</p>
            )}
            {outError && (
              <p className="text-sm text-red-500 mt-1">{outError}</p>
            )}
          </div>

          {/* Submit Button */}
          <div>
            <Button type="submit" variant="ws" disabled={loading}>
              {loading ? 'Submitting...' : 'SUBMIT'}
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};
