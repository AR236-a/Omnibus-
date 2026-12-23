import React, { useState, useEffect } from 'react';
import { signInWithPopup } from 'firebase/auth';
import {
  BusRouteSchedule,
  Seat,
  BoardingPoint,
  DroppingPoint,
  PassengerInfo,
  BookingTicket,
  UserProfile,
} from '../types';
import { generatePNR } from '../utils/storage';
import { auth, googleProvider } from '../firebase';
import { createBookingWithSeats } from '../services/firestoreService';
import { useToast } from './ToastProvider';
import {
  ShieldCheck,
  Lock,
  QrCode,
  CreditCard,
  Landmark,
  Wallet,
  Check,
  Tag,
  ArrowRight,
  X,
  AlertCircle,
  LogIn,
} from 'lucide-react';

interface CheckoutModalProps {
  bus: BusRouteSchedule;
  selectedSeats: Seat[];
  boardingPoint: BoardingPoint;
  droppingPoint: DroppingPoint;
  user: UserProfile;
  travelDate: string;
  onClose: () => void;
  onBookingSuccess: (ticket: BookingTicket) => void;
}

interface FareBreakdown {
  baseFare: number;
  taxAmount: number;
  insuranceAmount: number;
  discountAmount: number;
  totalAmountPaid: number;
  promoMessage?: string;
  promoValid?: boolean;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  bus,
  selectedSeats,
  boardingPoint,
  droppingPoint,
  user,
  travelDate,
  onClose,
  onBookingSuccess,
}) => {
  const { showToast } = useToast();

  const [passengers, setPassengers] = useState<PassengerInfo[]>(() =>
    selectedSeats.map((seat, idx) => ({
      seatId: seat.id,
      seatNumber: seat.number,
      name: idx === 0 && user.name && !user.isGuest ? user.name : '',
      age: idx === 0 && user.age ? user.age : 25,
      gender: idx === 0 && user.gender ? user.gender : 'male',
      isPrimary: idx === 0,
    }))
  );

  const [email, setEmail] = useState(user.isGuest ? '' : user.email || '');
  const [phone, setPhone] = useState(user.phone || '+91 98765 43210');
  const [includeInsurance, setIncludeInsurance] = useState(true);
  const [promoCode, setPromoCode] = useState('FIRSTBUS');
  const [appliedPromoCode, setAppliedPromoCode] = useState('FIRSTBUS');
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  const baseTicketTotal = selectedSeats.reduce((acc, s) => acc + s.price, 0);
  const fallbackTax = Math.round(baseTicketTotal * 0.05);
  const fallbackInsurance = includeInsurance ? selectedSeats.length * 15 : 0;
  const fallbackDiscount = appliedPromoCode === 'FIRSTBUS' ? Math.min(150, baseTicketTotal) : 0;

  const [fare, setFare] = useState<FareBreakdown>({
    baseFare: baseTicketTotal,
    taxAmount: fallbackTax,
    insuranceAmount: fallbackInsurance,
    discountAmount: fallbackDiscount,
    totalAmountPaid: Math.max(0, baseTicketTotal + fallbackTax + fallbackInsurance - fallbackDiscount),
  });

  const [paymentMethod, setPaymentMethod] = useState<'UPI_QR' | 'UPI_APP' | 'CARD' | 'NETBANKING'>('UPI_QR');
  const [upiId, setUpiId] = useState('user@okaxis');
  const [cardNumber, setCardNumber] = useState('4532 8921 4455 0192');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvv, setCardCvv] = useState('412');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [formErrors, setFormErrors] = useState<string[]>([]);

  const [secondsRemaining, setSecondsRemaining] = useState(599);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Recompute authoritative fare locally while editing insurance / promo before final server verification
  useEffect(() => {
    const tax = Math.round(baseTicketTotal * 0.05);
    const ins = includeInsurance ? selectedSeats.length * 15 : 0;
    let disc = 0;
    if (appliedPromoCode === 'FIRSTBUS') disc = Math.min(150, baseTicketTotal);
    else if (appliedPromoCode === 'BHARAT10') disc = Math.round(baseTicketTotal * 0.1);
    else if (appliedPromoCode === 'EVGREEN' && bus.coachClass === 'EV_LUXURY_COACH') {
      disc = Math.min(200, baseTicketTotal);
    }
    setFare({
      baseFare: baseTicketTotal,
      taxAmount: tax,
      insuranceAmount: ins,
      discountAmount: disc,
      totalAmountPaid: Math.max(0, baseTicketTotal + tax + ins - disc),
    });
    if (appliedPromoCode && disc > 0) {
      setPromoSuccess(`Discount of ₹${disc} applied via ${appliedPromoCode}`);
    }
  }, [baseTicketTotal, includeInsurance, selectedSeats.length, appliedPromoCode, bus.coachClass]);

  const formatCountdown = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const handlePassengerChange = (index: number, field: keyof PassengerInfo, val: string | number) => {
    const updated = [...passengers];
    updated[index] = { ...updated[index], [field]: val };
    setPassengers(updated);
  };

  const handleApplyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    const code = promoCode.trim().toUpperCase();
    if (!code) {
      setAppliedPromoCode('');
      return;
    }
    if (code === 'FIRSTBUS') {
      setAppliedPromoCode('FIRSTBUS');
      setPromoSuccess('Flat ₹150 OFF applied!');
    } else if (code === 'BHARAT10') {
      setAppliedPromoCode('BHARAT10');
      setPromoSuccess(`10% OFF (₹${Math.round(baseTicketTotal * 0.1)}) applied!`);
    } else if (code === 'EVGREEN' && bus.coachClass === 'EV_LUXURY_COACH') {
      setAppliedPromoCode('EVGREEN');
      setPromoSuccess('Zero Emission Saver: ₹200 OFF applied!');
    } else if (code === 'EVGREEN') {
      setAppliedPromoCode('');
      setPromoError('EVGREEN is valid only on 100% Electric Luxury coaches.');
    } else {
      setAppliedPromoCode('');
      setPromoError('Invalid coupon code. Try FIRSTBUS, BHARAT10, or EVGREEN.');
    }
  };

  const handleInlineGoogleSignIn = async () => {
    setIsSigningIn(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (cred.user.email) setEmail(cred.user.email);
      if (cred.user.displayName && !passengers[0]?.name) {
        handlePassengerChange(0, 'name', cred.user.displayName);
      }
      showToast('Signed in with Google. You can now confirm your booking.', 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('unauthorized-domain')) {
        showToast('Sign-in domain is not authorized in Firebase Console.', 'error');
      } else if (msg.includes('popup-blocked')) {
        showToast('Browser blocked the sign-in popup. Please allow popups and try again.', 'error');
      } else {
        showToast('Google Sign-In was cancelled or failed. Please try again.', 'error');
      }
    } finally {
      setIsSigningIn(false);
    }
  };

  const handlePayAndConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors([]);

    const localErrors: string[] = [];
    passengers.forEach((p, i) => {
      if (p.name.trim().length < 2) localErrors.push(`Passenger #${i + 1}: enter a full name.`);
      if (!Number.isFinite(p.age) || p.age < 1 || p.age > 120) {
        localErrors.push(`Passenger #${i + 1}: age must be between 1 and 120.`);
      }
    });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      localErrors.push('Enter a valid email address for your e-ticket.');
    }
    if (phone.trim().length < 8) {
      localErrors.push('Enter a valid mobile number for SMS alerts.');
    }
    if (localErrors.length > 0) {
      setFormErrors(localErrors);
      return;
    }

    if (!auth.currentUser) {
      setFormErrors(['Please sign in with Google below so your ticket and seat locks are saved securely.']);
      return;
    }

    setIsProcessing(true);

    try {
      // 1. Validate booking & calculate authoritative fare on Express backend
      const validateRes = await fetch('/api/bookings/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          coachClass: bus.coachClass,
          baseSeatPrices: selectedSeats.map((s) => s.price),
          passengers: passengers.map((p) => ({
            seatId: p.seatId,
            seatNumber: p.seatNumber,
            name: p.name.trim(),
            age: Number(p.age),
            gender: p.gender,
            isPrimary: p.isPrimary,
          })),
          contactEmail: email.trim(),
          contactPhone: phone.trim(),
          includeInsurance,
          promoCode: appliedPromoCode,
        }),
      });

      const validateData = await validateRes.json();
      if (!validateRes.ok || !validateData.valid || !validateData.breakdown) {
        const msg =
          (Array.isArray(validateData?.details) && validateData.details.length > 0
            ? validateData.details
                .map((d: { message?: string } | string) => (typeof d === 'string' ? d : d.message))
                .filter(Boolean)
                .join(' ')
            : '') ||
          validateData?.error ||
          'Booking details could not be validated.';
        setFormErrors([msg]);
        setIsProcessing(false);
        return;
      }

      const authFare = validateData.breakdown as FareBreakdown;
      setFare(authFare);

      // 2. Build confirmed ticket and write atomically to Firestore (booking + seat locks)
      const newPnr = generatePNR();
      const paymentLabel =
        paymentMethod === 'UPI_QR'
          ? 'UPI (Instant QR Scan)'
          : paymentMethod === 'UPI_APP'
          ? 'UPI (Auto App)'
          : paymentMethod === 'CARD'
          ? 'Credit/Debit Card'
          : 'NetBanking';

      const confirmedTicket: BookingTicket = {
        pnr: newPnr,
        userId: auth.currentUser.uid,
        busId: bus.id,
        busNumber: bus.busNumber,
        operatorName: bus.operator.name,
        coachName: bus.coachName,
        coachClass: bus.coachClass,
        sourceCity: bus.sourceCity,
        sourceStand: bus.sourceStand,
        sourceState: bus.sourceState,
        destCity: bus.destCity,
        destStand: bus.destStand,
        destState: bus.destState,
        departureDate: travelDate,
        departureTime: bus.departureTime,
        arrivalTime: bus.arrivalTime,
        duration: bus.duration,
        passengers: passengers.map((p) => ({
          ...p,
          name: p.name.trim(),
          age: Number(p.age),
        })),
        seatIds: selectedSeats.map((s) => s.id),
        boardingPoint,
        droppingPoint,
        contactEmail: email.trim(),
        contactPhone: phone.trim(),
        promoCode: appliedPromoCode,
        baseFare: authFare.baseFare,
        taxAmount: authFare.taxAmount,
        discountAmount: authFare.discountAmount,
        insuranceAmount: authFare.insuranceAmount,
        totalAmountPaid: authFare.totalAmountPaid,
        refundAmount: 0,
        paymentMethod: paymentLabel,
        paymentId: `PAY-${Date.now().toString().slice(-8)}`,
        bookedAt: new Date().toISOString(),
        status: 'CONFIRMED',
        qrCodeData: `BHARATBUS|PNR:${newPnr}|BUS:${bus.busNumber}|FROM:${bus.sourceCity}|TO:${bus.destCity}|SEATS:${selectedSeats.map((s) => s.number).join(',')}`,
        platformNumber: `Platform #${Math.floor(1 + Math.random() * 8)}`,
        savedOffline: true,
      };

      await createBookingWithSeats(confirmedTicket);
      showToast(`Booking confirmed! PNR ${newPnr}`, 'success');
      onBookingSuccess(confirmedTicket);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to save booking. A selected seat may already be taken.';
      setFormErrors([msg]);
      showToast('Booking could not be completed. Please review errors.', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[94vh]">
        {/* Header */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                Express Fast Checkout & Dynamic Price Lock
              </h3>
              <p className="text-xs text-slate-400">
                Guaranteed Fare Lock for next{' '}
                <span className="text-amber-400 font-mono tabular-nums font-bold">
                  {formatCountdown(secondsRemaining)}
                </span>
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

        {/* Body Form */}
        <form onSubmit={handlePayAndConfirm} className="overflow-y-auto flex-1 p-4 sm:p-6 space-y-6">
          {/* Guest Sign-In Notice */}
          {(!auth.currentUser || user.isGuest) && (
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-amber-100">
                <div className="font-bold text-amber-300">Sign in required to lock seats</div>
                <p className="text-slate-300 mt-0.5">
                  Sign in with Google so your PNR, seat reservation, and offline pass sync securely to your account.
                </p>
              </div>
              <button
                type="button"
                onClick={handleInlineGoogleSignIn}
                disabled={isSigningIn}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg flex items-center gap-2 shrink-0 transition-colors"
              >
                <LogIn className="w-3.5 h-3.5" />
                {isSigningIn ? 'Signing in...' : 'Continue with Google'}
              </button>
            </div>
          )}

          {/* Validation Errors */}
          {formErrors.length > 0 && (
            <div className="bg-rose-950/50 border border-rose-500/40 rounded-xl p-3.5 text-xs text-rose-200 space-y-1">
              {formErrors.map((err, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{err}</span>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-5">
              {/* Trip Capsule */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-white">{bus.operator.name}</div>
                  <div className="text-slate-400 text-[11px]">
                    {bus.sourceCity} → {bus.destCity} · {travelDate}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-amber-400 font-semibold">{selectedSeats.length} Seat(s)</div>
                  <div className="text-slate-400 font-mono text-[11px]">
                    {selectedSeats.map((s) => s.id).join(', ')}
                  </div>
                </div>
              </div>

              {/* Passengers */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  Passenger Information ({passengers.length})
                </h4>

                {passengers.map((p, idx) => (
                  <div
                    key={p.seatId}
                    className="bg-slate-950/80 border border-slate-800/90 rounded-xl p-3.5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-amber-400 font-mono">
                        Passenger #{idx + 1} (Seat: {p.seatNumber})
                      </span>
                      {idx === 0 && (
                        <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded">
                          Primary Contact
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <div className="sm:col-span-6">
                        <label className="block text-[10px] text-slate-400 mb-0.5">Full Name</label>
                        <input
                          type="text"
                          required
                          value={p.name}
                          onChange={(e) => handlePassengerChange(idx, 'name', e.target.value)}
                          placeholder="e.g. Arnav Anand"
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-[10px] text-slate-400 mb-0.5">Age</label>
                        <input
                          type="number"
                          required
                          min={1}
                          max={120}
                          value={p.age}
                          onChange={(e) => handlePassengerChange(idx, 'age', Number(e.target.value))}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500 font-mono tabular-nums"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-[10px] text-slate-400 mb-0.5">Gender</label>
                        <select
                          value={p.gender}
                          onChange={(e) => handlePassengerChange(idx, 'gender', e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                        >
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Contact Info */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Ticket Communication (Email & SMS E-Ticket)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-0.5">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-0.5">WhatsApp Mobile No.</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Insurance */}
              <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-3.5 flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white">
                      Comprehensive Travel & Baggage Insurance
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Coverage up to ₹5,00,000 for emergency medical, accidental cover & lost luggage.
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-mono tabular-nums text-emerald-400 font-bold">
                    +₹{selectedSeats.length * 15}
                  </span>
                  <input
                    type="checkbox"
                    checked={includeInsurance}
                    onChange={(e) => setIncludeInsurance(e.target.checked)}
                    className="w-4 h-4 rounded cursor-pointer accent-emerald-500"
                  />
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 space-y-5">
              {/* Promo */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5 text-amber-400" />
                  Apply Promo Code
                </label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="FIRSTBUS / BHARAT10"
                    className="w-full bg-slate-900 border border-slate-700 uppercase rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-amber-500"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold text-xs rounded-lg border border-slate-700 transition-all shrink-0"
                  >
                    Apply
                  </button>
                </div>

                {promoSuccess && (
                  <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-medium">
                    <Check className="w-3 h-3" /> {promoSuccess}
                  </div>
                )}
                {promoError && (
                  <div className="text-[11px] text-rose-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {promoError}
                  </div>
                )}
              </div>

              {/* Fare Summary */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2 text-xs">
                <h4 className="font-bold text-white uppercase text-xs tracking-wider border-b border-slate-800 pb-2">
                  Fare Summary
                </h4>
                <div className="flex justify-between text-slate-400">
                  <span>Base Seat Fare ({selectedSeats.length} Seats)</span>
                  <span className="font-mono tabular-nums text-white">₹{fare.baseFare}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>GST & Toll Charges (5%)</span>
                  <span className="font-mono tabular-nums text-white">₹{fare.taxAmount}</span>
                </div>
                {includeInsurance && (
                  <div className="flex justify-between text-slate-400">
                    <span>Travel Insurance ({selectedSeats.length}x)</span>
                    <span className="font-mono tabular-nums text-emerald-400">₹{fare.insuranceAmount}</span>
                  </div>
                )}
                {fare.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-medium">
                    <span>Discount Applied</span>
                    <span className="font-mono tabular-nums">-₹{fare.discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between text-amber-300 font-bold pt-2 border-t border-slate-800 text-base">
                  <span>Total Payable</span>
                  <span className="font-mono tabular-nums text-xl text-amber-400">₹{fare.totalAmountPaid}</span>
                </div>
              </div>

              {/* Payment Modes */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center justify-between">
                  <span>Select Payment Mode</span>
                  <span className="text-[10px] text-emerald-400 font-normal flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Demo Payment
                  </span>
                </h4>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('UPI_QR')}
                    className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all ${
                      paymentMethod === 'UPI_QR'
                        ? 'bg-amber-500/15 border-amber-500 text-amber-200'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <QrCode className="w-4 h-4 text-amber-400" />
                    <span className="font-semibold">UPI QR Scan</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('UPI_APP')}
                    className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all ${
                      paymentMethod === 'UPI_APP'
                        ? 'bg-amber-500/15 border-amber-500 text-amber-200'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <Wallet className="w-4 h-4 text-sky-400" />
                    <span className="font-semibold">GPay / PhonePe</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('CARD')}
                    className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all ${
                      paymentMethod === 'CARD'
                        ? 'bg-amber-500/15 border-amber-500 text-amber-200'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-orange-400" />
                    <span className="font-semibold">Debit/Credit Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('NETBANKING')}
                    className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all ${
                      paymentMethod === 'NETBANKING'
                        ? 'bg-amber-500/15 border-amber-500 text-amber-200'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <Landmark className="w-4 h-4 text-emerald-400" />
                    <span className="font-semibold">Net Banking</span>
                  </button>
                </div>

                {paymentMethod === 'UPI_QR' && (
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-center space-y-2">
                    <div className="w-24 h-24 bg-white p-1.5 rounded-lg mx-auto shadow flex items-center justify-center">
                      <div className="w-full h-full border-2 border-slate-900 flex flex-col items-center justify-center text-slate-900 font-mono text-[9px] font-bold p-1 text-center">
                        <QrCode className="w-8 h-8 text-slate-900 mb-0.5" />
                        BHARAT-UPI
                      </div>
                    </div>
                    <div className="text-[11px] text-slate-300">
                      Scan with any UPI App (GPay, PhonePe, Paytm, BHIM)
                    </div>
                  </div>
                )}

                {paymentMethod === 'UPI_APP' && (
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1">Enter UPI VPA ID</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>
                )}

                {paymentMethod === 'CARD' && (
                  <div className="space-y-2">
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-0.5">Card Number</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-0.5">Expiry MM/YY</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-0.5">CVV</label>
                        <input
                          type="password"
                          maxLength={3}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Action Bar */}
          <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl transition-all"
            >
              Back to Seat Selection
            </button>

            <button
              type="submit"
              disabled={isProcessing || !auth.currentUser}
              className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-bold py-3 px-8 rounded-xl shadow-lg shadow-orange-500/20 text-sm transition-all flex items-center gap-2"
            >
              {isProcessing ? (
                <>
                  <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  Validating & Locking Seats...
                </>
              ) : (
                <>
                  Pay ₹{fare.totalAmountPaid} & Confirm Ticket
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
