import React, { useEffect } from 'react';
import { BookingTicket } from '../types';
import confetti from 'canvas-confetti';
import { CheckCircle2, QrCode, Download, MapPin, Copy, ShieldCheck } from 'lucide-react';
import { useToast } from './ToastProvider';

interface BookingConfirmationModalProps {
  ticket: BookingTicket;
  onClose: () => void;
  onOpenLiveTracker: (ticket: BookingTicket) => void;
  onOpenOfflineWallet: () => void;
}

export const BookingConfirmationModal: React.FC<BookingConfirmationModalProps> = ({
  ticket,
  onClose,
  onOpenLiveTracker,
  onOpenOfflineWallet,
}) => {
  const { showToast } = useToast();

  useEffect(() => {
    // Fire festive celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#10b981', '#3b82f6', '#ec4899'],
      });
    } catch (e) {
      console.log('Confetti triggered', e);
    }
  }, []);

  const handleCopyPnr = async () => {
    try {
      await navigator.clipboard.writeText(ticket.pnr);
      showToast(`PNR ${ticket.pnr} copied to clipboard`, 'success');
    } catch {
      showToast(`PNR: ${ticket.pnr}`, 'info');
    }
  };

  const handleDownloadTicket = () => {
    const ticketHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>BharatBus E-Ticket - ${ticket.pnr}</title>
          <style>
            body { font-family: system-ui, sans-serif; background: #f8fafc; padding: 24px; color: #0f172a; }
            .card { max-width: 600px; margin: 0 auto; background: #fff; border-radius: 12px; padding: 24px; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
            .header { border-bottom: 2px dashed #cbd5e1; padding-bottom: 16px; margin-bottom: 16px; display: flex; justify-content: space-between; }
            .pnr { font-size: 20px; font-weight: bold; color: #d97706; }
            .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px; }
            .label { font-size: 11px; color: #64748b; text-transform: uppercase; }
            .val { font-size: 14px; font-weight: 600; color: #0f172a; }
            .footer { background: #f1f5f9; padding: 12px; border-radius: 8px; font-size: 12px; color: #475569; text-align: center; }
          </style>
        </head>
        <body>
          <div class="card">
            <div class="header">
              <div>
                <h2>BharatBus E-Ticket</h2>
                <p>${ticket.operatorName}</p>
              </div>
              <div>
                <div class="label">PNR Number</div>
                <div class="pnr">${ticket.pnr}</div>
              </div>
            </div>
            <div class="grid">
              <div>
                <div class="label">From</div>
                <div class="val">${ticket.sourceCity} (${ticket.sourceStand})</div>
                <div class="label" style="margin-top: 4px;">Departure</div>
                <div class="val">${ticket.departureDate} at ${ticket.departureTime}</div>
              </div>
              <div>
                <div class="label">To</div>
                <div class="val">${ticket.destCity} (${ticket.destStand})</div>
                <div class="label" style="margin-top: 4px;">Arrival</div>
                <div class="val">${ticket.arrivalTime} (${ticket.duration})</div>
              </div>
            </div>
            <div style="margin-bottom: 16px;">
              <div class="label">Seats & Passengers</div>
              ${ticket.passengers.map(p => `<div class="val">${p.name} (Age ${p.age}, ${p.gender}) - Seat ${p.seatNumber}</div>`).join('')}
            </div>
            <div class="grid">
              <div>
                <div class="label">Boarding Point</div>
                <div class="val">${ticket.boardingPoint.name}</div>
              </div>
              <div>
                <div class="label">Platform</div>
                <div class="val">${ticket.platformNumber || 'Platform 4'}</div>
              </div>
            </div>
            <div class="footer">
              Total Amount Paid: ₹${ticket.totalAmountPaid} (${ticket.paymentMethod}) • Saved Offline in BharatBus Wallet
            </div>
          </div>
        </body>
      </html>
    `;
    const blob = new Blob([ticketHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BharatBus-Ticket-${ticket.pnr}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden my-auto flex flex-col p-6 sm:p-8 relative">
        
        {/* Confetti & Success Banner */}
        <div className="text-center space-y-2 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20 animate-bounce">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Booking Confirmed!
          </h2>
          <p className="text-xs text-slate-400">
            Your bus ticket has been confirmed & stored in your Offline Wallet.
          </p>
        </div>

        {/* Boarding Pass Card */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 relative overflow-hidden space-y-4">
          
          {/* Top Row: PNR & Operator */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                Booking PNR
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xl font-black font-mono text-amber-400 tracking-wider">
                  {ticket.pnr}
                </span>
                <button
                  type="button"
                  onClick={handleCopyPnr}
                  className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all text-[10px] flex items-center gap-1"
                >
                  <Copy className="w-3 h-3" />
                  Copy
                </button>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Confirmed Pass
              </span>
              <div className="text-xs font-bold text-white mt-1">
                {ticket.operatorName}
              </div>
            </div>
          </div>

          {/* Journey Route Details */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <div className="text-[10px] text-slate-400">From</div>
              <div className="font-bold text-white text-sm">{ticket.sourceCity}</div>
              <div className="text-[10px] text-slate-400 truncate">{ticket.sourceStand}</div>
              <div className="text-amber-400 font-mono font-bold mt-1">
                {ticket.departureDate} at {ticket.departureTime}
              </div>
            </div>

            <div className="text-right">
              <div className="text-[10px] text-slate-400">To</div>
              <div className="font-bold text-white text-sm">{ticket.destCity}</div>
              <div className="text-[10px] text-slate-400 truncate">{ticket.destStand}</div>
              <div className="text-emerald-400 font-mono font-bold mt-1">
                {ticket.arrivalTime} ({ticket.duration})
              </div>
            </div>
          </div>

          {/* Seats & QR Code */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs">
            <div>
              <div className="text-[10px] text-slate-400">Reserved Seats</div>
              <div className="font-bold text-white text-sm">
                {ticket.passengers.map(p => p.seatNumber).join(', ')}
              </div>
              <div className="text-[10px] text-slate-400 mt-1">
                {ticket.passengers.map(p => p.name).join(', ')}
              </div>
            </div>

            <div className="flex items-center gap-2 bg-slate-900 px-3 py-2 rounded-xl border border-slate-800">
              <QrCode className="w-8 h-8 text-amber-400" />
              <div className="text-[9px] font-mono text-slate-400 leading-tight">
                Scan at<br />Boarding
              </div>
            </div>
          </div>

          {/* Offline Saved Guarantee */}
          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800/60">
            <span className="flex items-center gap-1 text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              Available Offline Without Internet
            </span>
            <span className="font-mono text-white font-semibold">
              Paid: ₹{ticket.totalAmountPaid}
            </span>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
          <button
            type="button"
            onClick={() => onOpenLiveTracker(ticket)}
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold py-3 px-4 rounded-xl shadow-lg shadow-emerald-500/20 text-xs transition-all flex items-center justify-center gap-2"
          >
            <MapPin className="w-4 h-4" />
            Track Live GPS Status Now
          </button>

          <button
            type="button"
            onClick={handleDownloadTicket}
            className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-4 rounded-xl border border-slate-700 text-xs transition-all flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4 text-amber-400" />
            Download E-Ticket Pass
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs">
          <button
            type="button"
            onClick={onOpenOfflineWallet}
            className="text-amber-400 hover:underline font-medium"
          >
            View in Offline Wallet →
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
