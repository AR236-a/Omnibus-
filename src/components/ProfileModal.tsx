import React, { useState } from 'react';
import { UserProfile, CoachClass } from '../types';
import { INDIA_STATES_AND_UTS } from '../data/indiaBusDirectory';
import { User, Heart, Star, Sparkles, CheckCircle2, X, LogOut, Save, MapPin } from 'lucide-react';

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
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [age, setAge] = useState(user.age || 26);
  const [gender, setGender] = useState(user.gender);
  const [favSeat, setFavSeat] = useState<UserProfile['favouriteSeatType']>(user.favouriteSeatType);
  const [favCoach, setFavCoach] = useState<CoachClass | 'ANY'>(user.favouriteCoachClass);
  const [homeState, setHomeState] = useState(user.homeState);
  const [homeStand, setHomeStand] = useState(user.homeBusStand);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: UserProfile = {
      ...user,
      name,
      email,
      phone,
      age: Number(age),
      gender,
      favouriteSeatType: favSeat,
      favouriteCoachClass: favCoach as CoachClass,
      homeState,
      homeBusStand: homeStand,
    };
    onSaveProfile(updated);
    onClose();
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
                Customize your favourite seat & home bus stand for instant 1-tap booking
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
        <form onSubmit={handleSave} className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          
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
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-300 mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as any)}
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
            <label className="block text-xs font-bold text-amber-400 mb-2 flex items-center gap-1.5">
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
                  onClick={() => setFavSeat(item.id as any)}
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
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs transition-all flex items-center gap-1.5 shadow-md shadow-amber-500/20"
            >
              <Save className="w-3.5 h-3.5" />
              Save Changes
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
