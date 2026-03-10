'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { convertDate } from '@/utils/common';

interface TicketListProps {
  tickets: any[];
  encode: (value: any) => string;
  replace: (value: string) => string;
}

const TicketList: React.FC<TicketListProps> = ({ tickets }) => {
  const capitalizeWords = (str: string) => {
    return str
      ?.split(' ')
      ?.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      ?.join(' ');
  };
  return (
    <div className="relative w-full overflow-x-auto rounded-xl border border-gray-200 shadow-sm bg-white">
      <div className="max-h-[70vh] overflow-y-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead className="sticky top-0 bg-gray-100 text-gray-700 shadow-sm z-10">
            <tr>
              <th className="px-6 py-3 font-normal font-pangrammedium text-darkColor">
                Sr. No.
              </th>
              <th className="px-6 py-3 font-normal font-pangrammedium text-darkColor">
                Subject
              </th>
              <th className="px-6 py-3 font-normal font-pangrammedium text-darkColor">
                Status
              </th>
              <th className="px-6 py-3 font-normal font-pangrammedium text-darkColor">
                Create Date
              </th>
              <th className="px-6 py-3  font-normal font-pangrammedium text-center text-darkColor">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {tickets?.length > 0 ? (
              tickets.map((ticket, index) => (
                <tr
                  key={ticket.id}
                  className="even:bg-gray-50 hover:bg-gray-100 transition-colors duration-150"
                >
                  <td className="px-6 py-3 font-medium text-gray-800">
                    {index + 1}
                  </td>
                  <td className="px-6 py-3 capitalize text-gray-800">
                    {capitalizeWords(ticket.subject)}
                  </td>
                  <td
                    className={`px-6 py-3 font-medium capitalize ${
                      ticket.status_label?.toLowerCase() === 'open'
                        ? 'text-blue-600'
                        : ticket.status_label?.toLowerCase() === 'resolved' ||
                            ticket.status_label?.toLowerCase() === 'closed'
                          ? 'text-green-600'
                          : 'text-gray-600'
                    }`}
                  >
                    {ticket.status_label}
                  </td>
                  <td className="px-6 py-3 text-gray-600">
                    {convertDate(
                      ticket?.custom_fields?.cf_created_at || ticket.created_at
                    )}
                  </td>
                  <td className="px-6 py-3 text-center">
                    <Link
                      href={`./ticket-conversation?ticket_id=${ticket.url}`}
                      className="inline-block p-1 hover:scale-110 transition-transform"
                    >
                      <Image
                        src="/images/help-center/view.svg"
                        alt="View"
                        width={20}
                        height={20}
                      />
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-6 text-gray-500 bg-gray-50"
                >
                  No tickets found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TicketList;
