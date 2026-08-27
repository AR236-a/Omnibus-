/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { UserProfile, BusRouteSchedule, Seat, BoardingPoint, DroppingPoint, BookingTicket, CoachClass } from './types';
import { getUserProfile, saveUserProfile, getBookings, addBooking, DEFAULT_USER } from './utils/storage';
import { generateSchedules } from './utils/busGenerator';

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

import { Bus, MapPin, Sparkles, ShieldCheck, Zap, Heart, Ticket, Compass, ArrowRight, TrendingUp } from 'lucide-react';

export default function App() {
  // 1. User state (Loads from localStorage, starts with login screen if not logged in)
  const [user, setUser] = useState<UserProfile>(() => getUserProfile());
  const [bookings, setBookings] = useState<BookingTicket[]>(() => getBookings());
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  // 2. Search parameters
  const [sourceCity, setSourceCity] = useState('Delhi');
  const [destCity, setDestCity] = useState('Bengaluru');
  const [travelDate, setTravelDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [selectedCoachClass, setSelectedCoachClass] = useState<CoachClass | 'ALL'>('ALL');

  // 3. Generated Bus Schedules
  const [schedules, setSchedules] = useState<BusRouteSchedule[]>(() =>
    generateSchedules('Delhi', 'Bengaluru', new Date().toISOString().split('T')[0])
  );

  // 4. Modal States
  const [selectedBusForSeats, setSelectedBusForSeats] = useState<BusRouteSchedule | null>(null);
  
  // Checkout flow state
  const [checkoutData, setCheckoutData] = useState<{
    bus: BusRouteSchedule;
    seats: Seat[];
    boarding: BoardingPoint;
    dropping: DroppingPoint;
  } | null>(null);

  // Confirmed booking modal
  const [confirmedTicket, setConfirmedTicket] = useState<BookingTicket | null>(null);

  // Live GPS Tracker modal
  const [liveTrackerBus, setLiveTrackerBus] = useState<BusRouteSchedule | null>(null);
  const [liveTrackerTicket, setLiveTrackerTicket] = useState<BookingTicket | null>(null);
  const [isLiveTrackerOpen, setIsLiveTrackerOpen] = useState(false);

  // PNR & Offline Wallet & Directory & Profile modals
  const [isPnrModalOpen, setIsPnrModalOpen] = useState(false);
  const [isOfflineWalletOpen, setIsOfflineWalletOpen] = useState(false);
  const [isDirectoryOpen, setIsDirectoryOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Handle online/offline event listeners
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

  // Real-time Dynamic Pricing simulator (periodically updates fares subtly to show real-time changes)
  useEffect(() => {
    const interval = setInterval(() => {
      setSchedules((prev) =>
        prev.map((bus) => {
          // 20% chance of fluctuating fare slightly
          if (Math.random() < 0.25) {
            const delta = (Math.floor(Math.random() * 5) - 2) * 20; // -40, -20, 0, 20, 40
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
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  // Search handler
  const handleSearchBuses = () => {
    const newSchedules = generateSchedules(sourceCity, destCity, travelDate);
    setSchedules(newSchedules);
  };

  // Login handler
  const handleLoginSuccess = (profile: UserProfile) => {
    setUser(profile);
    saveUserProfile(profile);
  };

  const handleContinueAsGuest = () => {
    const guestUser: UserProfile = {
      ...DEFAULT_USER,
      isLoggedIn: true,
    };
    setUser(guestUser);
    saveUserProfile(guestUser);
  };

  const handleLogout = () => {
    const loggedOut: UserProfile = {
      ...user,
      isLoggedIn: false,
    };
    setUser(loggedOut);
    saveUserProfile(loggedOut);
    setIsProfileModalOpen(false);
  };

  const handleSaveProfile = (updated: UserProfile) => {
    setUser(updated);
    saveUserProfile(updated);
  };

  // Booking Flow handlers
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

  const handleSelectStandFromDirectory = (city: string, standName: string) => {
    setSourceCity(city);
    setIsDirectoryOpen(false);
    handleSearchBuses();
  };

  // Condition 1: If User is not logged in, render the login screen first (as explicitly requested: "with login screen at first")
  if (!user.isLoggedIn) {
    return (
      <LoginScreen
        onLoginSuccess={handleLoginSuccess}
        onContinueAsGuest={handleContinueAsGuest}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-amber-500 selection:text-slate-950">
      
      {/* Top Navbar */}
      <Navbar
        user={user}
        bookings={bookings}
        onOpenPnrModal={() => setIsPnrModalOpen(true)}
        onOpenLiveTracker={() => {
          const sample = bookings[0];
          if (sample) handleOpenLiveTrackerForTicket(sample);
          else if (schedules[0]) handleOpenLiveTrackerForBus(schedules[0]);
        }}
        onOpenDirectory={() => setIsDirectoryOpen(true)}
        onOpenOfflineWallet={() => setIsOfflineWalletOpen(true)}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
        onLogout={handleLogout}
        isOffline={isOffline}
      />

      {/* Dynamic Pricing Updates Banner */}
      <DynamicPricingBanner />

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
            const newSch = generateSchedules(c, destCity, travelDate);
            setSchedules(newSch);
          }}
          onDestChange={(c) => {
            setDestCity(c);
            const newSch = generateSchedules(sourceCity, c, travelDate);
            setSchedules(newSch);
          }}
          onDateChange={(d) => {
            setTravelDate(d);
            const newSch = generateSchedules(sourceCity, destCity, d);
            setSchedules(newSch);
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
            { from: 'Delhi', to: 'Manali' },
            { from: 'Bengaluru', to: 'Hyderabad' },
            { from: 'Mumbai', to: 'Goa' },
            { from: 'Chennai', to: 'Bengaluru' },
            { from: 'Jaipur', to: 'Delhi' },
            { from: 'Kolkata', to: 'Siliguri' },
            { from: 'Patna', to: 'Lucknow' },
            { from: 'Vijayawada', to: 'Hyderabad' },
            { from: 'Chandigarh', to: 'Shimla' },
          ].map((rt, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setSourceCity(rt.from);
                setDestCity(rt.to);
                const sch = generateSchedules(rt.from, rt.to, travelDate);
                setSchedules(sch);
              }}
              className={`px-3 py-1 rounded-full border transition-all shrink-0 font-medium ${
                sourceCity === rt.from && destCity === rt.to
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {rt.from} ➔ {rt.to}
            </button>
          ))}
        </div>

        {/* Bus List Results */}
        <BusList
          schedules={schedules}
          onSelectBus={(bus) => setSelectedBusForSeats(bus)}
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
              <h4 className="text-sm font-bold text-white">Live GPS Status & Telemetry</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Track bus speed, delay alerts in minutes, next stop ETA & rest stop milestones with one tap.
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
                Access your QR ticket pass, conductor scanner codes, platform bays & driver contact with zero internet.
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
          <span>•</span>
          <span>Pan-India Bus Stand & Live GPS Tracking Network</span>
        </div>
        <p className="text-[11px] text-slate-600">
          Covering all 28 States & 8 Union Territories with dynamic pricing, favourite seat class auto-highlighting & offline travel wallets.
        </p>
      </footer>

      {/* MODALS */}

      {/* 1. Seat Layout Modal */}
      {selectedBusForSeats && (
        <SeatLayoutModal
          bus={selectedBusForSeats}
          user={user}
          onClose={() => setSelectedBusForSeats(null)}
          onProceedToCheckout={handleProceedToCheckout}
        />
      )}

      {/* 2. Fast Checkout Modal */}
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

      {/* 3. Booking Confirmation Modal */}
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

      {/* 4. Live GPS Bus Tracker Modal */}
      {isLiveTrackerOpen && (
        <LiveBusTrackerModal
          busSchedule={liveTrackerBus}
          ticket={liveTrackerTicket}
          onClose={() => setIsLiveTrackerOpen(false)}
        />
      )}

      {/* 5. PNR Status Lookup Modal */}
      {isPnrModalOpen && (
        <PnrLookupModal
          onClose={() => setIsPnrModalOpen(false)}
          onOpenLiveTracker={(t) => {
            setIsPnrModalOpen(false);
            handleOpenLiveTrackerForTicket(t);
          }}
        />
      )}

      {/* 6. Offline Ticket Wallet Modal */}
      {isOfflineWalletOpen && (
        <OfflineWalletModal
          bookings={bookings}
          onClose={() => setIsOfflineWalletOpen(false)}
          onOpenLiveTracker={(t) => {
            setIsOfflineWalletOpen(false);
            handleOpenLiveTrackerForTicket(t);
          }}
        />
      )}

      {/* 7. Pan-India Bus Stand Directory Modal */}
      {isDirectoryOpen && (
        <IndiaDirectoryModal
          onClose={() => setIsDirectoryOpen(false)}
          onSelectStand={handleSelectStandFromDirectory}
        />
      )}

      {/* 8. User Profile & Favourite Seat Preferences Modal */}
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
