import React, { useState } from 'react';
import { UserProfile, CoachClass } from '../types';
import { INDIA_STATES_AND_UTS } from '../data/indiaBusDirectory';
import { ShieldCheck, Bus, Sparkles, Phone, Mail, CheckCircle2, ArrowRight, Star, Heart } from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess: (profile: UserProfile) => void;
  onContinueAsGuest: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess, onContinueAsGuest }) => {
  const [authMethod, setAuthMethod] = useState<'phone' | 'email'>('phone');
  const [phone, setPhone] = useState('9876543210');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [email, setEmail] = useState('arnavanand040@gmail.com');
  const [name, setName] = useState('Arnav Anand');
  const [age, setAge] = useState('26');
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('male');
  const [favSeat, setFavSeat] = useState<UserProfile['favouriteSeatType']>('LOWER_WINDOW_SLEEPER');
  const [favCoach, setFavCoach] = useState<CoachClass>('VOLVO_MULTI_AXLE_SLEEPER');
  const [homeState, setHomeState] = useState('Delhi (NCT)');
  const [homeStand, setHomeStand] = useState('Maharana Pratap ISBT Kashmere Gate');
  const [step, setStep] = useState<'AUTH' | 'FAV_PREFERENCES'>('AUTH');

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 10) return;
    setOtpSent(true);
    setOtp('5842'); // auto-fill demo OTP for rapid UX
  };

  const handleVerifyAndProceed = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('FAV_PREFERENCES');
  };

  const handleFinishLogin = () => {
    const profile: UserProfile = {
      id: `usr_${Date.now()}`,
      name: name.trim() || 'Valued Passenger',
      email: email || 'passenger@bharatbus.in',
      phone: `+91 ${phone}`,
      gender,
      age: Number(age) || 25,
      favouriteSeatType: favSeat,
      favouriteCoachClass: favCoach,
      homeState,
      homeBusStand: homeStand,
      isLoggedIn: true,
      avatarSeed: name || 'Passenger',
    };
    onLoginSuccess(profile);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center px-4 py-8 relative overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Login Card */}
      <div className="w-full max-w-xl bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 relative z-10">
        
        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 shadow-lg shadow-orange-500/20 mb-3">
            <Bus className="w-8 h-8 text-white" />
          </div>
          <div className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Pan-India Bus Network • 28 States & 8 UTs
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Bharat<span className="text-amber-500">Bus</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Fast Ticket Booking, Live GPS Tracking & PNR Updates
          </p>
        </div>

        {step === 'AUTH' ? (
          <div>
            {/* Auth Method Tabs */}
            <div className="grid grid-cols-2 gap-2 bg-slate-800/80 p-1 rounded-xl mb-6 border border-slate-700/50">
              <button
                type="button"
                onClick={() => { setAuthMethod('phone'); setOtpSent(false); }}
                className={`py-2 text-xs sm:text-sm font-medium rounded-lg transition-all flex items-center justify-center gap-2 ${
                  authMethod === 'phone'
                    ? 'bg-amber-500 text-slate-950 font-semibold shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Phone className="w-4 h-4" />
                Mobile OTP
              </button>
              <button
                type="button"
                onClick={() => { setAuthMethod('email'); setOtpSent(false); }}
                className={`py-2 text-xs sm:text-sm font-medium rounded-lg transition-all flex items-center justify-center gap-2 ${
                  authMethod === 'email'
                    ? 'bg-amber-500 text-slate-950 font-semibold shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Mail className="w-4 h-4" />
                Email Login
              </button>
            </div>

            {authMethod === 'phone' ? (
              <form onSubmit={otpSent ? handleVerifyAndProceed : handleSendOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Mobile Number</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
                      +91
                    </span>
                    <input
                      type="tel"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      placeholder="Enter 10-digit mobile number"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-12 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-mono"
                      required
                    />
                  </div>
                </div>

                {otpSent && (
                  <div className="space-y-2 animate-in fade-in">
                    <div className="flex justify-between items-center text-xs">
                      <label className="text-slate-300 font-medium">Enter 4-Digit OTP</label>
                      <span className="text-emerald-400 font-mono flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Auto-filled Demo OTP
                      </span>
                    </div>
                    <input
                      type="text"
                      maxLength={4}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="5842"
                      className="w-full bg-slate-950 border border-emerald-500/50 rounded-xl px-4 py-2.5 text-center text-lg tracking-widest font-mono text-emerald-400 focus:outline-none focus:border-emerald-400"
                      required
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold py-3 px-4 rounded-xl shadow-lg shadow-orange-500/20 transition-all flex items-center justify-center gap-2 text-sm"
                >
                  {otpSent ? (
                    <>
                      Verify OTP & Customize Favourite Seat
                      <ArrowRight className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      Send Secure Login OTP
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyAndProceed} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold py-3 px-4 rounded-xl shadow-lg shadow-orange-500/20 transition-all flex items-center justify-center gap-2 text-sm"
                >
                  Continue to Preferences
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* Quick Guest Access & Security Guarantee */}
            <div className="mt-6 pt-5 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
              <button
                type="button"
                onClick={onContinueAsGuest}
                className="text-amber-400 hover:text-amber-300 font-medium underline underline-offset-4 hover:no-underline transition-all"
              >
                Skip & Explore All State Bus Routes as Guest →
              </button>
              <span className="flex items-center gap-1 text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                256-Bit SSL Encrypted
              </span>
            </div>
          </div>
        ) : (
          /* STEP 2: Favourite Seat & Coach Class Setup (User Request Requirement) */
          <div className="space-y-5 animate-in fade-in slide-in-from-right-4">
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 flex items-start gap-2.5">
              <Star className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-semibold text-amber-300">Personalize Your Bus Travel</h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  We'll auto-highlight your favourite seat class on all Indian bus coaches for 1-tap fast booking.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Your Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Age</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    min={5}
                    max={100}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Favourite Seat Preference */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
                Select My Favourite Seat Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'LOWER_WINDOW_SLEEPER', label: 'Lower Window Sleeper', desc: 'No ladder climb, scenic view' },
                  { id: 'UPPER_SINGLE_SLEEPER', label: 'Upper Single Sleeper', desc: 'Private cabin, zero disturbance' },
                  { id: 'FRONT_RECLINER_WINDOW', label: 'Front Row Recliner', desc: 'Maximum legroom & front view' },
                  { id: 'LOWER_AISLE', label: 'Lower Aisle Sleeper', desc: 'Easy washroom access' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFavSeat(item.id as any)}
                    className={`p-2.5 rounded-xl text-left border transition-all ${
                      favSeat === item.id
                        ? 'bg-amber-500/15 border-amber-500 text-amber-300 shadow-sm'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-semibold text-white flex items-center justify-between">
                      {item.label}
                      {favSeat === item.id && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Preferred Coach Class */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Preferred Coach Class
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: 'VOLVO_MULTI_AXLE_SLEEPER', name: 'Volvo 9600 Multi-Axle' },
                  { id: 'EV_LUXURY_COACH', name: 'NueGo Electric AC' },
                  { id: 'AC_SLEEPER_2_1', name: 'BharatBenz AC Sleeper' },
                  { id: 'AC_SEATER_2_2', name: 'Luxury Pushback Semi-Sleeper' },
                  { id: 'RTC_EXPRESS', name: 'State RTC Superfast' },
                ].map((coach) => (
                  <button
                    key={coach.id}
                    type="button"
                    onClick={() => setFavCoach(coach.id as any)}
                    className={`p-2 rounded-xl text-left border text-xs transition-all ${
                      favCoach === coach.id
                        ? 'bg-orange-500/20 border-orange-400 text-orange-200 font-semibold'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {coach.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Home State / Stand */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Home State / UT</label>
                <select
                  value={homeState}
                  onChange={(e) => {
                    const st = e.target.value;
                    setHomeState(st);
                    const found = INDIA_STATES_AND_UTS.find((s) => s.state === st);
                    if (found && found.majorBusStands.length > 0) {
                      setHomeStand(found.majorBusStands[0].name);
                    }
                  }}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  {INDIA_STATES_AND_UTS.map((st) => (
                    <option key={st.code} value={st.state}>
                      {st.state} ({st.type === 'UT' ? 'UT' : 'State'})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Primary Bus Stand</label>
                <select
                  value={homeStand}
                  onChange={(e) => setHomeStand(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500 truncate"
                >
                  {INDIA_STATES_AND_UTS.find((s) => s.state === homeState)?.majorBusStands.map((bs) => (
                    <option key={bs.code} value={bs.name}>
                      {bs.city} - {bs.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStep('AUTH')}
                className="w-1/3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-2.5 rounded-xl text-xs transition-all"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleFinishLogin}
                className="w-2/3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold py-2.5 rounded-xl shadow-lg shadow-orange-500/20 text-xs transition-all flex items-center justify-center gap-1.5"
              >
                Save Profile & Start Booking
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
