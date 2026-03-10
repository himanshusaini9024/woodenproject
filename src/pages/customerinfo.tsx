import { setLoggedUserDetails } from '@/services/userService';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

export default function CustomerInfo() {
  const router = useRouter();
  const { cx_id, t_id } = router.query;

  useEffect(() => {
    const fetchData = async () => {
      if (cx_id && t_id) {
        try {
          const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/customerinfo?cx_id=${cx_id}&t_id=${t_id}`,
            {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
              },
            }
          );

          const data = await res.json();

          if (!res.ok) throw new Error(data.message || 'Something went wrong');

          if (data.code === 200) {
            setLoggedUserDetails(data);
            router.push(
              `${process.env.NEXT_PUBLIC_BASE_URL}/help-center/ticket-conversation?ticketId=${t_id}`
            );
          } else {
            router.push('/home');

            throw new Error(data.message || 'Invalid response from server');
          }
        } catch (err) {
          router.push('/home');
        }
      }
    };

    fetchData();
  }, [cx_id, t_id]);

  return <p>Processing...</p>;
}
