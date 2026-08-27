import { BookingTicket, UserProfile } from '../types';

const STORAGE_KEYS = {
  USER_PROFILE: 'bharatbus_user_profile_v1',
  BOOKINGS: 'bharatbus_bookings_v1',
  OFFLINE_MODE: 'bharatbus_offline_mode_v1',
  FAVOURITE_SEATS: 'bharatbus_fav_seats_v1',
};

export const DEFAULT_USER: UserProfile = {
  id: 'usr_guest_01',
  name: 'Arnav Anand',
  email: 'arnavanand040@gmail.com',
  phone: '+91 98765 43210',
  gender: 'male',
  age: 26,
  favouriteSeatType: 'LOWER_WINDOW_SLEEPER',
  favouriteCoachClass: 'VOLVO_MULTI_AXLE_SLEEPER',
  homeState: 'Delhi (NCT)',
  homeBusStand: 'Maharana Pratap ISBT Kashmere Gate',
  isLoggedIn: false, // will require login screen first as per user prompt
  avatarSeed: 'Arnav',
};

// Pre-seeded sample ticket for instant PNR lookup / offline test
export const SAMPLE_BOOKINGS: BookingTicket[] = [
  {
    pnr: 'BB78923410',
    busId: 'bus-sch-3-delhi-bengaluru',
    busNumber: 'DL-01-AB-7890',
    operatorName: 'IntrCity SmartBus Volvo 9600',
    coachName: 'Volvo 9600 Multi-Axle Premium Sleeper (2+1)',
    coachClass: 'VOLVO_MULTI_AXLE_SLEEPER',
    sourceCity: 'Delhi',
    sourceStand: 'Maharana Pratap ISBT Kashmere Gate',
    sourceState: 'Delhi (NCT)',
    destCity: 'Bengaluru',
    destStand: 'Kempegowda Bus Station (Majestic)',
    destState: 'Karnataka',
    departureDate: new Date().toISOString().split('T')[0],
    departureTime: '19:45',
    arrivalTime: '08:30',
    duration: '12h 45m',
    passengers: [
      { seatId: 'L-W1', seatNumber: 'L1A (Win)', name: 'Arnav Anand', age: 26, gender: 'male', isPrimary: true }
    ],
    boardingPoint: {
      id: 'bp-1-3',
      name: 'Maharana Pratap ISBT Kashmere Gate (Bay #4)',
      landmark: 'Gate #3 Concourse',
      time: '19:45',
      address: 'Kashmere Gate, Delhi',
      contactNumber: '011-23860290',
    },
    droppingPoint: {
      id: 'dp-2-3',
      name: 'Kempegowda Bus Station (Majestic) (Bay #2)',
      landmark: 'Terminal 1 Main Entrance',
      time: '08:30',
      address: 'Majestic, Bengaluru',
    },
    baseFare: 1650,
    taxAmount: 82.5,
    discountAmount: 150,
    insuranceAmount: 15,
    totalAmountPaid: 1597.5,
    paymentMethod: 'UPI (Google Pay)',
    paymentId: 'PAY-UPI-984712093',
    bookedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    status: 'CONFIRMED',
    qrCodeData: 'BHARATBUS|PNR:BB78923410|DL-01-AB-7890|DEL-BLR|SEAT:L1A|ARNAV',
    platformNumber: 'Bay 4',
    savedOffline: true,
  }
];

export function getUserProfile(): UserProfile {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Failed to load user profile', e);
  }
  return DEFAULT_USER;
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed to save user profile', e);
  }
}

export function getBookings(): BookingTicket[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to load bookings', e);
  }
  // Store default sample if empty
  saveBookings(SAMPLE_BOOKINGS);
  return SAMPLE_BOOKINGS;
}

export function saveBookings(bookings: BookingTicket[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
  } catch (e) {
    console.error('Failed to save bookings', e);
  }
}

export function addBooking(ticket: BookingTicket): void {
  const current = getBookings();
  const updated = [ticket, ...current];
  saveBookings(updated);
}

export function generatePNR(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let pnr = 'BB';
  for (let i = 0; i < 8; i++) {
    pnr += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return pnr;
}
