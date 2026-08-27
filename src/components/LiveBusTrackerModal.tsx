import React, { useState, useEffect } from 'react';
import { BusRouteSchedule, BookingTicket } from '../types';
import { X, MapPin, Navigation, Phone, ShieldAlert, Share2, Clock, Gauge, Compass, Coffee, AlertCircle, CheckCircle2, User, RefreshCw } from 'lucide-react';

interface LiveBusTrackerModalProps {
  busSchedule?: BusRouteSchedule | null;
  ticket?: BookingTicket | null;
  onClose: () => void;
}

export const LiveBusTrackerModal: React.FC<LiveBusTrackerModalProps> = ({
  busSchedule,
  ticket,
  onClose,
}) => {
  const [speed, setSpeed] = useState(74);
  const [progressPercent, setProgressPercent] = useState(42);
  const [delayMinutes, setDelayMinutes] = useState(busSchedule?.liveStatus?.delayMinutes || 0);
  const [lastRefreshed, setLastRefreshed] = useState('Just now (GPS live 1s)');
  const [sosActive, setSosActive] = useState(false);

  const sourceCity = ticket?.sourceCity || busSchedule?.sourceCity || 'Delhi';
  const sourceStand = ticket?.sourceStand || busSchedule?.sourceStand || 'ISBT Kashmere Gate';
  const destCity = ticket?.destCity || busSchedule?.destCity || 'Bengaluru';
  const destStand = ticket?.destStand || busSchedule?.destStand || 'Majestic Bus Stand';
  const busNumber = ticket?.busNumber || busSchedule?.busNumber || 'DL-01-AB-7890';
  const operatorName = ticket?.operatorName || busSchedule?.operator.name || 'IntrCity SmartBus Volvo 9600';
  const driverName = busSchedule?.liveStatus?.driverName || 'Rajesh Kumar';

  // Live simulation tick (speed changes, progress increments slightly)
  useEffect(() => {
    const interval = setInterval(() => {
      setSpeed((prev) => Math.min(88, Math.max(62, prev + Math.floor(Math.random() * 7) - 3)));
      setProgressPercent((prev) => (prev >= 98 ? 98 : prev + 0.1));
      setLastRefreshed('Updated a few seconds ago');
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleShareTracking = () => {
    const link = `https://bharatbus.in/track?bus=${encodeURIComponent(busNumber)}&pnr=${ticket?.pnr || 'LIVE'}`;
    navigator.clipboard.writeText(link);
    alert(`Live tracking link copied to clipboard!\n${link}\nYou can share this with family via WhatsApp.`);
  };

  const handleTriggerSOS = () => {
    setSosActive(true);
    alert('Emergency SOS Alert sent to BharatBus 24x7 Control Room & Highway Patrol (112) with your live GPS location.');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[94vh]">
        
        {/* Header */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold">
              <Navigation className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                  Live GPS Status & Bus Telemetry
                </h3>
                <span className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Live Sync
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono">
                {operatorName} • Bus: {busNumber} {ticket?.pnr && `• PNR: ${ticket.pnr}`}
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

        {/* Modal Body */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-6 space-y-6">
          
          {/* Real-Time Telemetry Stats Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            
            {/* Speedometer */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <Gauge className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-slate-400">Current Speed</div>
                <div className="text-lg font-black text-white font-mono">{speed} <span className="text-xs font-normal text-slate-400">km/h</span></div>
              </div>
            </div>

            {/* Next Stop ETA */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-slate-400">Next Major Stop</div>
                <div className="text-xs font-bold text-white truncate max-w-[120px]">Highway Toll Plaza</div>
                <div className="text-[10px] text-sky-400 font-mono">ETA ~16 mins</div>
              </div>
            </div>

            {/* Delay Status */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                delayMinutes === 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-orange-500/10 text-orange-400'
              }`}>
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-slate-400">Punctuality</div>
                <div className="text-xs font-bold text-white">
                  {delayMinutes === 0 ? (
                    <span className="text-emerald-400">On Time</span>
                  ) : (
                    <span className="text-orange-400">{delayMinutes} min delay</span>
                  )}
                </div>
                <div className="text-[10px] text-slate-500">Smooth highway flow</div>
              </div>
            </div>

            {/* Distance Progress */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-slate-400">Journey Progress</div>
                <div className="text-lg font-black text-white font-mono">{progressPercent.toFixed(0)}%</div>
              </div>
            </div>

          </div>

          {/* Simulated Highway Live Map Canvas */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 sm:p-6 relative overflow-hidden space-y-4">
            
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400" />
                Live Highway Navigation Route (National Highway Corridor)
              </span>
              <span className="text-[11px] text-slate-400 font-mono">
                GPS Lat: 28.6139° N, Lon: 77.2090° E
              </span>
            </div>

            {/* Route Graphic Simulation */}
            <div className="relative py-8 px-4">
              
              {/* Highway Track Polyline */}
              <div className="w-full h-3 bg-slate-800 rounded-full relative overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 via-emerald-400 to-teal-400 transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* Waypoints */}
              <div className="flex justify-between items-center text-xs mt-3">
                {/* Origin */}
                <div className="text-left">
                  <div className="w-4 h-4 rounded-full bg-amber-500 border-2 border-slate-950 -mt-7 mb-3 shadow-md" />
                  <div className="font-bold text-white">{sourceCity}</div>
                  <div className="text-[10px] text-slate-400">{sourceStand}</div>
                  <div className="text-[10px] text-amber-400 font-mono">Departed 20:00</div>
                </div>

                {/* Rest Stop Milestone */}
                <div className="text-center">
                  <div className="w-3.5 h-3.5 rounded-full bg-slate-700 border-2 border-slate-950 -mt-7 mb-3 mx-auto flex items-center justify-center">
                    <Coffee className="w-2 h-2 text-slate-400" />
                  </div>
                  <div className="font-semibold text-slate-300">Highway Plaza Dhaba</div>
                  <div className="text-[10px] text-slate-400">30 min Food Halt</div>
                  <div className="text-[10px] text-sky-400 font-mono">Reached at 23:15</div>
                </div>

                {/* Destination */}
                <div className="text-right">
                  <div className="w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-950 -mt-7 mb-3 ml-auto shadow-md" />
                  <div className="font-bold text-white">{destCity}</div>
                  <div className="text-[10px] text-slate-400">{destStand}</div>
                  <div className="text-[10px] text-emerald-400 font-mono">ETA 06:30 AM</div>
                </div>
              </div>

              {/* Animated Bus Marker on Track */}
              <div
                className="absolute top-6 transition-all duration-500 -translate-x-1/2"
                style={{ left: `${Math.min(94, Math.max(6, progressPercent))}%` }}
              >
                <div className="bg-amber-500 text-slate-950 font-bold px-2 py-1 rounded-lg text-[10px] shadow-lg shadow-amber-500/30 flex items-center gap-1 whitespace-nowrap animate-bounce">
                  🚌 {busNumber} ({speed} km/h)
                </div>
              </div>

            </div>

            {/* Current Geo Location Note */}
            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Currently cruising on Expressway near Milestone KM 284</span>
              </span>
              <span className="text-slate-500 text-[11px]">{lastRefreshed}</span>
            </div>

          </div>

          {/* Driver & Bus Crew Details Card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Driver Card */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-slate-800 flex items-center justify-center font-bold text-slate-300">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">{driverName}</div>
                  <div className="text-[11px] text-slate-400">Chief Bus Captain (Rating 4.9 ★)</div>
                  <div className="text-[10px] text-emerald-400 mt-0.5">Verified Driving License & Breathalyzer Clear</div>
                </div>
              </div>

              <a
                href="tel:+919876543210"
                className="p-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl transition-all"
                title="Call Bus Captain"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>

            {/* Emergency & Safety Actions */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-white">Passenger Safety & SOS</div>
                <div className="text-[11px] text-slate-400">Share live GPS or alert safety control</div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleShareTracking}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs rounded-xl border border-slate-700 transition-all flex items-center gap-1.5"
                >
                  <Share2 className="w-3.5 h-3.5 text-amber-400" />
                  Share Live Link
                </button>

                <button
                  type="button"
                  onClick={handleTriggerSOS}
                  className={`px-3 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                    sosActive
                      ? 'bg-rose-600 text-white'
                      : 'bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 border border-rose-500/30'
                  }`}
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  {sosActive ? 'SOS Alert Sent' : 'Emergency SOS'}
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            GPS Transponder Telemetry updated every 5 seconds.
          </span>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-xl transition-all"
          >
            Close Live Tracker
          </button>
        </div>

      </div>
    </div>
  );
};
