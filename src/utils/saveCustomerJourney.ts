export const saveCustomerJourney = (id: string, type: string) => {
  const currentJourney = JSON.parse(
    sessionStorage.getItem('customerJourney') || '[]'
  );

  const dateIST = new Date()
    .toLocaleString('en-GB', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    })
    .replace(',', '');

  const [d, m, yAndTime] = dateIST.split('/');
  const [y, time] = yAndTime.split(' ');
  const formattedDate = `${y}-${m}-${d} ${time}`;

  currentJourney.push({
    id,
    type,
    date: formattedDate,
  });

  sessionStorage.setItem('customerJourney', JSON.stringify(currentJourney));
};
