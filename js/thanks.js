// Code Café — Reservation Confirmation Reader
const RESERVATION_STORAGE_KEY = 'codeCafeReservation';

const reservationBox = document.getElementById('reserveation');
const emptyBox = document.getElementById('nonReserveation');
const heading = document.getElementById('thanks-heading');

function formatLocalDate(isoDate) {
  if (!isoDate || !isoDate.includes('-')) return isoDate;
  const [y, m, d] = isoDate.split('-').map(Number);
  const localDate = new Date(y, m - 1, d);
  if (Number.isNaN(localDate.getTime())) return isoDate;
  const dayName = localDate.toLocaleDateString('en-US', { weekday: 'short' });
  return `${dayName} ${d}/${m}/${y}`;
}

function getReservationFromQuery() {
  const params = new URLSearchParams(window.location.search);
  const date = params.get('date');
  const time = params.get('time');
  const guests = params.get('guests');
  const seating = params.get('seating');
  const name = params.get('name');

  if (date && time && guests && seating) {
    return {
      name: name ? name.trim() : '',
      date: formatLocalDate(date),
      time,
      guests,
      seating
    };
  }
  return null;
}

function getReservationFromStorage() {
  try {
    const raw = localStorage.getItem(RESERVATION_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const data = getReservationFromQuery() || getReservationFromStorage();

if (data && data.date && data.time && data.guests && data.seating) {
  emptyBox.hidden = true;
  reservationBox.hidden = false;

  if (data.name) {
    heading.textContent = `Thank you, ${data.name}!`;
  }

  document.getElementById('dis_date').textContent = data.date;
  document.getElementById('dis_time').textContent = data.time;
  document.getElementById('dis_guest').textContent = data.guests;
  document.getElementById('dis_Seating').textContent = data.seating;
} else {
  reservationBox.hidden = true;
  emptyBox.hidden = false;
}
