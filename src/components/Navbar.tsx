import React from 'react';
import { UserProfile, BookingTicket } from '../types';
import { Bus, MapPin, Search, Ticket, Compass, WifiOff, User, Heart, Star, Sparkles, LogOut, CheckCircle2 } from 'lucide-react';

interface NavbarProps {
  user: UserProfile;
  bookings: BookingTicket[];
  onOpenPnrModal: () => void;
  onOpenLiveTracker: () => void;
  onOpenDirectory: () => void;
  onOpenOfflineWallet: () => void;
  onOpenProfileModal: () => void;
  onLogout: () => void;
  isOffline: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  bookings,
  onOpenPnrModal,
  onOpenLiveTracker,
  onOpenDirectory,
  onOpenOfflineWallet,
  onOpenProfileModal,
  onLogout,
  isOffline,
}) => {
  const activeBookingsCount = bookings.filter(b => b.status === 'CONFIRMED' || b.status === 'IN_TRANSIT').length;

  return (
    <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center shadow-md shadow-orange-500/20">
              <Bus className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg text-white tracking-tight">
                  Bharat<span className="text-amber-500">Bus</span>
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  INDIA
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium -mt-1 hidden sm:block">
                Pan-India Bus Stands & Live GPS
              </p>
            </div>
          </div>

          {/* Quick Nav Links & Actions */}
          <div className="hidden lg:flex items-center gap-1">
            <button
              onClick={onOpenDirectory}
              className="px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-900 rounded-lg transition-all flex items-center gap-1.5"
            >
              <Compass className="w-4 h-4 text-amber-400" />
              All State Bus Stands
            </button>

            <button
              onClick={onOpenLiveTracker}
              className="px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-900 rounded-lg transition-all flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <MapPin className="w-4 h-4 text-emerald-400" />
              Live Bus Status
            </button>

            <button
              onClick={onOpenPnrModal}
              className="px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-900 rounded-lg transition-all flex items-center gap-1.5"
            >
              <Search className="w-4 h-4 text-sky-400" />
              PNR Status
            </button>

            <button
              onClick={onOpenOfflineWallet}
              className="px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-900 rounded-lg transition-all flex items-center gap-1.5 relative"
            >
              <Ticket className="w-4 h-4 text-orange-400" />
              Offline Wallet
              {activeBookingsCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-amber-500 text-slate-950">
                  {activeBookingsCount}
                </span>
              )}
            </button>
          </div>

          {/* User Profile & Favourite Seat Indicator */}
          <div className="flex items-center gap-2">
            
            {/* Offline Badge */}
            {isOffline && (
              <span className="hidden sm:flex items-center gap-1 text-[11px] font-medium text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-1 rounded-lg">
                <WifiOff className="w-3.5 h-3.5" />
                Offline Mode Active
              </span>
            )}

            {/* User Account / Preferences Pill */}
            <button
              onClick={onOpenProfileModal}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 px-3 py-1.5 rounded-xl transition-all text-left"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-slate-950 font-bold text-xs">
                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div className="hidden sm:block">
                <div className="text-xs font-medium text-white flex items-center gap-1">
                  {user.name || 'My Account'}
                  <span className="text-[10px] text-amber-400">★</span>
                </div>
                <div className="text-[10px] text-slate-400 flex items-center gap-1">
                  <Heart className="w-2.5 h-2.5 text-rose-400 fill-rose-400" />
                  {user.favouriteSeatType.replace(/_/g, ' ').toLowerCase()}
                </div>
              </div>
            </button>

            {/* Mobile Menu Icon for Secondary Tabs */}
            <div className="flex lg:hidden items-center gap-1">
              <button
                onClick={onOpenOfflineWallet}
                className="p-2 text-slate-400 hover:text-white bg-slate-900 rounded-lg relative"
                title="Offline Wallet"
              >
                <Ticket className="w-4 h-4 text-amber-400" />
                {activeBookingsCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-slate-950 font-bold text-[9px] flex items-center justify-center">
                    {activeBookingsCount}
                  </span>
                )}
              </button>
              <button
                onClick={onOpenDirectory}
                className="p-2 text-slate-400 hover:text-white bg-slate-900 rounded-lg"
                title="State Bus Stands"
              >
                <Compass className="w-4 h-4 text-sky-400" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
