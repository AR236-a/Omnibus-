import React, { useState } from 'react';
import { BusRouteSchedule, Seat, BoardingPoint, DroppingPoint, UserProfile } from '../types';
import { X, Star, Zap, ArrowRight, MapPin, Clock } from 'lucide-react';
import { useToast } from './ToastProvider';
import { BoardingPointMapPicker } from './maps/BoardingPointMapPicker';
import { getCityCoords } from '../data/cityCoordinates';

interface SeatLayoutModalProps {
  bus: BusRouteSchedule;
  user: UserProfile;
  onClose: () => void;
  onProceedToCheckout: (
    bus: BusRouteSchedule,
    selectedSeats: Seat[],
    boardingPoint: BoardingPoint,
    droppingPoint: DroppingPoint
  ) => void;
}

export const SeatLayoutModal: React.FC<SeatLayoutModalProps> = ({
  bus,
  user,
  onClose,
  onProceedToCheckout,
}) => {
  const { showToast } = useToast();
  const [selectedSeatIds, setSelectedSeatIds] = useState<string[]>([]);
  const [activeDeck, setActiveDeck] = useState<'lower' | 'upper'>('lower');
  const [selectedBoardingPoint, setSelectedBoardingPoint] = useState<BoardingPoint>(bus.boardingPoints[0]);
  const [selectedDroppingPoint, setSelectedDroppingPoint] = useState<DroppingPoint>(bus.droppingPoints[0]);
  const [activeTab, setActiveTab] = useState<'SEATS' | 'PICKUP_DROP'>('SEATS');

  const hasUpperDeck = bus.seats.some((s) => s.deck === 'upper');

  // Check if seat matches user's favourite preference
  const isSeatFavouriteMatch = (seat: Seat): boolean => {
    if (!user || !user.favouriteSeatType) return false;
    if (user.favouriteSeatType === 'LOWER_WINDOW_SLEEPER') {
      return seat.deck === 'lower' && seat.position === 'window' && seat.type === 'sleeper';
    }
    if (user.favouriteSeatType === 'UPPER_SINGLE_SLEEPER') {
      return seat.deck === 'upper' && seat.position === 'single';
    }
    if (user.favouriteSeatType === 'FRONT_RECLINER_WINDOW') {
      return seat.row <= 2 && seat.position === 'window';
    }
    if (user.favouriteSeatType === 'LOWER_AISLE') {
      return seat.deck === 'lower' && seat.position === 'aisle';
    }
    return false;
  };

  const handleToggleSeat = (seat: Seat) => {
    if (seat.isBooked) return;

    if (selectedSeatIds.includes(seat.id)) {
      setSelectedSeatIds(selectedSeatIds.filter((id) => id !== seat.id));
    } else {
      if (selectedSeatIds.length >= 6) {
        showToast('You can select a maximum of 6 seats per booking.', 'info');
        return;
      }
      setSelectedSeatIds([...selectedSeatIds, seat.id]);
    }
  };

  const handle1TapSelectFavourite = () => {
    const availableFav = bus.seats.find((s) => s.isAvailable && !s.isBooked && isSeatFavouriteMatch(s));
    if (availableFav) {
      if (!selectedSeatIds.includes(availableFav.id)) {
        setSelectedSeatIds([availableFav.id]);
        if (availableFav.deck !== activeDeck) {
          setActiveDeck(availableFav.deck);
        }
        showToast(`Selected your favourite seat: ${availableFav.number}`, 'success');
      }
    } else {
      showToast('All seats matching your favourite preference are currently booked.', 'info');
    }
  };

  const selectedSeats = bus.seats.filter((s) => selectedSeatIds.includes(s.id));
  const totalBasePrice = selectedSeats.reduce((acc, s) => acc + s.price, 0);

  const displayedSeats = bus.seats.filter((s) => !hasUpperDeck || s.deck === activeDeck);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh]">
        
        {/* Modal Top Header */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-white tracking-tight">
                {bus.operator.name}
              </h3>
              <span className="text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded font-mono">
                {bus.busNumber}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {bus.sourceCity} ({bus.departureTime}) → {bus.destCity} ({bus.arrivalTime}) • {bus.coachName}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Sub Navigation Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-900/60 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setActiveTab('SEATS')}
            className={`py-2.5 px-4 text-xs font-semibold border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'SEATS'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            1. Select Seats ({selectedSeatIds.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('PICKUP_DROP')}
            className={`py-2.5 px-4 text-xs font-semibold border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'PICKUP_DROP'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            2. Boarding & Dropping Points
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
          
          {activeTab === 'SEATS' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: Seat Matrix Layout */}
              <div className="lg:col-span-8 space-y-4">
                
                {/* 1-Tap Favourite Seat Button & Deck Switcher */}
                <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  {hasUpperDeck ? (
                    <div className="flex rounded-lg bg-slate-900 p-1 border border-slate-800">
                      <button
                        type="button"
                        onClick={() => setActiveDeck('lower')}
                        className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
                          activeDeck === 'lower'
                            ? 'bg-amber-500 text-slate-950 shadow'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Lower Deck (Berths)
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveDeck('upper')}
                        className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
                          activeDeck === 'upper'
                            ? 'bg-amber-500 text-slate-950 shadow'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Upper Deck (Berths)
                      </button>
                    </div>
                  ) : (
                    <div className="text-xs font-semibold text-slate-300">
                      Standard Single Deck Seater Coach
                    </div>
                  )}

                  {/* 1-Tap Favourite Seat */}
                  <button
                    type="button"
                    onClick={handle1TapSelectFavourite}
                    className="bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5"
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    Auto-Select My Favourite Seat
                  </button>
                </div>

                {/* Seat Legend */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                  <div className="flex items-center gap-1.5">
                    <div className="w-4 h-4 rounded border border-slate-600 bg-slate-800" />
                    <span>Available</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-4 h-4 rounded bg-amber-500 border border-amber-400 shadow-sm" />
                    <span className="text-amber-300 font-semibold">Selected</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-4 h-4 rounded bg-rose-500/20 border border-rose-500/40" />
                    <span className="text-rose-300">Women Reserved</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-4 h-4 rounded bg-slate-800/50 border border-slate-800 opacity-40" />
                    <span>Booked</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-amber-400 text-xs">⭐</span>
                    <span className="text-amber-300">Your Fav Match</span>
                  </div>
                </div>

                {/* The Bus Chassis Graphic */}
                <div className="bg-slate-950 border-2 border-slate-800 rounded-3xl p-4 sm:p-6 shadow-inner relative max-w-xl mx-auto">
                  
                  {/* Front Driver Cabin Indicator */}
                  <div className="flex justify-between items-center pb-4 mb-4 border-b border-slate-800/80 text-xs text-slate-500 font-semibold uppercase tracking-widest">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                      Driver Cabin
                    </span>
                    <span className="text-[10px] bg-slate-900 px-2 py-0.5 rounded border border-slate-800 text-slate-400">
                      Entry Door
                    </span>
                  </div>

                  {/* Seat Grid Layout */}
                  {bus.coachClass === 'AC_SEATER_2_2' || bus.coachClass === 'RTC_EXPRESS' ? (
                    /* 2+2 Seater Layout */
                    <div className="space-y-3">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((row) => {
                        const rowSeats = displayedSeats.filter((s) => s.row === row);
                        return (
                          <div key={`row-${row}`} className="flex items-center justify-between gap-4">
                            {/* Left Pair */}
                            <div className="flex gap-2">
                              {rowSeats.filter((s) => s.col <= 2).map((seat) => renderSeatButton(seat))}
                            </div>
                            {/* Aisle */}
                            <div className="text-[9px] font-mono text-slate-700 select-none">
                              {row}
                            </div>
                            {/* Right Pair */}
                            <div className="flex gap-2">
                              {rowSeats.filter((s) => s.col > 2).map((seat) => renderSeatButton(seat))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    /* 2+1 Sleeper Berths Layout */
                    <div className="space-y-3.5">
                      {[1, 2, 3, 4, 5, 6].map((row) => {
                        const rowSeats = displayedSeats.filter((s) => s.row === row);
                        const doubleLeftSeats = rowSeats.filter((s) => s.col <= 2);
                        const singleRightSeat = rowSeats.find((s) => s.col === 3);

                        return (
                          <div key={`sleeper-row-${row}`} className="flex items-center justify-between gap-4">
                            {/* Left Double Berths */}
                            <div className="flex gap-2">
                              {doubleLeftSeats.map((seat) => renderSleeperBerth(seat))}
                            </div>

                            {/* Center Walking Aisle */}
                            <div className="text-[10px] font-mono text-slate-700 select-none">
                              {activeDeck === 'lower' ? 'L' : 'U'}{row}
                            </div>

                            {/* Right Single Sleeper Berth */}
                            <div className="flex">
                              {singleRightSeat && renderSleeperBerth(singleRightSeat)}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Rear Indicator */}
                  <div className="text-center pt-4 mt-4 border-t border-slate-800/80 text-[10px] text-slate-600 uppercase tracking-widest font-mono">
                    Bus Rear & Emergency Exit
                  </div>

                </div>

              </div>

              {/* Right Column: Dynamic Price Calculation & Selection Summary */}
              <div className="lg:col-span-4 space-y-4">
                
                {/* Selection Card */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                    <span>Selected Seats ({selectedSeats.length})</span>
                    <span className="text-amber-400 font-mono">Max: 6</span>
                  </h4>

                  {selectedSeats.length === 0 ? (
                    <div className="text-xs text-slate-500 py-4 text-center border border-dashed border-slate-800 rounded-xl">
                      Click any available seat or tap "Auto-Select My Favourite Seat".
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {selectedSeats.map((seat) => (
                        <div
                          key={seat.id}
                          className="flex items-center justify-between bg-slate-900 p-2 rounded-xl border border-slate-800 text-xs"
                        >
                          <div className="flex items-center gap-2">
                            <span className="w-6 h-6 rounded bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-[11px]">
                              {seat.id}
                            </span>
                            <div>
                              <div className="font-semibold text-white">
                                {seat.number}
                              </div>
                              <div className="text-[10px] text-slate-400 capitalize">
                                {seat.deck} Deck • {seat.position} {seat.type}
                              </div>
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="font-bold text-amber-400 font-mono">
                              ₹{seat.price}
                            </div>
                            <button
                              type="button"
                              onClick={() => handleToggleSeat(seat)}
                              className="text-[10px] text-rose-400 hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Pricing Breakdown */}
                  {selectedSeats.length > 0 && (
                    <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs">
                      <div className="flex justify-between text-slate-400">
                        <span>Base Ticket Fare ({selectedSeats.length} seat)</span>
                        <span className="font-mono text-slate-300">₹{totalBasePrice}</span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>GST & Tolls (5%)</span>
                        <span className="font-mono text-slate-300">₹{Math.round(totalBasePrice * 0.05)}</span>
                      </div>
                      <div className="flex justify-between text-amber-300 font-semibold pt-2 border-t border-slate-800 text-sm">
                        <span>Total Fare</span>
                        <span className="font-mono text-lg text-amber-400">
                          ₹{Math.round(totalBasePrice * 1.05)}
                        </span>
                      </div>
                    </div>
                  )}

                </div>

                {/* Boarding Point Quick Preview */}
                <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-3.5 text-xs space-y-2">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="font-semibold text-white flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" /> Boarding Point:
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveTab('PICKUP_DROP')}
                      className="text-amber-400 hover:underline text-[11px]"
                    >
                      Change
                    </button>
                  </div>
                  <div className="text-slate-300 font-medium truncate">
                    {selectedBoardingPoint.name}
                  </div>
                  <div className="text-[11px] text-slate-400 flex items-center gap-2">
                    <Clock className="w-3 h-3 text-sky-400" /> Departure: {selectedBoardingPoint.time}
                  </div>
                </div>

                {/* CTA */}
                <button
                  type="button"
                  disabled={selectedSeats.length === 0}
                  onClick={() => {
                    if (activeTab === 'SEATS' && selectedSeats.length > 0) {
                      setActiveTab('PICKUP_DROP');
                    }
                  }}
                  className={`w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg ${
                    selectedSeats.length > 0
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-orange-500/20'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  Confirm Seats & Choose Points
                  <ArrowRight className="w-4 h-4" />
                </button>

              </div>

            </div>
          ) : (
            /* TAB 2: Boarding & Dropping Points Selection */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Boarding Points */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  Select Boarding Point ({bus.sourceCity})
                </h4>

                <div className="space-y-2">
                  {bus.boardingPoints.map((bp) => (
                    <button
                      key={bp.id}
                      type="button"
                      onClick={() => setSelectedBoardingPoint(bp)}
                      className={`w-full text-left p-3 rounded-xl border transition-all ${
                        selectedBoardingPoint.id === bp.id
                          ? 'bg-amber-500/15 border-amber-500 text-amber-200 shadow-sm'
                          : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-white">
                          {bp.name}
                        </span>
                        <span className="font-mono tabular-nums text-xs font-bold text-amber-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                          {bp.time}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1">
                        {bp.landmark} · {bp.address}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="pt-2 space-y-2">
                  <div className="text-xs font-semibold text-slate-300">
                    Or pick a custom boarding point on Google Maps
                  </div>
                  <BoardingPointMapPicker
                    city={bus.sourceCity}
                    selectedLat={selectedBoardingPoint.lat ?? getCityCoords(bus.sourceCity).lat}
                    selectedLng={selectedBoardingPoint.lng ?? getCityCoords(bus.sourceCity).lng}
                    selectedLabel={selectedBoardingPoint.name}
                    onPickPlace={(place) => {
                      setSelectedBoardingPoint({
                        id: `bp-custom-${place.placeId.slice(0, 12) || Date.now()}`,
                        name: place.name,
                        landmark: 'Custom Google Maps Pickup',
                        time: bus.departureTime,
                        address: place.address,
                        lat: place.lat,
                        lng: place.lng,
                      });
                      showToast(`Custom pickup pinned: ${place.name}`, 'success');
                    }}
                  />
                </div>
              </div>

              {/* Dropping Points */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  Select Dropping Point ({bus.destCity})
                </h4>

                <div className="space-y-2">
                  {bus.droppingPoints.map((dp) => (
                    <button
                      key={dp.id}
                      type="button"
                      onClick={() => setSelectedDroppingPoint(dp)}
                      className={`w-full text-left p-3 rounded-xl border transition-all ${
                        selectedDroppingPoint.id === dp.id
                          ? 'bg-emerald-500/15 border-emerald-500 text-emerald-200 shadow-sm'
                          : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-white">
                          {dp.name}
                        </span>
                        <span className="font-mono text-xs font-bold text-emerald-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                          {dp.time}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1">
                        📍 {dp.landmark} • {dp.address}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Modal Bottom Action Bar */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-400">
            {selectedSeats.length > 0 ? (
              <span>
                Selected <strong className="text-white">{selectedSeats.length} Seats</strong> • Total:{' '}
                <strong className="text-amber-400 font-mono text-sm">
                  ₹{Math.round(totalBasePrice * 1.05)}
                </strong>
              </span>
            ) : (
              <span>Please select at least 1 seat to proceed.</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-xs rounded-xl transition-all"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={selectedSeats.length === 0}
              onClick={() => {
                if (selectedSeats.length === 0) return;
                onProceedToCheckout(bus, selectedSeats, selectedBoardingPoint, selectedDroppingPoint);
              }}
              className={`px-5 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${
                selectedSeats.length > 0
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-md shadow-orange-500/20'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              Proceed to Fast Checkout
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );

  // Helper renderer for standard Seater coach seat
  function renderSeatButton(seat: Seat) {
    const isSelected = selectedSeatIds.includes(seat.id);
    const isFav = isSeatFavouriteMatch(seat);

    return (
      <button
        key={seat.id}
        type="button"
        disabled={seat.isBooked}
        onClick={() => handleToggleSeat(seat)}
        title={`${seat.number} - ₹${seat.price} ${seat.isBooked ? '(Booked)' : ''}`}
        className={`w-10 h-10 rounded-xl font-mono text-[10px] font-bold flex flex-col items-center justify-center transition-all relative ${
          seat.isBooked
            ? 'bg-slate-900 border border-slate-800 text-slate-600 cursor-not-allowed opacity-50'
            : isSelected
            ? 'bg-amber-500 border-2 border-amber-300 text-slate-950 shadow-md shadow-amber-500/30 scale-105'
            : seat.isFemaleOnly
            ? 'bg-rose-950/30 border border-rose-500/50 text-rose-300 hover:border-rose-400'
            : 'bg-slate-900 border border-slate-700 text-slate-300 hover:border-amber-500 hover:text-white'
        }`}
      >
        {isFav && !seat.isBooked && !isSelected && (
          <span className="absolute -top-1 -right-1 text-[9px]">⭐</span>
        )}
        <span>{seat.number}</span>
      </button>
    );
  }

  // Helper renderer for Sleeper Berths (Single or Double)
  function renderSleeperBerth(seat: Seat) {
    const isSelected = selectedSeatIds.includes(seat.id);
    const isFav = isSeatFavouriteMatch(seat);
    const isSingle = seat.position === 'single';

    return (
      <button
        key={seat.id}
        type="button"
        disabled={seat.isBooked}
        onClick={() => handleToggleSeat(seat)}
        title={`${seat.number} - ₹${seat.price} (${seat.deck} deck) ${seat.isBooked ? '(Booked)' : ''}`}
        className={`h-20 ${isSingle ? 'w-16' : 'w-14'} rounded-xl font-mono text-[10px] font-bold flex flex-col justify-between p-1.5 transition-all relative text-left ${
          seat.isBooked
            ? 'bg-slate-900/60 border border-slate-800 text-slate-600 cursor-not-allowed opacity-40'
            : isSelected
            ? 'bg-amber-500 border-2 border-amber-300 text-slate-950 shadow-md shadow-amber-500/30 scale-105'
            : seat.isFemaleOnly
            ? 'bg-rose-950/30 border border-rose-500/50 text-rose-300 hover:border-rose-400'
            : 'bg-slate-900 border border-slate-700 text-slate-300 hover:border-amber-500 hover:text-white'
        }`}
      >
        {/* Pillow area graphic */}
        <div className={`w-full h-3 rounded-sm ${isSelected ? 'bg-amber-600/60' : 'bg-slate-800/80'} flex items-center justify-between px-1`}>
          <span className="text-[8px] font-sans font-normal opacity-70">
            {seat.position === 'window' ? 'Win' : seat.position === 'single' ? 'Solo' : 'Aisle'}
          </span>
          {isFav && !seat.isBooked && !isSelected && (
            <span className="text-[9px]">⭐</span>
          )}
        </div>

        <div>
          <div className="font-bold tracking-tighter text-[11px] leading-tight">
            {seat.number}
          </div>
          <div className={`text-[9px] font-mono ${isSelected ? 'text-slate-900 font-semibold' : 'text-amber-400'}`}>
            ₹{seat.price}
          </div>
        </div>
      </button>
    );
  }
};
