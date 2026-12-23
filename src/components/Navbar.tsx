import React from 'react';
import { UserProfile, BookingTicket } from '../types';
import { WifiOff, Ticket } from 'lucide-react';

interface NavbarProps {
  user: UserProfile;
  bookings: BookingTicket[];
  onOpenPnrModal: () => void;
  onOpenLiveTracker: () => void;
  onOpenDirectory: () => void;
  onOpenOfflineWallet: () => void;
  onOpenProfileModal: () => void;
  onOpenAdminConsole?: () => void;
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
  onOpenAdminConsole,
  isOffline,
}) => {
  const activeCount = bookings.filter(
    (b) => b.status === 'CONFIRMED' || b.status === 'IN_TRANSIT'
  ).length;

  return (
    <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          Bharat<span className="text-amber-500">Bus</span>
        </button>

        {/* Zone 2: 4–5 clean single-line text nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
          <button
            type="button"
            onClick={onOpenDirectory}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Terminals
          </button>
          <button
            type="button"
            onClick={onOpenLiveTracker}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Live Map
          </button>
          <button
            type="button"
            onClick={onOpenPnrModal}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            PNR Lookup
          </button>
          <button
            type="button"
            onClick={onOpenOfflineWallet}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Wallet{activeCount > 0 ? ` (${activeCount})` : ''}
          </button>
          {user.role === 'admin' && onOpenAdminConsole && (
            <button
              type="button"
              onClick={onOpenAdminConsole}
              className="text-amber-400 hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
            >
              Admin Console
            </button>
          )}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          {isOffline && (
            <span className="hidden sm:inline-flex items-center gap-1 text-xs text-amber-400 whitespace-nowrap">
              <WifiOff className="w-3.5 h-3.5" />
              Offline
            </span>
          )}
          <button
            type="button"
            onClick={onOpenOfflineWallet}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white"
            aria-label="Open Wallet"
          >
            <Ticket className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onOpenProfileModal}
            className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0"
          >
            {user.isGuest ? 'Sign In' : user.name.split(' ')[0] || 'Account'}
          </button>
        </div>
      </div>
    </header>
  );
};
