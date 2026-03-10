// components/TicketSidebar.tsx

import React from 'react';

interface Attachment {
  id: number;
  name: string;
  attachment_url: string;
  content_type: string;
}
interface customFields {
  cf_order_id?: string;
  cf_product_id?: string;
  cf_material_code?: string;
  cf_product_category796083?: string;
  cf_product_name?: string;
  cf_product_subcategory?: string;
  cf_issue_type?: string;
  cf_sub_issue_type?: string;
  cf_disposition_l1845173?: string;
  cf_disposition_l1?: string;
  cf_disposition_l2?: string;
  cf_disposition_l2142147?: string;
}
interface TicketSidebarProps {
  ticket: {
    id: number;
    subject: string;
    description_text: string;
    status: number;
    status_label: string;
    priority: number;
    created_at: string;
    type?: string;
    custom_fields?: customFields;
  };
  attachments: Attachment[];
}

const TicketSidebar: React.FC<TicketSidebarProps> = ({ ticket }) => {
  return (
    <div className="rounded-lg border border-gray-200 bg-white sticky top-0  ">
      <div className="border-b bg-blue-50  rounded-tl-lg rounded-tr-lg border-secondary200 p-4">
        <h2 className="text-base font-pangrammedium tracking-wide text-secondarytext">
          Ticket Details
        </h2>
      </div>
      <ul className="divide-y divide-gray-100 py-3">
        <li className=" py-2.5 px-3 font-pangramregular tracking-wide">
          <span className="text-sm text-secondarytext ">Order Id</span>
          <span className=" text-xs text-secondary600 block ">
            {ticket?.custom_fields?.cf_order_id ?? 'N/A'}
          </span>
        </li>
        <li className=" py-2.5 px-3 font-pangramregular tracking-wide">
          <span className="text-sm text-secondarytext ">Product Name</span>
          <span className=" text-xs text-secondary600 block ">
            {ticket?.custom_fields?.cf_product_name ?? 'N/A'}
          </span>
        </li>
        <li className=" py-2.5 px-3 font-pangramregular tracking-wide">
          <span className="text-sm text-secondarytext ">Issue Type</span>
          <span className=" text-xs text-secondary600 block ">
            {ticket?.custom_fields?.cf_disposition_l1845173 ||
              ticket?.custom_fields?.cf_disposition_l1 ||
              ticket?.type ||
              'N/A'}
          </span>
        </li>
        <li className=" py-2.5 px-3 font-pangramregular tracking-wide">
          <span className="text-sm text-secondarytext ">Sub Issue Type</span>
          <span className=" text-xs text-secondary600 block ">
            {ticket?.custom_fields?.cf_disposition_l2142147 ||
              ticket?.custom_fields?.cf_disposition_l2 ||
              ticket?.custom_fields?.cf_issue_type ||
              'N/A'}
          </span>
        </li>

        {/* <li className=" py-2.5">
          <span className="text-sm text-gray-500 ">
            Created
          </span>
          <span className="text-sm block text-gray-700 ">
            {new Date(ticket.created_at).toLocaleString()}
          </span>
        </li> */}
        <li className=" py-2.5 px-3 font-pangramregular tracking-wide">
          <span className="text-sm text-secondarytext ">Status</span>
          <span className=" text-xs text-secondary600 block ">
            {ticket.status_label}
          </span>
        </li>
      </ul>
    </div>
  );
};

export default TicketSidebar;
