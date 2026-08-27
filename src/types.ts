export type CoachClass = 
  | 'AC_SLEEPER_2_1' 
  | 'AC_SEATER_2_2' 
  | 'VOLVO_MULTI_AXLE_SLEEPER' 
  | 'EV_LUXURY_COACH' 
  | 'NON_AC_SEATER' 
  | 'RTC_EXPRESS';

export type SeatDeck = 'lower' | 'upper';
export type SeatType = 'sleeper' | 'seater';
export type SeatGender = 'any' | 'female' | 'male';
export type SeatPosition = 'window' | 'aisle' | 'single' | 'double_left' | 'double_right';

export interface Seat {
  id: string; // e.g. "L1", "U5"
  number: string;
  deck: SeatDeck;
  row: number;
  col: number;
  type: SeatType;
  position: SeatPosition;
  price: number;
  basePrice: number;
  isBooked: boolean;
  bookedGender?: SeatGender;
  isFemaleOnly?: boolean;
  isAvailable: boolean;
}

export interface BusOperator {
  id: string;
  name: string;
  type: 'RTC' | 'PRIVATE' | 'EV_FLEET';
  logo?: string;
  rating: number;
  totalRatings: number;
  isVerified: boolean;
  stateCode?: string; // e.g. "DL", "KA", "MH"
}

export interface BoardingPoint {
  id: string;
  name: string;
  landmark: string;
  time: string; // e.g. "21:30"
  address: string;
  contactNumber?: string;
}

export interface DroppingPoint {
  id: string;
  name: string;
  landmark: string;
  time: string; // e.g. "06:15"
  address: string;
}

export interface RestStop {
  name: string;
  type: 'Dinner' | 'Tea & Snacks' | 'Restroom';
  durationMinutes: number;
  time: string;
  amenities: string[];
}

export interface BusRouteSchedule {
  id: string;
  busNumber: string;
  operator: BusOperator;
  coachName: string;
  coachClass: CoachClass;
  sourceCity: string;
  sourceState: string;
  sourceStand: string;
  destCity: string;
  destState: string;
  destStand: string;
  departureTime: string; // e.g. "20:00"
  arrivalTime: string;   // e.g. "06:30"
  duration: string;      // e.g. "10h 30m"
  distanceKm: number;
  baseFare: number;
  currentFare: number;
  surgeMultiplier: number; // e.g. 1.15
  surgeReason?: string;
  availableSeatsCount: number;
  totalSeatsCount: number;
  isFastFilling: boolean;
  amenities: string[];
  boardingPoints: BoardingPoint[];
  droppingPoints: DroppingPoint[];
  restStops: RestStop[];
  seats: Seat[];
  liveStatus?: {
    currentLocation: string;
    latitude: number;
    longitude: number;
    speedKmph: number;
    delayMinutes: number;
    status: 'On Time' | 'Delayed' | 'Departed' | 'Arrived' | 'Boarding';
    lastUpdated: string;
    nextStop: string;
    nextStopEta: string;
    driverName: string;
    driverPhone: string;
  };
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  gender: 'male' | 'female' | 'other';
  age?: number;
  favouriteSeatType: 'LOWER_WINDOW_SLEEPER' | 'UPPER_SINGLE_SLEEPER' | 'FRONT_RECLINER_WINDOW' | 'LOWER_AISLE' | 'ANY';
  favouriteCoachClass: CoachClass | 'ANY';
  homeState: string;
  homeBusStand: string;
  isLoggedIn: boolean;
  avatarSeed?: string;
}

export interface PassengerInfo {
  seatId: string;
  seatNumber: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  isPrimary?: boolean;
}

export interface BookingTicket {
  pnr: string;
  busId: string;
  busNumber: string;
  operatorName: string;
  coachName: string;
  coachClass: CoachClass;
  sourceCity: string;
  sourceStand: string;
  sourceState: string;
  destCity: string;
  destStand: string;
  destState: string;
  departureDate: string; // YYYY-MM-DD
  departureTime: string;
  arrivalTime: string;
  duration: string;
  passengers: PassengerInfo[];
  boardingPoint: BoardingPoint;
  droppingPoint: DroppingPoint;
  baseFare: number;
  taxAmount: number;
  discountAmount: number;
  insuranceAmount: number;
  totalAmountPaid: number;
  paymentMethod: string;
  paymentId: string;
  bookedAt: string;
  status: 'CONFIRMED' | 'IN_TRANSIT' | 'COMPLETED' | 'CANCELLED';
  qrCodeData: string;
  platformNumber?: string;
  savedOffline: boolean;
}

export interface StateBusStandInfo {
  state: string;
  type: 'STATE' | 'UT';
  code: string;
  capital: string;
  rtcName: string;
  rtcFullName: string;
  majorBusStands: {
    name: string;
    city: string;
    code: string;
    enquiryPhone: string;
    platforms: number;
    amenities: string[];
    connectingStates: string[];
  }[];
}
