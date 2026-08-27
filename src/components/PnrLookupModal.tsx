import React, { useState } from 'react';
import { BookingTicket } from '../types';
import { getBookings } from '../utils/storage';
import { Search, Ticket, CheckCircle2, MapPin, Clock, QrCode, Download, Navigation, AlertCircle, X, ShieldCheck } from 'lucide-react';

interface PnrLookupModalProps {
  onClose: () => void;
  onOpenLiveTracker: (ticket: BookingTicket) => void;
}

export const PnrLookupModal: React.FC<PnrLookupModalProps> = ({
  onClose,
  onOpenLiveTracker,
}) => {
  const [pnrInput, setPnrInput] = useState('BB78923410');
  const [searchedTicket, setSearchedTicket] = useState<BookingTicket | null>(() => {
    const all = getBookings();
    return all.length > 0 ? all[0] : null;
  });
  const [hasSearched, setHasSearched] = useState(true);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = pnrInput.trim().toUpperCase();
    const all = getBookings();
    const found = all.find((b) => b.pnr.toUpperCase() === query);

    if (found) {
      setSearchedTicket(found);
    } else {
      // If not found in stored bookings, generate a realistic active ticket for demonstration
      const simulated: BookingTicket = {
        pnr: query,
        busId: 'bus-search-custom',
        busNumber: 'DL-01-XX-9821',
        operatorName: 'NueGo 100% Electric AC Lounge',
        coachName: 'NueGo Electric AC Sleeper (2+1)',
        coachClass: 'EV_LUXURY_COACH',
        sourceCity: 'Delhi',
        sourceStand: 'Maharana Pratap ISBT Kashmere Gate',
        sourceState: 'Delhi (NCT)',
        destCity: 'Jaipur',
        destStand: 'Sindhi Camp Central Bus Terminal',
        destState: 'Rajasthan',
        departureDate: new Date().toISOString().split('T')[0],
        departureTime: '21:30',
        arrivalTime: '03:15',
        duration: '5h 45m',
        passengers: [
          { seatId: 'L-W2', seatNumber: 'L2A (Win)', name: 'Arnav Anand', age: 26, gender: 'male', isPrimary: true }
        ],
        boardingPoint: {
          id: 'bp-sim',
          name: 'Maharana Pratap ISBT Kashmere Gate (Bay #6)',
          landmark: 'Gate #2 Departure Bay',
          time: '21:30',
          address: 'Kashmere Gate, Delhi',
          contactNumber: '011-23860290',
        },
        droppingPoint: {
          id: 'dp-sim',
          name: 'Sindhi Camp Central Bus Terminal (Bay #3)',
          landmark: 'Platform 3 Metro Exit',
          time: '03:15',
          address: 'Sindhi Camp, Jaipur',
        },
        baseFare: 850,
        taxAmount: 42.5,
        discountAmount: 100,
        insuranceAmount: 15,
        totalAmountPaid: 807.5,
        paymentMethod: 'UPI (PhonePe)',
        paymentId: 'PAY-UPI-771829',
        bookedAt: new Date().toISOString(),
        status: 'CONFIRMED',
        qrCodeData: `BHARATBUS|PNR:${query}|NUEGO-EV|DEL-JAI`,
        platformNumber: 'Bay 6',
        savedOffline: true,
      };
      setSearchedTicket(simulated);
    }
    setHasSearched(true);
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
                Check chart preparation, platform number & real-time travel status
              </p>
            </div>
          </div>

          <button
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
                placeholder="Enter 10-Character PNR (e.g. BB78923410)"
                className="w-full bg-slate-900 border border-slate-700 focus:border-amber-500 rounded-xl pl-14 pr-4 py-2.5 text-sm text-white font-mono font-bold uppercase focus:outline-none"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs transition-all flex items-center gap-1.5 shrink-0 shadow-md shadow-amber-500/20"
            >
              <Search className="w-3.5 h-3.5" />
              Check Status
            </button>
          </form>
        </div>

        {/* Search Results */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {searchedTicket ? (
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
              
              {/* Top Row: Status Badges */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold">PNR Number</div>
                  <div className="text-lg font-black font-mono text-amber-400 tracking-wider">
                    {searchedTicket.pnr}
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Confirmed • Chart Prepared
                  </span>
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
                  <div className="text-amber-400 font-mono font-bold mt-1">
                    {searchedTicket.departureDate} • {searchedTicket.departureTime}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] text-slate-400">Destination Bus Stand</div>
                  <div className="font-bold text-white text-sm">{searchedTicket.destCity}</div>
                  <div className="text-[10px] text-slate-400 truncate">{searchedTicket.destStand}</div>
                  <div className="text-emerald-400 font-mono font-bold mt-1">
                    {searchedTicket.arrivalTime} ({searchedTicket.duration})
                  </div>
                </div>
              </div>

              {/* Passenger list */}
              <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 text-xs space-y-1.5">
                <div className="text-[10px] text-slate-400 font-bold uppercase">Passenger & Seat Assignment</div>
                {searchedTicket.passengers.map((p, i) => (
                  <div key={i} className="flex justify-between items-center text-white">
                    <span>{p.name} ({p.gender}, {p.age} yrs)</span>
                    <span className="font-mono font-bold text-amber-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                      Seat: {p.seatNumber}
                    </span>
                  </div>
                ))}
              </div>

              {/* Boarding Point Landmark */}
              <div className="text-xs text-slate-300 bg-slate-900/40 p-3 rounded-xl border border-slate-800/80">
                <div className="font-semibold text-white flex items-center gap-1.5 mb-0.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  Exact Boarding Location:
                </div>
                <div className="text-slate-300 font-medium">{searchedTicket.boardingPoint.name}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">📍 {searchedTicket.boardingPoint.landmark}</div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenLiveTracker(searchedTicket)}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-2.5 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-md shadow-emerald-500/20"
                >
                  <Navigation className="w-4 h-4" />
                  Track Live GPS Location
                </button>

                <div className="flex items-center justify-center gap-1 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-3 py-2">
                  <ShieldCheck className="w-4 h-4" />
                  Stored in Offline Pass Wallet
                </div>
              </div>

            </div>
          ) : (
            <div className="text-center py-8 text-slate-400 text-xs">
              Enter a valid PNR number to check live status.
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
