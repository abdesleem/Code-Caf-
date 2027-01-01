// Code Café — Reservation Form & Live Summary Controller
const RESERVATION_STORAGE_KEY = 'codeCafeReservation';

const form = document.getElementById('form1');
const nameInput = document.getElementById('name');
const timeSelect = document.getElementById('time');
const disTime = document.getElementById('selc_time');
const guestsSelect = document.getElementById('guests');
const disGuest = document.getElementById('dis_guest');
const seatingRadios = document.querySelectorAll('input[name="seating"]');
const disSeating = document.getElementById('dis_Seating');
const dateInput = document.getElementById('date');
const disDate = document.getElementById('dis_date');

// Set minimum selectable date to today (local date)
const today = new Date();
const yyyy = today.getFullYear();
const mm = String(today.getMonth() + 1).padStart(2, '0');
const dd = String(today.getDate()).padStart(2, '0');
dateInput.min = `${yyyy}-${mm}-${dd}`;

function formatLocalDate(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const localDate = new Date(y, m - 1, d);
  const dayName = localDate.toLocaleDateString('en-US', { weekday: 'short' });
  return `${dayName} ${d}/${m}/${y}`;
}

dateInput.addEventListener('change', () => {
  disDate.textContent = dateInput.value ? formatLocalDate(dateInput.value) : 'Choose a date';
});

timeSelect.addEventListener('change', () => {
  disTime.textContent = timeSelect.value || 'Choose a time';
});

guestsSelect.addEventListener('change', () => {
  disGuest.textContent = guestsSelect.value || '1 Person';
});

seatingRadios.forEach((radio) => {
  radio.addEventListener('change', () => {
    disSeating.textContent = radio.value;
  });
});

form.addEventListener('reset', () => {
  setTimeout(() => {
    disDate.textContent = 'Choose a date';
    disTime.textContent = 'Choose a time';
    disGuest.textContent = '1 Person';
    disSeating.textContent = 'Choose a seating area';
  }, 0);
});

form.addEventListener('submit', () => {
  const reservationData = {
    name: nameInput.value.trim(),
    date: disDate.textContent,
    time: disTime.textContent,
    guests: disGuest.textContent,
    seating: disSeating.textContent
  };

  try {
    localStorage.setItem(RESERVATION_STORAGE_KEY, JSON.stringify(reservationData));
  } catch {
    // URL query parameters from GET submission will still carry the data
  }
});
