import React, { useState } from 'react';
import { BookingTicket } from '../types';
import { auth } from '../firebase';
import { cancelBookingInFirestore } from '../services/firestoreService';
import { useToast } from './ToastProvider';
import { Ticket, WifiOff, QrCode, MapPin, ShieldCheck, X, PhoneCall, XCircle, AlertTriangle } from 'lucide-react';

interface OfflineWalletModalProps {
  bookings: BookingTicket[];
  onClose: () => void;
  onOpenLiveTracker: (ticket: BookingTicket) => void;
  onBookingCancelled?: (pnr: string, refundAmount: number) => void;
}

interface PendingCancelState {
  ticket: BookingTicket;
  refundAmount: number;
  refundPercent: number;
  policyLabel: string;
}

export const OfflineWalletModal: React.FC<OfflineWalletModalProps> = ({
  bookings,
  onClose,
  onOpenLiveTracker,
  onBookingCancelled,
}) => {
  const { showToast } = useToast();
  const [quotingPnr, setQuotingPnr] = useState<string | null>(null);
  const [pendingCancel, setPendingCancel] = useState<PendingCancelState | null>(null);
  const [cancelling, setCancelling] = useState(false);

  const handleRequestCancelQuote = async (ticket: BookingTicket) => {
    setQuotingPnr(ticket.pnr);
    try {
      const res = await fetch('/api/bookings/refund-quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          totalAmountPaid: ticket.totalAmountPaid,
          departureDate: ticket.departureDate,
          departureTime: ticket.departureTime,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data?.error || 'Could not calculate refund quote.', 'error');
        return;
      }
      setPendingCancel({
        ticket,
        refundAmount: Number(data.refundAmount ?? 0),
        refundPercent: Number(data.refundPercent ?? 0),
        policyLabel: String(data.policyLabel || 'Standard cancellation policy'),
      });
    } catch {
      const est = Math.round(ticket.totalAmountPaid * 0.75);
      setPendingCancel({
        ticket,
        refundAmount: est,
        refundPercent: 75,
        policyLabel: 'Estimated offline refund (75%)',
      });
    } finally {
      setQuotingPnr(null);
    }
  };

  const handleConfirmCancel = async () => {
    if (!pendingCancel) return;
    setCancelling(true);
    try {
      if (auth.currentUser && pendingCancel.ticket.userId === auth.currentUser.uid) {
        await cancelBookingInFirestore(pendingCancel.ticket, pendingCancel.refundAmount);
      }
      onBookingCancelled?.(pendingCancel.ticket.pnr, pendingCancel.refundAmount);
      showToast(
        `Ticket ${pendingCancel.ticket.pnr} cancelled. Refund ₹${pendingCancel.refundAmount} initiated.`,
        'success'
      );
      setPendingCancel(null);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to cancel ticket right now.';
      showToast(msg, 'error');
    } finally {
      setCancelling(false);
    }
  };

  const renderStatusBadge = (status: BookingTicket['status']) => {
    if (status === 'CANCELLED') {
      return (
        <span className="text-[11px] font-semibold text-rose-400">
          Cancelled
        </span>
      );
    }
    if (status === 'COMPLETED') {
      return <span className="text-[11px] font-semibold text-slate-400">Completed</span>;
    }
    if (status === 'IN_TRANSIT') {
      return <span className="text-[11px] font-semibold text-sky-400">In Transit</span>;
    }
    return <span className="text-[11px] font-semibold text-emerald-400">Confirmed</span>;
  };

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
                <span className="text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 font-semibold flex items-center gap-1">
                  <WifiOff className="w-3 h-3" />
                  Offline Ready
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Show boarding pass QR, manage cancellations & view bus details without internet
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

        {/* Inline Cancel Confirmation Panel */}
        {pendingCancel && (
          <div className="mx-4 sm:mx-6 mt-4 bg-rose-950/50 border border-rose-500/40 rounded-2xl p-4 space-y-3">
            <div className="flex items-start gap-2.5 text-xs">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="font-bold text-white">
                  Confirm cancellation for PNR {pendingCancel.ticket.pnr}?
                </div>
                <p className="text-slate-300 mt-1">
                  {pendingCancel.policyLabel}. Estimated refund:{' '}
                  <strong className="font-mono tabular-nums text-emerald-400">
                    ₹{pendingCancel.refundAmount} ({pendingCancel.refundPercent}%)
                  </strong>
                  . Seats will be released immediately.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                disabled={cancelling}
                onClick={() => setPendingCancel(null)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium"
              >
                Keep Ticket
              </button>
              <button
                type="button"
                disabled={cancelling}
                onClick={handleConfirmCancel}
                className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold disabled:opacity-50"
              >
                {cancelling ? 'Cancelling...' : `Cancel & Refund ₹${pendingCancel.refundAmount}`}
              </button>
            </div>
          </div>
        )}

        {/* Offline Wallet List */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-5">
          {bookings.length === 0 ? (
            <div className="text-center py-12 bg-slate-950/60 rounded-2xl border border-slate-800 p-6 space-y-3">
              <Ticket className="w-12 h-12 text-slate-600 mx-auto" />
              <h4 className="text-base font-bold text-white">No Tickets in Offline Wallet</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Any bus ticket you book on BharatBus syncs to your account and is cached locally on your device for offline boarding.
              </p>
            </div>
          ) : (
            bookings.map((t) => (
              <div
                key={t.pnr}
                className={`bg-slate-950 border rounded-2xl p-5 shadow-lg space-y-4 ${
                  t.status === 'CANCELLED' ? 'border-rose-900/60 opacity-80' : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Header row */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-slate-950 font-bold">
                      <Ticket className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white flex items-center gap-2">
                        <span>{t.operatorName}</span>
                        <span>·</span>
                        {renderStatusBadge(t.status)}
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono">
                        Bus #{t.busNumber} · {t.coachName}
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
                    <div className="text-amber-400 font-mono tabular-nums font-semibold mt-1">
                      {t.departureDate} at {t.departureTime}
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <div className="text-[10px] text-slate-400 flex items-center sm:justify-end gap-1">
                      <MapPin className="w-3 h-3 text-emerald-400" /> Destination Bus Terminal
                    </div>
                    <div className="font-bold text-white text-sm mt-0.5">{t.destCity}</div>
                    <div className="text-[11px] text-slate-300 truncate">{t.destStand}</div>
                    <div className="text-emerald-400 font-mono tabular-nums font-semibold mt-1">
                      {t.arrivalTime} ({t.duration})
                    </div>
                  </div>
                </div>

                {/* Passenger Seats & Actions */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs">
                  <div>
                    <div className="text-[10px] text-slate-400">Reserved Seats</div>
                    <div className="font-bold text-white text-sm">
                      {t.passengers.map((p) => p.seatNumber).join(', ')}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {t.passengers.map((p) => p.name).join(', ')}
                    </div>
                    <div className="text-[10px] text-emerald-400 mt-1 font-mono">
                      {t.boardingPoint.name} ({t.platformNumber || 'Platform 4'})
                    </div>
                    {t.status === 'CANCELLED' && (
                      <div className="text-[11px] text-rose-300 font-mono tabular-nums mt-1">
                        Refund initiated: ₹{t.refundAmount ?? 0}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="bg-white p-1 rounded-lg">
                      <QrCode className="w-14 h-14 text-slate-950" />
                    </div>
                    <div className="text-left space-y-1.5">
                      {t.status !== 'CANCELLED' && (
                        <button
                          type="button"
                          onClick={() => onOpenLiveTracker(t)}
                          className="w-full px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[11px] rounded-lg transition-all flex items-center gap-1 shadow-sm"
                        >
                          <MapPin className="w-3 h-3" />
                          Track Live Bus
                        </button>
                      )}

                      {t.status === 'CONFIRMED' && (
                        <button
                          type="button"
                          disabled={quotingPnr === t.pnr}
                          onClick={() => handleRequestCancelQuote(t)}
                          className="w-full px-3 py-1.5 bg-slate-900 hover:bg-rose-950/60 border border-slate-700 hover:border-rose-500/40 text-rose-300 font-semibold text-[11px] rounded-lg transition-all flex items-center gap-1"
                        >
                          <XCircle className="w-3 h-3" />
                          {quotingPnr === t.pnr ? 'Calculating...' : 'Cancel Ticket'}
                        </button>
                      )}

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
              Offline Cache Synced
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
