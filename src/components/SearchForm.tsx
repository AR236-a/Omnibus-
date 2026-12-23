import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ALL_INDIA_BUS_STANDS,
  searchAllBusStands,
} from '../data/indiaBusDirectory';
import { cleanCityName } from '../data/cityCoordinates';
import { CoachClass, UserProfile } from '../types';
import {
  ArrowLeftRight,
  Calendar,
  MapPin,
  Search,
  Filter,
  Heart,
  X,
} from 'lucide-react';

interface SearchFormProps {
  sourceCity: string;
  destCity: string;
  travelDate: string;
  selectedCoachClass: CoachClass | 'ALL';
  onSourceChange: (city: string) => void;
  onDestChange: (city: string) => void;
  onDateChange: (date: string) => void;
  onCoachClassChange: (cls: CoachClass | 'ALL') => void;
  onSearch: (overrideSource?: string, overrideDest?: string) => void;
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
  const [validationError, setValidationError] = useState<string | null>(null);

  const sourceBoxRef = useRef<HTMLDivElement>(null);
  const destBoxRef = useRef<HTMLDivElement>(null);

  // Sync external updates (Quick Highway Chips, Directory Modal, Swap)
  useEffect(() => {
    setSourceQuery(sourceCity);
  }, [sourceCity]);

  useEffect(() => {
    setDestQuery(destCity);
  }, [destCity]);

  // Close dropdowns on outside click or Escape key
  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (sourceBoxRef.current && !sourceBoxRef.current.contains(target)) {
        setSourceDropdownOpen(false);
      }
      if (destBoxRef.current && !destBoxRef.current.contains(target)) {
        setDestDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSourceDropdownOpen(false);
        setDestDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const filteredSourceStands = useMemo(
    () => searchAllBusStands(sourceQuery, 18),
    [sourceQuery]
  );

  const filteredDestStands = useMemo(
    () => searchAllBusStands(destQuery, 18),
    [destQuery]
  );

  const resolveCity = (raw: string, fallback: string) => {
    const cleaned = cleanCityName(raw);
    if (!cleaned) return fallback;
    const exactMatch = ALL_INDIA_BUS_STANDS.find(
      (s) => s.city.toLowerCase() === cleaned.toLowerCase()
    );
    if (exactMatch) return exactMatch.city;
    const prefixMatch = ALL_INDIA_BUS_STANDS.find((s) =>
      s.searchKey.includes(cleaned.toLowerCase())
    );
    return prefixMatch ? prefixMatch.city : cleaned;
  };

  const handleSwap = () => {
    const currentSrc = cleanCityName(sourceQuery) || sourceCity;
    const currentDst = cleanCityName(destQuery) || destCity;
    onSourceChange(currentDst);
    onDestChange(currentSrc);
    setSourceQuery(currentDst);
    setDestQuery(currentSrc);
    setValidationError(null);
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const resolvedSrc = resolveCity(sourceQuery, sourceCity);
    const resolvedDst = resolveCity(destQuery, destCity);

    if (!resolvedSrc || !resolvedDst) {
      setValidationError('Please enter both origin and destination cities.');
      return;
    }
    if (resolvedSrc.toLowerCase() === resolvedDst.toLowerCase()) {
      setValidationError('Origin and destination cannot be the same city.');
      return;
    }

    setValidationError(null);
    setSourceDropdownOpen(false);
    setDestDropdownOpen(false);
    setSourceQuery(resolvedSrc);
    setDestQuery(resolvedDst);
    onSourceChange(resolvedSrc);
    onDestChange(resolvedDst);
    onSearch(resolvedSrc, resolvedDst);
  };

  const getTodayStr = () => new Date().toISOString().split('T')[0];
  const getTomorrowStr = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  const coachFilters: { id: CoachClass | 'ALL'; label: string }[] = [
    { id: 'ALL', label: 'All Classes' },
    { id: 'VOLVO_MULTI_AXLE_SLEEPER', label: 'Volvo 9600 Multi-Axle' },
    { id: 'EV_LUXURY_COACH', label: 'Electric AC' },
    { id: 'AC_SLEEPER_2_1', label: 'AC Sleeper (2+1)' },
    { id: 'AC_SEATER_2_2', label: 'AC Semi-Sleeper' },
    { id: 'RTC_EXPRESS', label: 'State RTC Express' },
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl relative"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800/80">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
            Book Bus Tickets Across India
          </h2>
          <span className="text-xs text-slate-400 tabular-nums">
            28 States &amp; 8 UTs · {ALL_INDIA_BUS_STANDS.length} indexed depots
          </span>
        </div>

        {user && user.favouriteSeatType && (
          <div className="flex items-center gap-1.5 text-xs text-amber-300">
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 shrink-0" />
            <span>
              Prefers{' '}
              <strong className="font-semibold text-white">
                {user.favouriteSeatType.replace(/_/g, ' ')}
              </strong>
            </span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
        {/* Source City & Bus Stand */}
        <div className="lg:col-span-4 relative" ref={sourceBoxRef}>
          <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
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
                setValidationError(null);
              }}
              onFocus={() => {
                setSourceDropdownOpen(true);
                setDestDropdownOpen(false);
              }}
              placeholder="e.g. Ranchi, Bokaro, Delhi"
              autoComplete="off"
              className="w-full bg-slate-950 border border-slate-700 hover:border-slate-600 focus:border-amber-500 rounded-xl pl-3.5 pr-8 py-2.5 text-sm text-white font-medium focus:outline-none transition-all shadow-inner"
            />
            {sourceQuery && (
              <button
                type="button"
                onClick={() => {
                  setSourceQuery('');
                  setSourceDropdownOpen(true);
                }}
                aria-label="Clear origin city"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            {sourceDropdownOpen && (
              <div className="absolute left-0 right-0 top-full mt-1.5 bg-slate-950 border border-slate-700 rounded-xl shadow-2xl z-50 max-h-64 overflow-y-auto divide-y divide-slate-800/80">
                <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-slate-400 bg-slate-900 sticky top-0 flex items-center justify-between">
                  <span>Select Origin Bus Stand</span>
                  <span className="tabular-nums text-slate-500">
                    {filteredSourceStands.length} matches
                  </span>
                </div>
                {filteredSourceStands.length > 0 ? (
                  filteredSourceStands.map((item) => (
                    <button
                      key={`src-${item.id}`}
                      type="button"
                      onClick={() => {
                        onSourceChange(item.city);
                        setSourceQuery(item.city);
                        setSourceDropdownOpen(false);
                        setValidationError(null);
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-slate-800/80 transition-colors flex items-center justify-between gap-2 group"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-white group-hover:text-amber-400 truncate">
                          {item.city}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate">
                          {item.name}
                        </div>
                      </div>
                      <span className="text-[10px] text-slate-500 font-medium shrink-0">
                        {item.state}
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="p-3 text-xs text-slate-400 text-center">
                    No bus stand found matching &ldquo;{sourceQuery}&rdquo;
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Swap Button */}
        <div className="lg:col-span-1 flex justify-center lg:pt-5 -my-1 lg:my-0">
          <button
            type="button"
            onClick={handleSwap}
            title="Swap Origin & Destination"
            aria-label="Swap origin and destination cities"
            className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 hover:border-amber-500/50 flex items-center justify-center transition-all shadow-md active:scale-95"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
        </div>

        {/* Destination City & Bus Stand */}
        <div className="lg:col-span-4 relative" ref={destBoxRef}>
          <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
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
                setValidationError(null);
              }}
              onFocus={() => {
                setDestDropdownOpen(true);
                setSourceDropdownOpen(false);
              }}
              placeholder="e.g. Jamshedpur, Deoghar, Bengaluru"
              autoComplete="off"
              className="w-full bg-slate-950 border border-slate-700 hover:border-slate-600 focus:border-emerald-500 rounded-xl pl-3.5 pr-8 py-2.5 text-sm text-white font-medium focus:outline-none transition-all shadow-inner"
            />
            {destQuery && (
              <button
                type="button"
                onClick={() => {
                  setDestQuery('');
                  setDestDropdownOpen(true);
                }}
                aria-label="Clear destination city"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            {destDropdownOpen && (
              <div className="absolute left-0 right-0 top-full mt-1.5 bg-slate-950 border border-slate-700 rounded-xl shadow-2xl z-50 max-h-64 overflow-y-auto divide-y divide-slate-800/80">
                <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-slate-400 bg-slate-900 sticky top-0 flex items-center justify-between">
                  <span>Select Destination Terminal</span>
                  <span className="tabular-nums text-slate-500">
                    {filteredDestStands.length} matches
                  </span>
                </div>
                {filteredDestStands.length > 0 ? (
                  filteredDestStands.map((item) => (
                    <button
                      key={`dest-${item.id}`}
                      type="button"
                      onClick={() => {
                        onDestChange(item.city);
                        setDestQuery(item.city);
                        setDestDropdownOpen(false);
                        setValidationError(null);
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-slate-800/80 transition-colors flex items-center justify-between gap-2 group"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-white group-hover:text-emerald-400 truncate">
                          {item.city}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate">
                          {item.name}
                        </div>
                      </div>
                      <span className="text-[10px] text-slate-500 font-medium shrink-0">
                        {item.state}
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="p-3 text-xs text-slate-400 text-center">
                    No bus stand found matching &ldquo;{destQuery}&rdquo;
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Travel Date */}
        <div className="lg:col-span-3">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-sky-400" />
            Date of Journey
          </label>
          <div className="flex gap-1.5">
            <input
              type="date"
              value={travelDate}
              min={getTodayStr()}
              onChange={(e) => onDateChange(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 focus:border-sky-500 rounded-xl px-3 py-2 text-sm text-white focus:outline-none tabular-nums"
            />
            <button
              type="button"
              onClick={() => onDateChange(getTodayStr())}
              className={`px-2.5 py-2 text-xs font-medium rounded-lg border transition-colors shrink-0 whitespace-nowrap ${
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
              className={`px-2.5 py-2 text-xs font-medium rounded-lg border transition-colors shrink-0 whitespace-nowrap ${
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

      {validationError && (
        <div className="mt-3 text-xs text-rose-400 font-medium">
          {validationError}
        </div>
      )}

      {/* Coach Class Filter Chips & Search CTA */}
      <div className="mt-4 pt-4 border-t border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1 mr-1">
            <Filter className="w-3 h-3 text-amber-400" />
            Class:
          </span>
          {coachFilters.map((flt) => (
            <button
              key={flt.id}
              type="button"
              onClick={() => onCoachClassChange(flt.id)}
              className={`px-2.5 py-1.5 text-xs rounded-lg border font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCoachClass === flt.id
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                  : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              {flt.label}
            </button>
          ))}
        </div>

        <button
          type="submit"
          className="w-full md:w-auto bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold py-2.5 px-6 rounded-xl shadow-lg shadow-orange-500/20 transition-all flex items-center justify-center gap-2 text-sm shrink-0 whitespace-nowrap"
        >
          <Search className="w-4 h-4" />
          Find Available Buses
        </button>
      </div>
    </form>
  );
};
