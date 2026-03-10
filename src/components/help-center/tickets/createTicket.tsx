import React, { useEffect, useState } from 'react';

import { getCookie } from 'cookies-next';
import TicketList from './TicketList';
import CreateTicketFreshdesk from './createTicketfreshdesk';

interface Props {
  faq: any[];
  orders: any[];
  handleFaq: (val: string) => void;
}

const CreateTicket: React.FC<Props> = ({ orders }) => {
  const [active, setActive] = useState('create');

  const token = getCookie('woodenstreetUserAuthToken');

  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/freshdesk/tickets`,
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();
        setTickets(data?.data);


        // Optional: Dispatch to Redux if needed
        // dispatch(setTickets(data));
      } catch (error) {
        console.error('Error fetching tickets:', error);
      }
    };

    fetchTickets();
  }, [active]);

  return (
    <div className="flex flex-col bg-white rounded-lg shadow-md border border-gray-200 p-3 md:p-6">
      <div className="flex space-x-6 border-b border-gray-200 mb-6">
        {['create', 'view'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`pb-3 text-base font-pangrammedium transition ${active === tab
                ? 'border-b-2 border-primary400 text-primaryBg'
                : 'text-gray-500 hover:text-primary400'
              }`}
          >
            {tab === 'create' ? 'Create Ticket' : 'View Tickets'}
          </button>
        ))}
      </div>

      {active === 'create' ? (
        <CreateTicketFreshdesk orders={orders} />
      ) : (
        <TicketList
          tickets={tickets}
          encode={(str) => btoa(str)}
          replace={(s) => btoa(s)}
        />
      )}
    </div>
  );
};

export default CreateTicket;
