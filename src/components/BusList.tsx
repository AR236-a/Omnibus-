import React from 'react';
import { BusRouteSchedule, CoachClass, UserProfile } from '../types';
import { Star, ShieldCheck, Zap, TrendingUp, Clock, Wifi, Tv, Coffee, ArrowRight, AlertCircle, Heart, MapPin, Users } from 'lucide-react';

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
  const filtered = selectedCoachClass === 'ALL'
    ? schedules
    : schedules.filter(s => s.coachClass === selectedCoachClass);

  if (filtered.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center my-6">
        <AlertCircle className="w-10 h-10 text-amber-400 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-white mb-1">No Buses Found for this Filter</h3>
        <p className="text-sm text-slate-400 max-w-md mx-auto mb-4">
          Try changing the coach class filter to "All Bus Classes" or pick a different travel date.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 my-6">
      
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span>Available Buses ({filtered.length})</span>
            <span className="text-xs font-normal text-slate-400">
              • Showing real-time dynamic pricing & seat status
            </span>
          </h3>
        </div>
        <div className="text-xs text-slate-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          Live Fare Updates Enabled
        </div>
      </div>

      {/* Bus Cards List */}
      {filtered.map((bus) => {
        const isFavCoach = user.favouriteCoachClass === bus.coachClass;
        const hasSurge = bus.surgeMultiplier > 1.0;
        const hasDiscount = bus.surgeMultiplier < 1.0;

        return (
          <div
            key={bus.id}
            className={`bg-slate-900/90 border rounded-2xl p-4 sm:p-5 transition-all hover:border-slate-700 shadow-lg relative ${
              isFavCoach ? 'border-amber-500/40 bg-slate-900/95 ring-1 ring-amber-500/20' : 'border-slate-800'
            }`}
          >
            {/* Top Tag Badges */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-slate-800/80">
              <div className="flex flex-wrap items-center gap-2">
                {/* Operator Type / State */}
                <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                  bus.operator.type === 'EV_FLEET'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1'
                    : bus.operator.type === 'RTC'
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                    : 'bg-orange-500/20 text-orange-300 border border-orange-500/30'
                }`}>
                  {bus.operator.type === 'EV_FLEET' && <Zap className="w-3 h-3 text-emerald-400 fill-emerald-400" />}
                  {bus.operator.type === 'EV_FLEET' ? '100% Electric EV' : bus.operator.type === 'RTC' ? 'State RTC Fleet' : 'Premium Luxury'}
                </span>

                {/* Rating */}
                <span className="flex items-center gap-1 bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded text-[11px] font-bold">
                  <Star className="w-3 h-3 fill-emerald-400 text-emerald-400" />
                  {bus.operator.rating}
                  <span className="text-[10px] text-slate-400 font-normal">
                    ({(bus.operator.totalRatings / 1000).toFixed(1)}k)
                  </span>
                </span>

                {/* Operator Verified */}
                {bus.operator.isVerified && (
                  <span className="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                    Verified Operator
                  </span>
                )}

                {/* Favourite Coach Tag */}
                {isFavCoach && (
                  <span className="flex items-center gap-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded text-[11px] font-semibold">
                    <Heart className="w-3 h-3 text-rose-400 fill-rose-400" />
                    Your Preferred Coach
                  </span>
                )}
              </div>

              {/* Dynamic Pricing Tag */}
              <div className="flex items-center gap-1.5">
                {hasSurge ? (
                  <span className="text-[11px] font-semibold text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    {bus.surgeReason || 'Surge Dynamic Fare'} (+{Math.round((bus.surgeMultiplier - 1) * 100)}%)
                  </span>
                ) : hasDiscount ? (
                  <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    {bus.surgeReason || 'Early Bird Discount'}
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded-full">
                    Standard Base Fare
                  </span>
                )}
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              
              {/* Left Column: Operator & Coach */}
              <div className="lg:col-span-4">
                <h4 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {bus.operator.name}
                </h4>
                <p className="text-xs text-slate-300 font-medium mt-0.5">
                  {bus.coachName}
                </p>
                <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-2">
                  <span className="font-mono bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800 text-slate-300">
                    {bus.busNumber}
                  </span>
                  <span>•</span>
                  <span>{bus.distanceKm} km trip</span>
                </div>

                {/* Amenities icons */}
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {bus.amenities.slice(0, 4).map((amenity, i) => (
                    <span
                      key={i}
                      className="text-[10px] text-slate-300 bg-slate-950/70 border border-slate-800 px-2 py-0.5 rounded-md"
                    >
                      {amenity}
                    </span>
                  ))}
                  {bus.amenities.length > 4 && (
                    <span className="text-[10px] text-slate-400 bg-slate-950/70 border border-slate-800 px-1.5 py-0.5 rounded-md">
                      +{bus.amenities.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              {/* Middle Column: Departure -> Duration -> Arrival */}
              <div className="lg:col-span-5 flex items-center justify-between px-2 sm:px-4 py-2 bg-slate-950/50 rounded-xl border border-slate-800/60">
                <div className="text-left">
                  <div className="text-lg font-extrabold text-white font-mono">
                    {bus.departureTime}
                  </div>
                  <div className="text-xs font-semibold text-slate-300">
                    {bus.sourceCity}
                  </div>
                  <div className="text-[10px] text-slate-400 max-w-[110px] truncate" title={bus.sourceStand}>
                    {bus.sourceStand}
                  </div>
                </div>

                <div className="flex flex-col items-center px-2">
                  <span className="text-[10px] font-semibold text-slate-400 bg-slate-900 px-2 py-0.5 rounded-full border border-slate-800 mb-1">
                    {bus.duration}
                  </span>
                  <div className="w-20 sm:w-28 h-0.5 bg-gradient-to-r from-amber-500/50 via-slate-600 to-emerald-500/50 relative flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 absolute left-0" />
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 absolute right-0" />
                  </div>
                  <span className="text-[9px] text-slate-500 mt-1">Direct Highway Route</span>
                </div>

                <div className="text-right">
                  <div className="text-lg font-extrabold text-white font-mono">
                    {bus.arrivalTime}
                  </div>
                  <div className="text-xs font-semibold text-slate-300">
                    {bus.destCity}
                  </div>
                  <div className="text-[10px] text-slate-400 max-w-[110px] truncate" title={bus.destStand}>
                    {bus.destStand}
                  </div>
                </div>
              </div>

              {/* Right Column: Price & CTA */}
              <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-3">
                <div className="text-left lg:text-right">
                  <div className="text-[10px] text-slate-400">Starting from</div>
                  <div className="flex items-baseline gap-1.5">
                    {hasSurge && (
                      <span className="text-xs text-slate-500 line-through font-mono">
                        ₹{bus.baseFare}
                      </span>
                    )}
                    <span className="text-2xl font-black text-amber-400 font-mono tracking-tight">
                      ₹{bus.currentFare}
                    </span>
                  </div>
                  
                  {/* Seat Availability Notice */}
                  <div className="text-[11px] font-semibold mt-0.5">
                    {bus.availableSeatsCount <= 5 ? (
                      <span className="text-rose-400 animate-pulse flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> Only {bus.availableSeatsCount} seats left!
                      </span>
                    ) : (
                      <span className="text-emerald-400">
                        {bus.availableSeatsCount} seats available
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenLiveTrackerForBus(bus)}
                    title="Track Live GPS Location"
                    className="p-2.5 bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 rounded-xl transition-all"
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
