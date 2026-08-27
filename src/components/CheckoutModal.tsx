import React, { useState, useEffect } from 'react';
import { BusRouteSchedule, Seat, BoardingPoint, DroppingPoint, PassengerInfo, BookingTicket, UserProfile } from '../types';
import { generatePNR } from '../utils/storage';
import { ShieldCheck, Lock, QrCode, CreditCard, Landmark, Wallet, Check, Tag, Clock, ArrowRight, X, AlertCircle } from 'lucide-react';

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
  // Initialize passenger list
  const [passengers, setPassengers] = useState<PassengerInfo[]>(() =>
    selectedSeats.map((seat, idx) => ({
      seatId: seat.id,
      seatNumber: seat.number,
      name: idx === 0 && user.name ? user.name : '',
      age: idx === 0 && user.age ? user.age : 25,
      gender: idx === 0 && user.gender ? user.gender : 'male',
      isPrimary: idx === 0,
    }))
  );

  const [email, setEmail] = useState(user.email || 'passenger@bharatbus.in');
  const [phone, setPhone] = useState(user.phone || '+91 98765 43210');
  const [includeInsurance, setIncludeInsurance] = useState(true);
  const [promoCode, setPromoCode] = useState('FIRSTBUS');
  const [appliedDiscount, setAppliedDiscount] = useState(150);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('Flat ₹150 OFF applied via FIRSTBUS');

  // Payment Options
  const [paymentMethod, setPaymentMethod] = useState<'UPI_QR' | 'UPI_APP' | 'CARD' | 'NETBANKING' | 'PAYLATER'>('UPI_QR');
  const [upiId, setUpiId] = useState('user@okaxis');
  const [cardNumber, setCardNumber] = useState('4532 8921 4455 0192');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvv, setCardCvv] = useState('412');
  const [isProcessing, setIsProcessing] = useState(false);

  // 10-Minute Price Lock Countdown
  const [secondsRemaining, setSecondsRemaining] = useState(599);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatCountdown = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const handlePassengerChange = (index: number, field: keyof PassengerInfo, val: any) => {
    const updated = [...passengers];
    updated[index] = { ...updated[index], [field]: val };
    setPassengers(updated);
  };

  const handleApplyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    const code = promoCode.trim().toUpperCase();
    if (code === 'FIRSTBUS') {
      setAppliedDiscount(150);
      setPromoSuccess('Flat ₹150 OFF applied!');
    } else if (code === 'BHARAT10') {
      const tenPercent = Math.round(selectedSeats.reduce((a, b) => a + b.price, 0) * 0.1);
      setAppliedDiscount(tenPercent);
      setPromoSuccess(`10% OFF (₹${tenPercent}) applied!`);
    } else if (code === 'EVGREEN' && bus.coachClass === 'EV_LUXURY_COACH') {
      setAppliedDiscount(200);
      setPromoSuccess('Zero Emission Saver: ₹200 OFF applied!');
    } else {
      setPromoError('Invalid coupon code. Try FIRSTBUS or BHARAT10');
      setAppliedDiscount(0);
    }
  };

  // Calculations
  const baseTicketTotal = selectedSeats.reduce((acc, s) => acc + s.price, 0);
  const taxAmount = Math.round(baseTicketTotal * 0.05); // 5% GST
  const insuranceAmount = includeInsurance ? selectedSeats.length * 15 : 0;
  const totalAmountToPay = Math.max(0, baseTicketTotal + taxAmount + insuranceAmount - appliedDiscount);

  const handlePayAndConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const newPnr = generatePNR();
      const confirmedTicket: BookingTicket = {
        pnr: newPnr,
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
        passengers,
        boardingPoint,
        droppingPoint,
        baseFare: baseTicketTotal,
        taxAmount,
        discountAmount: appliedDiscount,
        insuranceAmount,
        totalAmountPaid: totalAmountToPay,
        paymentMethod: paymentMethod === 'UPI_QR' ? 'UPI (Instant QR Scan)' : paymentMethod === 'UPI_APP' ? 'UPI (Auto App)' : paymentMethod === 'CARD' ? 'Credit/Debit Card' : 'NetBanking',
        paymentId: `PAY-${Date.now().toString().slice(-8)}`,
        bookedAt: new Date().toISOString(),
        status: 'CONFIRMED',
        qrCodeData: `BHARATBUS|PNR:${newPnr}|BUS:${bus.busNumber}|FROM:${bus.sourceCity}|TO:${bus.destCity}|SEATS:${selectedSeats.map(s => s.number).join(',')}`,
        platformNumber: `Platform #${Math.floor(1 + Math.random() * 8)}`,
        savedOffline: true,
      };

      setIsProcessing(false);
      onBookingSuccess(confirmedTicket);
    }, 1200);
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
                <span className="text-amber-400 font-mono font-bold">
                  {formatCountdown(secondsRemaining)}
                </span>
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

        {/* Body Form */}
        <form onSubmit={handlePayAndConfirm} className="overflow-y-auto flex-1 p-4 sm:p-6 space-y-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Column: Passenger Details & Contact info */}
            <div className="lg:col-span-7 space-y-5">
              
              {/* Trip Capsule */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-white">{bus.operator.name}</div>
                  <div className="text-slate-400 text-[11px]">{bus.sourceCity} → {bus.destCity} • {travelDate}</div>
                </div>
                <div className="text-right">
                  <div className="text-amber-400 font-semibold">{selectedSeats.length} Seat(s)</div>
                  <div className="text-slate-400 font-mono text-[11px]">
                    {selectedSeats.map(s => s.id).join(', ')}
                  </div>
                </div>
              </div>

              {/* Passengers info */}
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
                          min={5}
                          max={100}
                          value={p.age}
                          onChange={(e) => handlePassengerChange(idx, 'age', Number(e.target.value))}
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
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

              {/* Contact Information */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Ticket Communication (SMS & WhatsApp E-Ticket)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-0.5">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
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

              {/* Travel Insurance Addon */}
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
                  <span className="text-xs font-mono text-emerald-400 font-bold">
                    +₹{selectedSeats.length * 15}
                  </span>
                  <input
                    type="checkbox"
                    checked={includeInsurance}
                    onChange={(e) => setIncludeInsurance(e.target.checked)}
                    className="w-4 h-4 rounded text-emerald-500 focus:ring-0 cursor-pointer accent-emerald-500"
                  />
                </div>
              </div>

            </div>

            {/* Right Column: Dynamic Price Summary & Payment Methods */}
            <div className="lg:col-span-5 space-y-5">
              
              {/* Promo Code Box */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1">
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

              {/* Price Breakdown Card */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2 text-xs">
                <h4 className="font-bold text-white uppercase text-xs tracking-wider border-b border-slate-800 pb-2">
                  Fare Summary
                </h4>
                <div className="flex justify-between text-slate-400">
                  <span>Base Seat Fare ({selectedSeats.length} Seats)</span>
                  <span className="font-mono text-white">₹{baseTicketTotal}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>GST & Toll Charges (5%)</span>
                  <span className="font-mono text-white">₹{taxAmount}</span>
                </div>
                {includeInsurance && (
                  <div className="flex justify-between text-slate-400">
                    <span>Travel Insurance ({selectedSeats.length}x)</span>
                    <span className="font-mono text-emerald-400">₹{insuranceAmount}</span>
                  </div>
                )}
                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-medium">
                    <span>Discount Applied</span>
                    <span className="font-mono">-₹{appliedDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between text-amber-300 font-bold pt-2 border-t border-slate-800 text-base">
                  <span>Total Payable</span>
                  <span className="font-mono text-xl text-amber-400">₹{totalAmountToPay}</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center justify-between">
                  <span>Select Payment Mode</span>
                  <span className="text-[10px] text-emerald-400 font-normal flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> 100% Secure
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

                {/* Sub-form based on selected payment method */}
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

          {/* Action Button */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl transition-all"
            >
              Back to Seat Selection
            </button>

            <button
              type="submit"
              disabled={isProcessing}
              className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold py-3 px-8 rounded-xl shadow-lg shadow-orange-500/20 text-sm transition-all flex items-center gap-2"
            >
              {isProcessing ? (
                <>
                  <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  Securing Booking & Generating PNR...
                </>
              ) : (
                <>
                  Pay ₹{totalAmountToPay} & Confirm Ticket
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
