import React, { useState } from 'react';
import { INDIA_STATES_AND_UTS, POPULAR_MAJOR_CITIES } from '../data/indiaBusDirectory';
import { CoachClass, UserProfile } from '../types';
import { ArrowLeftRight, Calendar, MapPin, Search, Sparkles, Filter, Check, Heart, Shield } from 'lucide-react';

interface SearchFormProps {
  sourceCity: string;
  destCity: string;
  travelDate: string;
  selectedCoachClass: CoachClass | 'ALL';
  onSourceChange: (city: string) => void;
  onDestChange: (city: string) => void;
  onDateChange: (date: string) => void;
  onCoachClassChange: (cls: CoachClass | 'ALL') => void;
  onSearch: () => void;
  user: UserProfile;
}

export const SearchForm: React.FC<SearchFormProps> = ({
  sourceCity,
  destCity,
  travelDate,
  selectedCoachClass,
  onSourceChange,
  onDestChange,
  onDateChange,
  onCoachClassChange,
  onSearch,
  user,
}) => {
  const [sourceDropdownOpen, setSourceDropdownOpen] = useState(false);
  const [destDropdownOpen, setDestDropdownOpen] = useState(false);
  const [sourceQuery, setSourceQuery] = useState(sourceCity);
  const [destQuery, setDestQuery] = useState(destCity);

  const handleSwap = () => {
    const temp = sourceCity;
    onSourceChange(destCity);
    onDestChange(temp);
    setSourceQuery(destCity);
    setDestQuery(temp);
  };

  const getTodayStr = () => new Date().toISOString().split('T')[0];
  const getTomorrowStr = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  // Filter cities by search term
  const filteredSourceCities = POPULAR_MAJOR_CITIES.filter((c) =>
    c.city.toLowerCase().includes(sourceQuery.toLowerCase()) ||
    c.state.toLowerCase().includes(sourceQuery.toLowerCase()) ||
    c.stand.toLowerCase().includes(sourceQuery.toLowerCase())
  );

  const filteredDestCities = POPULAR_MAJOR_CITIES.filter((c) =>
    c.city.toLowerCase().includes(destQuery.toLowerCase()) ||
    c.state.toLowerCase().includes(destQuery.toLowerCase()) ||
    c.stand.toLowerCase().includes(destQuery.toLowerCase())
  );

  const coachFilters: { id: CoachClass | 'ALL'; label: string; badge?: string }[] = [
    { id: 'ALL', label: 'All Bus Classes' },
    { id: 'VOLVO_MULTI_AXLE_SLEEPER', label: 'Volvo 9600 Multi-Axle', badge: 'Luxury' },
    { id: 'EV_LUXURY_COACH', label: 'NueGo Electric AC', badge: 'Zero Emission' },
    { id: 'AC_SLEEPER_2_1', label: 'BharatBenz AC Sleeper', badge: 'Popular' },
    { id: 'AC_SEATER_2_2', label: 'AC Pushback Semi-Sleeper' },
    { id: 'RTC_EXPRESS', label: 'State RTC Superfast' },
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl relative">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
            Book Bus Tickets Across India
          </h2>
          <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded-md border border-slate-700">
            28 States & 8 UTs Direct RTC & Private
          </span>
        </div>

        {/* User Favourite Seat Quick Tag */}
        {user && user.favouriteSeatType && (
          <div className="flex items-center gap-1.5 text-xs text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-lg">
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
            <span>Fav Seat Match: <strong className="font-semibold text-white">{user.favouriteSeatType.replace(/_/g, ' ')}</strong></span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
        
        {/* Source City & Bus Stand */}
        <div className="lg:col-span-4 relative">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            From (City / Bus Stand)
          </label>
          <div className="relative">
            <input
              type="text"
              value={sourceQuery}
              onChange={(e) => {
                setSourceQuery(e.target.value);
                setSourceDropdownOpen(true);
              }}
              onFocus={() => setSourceDropdownOpen(true)}
              placeholder="e.g. Delhi, ISBT Kashmere Gate"
              className="w-full bg-slate-950 border border-slate-700 hover:border-slate-600 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-sm text-white font-medium focus:outline-none transition-all shadow-inner"
            />
            {sourceDropdownOpen && (
              <div className="absolute left-0 right-0 top-full mt-1.5 bg-slate-950 border border-slate-700 rounded-xl shadow-2xl z-50 max-h-60 overflow-y-auto divide-y divide-slate-800">
                <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-slate-400 bg-slate-900 sticky top-0">
                  Select State Bus Stand / Terminal
                </div>
                {filteredSourceCities.length > 0 ? (
                  filteredSourceCities.map((item) => (
                    <button
                      key={`src-${item.city}-${item.stand}`}
                      type="button"
                      onClick={() => {
                        onSourceChange(item.city);
                        setSourceQuery(item.city);
                        setSourceDropdownOpen(false);
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-slate-800/80 transition-all flex items-center justify-between group"
                    >
                      <div>
                        <div className="text-xs font-semibold text-white group-hover:text-amber-400">
                          {item.city}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate max-w-[240px]">
                          {item.stand}
                        </div>
                      </div>
                      <span className="text-[10px] text-slate-500 bg-slate-900 px-1.5 py-0.5 rounded">
                        {item.state}
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="p-3 text-xs text-slate-400 text-center">
                    No bus stand found matching "{sourceQuery}"
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Swap Button */}
        <div className="lg:col-span-1 flex justify-center -my-1 lg:my-0">
          <button
            type="button"
            onClick={handleSwap}
            title="Swap Origin & Destination"
            className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 hover:border-amber-500/50 flex items-center justify-center transition-all shadow-md active:scale-95"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
        </div>

        {/* Destination City & Bus Stand */}
        <div className="lg:col-span-4 relative">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            To (City / Bus Stand)
          </label>
          <div className="relative">
            <input
              type="text"
              value={destQuery}
              onChange={(e) => {
                setDestQuery(e.target.value);
                setDestDropdownOpen(true);
              }}
              onFocus={() => setDestDropdownOpen(true)}
              placeholder="e.g. Bengaluru, Majestic Bus Stand"
              className="w-full bg-slate-950 border border-slate-700 hover:border-slate-600 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-sm text-white font-medium focus:outline-none transition-all shadow-inner"
            />
            {destDropdownOpen && (
              <div className="absolute left-0 right-0 top-full mt-1.5 bg-slate-950 border border-slate-700 rounded-xl shadow-2xl z-50 max-h-60 overflow-y-auto divide-y divide-slate-800">
                <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-slate-400 bg-slate-900 sticky top-0">
                  Select Destination Terminal
                </div>
                {filteredDestCities.length > 0 ? (
                  filteredDestCities.map((item) => (
                    <button
                      key={`dest-${item.city}-${item.stand}`}
                      type="button"
                      onClick={() => {
                        onDestChange(item.city);
                        setDestQuery(item.city);
                        setDestDropdownOpen(false);
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-slate-800/80 transition-all flex items-center justify-between group"
                    >
                      <div>
                        <div className="text-xs font-semibold text-white group-hover:text-emerald-400">
                          {item.city}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate max-w-[240px]">
                          {item.stand}
                        </div>
                      </div>
                      <span className="text-[10px] text-slate-500 bg-slate-900 px-1.5 py-0.5 rounded">
                        {item.state}
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="p-3 text-xs text-slate-400 text-center">
                    No bus stand found matching "{destQuery}"
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Travel Date */}
        <div className="lg:col-span-3">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-sky-400" />
            Date of Journey
          </label>
          <div className="flex gap-1.5">
            <input
              type="date"
              value={travelDate}
              min={getTodayStr()}
              onChange={(e) => onDateChange(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 focus:border-sky-500 rounded-xl px-3 py-2 text-sm text-white focus:outline-none font-mono"
            />
            <button
              type="button"
              onClick={() => onDateChange(getTodayStr())}
              className={`px-2.5 py-2 text-xs font-medium rounded-lg border transition-all shrink-0 ${
                travelDate === getTodayStr()
                  ? 'bg-sky-500/20 text-sky-300 border-sky-500/50'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
              }`}
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => onDateChange(getTomorrowStr())}
              className={`px-2.5 py-2 text-xs font-medium rounded-lg border transition-all shrink-0 ${
                travelDate === getTomorrowStr()
                  ? 'bg-sky-500/20 text-sky-300 border-sky-500/50'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
              }`}
            >
              Tmrw
            </button>
          </div>
        </div>

      </div>

      {/* Coach Class Filter Chips & Search CTA */}
      <div className="mt-4 pt-4 border-t border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        
        {/* Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1 mr-1">
            <Filter className="w-3 h-3 text-amber-400" />
            Coach Class:
          </span>
          {coachFilters.map((flt) => (
            <button
              key={flt.id}
              type="button"
              onClick={() => onCoachClassChange(flt.id)}
              className={`px-2.5 py-1 text-xs rounded-lg border font-medium transition-all whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
                selectedCoachClass === flt.id
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md shadow-amber-500/20'
                  : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              {flt.label}
              {flt.badge && (
                <span className={`text-[9px] px-1 py-0.2 rounded font-mono ${
                  selectedCoachClass === flt.id ? 'bg-slate-950 text-amber-300' : 'bg-slate-800 text-emerald-400'
                }`}>
                  {flt.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Search CTA */}
        <button
          type="button"
          onClick={onSearch}
          className="w-full md:w-auto bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold py-2.5 px-6 rounded-xl shadow-lg shadow-orange-500/20 transition-all flex items-center justify-center gap-2 text-sm shrink-0"
        >
          <Search className="w-4 h-4" />
          Find Available Buses
        </button>

      </div>
    </div>
  );
};
