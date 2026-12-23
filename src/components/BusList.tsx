import React from 'react';
import { BusRouteSchedule, CoachClass, UserProfile } from '../types';
import {
  Star,
  ShieldCheck,
  Zap,
  TrendingUp,
  ArrowRight,
  AlertCircle,
  Heart,
  MapPin,
} from 'lucide-react';

interface BusListProps {
  schedules: BusRouteSchedule[];
  onSelectBus: (bus: BusRouteSchedule) => void;
  onOpenLiveTrackerForBus: (bus: BusRouteSchedule) => void;
  user: UserProfile;
  selectedCoachClass: CoachClass | 'ALL';
}

export const BusList: React.FC<BusListProps> = ({
  schedules,
  onSelectBus,
  onOpenLiveTrackerForBus,
  user,
  selectedCoachClass,
}) => {
  const filtered =
    selectedCoachClass === 'ALL'
      ? schedules
      : schedules.filter((s) => s.coachClass === selectedCoachClass);

  if (filtered.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center my-6">
        <AlertCircle className="w-10 h-10 text-amber-400 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-white mb-1">No Buses Found for this Filter</h3>
        <p className="text-sm text-slate-400 max-w-md mx-auto mb-4">
          Try changing the coach class filter to &ldquo;All Classes&rdquo; or pick a different travel date.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 my-6">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <h3 className="text-base font-bold text-white tabular-nums">
          Available Buses ({filtered.length})
          <span className="ml-2 text-xs font-normal text-slate-400">
            · Real-time dynamic pricing &amp; seat availability
          </span>
        </h3>
        <span className="text-xs text-emerald-400 font-medium">
          Live fare sync active
        </span>
      </div>

      {filtered.map((bus) => {
        const isFavCoach = user.favouriteCoachClass === bus.coachClass;
        const hasSurge = bus.surgeMultiplier > 1.0;
        const hasDiscount = bus.surgeMultiplier < 1.0;

        return (
          <div
            key={bus.id}
            className={`bg-slate-900/90 border rounded-2xl p-4 sm:p-5 transition-colors hover:border-slate-700 shadow-lg relative ${
              isFavCoach ? 'border-amber-500/40 ring-1 ring-amber-500/20' : 'border-slate-800'
            }`}
          >
            {/* Metadata Header Row (clean typography, minimal borders) */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-slate-800/80 text-[11px]">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span
                  className={`font-semibold flex items-center gap-1 ${
                    bus.operator.type === 'EV_FLEET'
                      ? 'text-emerald-400'
                      : bus.operator.type === 'RTC'
                      ? 'text-sky-400'
                      : 'text-amber-400'
                  }`}
                >
                  {bus.operator.type === 'EV_FLEET' && <Zap className="w-3 h-3 fill-emerald-400" />}
                  {bus.operator.type === 'EV_FLEET'
                    ? 'Electric EV Fleet'
                    : bus.operator.type === 'RTC'
                    ? 'State RTC'
                    : 'Private Luxury'}
                </span>

                <span className="text-slate-600">·</span>

                <span className="flex items-center gap-1 text-emerald-300 font-semibold tabular-nums">
                  <Star className="w-3 h-3 fill-emerald-400 text-emerald-400" />
                  {bus.operator.rating.toFixed(1)}
                  <span className="text-slate-400 font-normal">
                    ({(bus.operator.totalRatings / 1000).toFixed(1)}k)
                  </span>
                </span>

                {bus.operator.isVerified && (
                  <>
                    <span className="text-slate-600">·</span>
                    <span className="flex items-center gap-1 text-slate-400">
                      <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                      Verified
                    </span>
                  </>
                )}

                {isFavCoach && (
                  <>
                    <span className="text-slate-600">·</span>
                    <span className="flex items-center gap-1 text-amber-300 font-semibold">
                      <Heart className="w-3 h-3 text-rose-400 fill-rose-400" />
                      Preferred Coach
                    </span>
                  </>
                )}
              </div>

              <div>
                {hasSurge ? (
                  <span className="font-semibold text-orange-400 flex items-center gap-1 tabular-nums">
                    <TrendingUp className="w-3 h-3" />
                    {bus.surgeReason || 'Dynamic Fare'} (+{Math.round((bus.surgeMultiplier - 1) * 100)}%)
                  </span>
                ) : hasDiscount ? (
                  <span className="font-semibold text-emerald-400 flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    {bus.surgeReason || 'Early Bird Discount'}
                  </span>
                ) : (
                  <span className="text-slate-400">Standard Fare</span>
                )}
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              <div className="lg:col-span-4 min-w-0">
                <h4 className="text-base sm:text-lg font-bold text-white tracking-tight truncate">
                  {bus.operator.name}
                </h4>
                <p className="text-xs text-slate-300 font-medium mt-0.5 truncate">
                  {bus.coachName}
                </p>
                <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-2 tabular-nums">
                  <span className="font-mono text-slate-300">{bus.busNumber}</span>
                  <span>·</span>
                  <span>{bus.distanceKm} km</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-2 truncate">
                  {bus.amenities.slice(0, 4).join(' · ')}
                  {bus.amenities.length > 4 ? ` · +${bus.amenities.length - 4}` : ''}
                </div>
              </div>

              <div className="lg:col-span-5 flex items-center justify-between px-3 sm:px-4 py-2.5 bg-slate-950/60 rounded-xl border border-slate-800/70">
                <div className="text-left min-w-0">
                  <div className="text-lg font-extrabold text-white font-mono tabular-nums">
                    {bus.departureTime}
                  </div>
                  <div className="text-xs font-semibold text-slate-300 truncate">
                    {bus.sourceCity}
                  </div>
                  <div
                    className="text-[10px] text-slate-400 max-w-[115px] truncate"
                    title={bus.sourceStand}
                  >
                    {bus.sourceStand}
                  </div>
                </div>

                <div className="flex flex-col items-center px-2 shrink-0">
                  <span className="text-[11px] font-medium text-slate-300 mb-1 tabular-nums">
                    {bus.duration}
                  </span>
                  <div className="w-16 sm:w-24 h-px bg-gradient-to-r from-amber-500/60 via-slate-600 to-emerald-500/60 relative flex items-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 absolute left-0" />
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 absolute right-0" />
                  </div>
                  <span className="text-[10px] text-slate-500 mt-1">Direct route</span>
                </div>

                <div className="text-right min-w-0">
                  <div className="text-lg font-extrabold text-white font-mono tabular-nums">
                    {bus.arrivalTime}
                  </div>
                  <div className="text-xs font-semibold text-slate-300 truncate">
                    {bus.destCity}
                  </div>
                  <div
                    className="text-[10px] text-slate-400 max-w-[115px] truncate"
                    title={bus.destStand}
                  >
                    {bus.destStand}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-3">
                <div className="text-left lg:text-right">
                  <div className="text-[10px] text-slate-400">Starting from</div>
                  <div className="flex items-baseline gap-1.5 tabular-nums">
                    {hasSurge && (
                      <span className="text-xs text-slate-500 line-through font-mono">
                        ₹{bus.baseFare}
                      </span>
                    )}
                    <span className="text-2xl font-black text-amber-400 font-mono tracking-tight">
                      ₹{bus.currentFare}
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold mt-0.5 tabular-nums">
                    {bus.availableSeatsCount <= 5 ? (
                      <span className="text-rose-400 flex items-center gap-1 lg:justify-end">
                        <AlertCircle className="w-3 h-3" /> Only {bus.availableSeatsCount} left
                      </span>
                    ) : (
                      <span className="text-emerald-400">
                        {bus.availableSeatsCount} seats available
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenLiveTrackerForBus(bus)}
                    title="Track Live GPS Location"
                    aria-label={`Track ${bus.operator.name}`}
                    className="p-2.5 bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 rounded-xl transition-colors"
                  >
                    <MapPin className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectBus(bus)}
                    className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold py-2.5 px-4 rounded-xl shadow-lg shadow-orange-500/20 text-xs transition-all flex items-center gap-1.5 whitespace-nowrap"
                  >
                    Select Seats
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
