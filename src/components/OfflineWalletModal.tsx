import React from 'react';
import { BookingTicket } from '../types';
import { Ticket, WifiOff, QrCode, Download, MapPin, Clock, Calendar, CheckCircle2, ShieldCheck, X, PhoneCall } from 'lucide-react';

interface OfflineWalletModalProps {
  bookings: BookingTicket[];
  onClose: () => void;
  onOpenLiveTracker: (ticket: BookingTicket) => void;
}

export const OfflineWalletModal: React.FC<OfflineWalletModalProps> = ({
  bookings,
  onClose,
  onOpenLiveTracker,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-3xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[94vh]">
        
        {/* Header */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 border border-orange-500/30 flex items-center justify-center font-bold">
              <Ticket className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-tight">
                  Offline Travel Pass & Ticket Wallet
                </h3>
                <span className="text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20 font-semibold flex items-center gap-1">
                  <WifiOff className="w-3 h-3" />
                  Offline Ready
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Show boarding pass barcode, conductor verification & bus details without internet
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

        {/* Offline Wallet List */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-5">
          
          {bookings.length === 0 ? (
            <div className="text-center py-12 bg-slate-950/60 rounded-2xl border border-slate-800 p-6 space-y-3">
              <Ticket className="w-12 h-12 text-slate-600 mx-auto" />
              <h4 className="text-base font-bold text-white">No Tickets in Offline Wallet</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Any bus ticket you book on BharatBus is automatically encrypted and stored locally on your device for offline boarding.
              </p>
            </div>
          ) : (
            bookings.map((t) => (
              <div
                key={t.pnr}
                className="bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 shadow-lg space-y-4 relative"
              >
                {/* Header row */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-slate-950 font-bold">
                      <Ticket className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">{t.operatorName}</div>
                      <div className="text-[11px] text-slate-400 font-mono">
                        Bus #{t.busNumber} • {t.coachName}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-[10px] text-slate-400 uppercase font-bold">PNR Code</div>
                    <div className="text-base font-black font-mono text-amber-400 tracking-wider">
                      {t.pnr}
                    </div>
                  </div>
                </div>

                {/* Journey Corridor */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-900/60 p-3.5 rounded-xl border border-slate-800/80">
                  <div>
                    <div className="text-[10px] text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-amber-400" /> Origin Bus Terminal
                    </div>
                    <div className="font-bold text-white text-sm mt-0.5">{t.sourceCity}</div>
                    <div className="text-[11px] text-slate-300 truncate">{t.sourceStand}</div>
                    <div className="text-amber-400 font-mono font-semibold mt-1">
                      📅 {t.departureDate} at {t.departureTime}
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <div className="text-[10px] text-slate-400 flex items-center sm:justify-end gap-1">
                      <MapPin className="w-3 h-3 text-emerald-400" /> Destination Bus Terminal
                    </div>
                    <div className="font-bold text-white text-sm mt-0.5">{t.destCity}</div>
                    <div className="text-[11px] text-slate-300 truncate">{t.destStand}</div>
                    <div className="text-emerald-400 font-mono font-semibold mt-1">
                      🏁 {t.arrivalTime} ({t.duration})
                    </div>
                  </div>
                </div>

                {/* Passenger Seats & QR Verification */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs">
                  <div>
                    <div className="text-[10px] text-slate-400">Reserved Seats</div>
                    <div className="font-bold text-white text-sm">
                      {t.passengers.map(p => p.seatNumber).join(', ')}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {t.passengers.map(p => p.name).join(', ')}
                    </div>
                    <div className="text-[10px] text-emerald-400 mt-1 font-mono">
                      📍 {t.boardingPoint.name} ({t.platformNumber || 'Platform 4'})
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="bg-white p-1 rounded-lg">
                      <QrCode className="w-14 h-14 text-slate-950" />
                    </div>
                    <div className="text-left space-y-1.5">
                      <button
                        type="button"
                        onClick={() => onOpenLiveTracker(t)}
                        className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[11px] rounded-lg transition-all flex items-center gap-1 shadow-sm"
                      >
                        <MapPin className="w-3 h-3" />
                        Track Live Bus
                      </button>

                      <div className="text-[10px] text-slate-400 flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3 text-emerald-400" />
                        Offline Verified Pass
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            ))
          )}

          {/* Help Notice */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                Need 24x7 Bus Stand Emergency Helpline? Dial <strong>1800-200-8899</strong> (Toll Free)
              </span>
            </div>
            <span className="text-slate-500 font-mono text-[11px]">
              Offline Database Sync: OK
            </span>
          </div>

        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3 bg-slate-950 border-t border-slate-800 text-right">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-xl transition-all"
          >
            Close Wallet
          </button>
        </div>

      </div>
    </div>
  );
};
