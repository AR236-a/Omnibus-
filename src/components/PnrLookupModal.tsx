import React, { useEffect, useState } from 'react';
import { BookingTicket } from '../types';
import { getBookings } from '../utils/storage';
import { auth } from '../firebase';
import { getBookingByPnr } from '../services/firestoreService';
import { Search, CheckCircle2, MapPin, Navigation, AlertCircle, X, ShieldCheck, XCircle } from 'lucide-react';

interface PnrLookupModalProps {
  bookings?: BookingTicket[];
  onClose: () => void;
  onOpenLiveTracker: (ticket: BookingTicket) => void;
}

export const PnrLookupModal: React.FC<PnrLookupModalProps> = ({
  bookings,
  onClose,
  onOpenLiveTracker,
}) => {
  const initialList = bookings && bookings.length > 0 ? bookings : getBookings();
  const [pnrInput, setPnrInput] = useState(initialList[0]?.pnr || '');
  const [searchedTicket, setSearchedTicket] = useState<BookingTicket | null>(
    initialList.length > 0 ? initialList[0] : null
  );
  const [isSearching, setIsSearching] = useState(false);
  const [notFoundPnr, setNotFoundPnr] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const latest = bookings && bookings.length > 0 ? bookings : getBookings();
    if (latest.length === 0) return;
    setSearchedTicket((prev) => {
      if (!prev) return latest[0];
      return latest.find((b) => b.pnr === prev.pnr) || prev;
    });
    setPnrInput((prev) => prev || latest[0].pnr);
  }, [bookings]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = pnrInput.trim().toUpperCase();
    if (!query) return;

    setIsSearching(true);
    setNotFoundPnr(null);
    setErrorMsg(null);

    try {
      let found: BookingTicket | null = null;

      // 1. Query Firestore directly if authenticated
      if (auth.currentUser) {
        try {
          found = await getBookingByPnr(query);
        } catch {
          // Permission denied or offline — fall through to local wallet cache
        }
      }

      // 2. Fallback to latest synced bookings prop & offline cached wallet bookings
      if (!found) {
        const pool = [...(bookings || []), ...getBookings()];
        found = pool.find((b) => b.pnr.toUpperCase() === query) || null;
      }

      if (found) {
        setSearchedTicket(found);
      } else {
        setSearchedTicket(null);
        setNotFoundPnr(query);
      }
    } catch {
      setErrorMsg('Could not query PNR right now. Check your connection and try again.');
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[94vh]">
        {/* Header */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 border border-sky-500/30 flex items-center justify-center font-bold">
              <Search className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">
                Instant PNR Status & Live Trip Updates
              </h3>
              <p className="text-xs text-slate-400">
                Look up real bookings saved to your account or offline wallet
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 sm:p-6 bg-slate-950/50 border-b border-slate-800">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-slate-500">
                PNR:
              </span>
              <input
                type="text"
                value={pnrInput}
                onChange={(e) => setPnrInput(e.target.value.toUpperCase())}
                placeholder="Enter PNR (e.g. BB78923410)"
                className="w-full bg-slate-900 border border-slate-700 focus:border-amber-500 rounded-xl pl-14 pr-4 py-2.5 text-sm text-white font-mono font-bold uppercase focus:outline-none"
                required
              />
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs transition-all flex items-center gap-1.5 shrink-0 shadow-md shadow-amber-500/20"
            >
              <Search className="w-3.5 h-3.5" />
              {isSearching ? 'Searching...' : 'Check Status'}
            </button>
          </form>
        </div>

        {/* Search Results */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {errorMsg && (
            <div className="bg-rose-950/50 border border-rose-500/40 rounded-xl p-3 text-xs text-rose-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              {errorMsg}
            </div>
          )}

          {searchedTicket ? (
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
              {/* Top Row */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold">PNR Number</div>
                  <div className="text-lg font-black font-mono text-amber-400 tracking-wider">
                    {searchedTicket.pnr}
                  </div>
                </div>

                <div className="text-right">
                  {searchedTicket.status === 'CANCELLED' ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-400">
                      <XCircle className="w-3.5 h-3.5" />
                      Cancelled (Refund ₹{searchedTicket.refundAmount ?? 0})
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {searchedTicket.status === 'COMPLETED'
                        ? 'Journey Completed'
                        : searchedTicket.status === 'IN_TRANSIT'
                        ? 'In Transit'
                        : 'Confirmed · Chart Prepared'}
                    </span>
                  )}
                  <div className="text-[11px] text-slate-400 mt-1">
                    {searchedTicket.platformNumber || 'Platform 4'}
                  </div>
                </div>
              </div>

              {/* Journey Route Details */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="text-[10px] text-slate-400">Origin Bus Stand</div>
                  <div className="font-bold text-white text-sm">{searchedTicket.sourceCity}</div>
                  <div className="text-[10px] text-slate-400 truncate">{searchedTicket.sourceStand}</div>
                  <div className="text-amber-400 font-mono tabular-nums font-bold mt-1">
                    {searchedTicket.departureDate} · {searchedTicket.departureTime}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] text-slate-400">Destination Bus Stand</div>
                  <div className="font-bold text-white text-sm">{searchedTicket.destCity}</div>
                  <div className="text-[10px] text-slate-400 truncate">{searchedTicket.destStand}</div>
                  <div className="text-emerald-400 font-mono tabular-nums font-bold mt-1">
                    {searchedTicket.arrivalTime} ({searchedTicket.duration})
                  </div>
                </div>
              </div>

              {/* Passengers */}
              <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 text-xs space-y-1.5">
                <div className="text-[10px] text-slate-400 font-bold uppercase">
                  Passenger & Seat Assignment
                </div>
                {searchedTicket.passengers.map((p, i) => (
                  <div key={i} className="flex justify-between items-center text-white">
                    <span>
                      {p.name} ({p.gender}, {p.age} yrs)
                    </span>
                    <span className="font-mono font-bold text-amber-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                      Seat: {p.seatNumber}
                    </span>
                  </div>
                ))}
              </div>

              {/* Boarding Point */}
              <div className="text-xs text-slate-300 bg-slate-900/40 p-3 rounded-xl border border-slate-800/80">
                <div className="font-semibold text-white flex items-center gap-1.5 mb-0.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  Exact Boarding Location
                </div>
                <div className="text-slate-300 font-medium">{searchedTicket.boardingPoint.name}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  {searchedTicket.boardingPoint.landmark}
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {searchedTicket.status !== 'CANCELLED' && (
                  <button
                    type="button"
                    onClick={() => onOpenLiveTracker(searchedTicket)}
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-2.5 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-md shadow-emerald-500/20"
                  >
                    <Navigation className="w-4 h-4" />
                    Track Live GPS Location
                  </button>
                )}

                <div className="flex items-center justify-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-3 py-2">
                  <ShieldCheck className="w-4 h-4" />
                  Verified Booking Record
                </div>
              </div>
            </div>
          ) : notFoundPnr ? (
            <div className="text-center py-10 bg-slate-950/60 border border-slate-800 rounded-2xl p-6 space-y-2">
              <AlertCircle className="w-10 h-10 text-amber-400 mx-auto" />
              <h4 className="text-sm font-bold text-white">PNR Not Found</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                No booking matching <span className="font-mono text-amber-400">{notFoundPnr}</span> was found in your account or offline wallet. Make sure you are signed in with the Google account used during booking.
              </p>
            </div>
          ) : (
            <div className="text-center py-10 text-slate-400 text-xs">
              Enter your PNR number above to check live booking status.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3 bg-slate-950 border-t border-slate-800 text-right">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-xl transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
