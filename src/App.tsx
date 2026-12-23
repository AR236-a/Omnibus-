/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import {
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  useMap,
} from '@vis.gl/react-google-maps';
import {
  UserProfile,
  BusRouteSchedule,
  Seat,
  BoardingPoint,
  DroppingPoint,
  BookingTicket,
  CoachClass,
  FirestoreRoute,
  FleetAlert,
} from './types';
import {
  getUserProfile,
  saveUserProfile,
  getBookings,
  saveBookings,
  addBooking,
  DEFAULT_USER,
} from './utils/storage';
import { generateSchedules, generateSeatsForCoach } from './utils/busGenerator';
import { auth } from './firebase';
import {
  ensureUserProfile,
  listUserBookings,
  subscribeRoutes,
  subscribePublicDelayAlerts,
  getBookedSeatIds,
} from './services/firestoreService';
import { cleanCityName, getCityCoords } from './data/cityCoordinates';

// Components
import { LoginScreen } from './components/LoginScreen';
import { Navbar } from './components/Navbar';
import { DynamicPricingBanner } from './components/DynamicPricingBanner';
import { SearchForm } from './components/SearchForm';
import { BusList } from './components/BusList';
import { SeatLayoutModal } from './components/SeatLayoutModal';
import { CheckoutModal } from './components/CheckoutModal';
import { BookingConfirmationModal } from './components/BookingConfirmationModal';
import { LiveBusTrackerModal } from './components/LiveBusTrackerModal';
import { PnrLookupModal } from './components/PnrLookupModal';
import { OfflineWalletModal } from './components/OfflineWalletModal';
import { IndiaDirectoryModal } from './components/IndiaDirectoryModal';
import { ProfileModal } from './components/ProfileModal';
import { AdminConsole } from './components/admin/AdminConsole';
import { MapsQuotaBanner } from './components/maps/MapsQuotaBanner';
import {
  MapRouteDisplay,
  RouteSummary,
  formatDistanceKm,
  formatDurationMillis,
} from './components/maps/MapRouteDisplay';
import { useToast } from './components/ToastProvider';

import {
  Bus,
  MapPin,
  Ticket,
  Compass,
  AlertTriangle,
  Route,
  Clock,
  ChevronDown,
  ChevronUp,
  Loader2,
} from 'lucide-react';

function CorridorViewportSync({
  origin,
  destination,
}: {
  origin: { lat: number; lng: number };
  destination: { lat: number; lng: number };
}) {
  const map = useMap();
  useEffect(() => {
    if (!map) return;
    const samePoint =
      Math.abs(origin.lat - destination.lat) < 0.005 &&
      Math.abs(origin.lng - destination.lng) < 0.005;
    if (samePoint) {
      map.panTo(origin);
      map.setZoom(11);
      return;
    }
    const bounds = new google.maps.LatLngBounds();
    bounds.extend(origin);
    bounds.extend(destination);
    map.fitBounds(bounds, { top: 28, right: 32, bottom: 28, left: 32 });
  }, [map, origin, destination]);
  return null;
}

function firestoreRouteToSchedule(rt: FirestoreRoute): BusRouteSchedule {
  const srcCoord =
    rt.sourceLat !== undefined && rt.sourceLng !== undefined
      ? { lat: rt.sourceLat, lng: rt.sourceLng }
      : getCityCoords(rt.sourceCity);
  const dstCoord =
    rt.destLat !== undefined && rt.destLng !== undefined
      ? { lat: rt.destLat, lng: rt.destLng }
      : getCityCoords(rt.destCity);

  const seats = generateSeatsForCoach(rt.coachClass, rt.baseFare).map((seat) => ({
    ...seat,
    price: Math.round(seat.basePrice * (rt.surgeMultiplier || 1)),
    isBooked: false,
    isAvailable: true,
  }));

  const boardingPoints: BoardingPoint[] = [
    {
      id: `bp-${rt.id}-1`,
      name: rt.sourceStand || `${rt.sourceCity} Central Bus Stand`,
      landmark: 'Main Departure Bay',
      time: rt.departureTime,
      address: `${rt.sourceStand || rt.sourceCity}, ${rt.sourceState || 'India'}`,
      lat: srcCoord.lat,
      lng: srcCoord.lng,
    },
    {
      id: `bp-${rt.id}-2`,
      name: `${rt.sourceCity} Highway Bypass Junction`,
      landmark: 'Ring Road Pickup Point',
      time: rt.departureTime,
      address: `NH Bypass, ${rt.sourceCity}`,
      lat: srcCoord.lat + 0.03,
      lng: srcCoord.lng + 0.03,
    },
  ];

  const droppingPoints: DroppingPoint[] = [
    {
      id: `dp-${rt.id}-1`,
      name: rt.destStand || `${rt.destCity} Central Bus Stand`,
      landmark: 'Central Arrival Terminal',
      time: rt.arrivalTime,
      address: `${rt.destStand || rt.destCity}, ${rt.destState || 'India'}`,
      lat: dstCoord.lat,
      lng: dstCoord.lng,
    },
  ];

  return {
    id: rt.id,
    busNumber: rt.busNumber,
    operator: {
      id: `op-${rt.id}`,
      name: rt.operatorName,
      type: rt.operatorType,
      rating: rt.operatorRating ?? 4.7,
      totalRatings: 1240,
      isVerified: true,
    },
    coachName: rt.coachName || rt.operatorName,
    coachClass: rt.coachClass,
    sourceCity: rt.sourceCity,
    sourceState: rt.sourceState || 'India',
    sourceStand: rt.sourceStand || `${rt.sourceCity} Central Bus Stand`,
    sourceLat: srcCoord.lat,
    sourceLng: srcCoord.lng,
    destCity: rt.destCity,
    destState: rt.destState || 'India',
    destStand: rt.destStand || `${rt.destCity} Central Bus Stand`,
    destLat: dstCoord.lat,
    destLng: dstCoord.lng,
    departureTime: rt.departureTime,
    arrivalTime: rt.arrivalTime,
    duration: rt.duration || '10h 00m',
    distanceKm: rt.distanceKm ?? 500,
    baseFare: rt.baseFare,
    currentFare: rt.currentFare || Math.round(rt.baseFare * (rt.surgeMultiplier || 1)),
    surgeMultiplier: rt.surgeMultiplier || 1,
    surgeReason: rt.surgeReason || 'Live Admin Dynamic Fare',
    availableSeatsCount: seats.length,
    totalSeatsCount: rt.totalSeatsCount || seats.length,
    isFastFilling: rt.surgeMultiplier > 1.1,
    active: rt.active,
    amenities: rt.amenities || ['Live GPS Tracking', 'Charging Port', 'AC Cabin'],
    boardingPoints,
    droppingPoints,
    restStops: [
      {
        name: 'Highway Express Food Plaza',
        type: 'Dinner',
        durationMinutes: 25,
        time: '23:15',
        amenities: ['Clean Washrooms', 'Refreshments', 'First Aid'],
      },
    ],
    seats,
    liveStatus: {
      currentLocation: `En route to ${rt.nextStop || rt.destCity}`,
      latitude: rt.liveLat ?? srcCoord.lat,
      longitude: rt.liveLng ?? srcCoord.lng,
      speedKmph: rt.liveSpeedKmph ?? 72,
      delayMinutes: rt.delayMinutes ?? 0,
      status: rt.liveStatus || 'On Time',
      lastUpdated: 'Live GPS Synced',
      nextStop: rt.nextStop || `${rt.destCity} Toll Plaza`,
      nextStopEta: rt.nextStopEta || '20 mins',
      driverName: rt.driverName || 'Assigned Captain',
      driverPhone: rt.driverPhone || '+91 98765 43210',
    },
  };
}

export default function App() {
  const { showToast } = useToast();

  // 1. Auth & User state
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<UserProfile>(() => getUserProfile());
  const [bookings, setBookings] = useState<BookingTicket[]>(() => getBookings());
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [showAdmin, setShowAdmin] = useState(false);

  // 2. Search parameters
  const [sourceCity, setSourceCity] = useState('Delhi');
  const [destCity, setDestCity] = useState('Bengaluru');
  const [travelDate, setTravelDate] = useState<string>(() =>
    new Date().toISOString().split('T')[0]
  );
  const [selectedCoachClass, setSelectedCoachClass] = useState<CoachClass | 'ALL'>('ALL');

  // 3. Firestore live routes & delay alerts
  const [firestoreRoutes, setFirestoreRoutes] = useState<FirestoreRoute[]>([]);
  const [delayAlerts, setDelayAlerts] = useState<FleetAlert[]>([]);
  const [fallbackSchedules, setFallbackSchedules] = useState<BusRouteSchedule[]>(() =>
    generateSchedules('Delhi', 'Bengaluru', new Date().toISOString().split('T')[0])
  );

  // 4. Compact Corridor Google Map preview state
  const [showCorridorMap, setShowCorridorMap] = useState(true);
  const [corridorSummary, setCorridorSummary] = useState<RouteSummary | null>(null);
  const [corridorError, setCorridorError] = useState<string | null>(null);

  // 5. Modal States
  const [selectedBusForSeats, setSelectedBusForSeats] = useState<BusRouteSchedule | null>(null);
  const [checkoutData, setCheckoutData] = useState<{
    bus: BusRouteSchedule;
    seats: Seat[];
    boarding: BoardingPoint;
    dropping: DroppingPoint;
  } | null>(null);
  const [confirmedTicket, setConfirmedTicket] = useState<BookingTicket | null>(null);
  const [liveTrackerBus, setLiveTrackerBus] = useState<BusRouteSchedule | null>(null);
  const [liveTrackerTicket, setLiveTrackerTicket] = useState<BookingTicket | null>(null);
  const [isLiveTrackerOpen, setIsLiveTrackerOpen] = useState(false);
  const [isPnrModalOpen, setIsPnrModalOpen] = useState(false);
  const [isOfflineWalletOpen, setIsOfflineWalletOpen] = useState(false);
  const [isDirectoryOpen, setIsDirectoryOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Reset corridor route summary when cities change
  useEffect(() => {
    setCorridorSummary(null);
    setCorridorError(null);
  }, [sourceCity, destCity]);

  // Listen for Firebase Auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        try {
          const profile = await ensureUserProfile(fbUser);
          setUser(profile);
          saveUserProfile(profile);
          try {
            const remoteBookings = await listUserBookings(fbUser.uid);
            setBookings(remoteBookings);
            saveBookings(remoteBookings);
          } catch (bookingErr) {
            console.warn('Could not refresh bookings right now:', bookingErr);
          }
        } catch (err) {
          console.error('Failed to sync authenticated profile:', err);
          const fallbackProfile: UserProfile = {
            ...DEFAULT_USER,
            id: fbUser.uid,
            name: fbUser.displayName || fbUser.email?.split('@')[0] || 'Passenger',
            email: fbUser.email || '',
            phone: fbUser.phoneNumber || '',
            avatarUrl: fbUser.photoURL || '',
            avatarSeed: fbUser.displayName || 'Passenger',
            isLoggedIn: true,
            isGuest: false,
            role: 'user',
          };
          setUser(fallbackProfile);
          saveUserProfile(fallbackProfile);
          showToast(
            'Signed in with Google, but cloud profile sync is temporarily unavailable.',
            'info'
          );
        }
      } else {
        const stored = getUserProfile();
        if (stored.isGuest && stored.isLoggedIn) {
          setUser(stored);
        } else {
          setUser({ ...DEFAULT_USER, isLoggedIn: false });
          setShowAdmin(false);
        }
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, [showToast]);

  // Subscribe to Firestore routes (public read)
  useEffect(() => {
    const unsub = subscribeRoutes(
      (routes) => setFirestoreRoutes(routes.filter((r) => r.active)),
      () => {
        // Ignore offline/network error and keep generated schedules available
      }
    );
    return () => unsub();
  }, []);

  // Subscribe to public DELAY alerts broadcast by admins
  useEffect(() => {
    const unsub = subscribePublicDelayAlerts((alerts) => {
      setDelayAlerts(alerts.filter((a) => a.status === 'OPEN'));
    });
    return () => unsub();
  }, []);

  // Online/offline detection
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Merge matching Firestore routes ahead of generated fallback schedules for the active corridor
  const schedules = useMemo(() => {
    const normSrc = cleanCityName(sourceCity).toLowerCase();
    const normDst = cleanCityName(destCity).toLowerCase();
    const matchingRemote = firestoreRoutes
      .filter(
        (rt) =>
          cleanCityName(rt.sourceCity).toLowerCase() === normSrc &&
          cleanCityName(rt.destCity).toLowerCase() === normDst
      )
      .map(firestoreRouteToSchedule);

    if (matchingRemote.length === 0) return fallbackSchedules;
    const remoteIds = new Set(matchingRemote.map((r) => r.id));
    return [...matchingRemote, ...fallbackSchedules.filter((s) => !remoteIds.has(s.id))];
  }, [firestoreRoutes, sourceCity, destCity, fallbackSchedules]);

  // Subtle dynamic pricing fluctuations for fallback schedules only
  useEffect(() => {
    const interval = setInterval(() => {
      setFallbackSchedules((prev) =>
        prev.map((bus) => {
          if (Math.random() < 0.22) {
            const delta = (Math.floor(Math.random() * 5) - 2) * 20;
            const newFare = Math.max(bus.baseFare * 0.85, bus.currentFare + delta);
            return {
              ...bus,
              currentFare: Math.round(newFare),
              surgeMultiplier: Number((newFare / bus.baseFare).toFixed(2)),
            };
          }
          return bus;
        })
      );
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const refreshFallbackForCorridor = useCallback((src: string, dst: string, dt: string) => {
    setFallbackSchedules(generateSchedules(src, dst, dt));
  }, []);

  const handleSearchBuses = (overrideSrc?: string, overrideDst?: string) => {
    const nextSrc = cleanCityName(overrideSrc || sourceCity);
    const nextDst = cleanCityName(overrideDst || destCity);
    setSourceCity(nextSrc);
    setDestCity(nextDst);
    refreshFallbackForCorridor(nextSrc, nextDst, travelDate);
  };

  const handleLoginSuccess = async (profile: UserProfile) => {
    setUser(profile);
    saveUserProfile(profile);
    if (auth.currentUser) {
      try {
        const remote = await listUserBookings(auth.currentUser.uid);
        setBookings(remote);
        saveBookings(remote);
      } catch {
        // Ignore transient error
      }
    }
    showToast(`Welcome aboard, ${profile.name}!`, 'success');
  };

  const handleContinueAsGuest = () => {
    const guestUser: UserProfile = {
      ...DEFAULT_USER,
      isLoggedIn: true,
      isGuest: true,
      role: 'user',
    };
    setUser(guestUser);
    saveUserProfile(guestUser);
  };

  const handleLogout = async () => {
    try {
      if (auth.currentUser) {
        await signOut(auth);
      }
    } catch {
      // ignore signOut failure
    }
    const loggedOut: UserProfile = {
      ...DEFAULT_USER,
      isLoggedIn: false,
      isGuest: true,
      role: 'user',
    };
    setUser(loggedOut);
    saveUserProfile(loggedOut);
    setShowAdmin(false);
    setIsProfileModalOpen(false);
    showToast('Signed out successfully.', 'info');
  };

  const handleSaveProfile = (updated: UserProfile) => {
    setUser(updated);
    saveUserProfile(updated);
  };

  // Overlay real Firestore-locked booked seats when opening seat layout modal
  const handleSelectBusForSeats = async (bus: BusRouteSchedule) => {
    setSelectedBusForSeats(bus);
    try {
      const lockedSeatIds = await getBookedSeatIds(bus.id, travelDate);
      if (lockedSeatIds.length > 0) {
        const lockedSet = new Set(lockedSeatIds);
        setSelectedBusForSeats((current) => {
          if (!current || current.id !== bus.id) return current;
          const updatedSeats = current.seats.map((seat) =>
            lockedSet.has(seat.id)
              ? { ...seat, isBooked: true, isAvailable: false }
              : seat
          );
          return {
            ...current,
            seats: updatedSeats,
            availableSeatsCount: updatedSeats.filter((s) => !s.isBooked).length,
          };
        });
      }
    } catch {
      // keep existing seat state if offline
    }
  };

  const handleProceedToCheckout = (
    bus: BusRouteSchedule,
    selectedSeats: Seat[],
    boardingPoint: BoardingPoint,
    droppingPoint: DroppingPoint
  ) => {
    setSelectedBusForSeats(null);
    setCheckoutData({
      bus,
      seats: selectedSeats,
      boarding: boardingPoint,
      dropping: droppingPoint,
    });
  };

  const handleBookingConfirmed = (ticket: BookingTicket) => {
    addBooking(ticket);
    setBookings(getBookings());
    setCheckoutData(null);
    setConfirmedTicket(ticket);
  };

  const handleBookingCancelled = (pnr: string, refundAmount: number) => {
    const updated = bookings.map((b) =>
      b.pnr === pnr ? { ...b, status: 'CANCELLED' as const, refundAmount } : b
    );
    setBookings(updated);
    saveBookings(updated);
  };

  const handleOpenLiveTrackerForBus = (bus: BusRouteSchedule) => {
    setLiveTrackerBus(bus);
    setLiveTrackerTicket(null);
    setIsLiveTrackerOpen(true);
  };

  const handleOpenLiveTrackerForTicket = (ticket: BookingTicket) => {
    setLiveTrackerTicket(ticket);
    const matchedBus = schedules.find((s) => s.id === ticket.busId) || null;
    setLiveTrackerBus(matchedBus);
    setIsLiveTrackerOpen(true);
  };

  const handleSelectStandFromDirectory = (city: string, _standName: string) => {
    const normalized = cleanCityName(city);
    setSourceCity(normalized);
    setIsDirectoryOpen(false);
    refreshFallbackForCorridor(normalized, destCity, travelDate);
  };

  const originCoord = getCityCoords(sourceCity);
  const destCoord = getCityCoords(destCity);
  const corridorMid = {
    lat: (originCoord.lat + destCoord.lat) / 2,
    lng: (originCoord.lng + destCoord.lng) / 2,
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 flex items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-slate-400">
          <Loader2 className="w-5 h-5 animate-spin text-amber-400" />
          Loading BharatBus...
        </div>
      </div>
    );
  }

  // Condition 1: Login screen first
  if (!user.isLoggedIn) {
    return (
      <>
        <MapsQuotaBanner />
        <LoginScreen
          onLoginSuccess={handleLoginSuccess}
          onContinueAsGuest={handleContinueAsGuest}
        />
      </>
    );
  }

  // Condition 2: Admin Console (RBAC role-gated)
  if (showAdmin && user.role === 'admin') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <MapsQuotaBanner />
        <AdminConsole currentUser={user} onExit={() => setShowAdmin(false)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-amber-500 selection:text-slate-950">
      <MapsQuotaBanner />

      {/* Top Navbar */}
      <Navbar
        user={user}
        bookings={bookings}
        onOpenPnrModal={() => setIsPnrModalOpen(true)}
        onOpenLiveTracker={() => {
          const sample = bookings.find((b) => b.status !== 'CANCELLED');
          if (sample) handleOpenLiveTrackerForTicket(sample);
          else if (schedules[0]) handleOpenLiveTrackerForBus(schedules[0]);
        }}
        onOpenDirectory={() => setIsDirectoryOpen(true)}
        onOpenOfflineWallet={() => setIsOfflineWalletOpen(true)}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
        onOpenAdminConsole={user.role === 'admin' ? () => setShowAdmin(true) : undefined}
        onLogout={handleLogout}
        isOffline={isOffline}
      />

      {/* Dynamic Pricing Updates Banner */}
      <DynamicPricingBanner />

      {/* Active Admin Delay Alerts Bar */}
      {delayAlerts.length > 0 && (
        <div className="bg-amber-950/60 border-b border-amber-500/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center gap-3 text-xs text-amber-100 overflow-x-auto">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="font-semibold text-amber-300 shrink-0">Live Fleet Advisory:</span>
            <span className="whitespace-nowrap">
              {delayAlerts[0].busNumber} · +{delayAlerts[0].delayMinutes || 0}m delay —{' '}
              {delayAlerts[0].message}
            </span>
          </div>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Search Engine Form */}
        <SearchForm
          sourceCity={sourceCity}
          destCity={destCity}
          travelDate={travelDate}
          selectedCoachClass={selectedCoachClass}
          onSourceChange={(c) => {
            setSourceCity(c);
            refreshFallbackForCorridor(c, destCity, travelDate);
          }}
          onDestChange={(c) => {
            setDestCity(c);
            refreshFallbackForCorridor(sourceCity, c, travelDate);
          }}
          onDateChange={(d) => {
            setTravelDate(d);
            refreshFallbackForCorridor(sourceCity, destCity, d);
          }}
          onCoachClassChange={(cls) => setSelectedCoachClass(cls)}
          onSearch={handleSearchBuses}
          user={user}
        />

        {/* Popular Pan-India Quick Route Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 shrink-0">
            Popular Highways:
          </span>
          {[
            { from: 'Ranchi', to: 'Jamshedpur' },
            { from: 'Ranchi', to: 'Dhanbad' },
            { from: 'Ranchi', to: 'Bokaro Steel City' },
            { from: 'Ranchi', to: 'Deoghar' },
            { from: 'Jamshedpur', to: 'Kolkata' },
            { from: 'Delhi', to: 'Manali' },
            { from: 'Bengaluru', to: 'Hyderabad' },
            { from: 'Mumbai', to: 'Goa' },
            { from: 'Chennai', to: 'Bengaluru' },
            { from: 'Kolkata', to: 'Siliguri' },
          ].map((rt, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setSourceCity(rt.from);
                setDestCity(rt.to);
                refreshFallbackForCorridor(rt.from, rt.to, travelDate);
              }}
              className={`px-3 py-1 rounded-lg border transition-all shrink-0 font-medium ${
                sourceCity === rt.from && destCity === rt.to
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {rt.from} → {rt.to}
            </button>
          ))}
        </div>

        {/* Real-Time Google Maps Corridor Distance & ETA Preview */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800">
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <span className="font-semibold text-white flex items-center gap-1.5">
                <Route className="w-4 h-4 text-amber-400" />
                {sourceCity} to {destCity} Highway Corridor
              </span>
              {corridorSummary ? (
                <div className="flex items-center gap-4 font-mono tabular-nums text-slate-300">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    {formatDistanceKm(corridorSummary.distanceMeters)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-sky-400" />
                    {formatDurationMillis(corridorSummary.durationMillis)} drive ETA
                  </span>
                </div>
              ) : corridorError ? (
                <span className="text-slate-400">{corridorError}</span>
              ) : (
                <span className="text-slate-400">Calculating live road distance and ETA...</span>
              )}
            </div>
            <button
              type="button"
              onClick={() => setShowCorridorMap((v) => !v)}
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
            >
              {showCorridorMap ? 'Hide map' : 'Show map'}
              {showCorridorMap ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {showCorridorMap && (
            <div className="h-56 w-full">
              <GoogleMap
                defaultCenter={corridorMid}
                defaultZoom={5}
                mapId="DEMO_MAP_ID"
                gestureHandling="cooperative"
                disableDefaultUI={false}
                streetViewControl={false}
                mapTypeControl={false}
                fullscreenControl={false}
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                className="w-full h-full"
              >
                <CorridorViewportSync origin={originCoord} destination={destCoord} />
                <MapRouteDisplay
                  origin={originCoord}
                  destination={destCoord}
                  strokeColor="#f59e0b"
                  strokeWeight={4}
                  onRouteSummary={(summary) => {
                    setCorridorSummary(summary);
                    if (summary) setCorridorError(null);
                  }}
                  onRouteError={setCorridorError}
                />
                <AdvancedMarker position={originCoord} title={sourceCity}>
                  <Pin background="#f59e0b" borderColor="#0f172a" glyphColor="#0f172a" />
                </AdvancedMarker>
                <AdvancedMarker position={destCoord} title={destCity}>
                  <Pin background="#10b981" borderColor="#0f172a" glyphColor="#0f172a" />
                </AdvancedMarker>
              </GoogleMap>
            </div>
          )}
        </section>

        {/* Bus List Results */}
        <BusList
          schedules={schedules}
          onSelectBus={handleSelectBusForSeats}
          onOpenLiveTrackerForBus={handleOpenLiveTrackerForBus}
          user={user}
          selectedCoachClass={selectedCoachClass}
        />

        {/* Trust, Coverage & Safety Highlights */}
        <section className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-center sm:text-left">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">All 28 States & 8 UTs Direct RTC</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Official booking for KSRTC, MSRTC, UPSRTC, TSRTC, HRTC, RSRTC, GSRTC, WBTC & top private luxury fleets.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Live Google Maps & Route ETAs</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Interactive route polylines, terminal Places search, boarding point map picker & fleet delay advisories.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 flex items-center justify-center shrink-0">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Offline Boarding Pass Wallet</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Cloud-synced bookings cached locally for QR boarding access, cancellations & refunds even on low connectivity.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-6 text-center text-xs text-slate-500 space-y-2">
        <div className="flex items-center justify-center gap-2">
          <Bus className="w-4 h-4 text-amber-500" />
          <span className="font-bold text-slate-300">BharatBus India</span>
          <span>·</span>
          <span>Pan-India Booking & Live Fleet Network</span>
        </div>
        <p className="text-[11px] text-slate-600">
          Covering all 28 States & 8 Union Territories with Firebase sync, Google Maps navigation & offline travel wallets.
        </p>
      </footer>

      {/* MODALS */}
      {selectedBusForSeats && (
        <SeatLayoutModal
          bus={selectedBusForSeats}
          user={user}
          onClose={() => setSelectedBusForSeats(null)}
          onProceedToCheckout={handleProceedToCheckout}
        />
      )}

      {checkoutData && (
        <CheckoutModal
          bus={checkoutData.bus}
          selectedSeats={checkoutData.seats}
          boardingPoint={checkoutData.boarding}
          droppingPoint={checkoutData.dropping}
          user={user}
          travelDate={travelDate}
          onClose={() => setCheckoutData(null)}
          onBookingSuccess={handleBookingConfirmed}
        />
      )}

      {confirmedTicket && (
        <BookingConfirmationModal
          ticket={confirmedTicket}
          onClose={() => setConfirmedTicket(null)}
          onOpenLiveTracker={(t) => {
            setConfirmedTicket(null);
            handleOpenLiveTrackerForTicket(t);
          }}
          onOpenOfflineWallet={() => {
            setConfirmedTicket(null);
            setIsOfflineWalletOpen(true);
          }}
        />
      )}

      {isLiveTrackerOpen && (
        <LiveBusTrackerModal
          busSchedule={liveTrackerBus}
          ticket={liveTrackerTicket}
          onClose={() => setIsLiveTrackerOpen(false)}
        />
      )}

      {isPnrModalOpen && (
        <PnrLookupModal
          bookings={bookings}
          onClose={() => setIsPnrModalOpen(false)}
          onOpenLiveTracker={(t) => {
            setIsPnrModalOpen(false);
            handleOpenLiveTrackerForTicket(t);
          }}
        />
      )}

      {isOfflineWalletOpen && (
        <OfflineWalletModal
          bookings={bookings}
          onClose={() => setIsOfflineWalletOpen(false)}
          onOpenLiveTracker={(t) => {
            setIsOfflineWalletOpen(false);
            handleOpenLiveTrackerForTicket(t);
          }}
          onBookingCancelled={handleBookingCancelled}
        />
      )}

      {isDirectoryOpen && (
        <IndiaDirectoryModal
          onClose={() => setIsDirectoryOpen(false)}
          onSelectStand={handleSelectStandFromDirectory}
        />
      )}

      {isProfileModalOpen && (
        <ProfileModal
          user={user}
          onSaveProfile={handleSaveProfile}
          onLogout={handleLogout}
          onClose={() => setIsProfileModalOpen(false)}
        />
      )}
    </div>
  );
}
