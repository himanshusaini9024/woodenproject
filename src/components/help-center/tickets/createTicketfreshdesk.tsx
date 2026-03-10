import { Field, Form, Formik, FormikProps } from 'formik';
import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import * as yup from 'yup';

import WsStaticImage from '@/components/common/WsStaticImage';
import { addCoordinatesToImagePath, convertDate } from '@/utils/common';

import { getCookie } from 'cookies-next';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
const WsSelect = dynamic(() => import('@/components/common/WsSelect'));
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));
import { toast } from 'react-toastify';
import { useRouter } from 'next/router';
import WsImage from '@/components/common/WsImage';

interface Props {
  orders: any[];
}
interface FormValues {
  querySel: string;
  orderID: string;
  zendesk_subissue_type: string;
  subject: string;
  description: string;
}
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const initials: any = {
  querySel: '',
  orderID: '',
  zendesk_subissue_type: '',
  subject: '',
  description: '',
};
const validationSchema = yup.object({
  querySel: yup.string().trim().required(' '),
  zendesk_subissue_type: yup.string().trim().required(' '),
  subject: yup.string().required('Subject is required'),
  description: yup.string().required('Description is required'),
});
const supportTopics = [
  { label: 'Delivery Related Concern', value: 'Delivery Related Concern' },
  {
    label: 'Delivered Product - Related concern',
    value: 'Delivered Product - Related concern',
  },
  { label: 'Order Cancellation', value: 'Order Cancellation' },
];

const CreateTicketFreshdesk: React.FC<Props> = ({ orders }) => {
  const router = useRouter();

  const [options, setOptions] = useState([
    { value: '0', label: 'Select Issue type' },
  ]);
  const [handleSubType, setHandleSubType] = useState<any[]>([
    { value: '0', label: 'Select Sub Issue type' },
  ]);

  const [checkedId, setCheckedId] = useState<any>({});

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const options = supportTopics?.map((item) => {
      return { value: item.value, label: item.label };
    });
    setOptions(options);
  }, [supportTopics]);

  const subQueries: any = {
    'Delivery Related Concern': {
      'Order Not Dispatched / Shipped Yet':
        'Order Not Dispatched / Shipped Yet',
      'Delivery Delayed': 'Delivery Delayed',
      'Request to Expedite Delivery': 'Request to Expedite Delivery',
      'Request for Future / Scheduled Delivery':
        'Request for Future / Scheduled Delivery',
      'Out for Delivery – Delivery Refused by Partner':
        'Out for Delivery – Delivery Refused by Partner',
      'Out for Delivery – Unable to Connect with the Delivery Partner':
        'Out for Delivery – Unable to Connect with the Delivery Partner',
      'Out for Delivery – Need Delivery Agent’s Contact Number':
        'Out for Delivery – Need Delivery Agent’s Contact Number',
      'Product Not Delivered but Marked as Delivered':
        'Product Not Delivered but Marked as Delivered',
    },

    'Delivered Product - Related concern': {
      'Delay in Installation': 'Delay in Installation',
      'Damaged / Defective Product Received':
        'Damaged / Defective Product Received',
      'Wrong Product / Specifications Delivered':
        'Wrong Product / Specifications Delivered',
      'Missing Tools or Parts': 'Missing Tools or Parts',
      'Comfort Issue': 'Comfort Issue',
      'Partial Order Delivered': 'Partial Order Delivered',
      'Incorrect Quantity Delivered': 'Incorrect Quantity Delivered',
      'Warranty Claim': 'Warranty Claim',
      'Pickup Related': 'Pickup Related',
      'Refund Related': 'Refund Related',
    },

    'Order Cancellation': {
      'Delivery Delay': 'Delivery Delay',
      'Ordered by Mistake': 'Ordered by Mistake',
      'Found a Cheaper Alternative': 'Found a Cheaper Alternative',
      'Incorrect Item Ordered': 'Incorrect Item Ordered',
      'Request to Change Shipping Address':
        'Request to Change Shipping Address',
      'Request to Update Item Details (Size, Color, Model, etc.)':
        'Request to Update Item Details (Size, Color, Model, etc.)',
      'Duplicate Order Placed': 'Duplicate Order Placed',
    },
  };

  const checkChange = (id: string, i: number) => {
    if (!checkedId?.id || checkedId?.id !== id) {
      setCheckedId({ id, item: i.toString() });
    } else if (checkedId?.id === id) {
      const items = checkedId.item.split(',');
      if (items.includes(i.toString())) {
        if (items.length === 1) setCheckedId({});
        else {
          const it = items.filter((x: string) => x !== i.toString());
          setCheckedId({ id, item: it?.toString() });
        }
      } else {
        items.push(i);
        setCheckedId({ id, item: items.toString() });
      }
    }
  };
  const handleSelect = (selectedOption: any) => {
    const selectedSubQuery = subQueries[selectedOption];

    if (selectedSubQuery) {
      const subTypeOptions = Object.entries(selectedSubQuery).map(
        ([key, value]) => ({
          value: key,
          label: value,
        })
      );
      setHandleSubType(subTypeOptions);
    }
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  const token = getCookie('woodenstreetUserAuthToken');

  const [attachments, setAttachments] = useState<File[]>([]);
  const handleSubmit = async (values: FormValues) => {
    setLoading(true);

    // Validate attachments only if user selected any
    if (attachments.length > 0) {
      const allowedTypes = [
        'image/jpeg',
        'image/png',
        'image/jpg',
        'application/pdf',
      ];
      const maxSize = 15 * 1024 * 1024; // 15 MB

      const invalidFiles = attachments.filter(
        (file) => !allowedTypes.includes(file.type) || file.size > maxSize
      );

      if (invalidFiles.length > 0) {
        const invalidNames = invalidFiles.map((file) =>
          !allowedTypes.includes(file.type)
            ? `${file.name} — invalid type`
            : `${file.name} — exceeds 15 MB`
        );

        toast.error(
          `Some files were rejected:\n\n${invalidNames.join('\n')}\n\nAllowed: JPG, PNG, PDF (≤15MB each)`
        );

        //Stop ticket creation
        setLoading(false);
        return;
      }
    }

    // If no attachments or all valid → proceed
    const selectedOrder = orders.find(
      (order) => order.order_id === checkedId?.id
    );
    const selectedProductIndex = parseInt(checkedId?.item, 10);
    const selectedProductName =
      selectedOrder?.product?.[selectedProductIndex]?.name || '';

    const customFields = {
      cf_order_id: parseInt(checkedId?.id || ''),
      // cf_issue_type: values?.zendesk_subissue_type,
      cf_disposition_l1: values.querySel,
      cf_disposition_l2: values?.zendesk_subissue_type,
      cf_product_name: selectedProductName,
      cf_material_code:
        selectedOrder?.product?.[selectedProductIndex]?.productDetails
          ?.material_code,
      cf_product_category796083:
        selectedOrder?.product?.[selectedProductIndex]?.productDetails
          ?.material_type,
      cf_product_subcategory:
        selectedOrder?.product?.[selectedProductIndex]?.productDetails
          ?.primary_category,
    };

    try {
      const formData = new FormData();
      formData.append('subject', values.subject);
      formData.append('description', values.description);
      formData.append('status', '2');
      formData.append('priority', '1');
      formData.append('custom_fields', JSON.stringify(customFields));
      // formData.append('type', values.querySel);

      if (attachments && attachments.length > 0) {
        for (let i = 0; i < attachments.length; i++) {
          formData.append('attachments', attachments[i]);
        }
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/freshdesk/create-ticket`,
        {
          method: 'POST',
          body: formData,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await res.json();
      if (res.status === 201) {
        toast.success('Ticket created successfully!');
        setAttachments([]);
        const fileInput = document.querySelector(
          'input[type="file"]'
        ) as HTMLInputElement;
        if (fileInput) fileInput.value = '';
        router.push(
          `/help-center/ticket-conversation?ticket_id=${result?.data?.url}`
        );
      } else {
        toast.error(result?.message || 'Failed to create ticket');
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    }

    setLoading(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setAttachments(Array.from(files)); // convert FileList to File[]
    } else {
      setAttachments([]); // if null, reset to empty array
    }
  };

  return (
    <div className="">
      <Formik
        initialValues={initials}
        onSubmit={handleSubmit}
        validationSchema={validationSchema}
      >
        {({ errors, touched, setFieldValue }: FormikProps<FormValues>) => (
          <Form className="md:space-y-6">
            <div className="block md:flex justify-between gap-4">
              <div className="w-full mb-4 md:mb-0">
                <label className="block text-sm font-pangrammedium text-secondarytext mb-2">
                  Select Issue type
                </label>
                <WsSelect
                  options={options}
                  label="Select Issue type"
                  onSelect={(i: any) => {
                    handleSelect(i);
                    setFieldValue('querySel', i);
                  }}
                />
                {errors.querySel && touched.querySel && (
                  <p className="text-sm text-red-600 mt-1">
                    Please select a issue type
                  </p>
                )}
              </div>
              <div className="w-full mb-4 md:mb-0">
                <label className="block text-sm font-pangrammedium text-secondarytext mb-2">
                  Select Sub-Issue Type
                </label>
                <WsSelect
                  options={handleSubType}
                  label="Select Sub issue Type"
                  onSelect={(i: any) =>
                    setFieldValue('zendesk_subissue_type', i)
                  }
                />
                {errors.zendesk_subissue_type &&
                  touched.zendesk_subissue_type && (
                    <p className="text-sm text-red-600 mt-1">
                      Please select a sub-issue type
                    </p>
                  )}
              </div>
            </div>
            <div className="block md:flex justify-between gap-4">
              <div className="w-full mb-4 md:mb-0 ">
                <label className="block text-sm font-pangrammedium text-secondarytext mb-2">
                  Select Your Order ID
                </label>
                <div
                  onClick={toggleSidebar}
                  className="w-full border border-gray-300 rounded-sm h-12 px-3 py-2 bg-white cursor-pointer hover:ring-2 hover:ring-blue-400 transition"
                >
                  {checkedId?.id
                    ? `#${checkedId.id}`
                    : 'Click to select Order ID'}
                </div>
                {errors.orderID && touched.orderID && (
                  <p className="text-sm text-red-600 mt-1">
                    Please select an order ID
                  </p>
                )}
              </div>
              <div className="w-full mb-4 md:mb-0 ">
                <label className="block text-sm font-pangrammedium text-secondarytext mb-2">
                  Subject
                </label>
                <Field
                  name="subject"
                  type="text"
                  placeholder="Enter subject"
                  className={`w-full px-3 py-2 border border-secondary300 h-12 rounded-sm 'border-gray-300`}
                />
                {errors.subject && touched.subject && (
                  <p className="text-sm text-red-600 mt-1">
                    Please enter a subject
                  </p>
                )}
              </div>
            </div>

            <div className="w-full mb-4 md:mb-0">
              <label className="block text-sm font-pangrammedium text-secondarytext mb-2">
                Description
              </label>
              <Field
                as="textarea"
                name="description"
                placeholder="Describe your issue..."
                rows={5}
                className={`w-full px-3 py-2 border rounded-md resize-none  ${
                  errors.description && touched.description
                    ? 'border-red-500'
                    : 'border-gray-300'
                }`}
              />
              {errors.description && touched.description && (
                <p className="text-sm text-red-600 mt-1">
                  Please enter a description
                </p>
              )}
            </div>
            <div className="mb-4 md:mb-0">
              <label className="block text-sm font-pangrammedium text-secondarytext mb-2">
                Attachments
              </label>
              <input
                type="file"
                multiple
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={handleFileChange}
                className="w-full inline-block font-pangrammedium text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:bg-lightgrayColor hover:file:bg-secondary300"
              />
            </div>

            <div className="pt-2">
              <WsButton
                type="submit"
                disabled={loading}
                className="w-auto flex items-center justify-center text-white py-2.5 rounded-md transition font-pangrammedium tracking-wide"
              >
                {loading ? (
                  <>
                    {/* <Image
                      src="/images/help-center/spinner.svg"
                      alt="spinner"
                      height={16}
                      width={16}
                      className="mr-2 animate-spin"
                    /> */}
                    Creating...
                  </>
                ) : (
                  'Create Ticket'
                )}
              </WsButton>
            </div>
          </Form>
        )}
      </Formik>

      <WsSidebar isOpen={isSidebarOpen} onClose={toggleSidebar}>
        <div className=" h-full flex flex-col">
          <div className="flex items-center mb-4">
            <WsStaticImage
              src="/images/account/back.svg"
              alt="Back"
              width={25}
              height={25}
              onClick={toggleSidebar}
              className="cursor-pointer"
            />
            <h2 className="ml-3 text-lg font-pangrammedium text-secondarytext !pt-0">
              Select Order
            </h2>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent pr-2">
            {orders?.map(
              (order: any, i: number) =>
                order.order_status_id === 2 && (
                  <div
                    key={i}
                    className="border rounded-lg p-3 bg-white shadow-sm hover:shadow-md transition"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-sm font-pangrammedium text-secondarytext">
                        Order ID:{' '}
                        <span className="text-blue-600">
                          #{order?.order_id}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        {convertDate(order?.date_added, 'DD/MM/YYYY')}
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {order?.product?.map((item: any, j: number) => (
                        <li
                          key={j}
                          className={`ml-0 flex items-center space-x-3 border-b py-4 hover:bg-blue-50 transition ${
                            checkedId?.id === order?.order_id &&
                            checkedId?.item.split(',').includes(j.toString())
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200'
                          }`}
                        >
                          <input
                            type="checkbox"
                            onChange={() => checkChange(order?.order_id, j)}
                            checked={
                              checkedId?.id === order?.order_id &&
                              checkedId?.item.split(',').includes(j.toString())
                            }
                          />
                          <WsImage
                            src={`${imageBaseUrl}${addCoordinatesToImagePath(
                              item?.productDetails?.image,
                              750,
                              650
                            )}`}
                            alt={item.name}
                            width={50}
                            height={50}
                            className="rounded-md"
                          />
                          <div className="flex-1 text-sm text-secondarytext font-pangrammedium">
                            {item.name}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
            )}
          </div>
        </div>
      </WsSidebar>
    </div>
  );
};

export default CreateTicketFreshdesk;
