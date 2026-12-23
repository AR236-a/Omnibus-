import { User as FirebaseUser } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  onSnapshot,
  Unsubscribe,
} from 'firebase/firestore';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import {
  BookingTicket,
  FirestoreRoute,
  FleetAlert,
  UserProfile,
  UserRole,
} from '../types';
import { getCityCoords, interpolateLatLng } from '../data/cityCoordinates';
import { sanitizeId } from '../utils/validation';

const INITIAL_SEED_ROUTES: Array<
  Omit<FirestoreRoute, 'createdAt' | 'updatedAt' | 'liveLat' | 'liveLng'> & { progress: number }
> = [
  {
    id: 'rt-del-blr-volvo',
    busNumber: 'DL-01-BB-9600',
    operatorName: 'IntrCity SmartBus Volvo 9600',
    operatorType: 'PRIVATE',
    operatorRating: 4.8,
    coachName: 'Volvo 9600 Multi-Axle Premium Sleeper (2+1)',
    coachClass: 'VOLVO_MULTI_AXLE_SLEEPER',
    sourceCity: 'Delhi',
    sourceState: 'Delhi (NCT)',
    sourceStand: 'Maharana Pratap ISBT Kashmere Gate',
    destCity: 'Bengaluru',
    destState: 'Karnataka',
    destStand: 'Kempegowda Bus Station (Majestic)',
    departureTime: '19:45',
    arrivalTime: '08:30',
    duration: '36h 45m',
    distanceKm: 2150,
    baseFare: 2650,
    surgeMultiplier: 1.12,
    currentFare: 2970,
    surgeReason: 'Peak weekend corridor',
    totalSeatsCount: 36,
    active: true,
    amenities: ['WiFi', 'Live GPS Tracking', '220V Charging', 'Blanket & Pillow', 'CCTV Security'],
    liveSpeedKmph: 76,
    delayMinutes: 0,
    liveStatus: 'On Time',
    nextStop: 'Nagpur Bypass Expressway Plaza',
    nextStopEta: '24 mins',
    driverName: 'Rajesh Kumar',
    driverPhone: '+91 98765 43210',
    progress: 0.44,
  },
  {
    id: 'rt-del-mnl-ev',
    busNumber: 'HR-55-EV-2026',
    operatorName: 'NueGo Electric Luxury',
    operatorType: 'EV_FLEET',
    operatorRating: 4.9,
    coachName: 'NueGo 100% Electric AC Sleeper (2+1)',
    coachClass: 'EV_LUXURY_COACH',
    sourceCity: 'Delhi',
    sourceState: 'Delhi (NCT)',
    sourceStand: 'Maharana Pratap ISBT Kashmere Gate',
    destCity: 'Manali',
    destState: 'Himachal Pradesh',
    destStand: 'HRTC Volvo Bus Stand Manali',
    departureTime: '20:30',
    arrivalTime: '08:15',
    duration: '11h 45m',
    distanceKm: 535,
    baseFare: 1450,
    surgeMultiplier: 1.0,
    currentFare: 1450,
    surgeReason: 'Standard Base Fare',
    totalSeatsCount: 36,
    active: true,
    amenities: ['Zero Emission EV', 'Air Purifier', 'USB-C Fast Charging', 'Emergency SOS'],
    liveSpeedKmph: 64,
    delayMinutes: 0,
    liveStatus: 'On Time',
    nextStop: 'Chandigarh Tribune Chowk Halt',
    nextStopEta: '18 mins',
    driverName: 'Vikram Singh',
    driverPhone: '+91 98112 33445',
    progress: 0.38,
  },
  {
    id: 'rt-mum-goa-bb',
    busNumber: 'MH-04-GT-4421',
    operatorName: 'MSRTC Shivneri Luxury',
    operatorType: 'RTC',
    operatorRating: 4.7,
    coachName: 'BharatBenz Luxury AC Sleeper (2+1)',
    coachClass: 'AC_SLEEPER_2_1',
    sourceCity: 'Mumbai',
    sourceState: 'Maharashtra',
    sourceStand: 'Dadar East TT Circle Hub',
    destCity: 'Goa',
    destState: 'Goa',
    destStand: 'KTCL Kadamba Bus Stand Panaji',
    departureTime: '21:15',
    arrivalTime: '07:45',
    duration: '10h 30m',
    distanceKm: 590,
    baseFare: 1320,
    surgeMultiplier: 1.18,
    currentFare: 1560,
    surgeReason: 'Coastal getaway surge',
    totalSeatsCount: 36,
    active: true,
    amenities: ['Individual AC Vents', 'Reading Lamp', 'Charging Port', 'Air Suspension'],
    liveSpeedKmph: 71,
    delayMinutes: 15,
    liveStatus: 'Delayed',
    nextStop: 'Kolhapur NH-48 Rest Court',
    nextStopEta: '32 mins',
    driverName: 'Sandeep Patil',
    driverPhone: '+91 97654 11223',
    progress: 0.56,
  },
  {
    id: 'rt-blr-hyd-v',
    busNumber: 'KA-01-F-8840',
    operatorName: 'KSRTC Airavat Club Class',
    operatorType: 'RTC',
    operatorRating: 4.8,
    coachName: 'Volvo 9600 Multi-Axle Premium Sleeper (2+1)',
    coachClass: 'VOLVO_MULTI_AXLE_SLEEPER',
    sourceCity: 'Bengaluru',
    sourceState: 'Karnataka',
    sourceStand: 'Kempegowda Bus Station (Majestic)',
    destCity: 'Hyderabad',
    destState: 'Telangana',
    destStand: 'Mahatma Gandhi Bus Station (MGBS)',
    departureTime: '22:00',
    arrivalTime: '06:45',
    duration: '8h 45m',
    distanceKm: 575,
    baseFare: 1180,
    surgeMultiplier: 1.05,
    currentFare: 1240,
    surgeReason: 'Overnight express demand',
    totalSeatsCount: 36,
    active: true,
    amenities: ['Live GPS Tracking', 'Blanket & Pillow', 'WiFi', 'Snack Box'],
    liveSpeedKmph: 82,
    delayMinutes: 0,
    liveStatus: 'On Time',
    nextStop: 'Anantapur Expressway Toll',
    nextStopEta: '14 mins',
    driverName: 'Manoj Gowda',
    driverPhone: '+91 98450 77889',
    progress: 0.62,
  },
  {
    id: 'rt-jai-del-ev',
    busNumber: 'RJ-14-EV-7712',
    operatorName: 'RSRTC Volvo Gold Line',
    operatorType: 'RTC',
    operatorRating: 4.6,
    coachName: 'Scania Metrolink AC Semi-Sleeper Recliner (2+2)',
    coachClass: 'AC_SEATER_2_2',
    sourceCity: 'Jaipur',
    sourceState: 'Rajasthan',
    sourceStand: 'Sindhi Camp Central Bus Stand',
    destCity: 'Delhi',
    destState: 'Delhi (NCT)',
    destStand: 'Maharana Pratap ISBT Kashmere Gate',
    departureTime: '07:00',
    arrivalTime: '12:30',
    duration: '5h 30m',
    distanceKm: 280,
    baseFare: 760,
    surgeMultiplier: 1.0,
    currentFare: 760,
    surgeReason: 'Standard Base Fare',
    totalSeatsCount: 40,
    active: true,
    amenities: ['Ergonomic Pushback Seats', 'AC Vents', 'Charging Sockets'],
    liveSpeedKmph: 78,
    delayMinutes: 0,
    liveStatus: 'On Time',
    nextStop: 'Manesar Express Toll Gate',
    nextStopEta: '21 mins',
    driverName: 'Harish Meena',
    driverPhone: '+91 94140 55661',
    progress: 0.68,
  },
  {
    id: 'rt-chn-blr-sc',
    busNumber: 'TN-01-N-3309',
    operatorName: 'TNSTC Ultra Deluxe AC',
    operatorType: 'RTC',
    operatorRating: 4.5,
    coachName: 'Scania Metrolink AC Semi-Sleeper Recliner (2+2)',
    coachClass: 'AC_SEATER_2_2',
    sourceCity: 'Chennai',
    sourceState: 'Tamil Nadu',
    sourceStand: 'CMBT Koyambedu Bus Terminus',
    destCity: 'Bengaluru',
    destState: 'Karnataka',
    destStand: 'Kempegowda Bus Station (Majestic)',
    departureTime: '14:30',
    arrivalTime: '20:45',
    duration: '6h 15m',
    distanceKm: 350,
    baseFare: 690,
    surgeMultiplier: 1.1,
    currentFare: 760,
    surgeReason: 'Afternoon fast-filling corridor',
    totalSeatsCount: 40,
    active: true,
    amenities: ['Individual Footrest', 'AC Vents', 'Music System', 'Live GPS Tracking'],
    liveSpeedKmph: 69,
    delayMinutes: 8,
    liveStatus: 'Delayed',
    nextStop: 'Krishnagiri Highway Junction',
    nextStopEta: '19 mins',
    driverName: 'Karthik Rajan',
    driverPhone: '+91 94440 22119',
    progress: 0.48,
  },
  {
    id: 'rt-kol-slg-bb',
    busNumber: 'WB-02-SB-1180',
    operatorName: 'WBTC Royal Cruiser',
    operatorType: 'RTC',
    operatorRating: 4.4,
    coachName: 'BharatBenz Luxury AC Sleeper (2+1)',
    coachClass: 'AC_SLEEPER_2_1',
    sourceCity: 'Kolkata',
    sourceState: 'West Bengal',
    sourceStand: 'Esplanade Central Bus Terminus',
    destCity: 'Siliguri',
    destState: 'West Bengal',
    destStand: 'Tenzing Norgay Central Bus Terminus',
    departureTime: '19:00',
    arrivalTime: '06:30',
    duration: '11h 30m',
    distanceKm: 560,
    baseFare: 1150,
    surgeMultiplier: 1.0,
    currentFare: 1150,
    surgeReason: 'Standard Base Fare',
    totalSeatsCount: 36,
    active: true,
    amenities: ['Individual AC Vents', 'Charging Port', 'Luggage Boot', 'Emergency SOS'],
    liveSpeedKmph: 61,
    delayMinutes: 0,
    liveStatus: 'Boarding',
    nextStop: 'Krishnanagar NH-12 Toll',
    nextStopEta: '40 mins',
    driverName: 'Subrata Das',
    driverPhone: '+91 98300 44321',
    progress: 0.14,
  },
  {
    id: 'rt-pat-lko-ex',
    busNumber: 'BR-01-PB-5504',
    operatorName: 'UPSRTC Janrath AC Express',
    operatorType: 'RTC',
    operatorRating: 4.3,
    coachName: 'State Superfast Non-Stop Express',
    coachClass: 'RTC_EXPRESS',
    sourceCity: 'Patna',
    sourceState: 'Bihar',
    sourceStand: 'ISBT Patliputra (Bairiya)',
    destCity: 'Lucknow',
    destState: 'Uttar Pradesh',
    destStand: 'Alambagh Interstate Bus Terminal',
    departureTime: '18:15',
    arrivalTime: '05:00',
    duration: '10h 45m',
    distanceKm: 540,
    baseFare: 820,
    surgeMultiplier: 1.0,
    currentFare: 820,
    surgeReason: 'Standard Base Fare',
    totalSeatsCount: 40,
    active: true,
    amenities: ['Punctual Departure', 'Luggage Rack', 'Conductor Assistance'],
    liveSpeedKmph: 66,
    delayMinutes: 0,
    liveStatus: 'On Time',
    nextStop: 'Purvanchal Expressway Exit',
    nextStopEta: '27 mins',
    driverName: 'Anil Yadav',
    driverPhone: '+91 94310 99881',
    progress: 0.35,
  },
  // ===== JHARKHAND STARTER CORRIDORS =====
  {
    id: 'rt-rnc-jsr-ac',
    busNumber: 'JH-01-BE-3301',
    operatorName: 'JSRTC Birsa Express AC',
    operatorType: 'RTC',
    operatorRating: 4.7,
    coachName: 'Volvo 9600 Multi-Axle AC Seater (2+2)',
    coachClass: 'AC_SEATER_2_2',
    sourceCity: 'Ranchi',
    sourceState: 'Jharkhand',
    sourceStand: 'Birsa Munda Bus Terminal (Khadgarha)',
    destCity: 'Jamshedpur',
    destState: 'Jharkhand',
    destStand: 'Jamshedpur Mango Bus Terminus',
    departureTime: '06:30',
    arrivalTime: '09:30',
    duration: '3h 00m',
    distanceKm: 135,
    baseFare: 340,
    surgeMultiplier: 1.0,
    currentFare: 340,
    surgeReason: 'Standard Base Fare',
    totalSeatsCount: 40,
    active: true,
    amenities: ['Live GPS Tracking', 'AC Vents', 'Charging Port', 'Emergency SOS'],
    liveSpeedKmph: 66,
    delayMinutes: 0,
    liveStatus: 'On Time',
    nextStop: 'Tamar NH-33 Toll Plaza',
    nextStopEta: '24 mins',
    driverName: 'Mahesh Oraon',
    driverPhone: '+91 94311 22334',
    progress: 0.45,
  },
  {
    id: 'rt-rnc-dhn-ev',
    busNumber: 'JH-10-EV-4402',
    operatorName: 'NueGo Electric Luxury',
    operatorType: 'EV_FLEET',
    operatorRating: 4.8,
    coachName: 'NueGo 100% Electric AC Sleeper (2+1)',
    coachClass: 'EV_LUXURY_COACH',
    sourceCity: 'Ranchi',
    sourceState: 'Jharkhand',
    sourceStand: 'Birsa Munda Bus Terminal (Khadgarha)',
    destCity: 'Dhanbad',
    destState: 'Jharkhand',
    destStand: 'Dhanbad Bartand Bus Stand',
    departureTime: '08:00',
    arrivalTime: '12:00',
    duration: '4h 00m',
    distanceKm: 162,
    baseFare: 420,
    surgeMultiplier: 1.05,
    currentFare: 440,
    surgeReason: 'Morning commuter demand',
    totalSeatsCount: 36,
    active: true,
    amenities: ['Zero Emission EV', 'Quiet Cabin', 'USB-C Fast Charging', 'Live GPS Tracking'],
    liveSpeedKmph: 62,
    delayMinutes: 0,
    liveStatus: 'On Time',
    nextStop: 'Chas Bypass Junction',
    nextStopEta: '30 mins',
    driverName: 'Santosh Mahato',
    driverPhone: '+91 94313 55667',
    progress: 0.52,
  },
  {
    id: 'rt-rnc-bok-ex',
    busNumber: 'JH-09-BS-1108',
    operatorName: 'JSRTC Birsa Express AC',
    operatorType: 'RTC',
    operatorRating: 4.6,
    coachName: 'State Superfast Non-Stop Express',
    coachClass: 'RTC_EXPRESS',
    sourceCity: 'Ranchi',
    sourceState: 'Jharkhand',
    sourceStand: 'Birsa Munda Bus Terminal (Khadgarha)',
    destCity: 'Bokaro Steel City',
    destState: 'Jharkhand',
    destStand: 'Bokaro Naya More Bus Stand',
    departureTime: '10:30',
    arrivalTime: '13:15',
    duration: '2h 45m',
    distanceKm: 112,
    baseFare: 260,
    surgeMultiplier: 1.0,
    currentFare: 260,
    surgeReason: 'Standard Base Fare',
    totalSeatsCount: 40,
    active: true,
    amenities: ['Punctual Departure', 'Luggage Rack', 'Live GPS Tracking'],
    liveSpeedKmph: 60,
    delayMinutes: 0,
    liveStatus: 'On Time',
    nextStop: 'Ramgarh Cantt NH Bypass',
    nextStopEta: '20 mins',
    driverName: 'Birendra Thakur',
    driverPhone: '+91 94315 88990',
    progress: 0.38,
  },
  {
    id: 'rt-rnc-dgh-sl',
    busNumber: 'JH-15-BD-7860',
    operatorName: 'IntrCity SmartBus Volvo 9600',
    operatorType: 'PRIVATE',
    operatorRating: 4.8,
    coachName: 'BharatBenz Luxury AC Sleeper (2+1)',
    coachClass: 'AC_SLEEPER_2_1',
    sourceCity: 'Ranchi',
    sourceState: 'Jharkhand',
    sourceStand: 'Birsa Munda Bus Terminal (Khadgarha)',
    destCity: 'Deoghar',
    destState: 'Jharkhand',
    destStand: 'Deoghar ISBT (Baagh Mara)',
    departureTime: '21:00',
    arrivalTime: '03:30',
    duration: '6h 30m',
    distanceKm: 256,
    baseFare: 690,
    surgeMultiplier: 1.1,
    currentFare: 760,
    surgeReason: 'Baba Dham pilgrim corridor',
    totalSeatsCount: 36,
    active: true,
    amenities: ['Individual AC Vents', 'Reading Lamp', 'Charging Port', 'Blanket & Pillow'],
    liveSpeedKmph: 68,
    delayMinutes: 10,
    liveStatus: 'Delayed',
    nextStop: 'Giridih Bypass Rest Stop',
    nextStopEta: '35 mins',
    driverName: 'Prakash Mandal',
    driverPhone: '+91 94317 44556',
    progress: 0.42,
  },
  {
    id: 'rt-rnc-pat-bb',
    busNumber: 'JH-01-RP-9904',
    operatorName: 'BSRTC Rajdhani AC Express',
    operatorType: 'RTC',
    operatorRating: 4.5,
    coachName: 'BharatBenz Luxury AC Sleeper (2+1)',
    coachClass: 'AC_SLEEPER_2_1',
    sourceCity: 'Ranchi',
    sourceState: 'Jharkhand',
    sourceStand: 'Birsa Munda Bus Terminal (Khadgarha)',
    destCity: 'Patna',
    destState: 'Bihar',
    destStand: 'Pataliputra Bus Terminal (ISBT Bairiya)',
    departureTime: '22:15',
    arrivalTime: '06:00',
    duration: '7h 45m',
    distanceKm: 332,
    baseFare: 780,
    surgeMultiplier: 1.08,
    currentFare: 840,
    surgeReason: 'Overnight interstate demand',
    totalSeatsCount: 36,
    active: true,
    amenities: ['Individual AC Vents', 'Live GPS Tracking', 'Charging Port', 'Air Suspension'],
    liveSpeedKmph: 69,
    delayMinutes: 0,
    liveStatus: 'On Time',
    nextStop: 'Hazaribagh Kora Terminal Halt',
    nextStopEta: '26 mins',
    driverName: 'Ramesh Verma',
    driverPhone: '+91 94319 66778',
    progress: 0.31,
  },
  {
    id: 'rt-jsr-kol-v',
    busNumber: 'JH-05-TC-6620',
    operatorName: 'WBTC Royal Cruiser AC Volvo',
    operatorType: 'RTC',
    operatorRating: 4.6,
    coachName: 'Volvo 9600 Multi-Axle Premium Sleeper (2+1)',
    coachClass: 'VOLVO_MULTI_AXLE_SLEEPER',
    sourceCity: 'Jamshedpur',
    sourceState: 'Jharkhand',
    sourceStand: 'Jamshedpur Mango Bus Terminus',
    destCity: 'Kolkata',
    destState: 'West Bengal',
    destStand: 'Esplanade Central Bus Terminus (Dharmatala)',
    departureTime: '23:00',
    arrivalTime: '05:15',
    duration: '6h 15m',
    distanceKm: 285,
    baseFare: 820,
    surgeMultiplier: 1.0,
    currentFare: 820,
    surgeReason: 'Standard Base Fare',
    totalSeatsCount: 36,
    active: true,
    amenities: ['WiFi', 'Live GPS Tracking', '220V Charging', 'Blanket & Pillow', 'CCTV Security'],
    liveSpeedKmph: 72,
    delayMinutes: 0,
    liveStatus: 'On Time',
    nextStop: 'Kharagpur NH-16 Toll Gate',
    nextStopEta: '28 mins',
    driverName: 'Dipak Chatterjee',
    driverPhone: '+91 98312 11009',
    progress: 0.5,
  },
];

export const STARTER_ROUTE_COUNT = INITIAL_SEED_ROUTES.length;

const inFlightUserProfiles = new Map<string, Promise<UserProfile>>();

function mapUserDocToProfile(data: Record<string, unknown>, fbUser: FirebaseUser): UserProfile {
  return {
    id: String(data.uid || fbUser.uid),
    name: String(data.name || fbUser.displayName || 'Passenger'),
    email: String(data.email || fbUser.email || ''),
    phone: String(data.phone || ''),
    gender: (data.gender as UserProfile['gender']) || 'other',
    age: typeof data.age === 'number' ? data.age : undefined,
    role: (data.role as UserRole) || 'user',
    favouriteSeatType:
      (data.favouriteSeatType as UserProfile['favouriteSeatType']) || 'LOWER_WINDOW_SLEEPER',
    favouriteCoachClass:
      (data.favouriteCoachClass as UserProfile['favouriteCoachClass']) ||
      'VOLVO_MULTI_AXLE_SLEEPER',
    homeState: String(data.homeState || 'Delhi (NCT)'),
    homeBusStand: String(data.homeBusStand || 'Maharana Pratap ISBT Kashmere Gate'),
    isLoggedIn: true,
    isGuest: false,
    avatarUrl: String(data.avatarUrl || fbUser.photoURL || ''),
    avatarSeed: String(data.name || 'Passenger'),
  };
}

export async function ensureUserProfile(fbUser: FirebaseUser): Promise<UserProfile> {
  const existingPromise = inFlightUserProfiles.get(fbUser.uid);
  if (existingPromise) {
    return existingPromise;
  }

  const task = (async (): Promise<UserProfile> => {
    const path = `users/${fbUser.uid}`;
    const ref = doc(db, 'users', fbUser.uid);

    try {
      const snap = await getDoc(ref);
      if (snap.exists()) {
        return mapUserDocToProfile(snap.data(), fbUser);
      }

      const isBootstrappedAdmin =
        Boolean(fbUser.emailVerified) &&
        fbUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();

      const newProfilePayload = {
        uid: fbUser.uid,
        name: (fbUser.displayName || fbUser.email?.split('@')[0] || 'Passenger').slice(0, 120),
        email: fbUser.email || '',
        phone: fbUser.phoneNumber || '',
        gender: 'other' as const,
        role: isBootstrappedAdmin ? ('admin' as const) : ('user' as const),
        favouriteSeatType: 'LOWER_WINDOW_SLEEPER' as const,
        favouriteCoachClass: 'VOLVO_MULTI_AXLE_SLEEPER' as const,
        homeState: 'Delhi (NCT)',
        homeBusStand: 'Maharana Pratap ISBT Kashmere Gate',
        avatarUrl: (fbUser.photoURL || '').slice(0, 500),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      try {
        await setDoc(ref, newProfilePayload);
      } catch (writeErr) {
        // Another tab/listener may have created the doc right between getDoc and setDoc.
        const retrySnap = await getDoc(ref).catch(() => null);
        if (retrySnap?.exists()) {
          return mapUserDocToProfile(retrySnap.data(), fbUser);
        }
        throw writeErr;
      }

      return {
        id: newProfilePayload.uid,
        name: newProfilePayload.name,
        email: newProfilePayload.email,
        phone: newProfilePayload.phone,
        gender: newProfilePayload.gender,
        role: newProfilePayload.role,
        favouriteSeatType: newProfilePayload.favouriteSeatType,
        favouriteCoachClass: newProfilePayload.favouriteCoachClass,
        homeState: newProfilePayload.homeState,
        homeBusStand: newProfilePayload.homeBusStand,
        isLoggedIn: true,
        isGuest: false,
        avatarUrl: newProfilePayload.avatarUrl,
        avatarSeed: newProfilePayload.name,
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  })();

  inFlightUserProfiles.set(fbUser.uid, task);
  try {
    return await task;
  } finally {
    inFlightUserProfiles.delete(fbUser.uid);
  }
}

export async function updateUserProfileInFirestore(
  uid: string,
  updates: Partial<
    Pick<
      UserProfile,
      | 'name'
      | 'phone'
      | 'gender'
      | 'age'
      | 'favouriteSeatType'
      | 'favouriteCoachClass'
      | 'homeState'
      | 'homeBusStand'
    >
  >
): Promise<void> {
  const path = `users/${uid}`;
  try {
    const cleanPayload: Record<string, unknown> = {
      updatedAt: serverTimestamp(),
    };
    if (updates.name !== undefined) cleanPayload.name = updates.name.trim().slice(0, 120);
    if (updates.phone !== undefined) cleanPayload.phone = updates.phone.trim().slice(0, 32);
    if (updates.gender !== undefined) cleanPayload.gender = updates.gender;
    if (updates.age !== undefined && Number.isFinite(updates.age)) {
      cleanPayload.age = Math.max(1, Math.min(120, Math.round(updates.age)));
    }
    if (updates.favouriteSeatType !== undefined) {
      cleanPayload.favouriteSeatType = updates.favouriteSeatType;
    }
    if (updates.favouriteCoachClass !== undefined) {
      cleanPayload.favouriteCoachClass = updates.favouriteCoachClass;
    }
    if (updates.homeState !== undefined) cleanPayload.homeState = updates.homeState.slice(0, 100);
    if (updates.homeBusStand !== undefined) {
      cleanPayload.homeBusStand = updates.homeBusStand.slice(0, 200);
    }
    await updateDoc(doc(db, 'users', uid), cleanPayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function listAllUsers(): Promise<UserProfile[]> {
  const path = 'users';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: data.uid || d.id,
        name: data.name || 'Passenger',
        email: data.email || '',
        phone: data.phone || '',
        gender: data.gender || 'other',
        age: data.age,
        role: (data.role as UserRole) || 'user',
        favouriteSeatType: data.favouriteSeatType || 'ANY',
        favouriteCoachClass: data.favouriteCoachClass || 'ANY',
        homeState: data.homeState || '',
        homeBusStand: data.homeBusStand || '',
        isLoggedIn: false,
        avatarUrl: data.avatarUrl || '',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateUserRole(targetUid: string, role: UserRole): Promise<void> {
  const path = `users/${targetUid}`;
  try {
    await updateDoc(doc(db, 'users', targetUid), {
      role,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function listRoutes(): Promise<FirestoreRoute[]> {
  const path = 'routes';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => ({ ...(d.data() as FirestoreRoute), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export function subscribeRoutes(
  onUpdate: (routes: FirestoreRoute[]) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  const path = 'routes';
  const q = query(collection(db, path), limit(100));
  return onSnapshot(
    q,
    (snap) => {
      onUpdate(snap.docs.map((d) => ({ ...(d.data() as FirestoreRoute), id: d.id })));
    },
    (error) => {
      if (onError) onError(error);
      else console.error('Routes subscription failed:', error);
    }
  );
}

export async function syncMissingStarterRoutes(): Promise<number> {
  try {
    const existingSnap = await getDocs(query(collection(db, 'routes'), limit(200)));
    const existingIds = new Set(existingSnap.docs.map((d) => d.id));
    const missing = INITIAL_SEED_ROUTES.filter((r) => !existingIds.has(r.id));
    if (missing.length === 0) return 0;

    const batch = writeBatch(db);
    for (const r of missing) {
      const { progress, ...rest } = r;
      const src = getCityCoords(r.sourceCity);
      const dst = getCityCoords(r.destCity);
      const live = interpolateLatLng(src, dst, progress);
      batch.set(doc(db, 'routes', r.id), {
        ...rest,
        sourceLat: src.lat,
        sourceLng: src.lng,
        destLat: dst.lat,
        destLng: dst.lng,
        liveLat: live.lat,
        liveLng: live.lng,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
    return missing.length;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'routes');
  }
}

export async function seedInitialRoutes(): Promise<number> {
  const batch = writeBatch(db);
  let count = 0;
  for (const r of INITIAL_SEED_ROUTES) {
    const { progress, ...rest } = r;
    const src = getCityCoords(r.sourceCity);
    const dst = getCityCoords(r.destCity);
    const live = interpolateLatLng(src, dst, progress);
    const ref = doc(db, 'routes', r.id);
    batch.set(ref, {
      ...rest,
      sourceLat: src.lat,
      sourceLng: src.lng,
      destLat: dst.lat,
      destLng: dst.lng,
      liveLat: live.lat,
      liveLng: live.lng,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    count++;
  }
  try {
    await batch.commit();
    return count;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'routes');
  }
}

export async function saveRouteDoc(
  route: Omit<FirestoreRoute, 'createdAt' | 'updatedAt'>,
  isNew: boolean
): Promise<void> {
  const safeId = sanitizeId(route.id, `rt-${Date.now()}`);
  const path = `routes/${safeId}`;
  const src = getCityCoords(route.sourceCity);
  const dst = getCityCoords(route.destCity);
  const live =
    route.liveLat !== undefined && route.liveLng !== undefined
      ? { lat: route.liveLat, lng: route.liveLng }
      : interpolateLatLng(src, dst, 0.35);

  const payload = {
    id: safeId,
    busNumber: route.busNumber.trim().slice(0, 32),
    operatorName: route.operatorName.trim().slice(0, 120),
    operatorType: route.operatorType,
    operatorRating: Number(route.operatorRating ?? 4.6),
    coachName: (route.coachName || route.operatorName).slice(0, 160),
    coachClass: route.coachClass,
    sourceCity: route.sourceCity.trim().slice(0, 80),
    sourceState: (route.sourceState || 'India').slice(0, 80),
    sourceStand: (route.sourceStand || `${route.sourceCity} Central Stand`).slice(0, 180),
    sourceLat: route.sourceLat ?? src.lat,
    sourceLng: route.sourceLng ?? src.lng,
    destCity: route.destCity.trim().slice(0, 80),
    destState: (route.destState || 'India').slice(0, 80),
    destStand: (route.destStand || `${route.destCity} Central Stand`).slice(0, 180),
    destLat: route.destLat ?? dst.lat,
    destLng: route.destLng ?? dst.lng,
    departureTime: route.departureTime.slice(0, 16),
    arrivalTime: route.arrivalTime.slice(0, 16),
    duration: (route.duration || '10h 00m').slice(0, 32),
    distanceKm: Math.max(1, Math.min(10000, Number(route.distanceKm ?? 500))),
    baseFare: Math.max(50, Math.min(50000, Number(route.baseFare))),
    surgeMultiplier: Math.max(0.5, Math.min(4, Number(route.surgeMultiplier))),
    currentFare: Math.round((Number(route.baseFare) * Number(route.surgeMultiplier)) / 10) * 10,
    surgeReason: (route.surgeReason || 'Standard Base Fare').slice(0, 160),
    totalSeatsCount: Math.max(10, Math.min(80, Math.round(Number(route.totalSeatsCount)))),
    active: Boolean(route.active),
    amenities: (route.amenities || ['Live GPS Tracking', 'Charging Port']).slice(0, 16),
    liveLat: live.lat,
    liveLng: live.lng,
    liveSpeedKmph: Math.max(0, Math.min(160, Number(route.liveSpeedKmph ?? 68))),
    delayMinutes: Math.max(0, Math.min(1440, Math.round(Number(route.delayMinutes ?? 0)))),
    liveStatus: route.liveStatus,
    nextStop: (route.nextStop || 'Highway Toll Plaza').slice(0, 140),
    nextStopEta: (route.nextStopEta || '22 mins').slice(0, 60),
    driverName: (route.driverName || 'Assigned Captain').slice(0, 100),
    driverPhone: (route.driverPhone || '+91 98765 43210').slice(0, 32),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew) {
      await setDoc(doc(db, 'routes', safeId), { ...payload, createdAt: serverTimestamp() });
    } else {
      const existingSnap = await getDoc(doc(db, 'routes', safeId));
      if (!existingSnap.exists()) {
        await setDoc(doc(db, 'routes', safeId), { ...payload, createdAt: serverTimestamp() });
      } else {
        await updateDoc(doc(db, 'routes', safeId), payload);
      }
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteRouteDoc(routeId: string): Promise<void> {
  const path = `routes/${routeId}`;
  try {
    await deleteDoc(doc(db, 'routes', routeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function getBookedSeatIds(routeId: string, travelDate: string): Promise<string[]> {
  const safeRouteId = sanitizeId(routeId);
  const path = `routes/${safeRouteId}/bookedSeats`;
  try {
    const q = query(collection(db, path), where('travelDate', '==', travelDate), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => String(d.data().seatId || ''));
  } catch {
    return [];
  }
}

export async function createBookingWithSeats(ticket: BookingTicket): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Please sign in with Google to confirm your booking.');

  const safePnr = sanitizeId(ticket.pnr);
  const safeRouteId = sanitizeId(ticket.busId);
  const batch = writeBatch(db);

  const seatIds = ticket.passengers.map((p) => p.seatId);

  const bookingPayload = {
    pnr: safePnr,
    userId: uid,
    busId: safeRouteId,
    busNumber: ticket.busNumber.slice(0, 32),
    operatorName: ticket.operatorName.slice(0, 120),
    coachName: (ticket.coachName || ticket.operatorName).slice(0, 160),
    coachClass: ticket.coachClass.slice(0, 40),
    sourceCity: ticket.sourceCity.slice(0, 80),
    sourceStand: ticket.sourceStand.slice(0, 180),
    sourceState: ticket.sourceState.slice(0, 80),
    destCity: ticket.destCity.slice(0, 80),
    destStand: ticket.destStand.slice(0, 180),
    destState: ticket.destState.slice(0, 80),
    departureDate: ticket.departureDate,
    departureTime: ticket.departureTime.slice(0, 16),
    arrivalTime: ticket.arrivalTime.slice(0, 16),
    duration: ticket.duration.slice(0, 32),
    passengers: ticket.passengers.slice(0, 6).map((p) => ({
      seatId: p.seatId,
      seatNumber: p.seatNumber,
      name: p.name.slice(0, 120),
      age: Number(p.age),
      gender: p.gender,
      isPrimary: Boolean(p.isPrimary),
    })),
    seatIds,
    boardingPoint: {
      id: ticket.boardingPoint.id,
      name: ticket.boardingPoint.name,
      landmark: ticket.boardingPoint.landmark,
      time: ticket.boardingPoint.time,
      address: ticket.boardingPoint.address,
      ...(ticket.boardingPoint.lat !== undefined ? { lat: ticket.boardingPoint.lat } : {}),
      ...(ticket.boardingPoint.lng !== undefined ? { lng: ticket.boardingPoint.lng } : {}),
    },
    droppingPoint: {
      id: ticket.droppingPoint.id,
      name: ticket.droppingPoint.name,
      landmark: ticket.droppingPoint.landmark,
      time: ticket.droppingPoint.time,
      address: ticket.droppingPoint.address,
      ...(ticket.droppingPoint.lat !== undefined ? { lat: ticket.droppingPoint.lat } : {}),
      ...(ticket.droppingPoint.lng !== undefined ? { lng: ticket.droppingPoint.lng } : {}),
    },
    contactEmail: (ticket.contactEmail || auth.currentUser?.email || '').slice(0, 180),
    contactPhone: (ticket.contactPhone || '+91 98765 43210').slice(0, 32),
    promoCode: (ticket.promoCode || '').slice(0, 32),
    baseFare: Math.max(0, Number(ticket.baseFare)),
    taxAmount: Math.max(0, Number(ticket.taxAmount)),
    discountAmount: Math.max(0, Number(ticket.discountAmount)),
    insuranceAmount: Math.max(0, Number(ticket.insuranceAmount)),
    totalAmountPaid: Math.max(0, Number(ticket.totalAmountPaid)),
    refundAmount: 0,
    paymentMethod: ticket.paymentMethod.slice(0, 64),
    paymentId: ticket.paymentId.slice(0, 64),
    status: 'CONFIRMED' as const,
    qrCodeData: ticket.qrCodeData.slice(0, 300),
    platformNumber: (ticket.platformNumber || 'Platform #4').slice(0, 32),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  batch.set(doc(db, 'bookings', safePnr), bookingPayload);

  // Check if parent route exists in Firestore before locking seats atomically
  let routeExistsInFirestore = false;
  try {
    const routeSnap = await getDoc(doc(db, 'routes', safeRouteId));
    routeExistsInFirestore = routeSnap.exists();
  } catch {
    routeExistsInFirestore = false;
  }

  if (routeExistsInFirestore) {
    for (const p of ticket.passengers) {
      const seatKey = sanitizeId(`${ticket.departureDate}_${p.seatId}`);
      batch.set(doc(db, 'routes', safeRouteId, 'bookedSeats', seatKey), {
        seatKey,
        seatId: p.seatId.slice(0, 32),
        travelDate: ticket.departureDate,
        pnr: safePnr,
        userId: uid,
        gender: p.gender,
        createdAt: serverTimestamp(),
      });
    }
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `bookings/${safePnr}`);
  }
}

function mapDocToTicket(data: Record<string, unknown>, id: string): BookingTicket {
  const createdAtVal = data.createdAt as { toDate?: () => Date } | string | undefined;
  const bookedAt =
    typeof createdAtVal === 'string'
      ? createdAtVal
      : createdAtVal?.toDate
      ? createdAtVal.toDate().toISOString()
      : new Date().toISOString();

  return {
    pnr: String(data.pnr || id),
    userId: String(data.userId || ''),
    busId: String(data.busId || ''),
    busNumber: String(data.busNumber || ''),
    operatorName: String(data.operatorName || ''),
    coachName: String(data.coachName || data.operatorName || ''),
    coachClass: (data.coachClass as BookingTicket['coachClass']) || 'VOLVO_MULTI_AXLE_SLEEPER',
    sourceCity: String(data.sourceCity || ''),
    sourceStand: String(data.sourceStand || ''),
    sourceState: String(data.sourceState || ''),
    destCity: String(data.destCity || ''),
    destStand: String(data.destStand || ''),
    destState: String(data.destState || ''),
    departureDate: String(data.departureDate || ''),
    departureTime: String(data.departureTime || ''),
    arrivalTime: String(data.arrivalTime || ''),
    duration: String(data.duration || ''),
    passengers: (data.passengers as BookingTicket['passengers']) || [],
    seatIds: (data.seatIds as string[]) || [],
    boardingPoint: data.boardingPoint as BookingTicket['boardingPoint'],
    droppingPoint: data.droppingPoint as BookingTicket['droppingPoint'],
    contactEmail: String(data.contactEmail || ''),
    contactPhone: String(data.contactPhone || ''),
    promoCode: String(data.promoCode || ''),
    baseFare: Number(data.baseFare || 0),
    taxAmount: Number(data.taxAmount || 0),
    discountAmount: Number(data.discountAmount || 0),
    insuranceAmount: Number(data.insuranceAmount || 0),
    totalAmountPaid: Number(data.totalAmountPaid || 0),
    refundAmount: Number(data.refundAmount || 0),
    paymentMethod: String(data.paymentMethod || 'UPI'),
    paymentId: String(data.paymentId || ''),
    bookedAt,
    status: (data.status as BookingTicket['status']) || 'CONFIRMED',
    qrCodeData: String(data.qrCodeData || ''),
    platformNumber: String(data.platformNumber || 'Platform #1'),
    savedOffline: true,
  };
}

export async function listUserBookings(uid: string): Promise<BookingTicket[]> {
  const path = 'bookings';
  try {
    const q = query(collection(db, path), where('userId', '==', uid), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapDocToTicket(d.data() as Record<string, unknown>, d.id))
      .sort((a, b) => (a.bookedAt < b.bookedAt ? 1 : -1));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listAllBookingsAdmin(): Promise<BookingTicket[]> {
  const path = 'bookings';
  try {
    const q = query(collection(db, path), limit(200));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapDocToTicket(d.data() as Record<string, unknown>, d.id))
      .sort((a, b) => (a.bookedAt < b.bookedAt ? 1 : -1));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function getBookingByPnr(pnr: string): Promise<BookingTicket | null> {
  const safePnr = sanitizeId(pnr.trim().toUpperCase());
  try {
    const snap = await getDoc(doc(db, 'bookings', safePnr));
    if (!snap.exists()) return null;
    return mapDocToTicket(snap.data() as Record<string, unknown>, snap.id);
  } catch (error) {
    const msg = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
    // Quietly return null when rules block lookup of another user's or missing PNR
    if (msg.includes('permission') || msg.includes('insufficient') || msg.includes('not-found')) {
      return null;
    }
    throw error;
  }
}

export async function cancelBookingInFirestore(
  ticket: BookingTicket,
  refundAmount: number
): Promise<void> {
  const safePnr = sanitizeId(ticket.pnr);
  const safeRouteId = sanitizeId(ticket.busId);
  const path = `bookings/${safePnr}`;
  try {
    const seatIds = ticket.seatIds || ticket.passengers.map((p) => p.seatId);
    const deletableSeatRefs = [];

    // Check which bookedSeats lock documents actually exist before adding batch.delete
    // (generated fallback routes have no parent route doc / seat lock docs, and Firestore
    // throws PERMISSION_DENIED if delete rules evaluate null existing data)
    for (const sId of seatIds) {
      const seatKey = sanitizeId(`${ticket.departureDate}_${sId}`);
      const seatRef = doc(db, 'routes', safeRouteId, 'bookedSeats', seatKey);
      try {
        const seatSnap = await getDoc(seatRef);
        if (seatSnap.exists()) {
          deletableSeatRefs.push(seatRef);
        }
      } catch {
        // Ignore read error on fallback/unseeded route subcollection
      }
    }

    const batch = writeBatch(db);
    batch.update(doc(db, 'bookings', safePnr), {
      status: 'CANCELLED',
      refundAmount: Math.max(0, Number(refundAmount)),
      updatedAt: serverTimestamp(),
    });
    for (const seatRef of deletableSeatRefs) {
      batch.delete(seatRef);
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateBookingAdmin(
  pnr: string,
  patch: Partial<Pick<BookingTicket, 'status' | 'refundAmount' | 'platformNumber'>>
): Promise<void> {
  const safePnr = sanitizeId(pnr);
  const path = `bookings/${safePnr}`;
  try {
    const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (patch.status !== undefined) payload.status = patch.status;
    if (patch.refundAmount !== undefined) payload.refundAmount = Math.max(0, Number(patch.refundAmount));
    if (patch.platformNumber !== undefined) payload.platformNumber = patch.platformNumber.slice(0, 32);
    await updateDoc(doc(db, 'bookings', safePnr), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function createDelayAlert(params: {
  routeId: string;
  busNumber: string;
  delayMinutes: number;
  message: string;
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
}): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin sign-in required.');
  const alertId = sanitizeId(`dly-${params.routeId}-${Date.now()}`);
  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'alerts', alertId), {
      id: alertId,
      type: 'DELAY',
      routeId: sanitizeId(params.routeId),
      busNumber: params.busNumber.slice(0, 32),
      message: params.message.trim().slice(0, 400),
      delayMinutes: Math.max(0, Math.min(1440, Math.round(params.delayMinutes))),
      severity: params.severity,
      status: 'OPEN',
      userId: uid,
      userName: (auth.currentUser?.displayName || 'Fleet Control').slice(0, 120),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    batch.update(doc(db, 'routes', sanitizeId(params.routeId)), {
      delayMinutes: Math.max(0, Math.min(1440, Math.round(params.delayMinutes))),
      liveStatus: params.delayMinutes > 0 ? 'Delayed' : 'On Time',
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `alerts/${alertId}`);
  }
}

export async function createSosAlert(params: {
  busNumber: string;
  pnr?: string;
  routeId?: string;
  message: string;
  latitude: number;
  longitude: number;
  userName?: string;
}): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Please sign in to send an SOS alert.');
  const alertId = sanitizeId(`sos-${Date.now()}`);
  try {
    await setDoc(doc(db, 'alerts', alertId), {
      id: alertId,
      type: 'SOS',
      routeId: sanitizeId(params.routeId || 'live'),
      busNumber: params.busNumber.slice(0, 32),
      pnr: (params.pnr || 'LIVE').slice(0, 20),
      message: params.message.trim().slice(0, 400),
      severity: 'CRITICAL',
      status: 'OPEN',
      userId: uid,
      userName: (params.userName || auth.currentUser?.displayName || 'Passenger').slice(0, 120),
      latitude: Math.max(-90, Math.min(90, params.latitude)),
      longitude: Math.max(-180, Math.min(180, params.longitude)),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `alerts/${alertId}`);
  }
}

export function subscribePublicDelayAlerts(
  onUpdate: (alerts: FleetAlert[]) => void
): Unsubscribe {
  const q = query(collection(db, 'alerts'), where('type', '==', 'DELAY'), limit(30));
  return onSnapshot(
    q,
    (snap) => {
      onUpdate(
        snap.docs.map((d) => ({ ...(d.data() as FleetAlert), id: d.id }))
      );
    },
    (error) => {
      console.error('Delay alert subscription error:', error);
    }
  );
}

export async function listAllAlertsAdmin(): Promise<FleetAlert[]> {
  const path = 'alerts';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs.map((d) => ({ ...(d.data() as FleetAlert), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function resolveAlertAdmin(alertId: string): Promise<void> {
  const safeId = sanitizeId(alertId);
  try {
    await updateDoc(doc(db, 'alerts', safeId), {
      status: 'RESOLVED',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `alerts/${safeId}`);
  }
}
