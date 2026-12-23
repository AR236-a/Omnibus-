import React, { useState } from 'react';
import { UserProfile, CoachClass } from '../types';
import { INDIA_STATES_AND_UTS } from '../data/indiaBusDirectory';
import { auth, AuthErrorDetails, getAuthErrorDetails, signInWithGoogle } from '../firebase';
import { updateUserProfileInFirestore } from '../services/firestoreService';
import { useToast } from './ToastProvider';
import { AuthErrorNotice } from './AuthErrorNotice';
import { User, Heart, CheckCircle2, X, LogOut, Save, LogIn } from 'lucide-react';

interface ProfileModalProps {
  user: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
  onLogout: () => void;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  user,
  onSaveProfile,
  onLogout,
  onClose,
}) => {
  const { showToast } = useToast();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [age, setAge] = useState(user.age || 26);
  const [gender, setGender] = useState(user.gender);
  const [favSeat, setFavSeat] = useState<UserProfile['favouriteSeatType']>(user.favouriteSeatType);
  const [favCoach, setFavCoach] = useState<CoachClass | 'ANY'>(user.favouriteCoachClass);
  const [homeState, setHomeState] = useState(user.homeState);
  const [homeStand, setHomeStand] = useState(user.homeBusStand);
  const [isSaving, setIsSaving] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState<AuthErrorDetails | null>(null);

  const isAuthenticated = Boolean(auth.currentUser) && !user.isGuest;

  const handleGoogleSignIn = async () => {
    if (isSigningIn) return;
    setAuthError(null);
    setIsSigningIn(true);
    try {
      await signInWithGoogle();
      showToast('Signed in with Google successfully.', 'success');
      onClose();
    } catch (err) {
      const details = getAuthErrorDetails(err);
      setAuthError(details);
      showToast(details.title, 'error');
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    const updated: UserProfile = {
      ...user,
      name: name.trim(),
      email: isAuthenticated ? user.email : email.trim(),
      phone: phone.trim(),
      age: Number(age),
      gender,
      favouriteSeatType: favSeat,
      favouriteCoachClass: favCoach as CoachClass,
      homeState,
      homeBusStand: homeStand,
    };

    try {
      if (isAuthenticated && auth.currentUser) {
        await updateUserProfileInFirestore(auth.currentUser.uid, {
          name: updated.name,
          phone: updated.phone,
          gender: updated.gender,
          age: updated.age,
          favouriteSeatType: updated.favouriteSeatType,
          favouriteCoachClass: updated.favouriteCoachClass,
          homeState: updated.homeState,
          homeBusStand: updated.homeBusStand,
        });
      }
      onSaveProfile(updated);
      showToast(
        isAuthenticated ? 'Profile synced to your account.' : 'Preferences saved locally.',
        'success'
      );
      onClose();
    } catch {
      showToast('Failed to save profile changes. Please try again.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[94vh]">
        {/* Header */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center font-bold">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">
                Passenger Profile & Travel Preferences
              </h3>
              <p className="text-xs text-slate-400">
                Customize your favourite seat & home bus stand for faster booking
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
        <form onSubmit={handleSave} className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {!isAuthenticated && (
            <div className="space-y-3">
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs">
                  <div className="font-bold text-amber-300">Browsing as Guest</div>
                  <p className="text-slate-300 mt-0.5">
                    Sign in with Google to save bookings, sync preferences across devices, and access PNR lookup.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={isSigningIn}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-bold text-xs rounded-lg flex items-center gap-2 shrink-0"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  {isSigningIn ? 'Signing in...' : 'Sign in with Google'}
                </button>
              </div>
              {authError && <AuthErrorNotice error={authError} />}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Mobile Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Email {isAuthenticated && <span className="text-[10px] text-slate-500">(Google)</span>}
              </label>
              <input
                type="email"
                required
                disabled={isAuthenticated}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 disabled:opacity-60 disabled:cursor-not-allowed rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Age</label>
              <input
                type="number"
                min={1}
                max={120}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono tabular-nums focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as UserProfile['gender'])}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          {/* Favourite Seat Preference */}
          <div className="pt-2 border-t border-slate-800">
            <label className="text-xs font-bold text-amber-400 mb-2 flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
              My Favourite Seat Preference (Auto-Highlighted on all Coaches)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'LOWER_WINDOW_SLEEPER', label: 'Lower Window Sleeper', desc: 'No climb, scenic window' },
                { id: 'UPPER_SINGLE_SLEEPER', label: 'Upper Single Sleeper', desc: 'Private single cabin' },
                { id: 'FRONT_RECLINER_WINDOW', label: 'Front Row Recliner', desc: 'Maximum legroom' },
                { id: 'LOWER_AISLE', label: 'Lower Aisle Sleeper', desc: 'Easy washroom access' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFavSeat(item.id as UserProfile['favouriteSeatType'])}
                  className={`p-2.5 rounded-xl text-left border transition-all ${
                    favSeat === item.id
                      ? 'bg-amber-500/15 border-amber-500 text-amber-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="text-xs font-semibold text-white flex items-center justify-between">
                    {item.label}
                    {favSeat === item.id && <CheckCircle2 className="w-3 h-3 text-amber-400" />}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{item.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Home Coach Preference */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Preferred Coach Class
            </label>
            <select
              value={favCoach}
              onChange={(e) => setFavCoach(e.target.value as CoachClass | 'ANY')}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
            >
              <option value="VOLVO_MULTI_AXLE_SLEEPER">Volvo Multi-Axle AC Sleeper</option>
              <option value="EV_LUXURY_COACH">100% Electric AC Luxury Coach</option>
              <option value="AC_SLEEPER_2_1">AC Sleeper (2+1)</option>
              <option value="AC_SEATER_2_2">AC Semi-Sleeper Recliner (2+2)</option>
              <option value="RTC_EXPRESS">State RTC Superfast Express</option>
              <option value="ANY">Any Class</option>
            </select>
          </div>

          {/* Home State & Stand */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-800">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Home State / UT</label>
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
                    {st.state}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Primary Bus Stand</label>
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

          {/* Bottom Actions */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onLogout}
              className="text-rose-400 hover:text-rose-300 text-xs font-medium flex items-center gap-1"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out Account
            </button>

            <button
              type="submit"
              disabled={isSaving}
              className="bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs transition-all flex items-center gap-1.5 shadow-md shadow-amber-500/20"
            >
              <Save className="w-3.5 h-3.5" />
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
