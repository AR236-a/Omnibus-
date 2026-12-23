import { BookingTicket, UserProfile } from '../types';

const STORAGE_KEYS = {
  USER_PROFILE: 'bharatbus_user_profile_v1',
  BOOKINGS: 'bharatbus_bookings_v1',
  OFFLINE_MODE: 'bharatbus_offline_mode_v1',
  FAVOURITE_SEATS: 'bharatbus_fav_seats_v1',
};

export const DEFAULT_USER: UserProfile = {
  id: 'usr_guest_01',
  name: 'Guest Traveler',
  email: 'guest@bharatbus.in',
  phone: '',
  gender: 'other',
  age: 26,
  role: 'user',
  favouriteSeatType: 'LOWER_WINDOW_SLEEPER',
  favouriteCoachClass: 'VOLVO_MULTI_AXLE_SLEEPER',
  homeState: 'Delhi (NCT)',
  homeBusStand: 'Maharana Pratap ISBT Kashmere Gate',
  isLoggedIn: false,
  isGuest: true,
  avatarSeed: 'Guest',
};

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
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to load bookings', e);
  }
  return [];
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
  const deduped = current.filter((b) => b.pnr !== ticket.pnr);
  saveBookings([ticket, ...deduped]);
}

export function generatePNR(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let pnr = 'BB';
  for (let i = 0; i < 8; i++) {
    pnr += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return pnr;
}
