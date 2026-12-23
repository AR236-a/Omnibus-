import React, { useState, useEffect } from 'react';
import {
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  useMap,
} from '@vis.gl/react-google-maps';
import {
  X,
  Phone,
  ShieldAlert,
  Share2,
  Clock,
  Gauge,
  Compass,
  CheckCircle2,
  User,
} from 'lucide-react';
import { BusRouteSchedule, BookingTicket } from '../types';
import { getCityCoords, interpolateLatLng } from '../data/cityCoordinates';
import {
  MapRouteDisplay,
  RouteSummary,
  formatDistanceKm,
  formatDurationMillis,
} from './maps/MapRouteDisplay';
import { useToast } from './ToastProvider';
import { createSosAlert } from '../services/firestoreService';

interface LiveBusTrackerModalProps {
  busSchedule?: BusRouteSchedule | null;
  ticket?: BookingTicket | null;
  onClose: () => void;
}

const TrackerBoundsSync: React.FC<{
  origin: { lat: number; lng: number };
  dest: { lat: number; lng: number };
}> = ({ origin, dest }) => {
  const map = useMap();
  useEffect(() => {
    if (!map) return;
    if (origin.lat === dest.lat && origin.lng === dest.lng) {
      map.panTo(origin);
      map.setZoom(11);
      return;
    }
    const bounds = new google.maps.LatLngBounds();
    bounds.extend(origin);
    bounds.extend(dest);
    map.fitBounds(bounds, 56);
  }, [map, origin.lat, origin.lng, dest.lat, dest.lng]);
  return null;
};

export const LiveBusTrackerModal: React.FC<LiveBusTrackerModalProps> = ({
  busSchedule,
  ticket,
  onClose,
}) => {
  const { showToast } = useToast();
  const [speed, setSpeed] = useState(busSchedule?.liveStatus?.speedKmph || 72);
  const [progressPercent, setProgressPercent] = useState(42);
  const [sosActive, setSosActive] = useState(false);
  const [sosSending, setSosSending] = useState(false);
  const [routeSummary, setRouteSummary] = useState<RouteSummary | null>(null);
  const [routeError, setRouteError] = useState<string | null>(null);

  const sourceCity = ticket?.sourceCity || busSchedule?.sourceCity || 'Ranchi';
  const sourceStand = ticket?.sourceStand || busSchedule?.sourceStand || 'Birsa Munda Bus Terminal';
  const destCity = ticket?.destCity || busSchedule?.destCity || 'Jamshedpur';
  const destStand = ticket?.destStand || busSchedule?.destStand || 'Mango Bus Terminus';
  const busNumber = ticket?.busNumber || busSchedule?.busNumber || 'JH-01-BE-3301';
  const operatorName = ticket?.operatorName || busSchedule?.operator.name || 'BharatBus Express';
  const driverName = busSchedule?.liveStatus?.driverName || 'Rajesh Kumar';
  const driverPhone = busSchedule?.liveStatus?.driverPhone || '+91 98765 43210';
  const delayMinutes = busSchedule?.liveStatus?.delayMinutes || 0;

  const originCoord =
    busSchedule?.sourceLat !== undefined && busSchedule?.sourceLng !== undefined
      ? { lat: busSchedule.sourceLat, lng: busSchedule.sourceLng }
      : getCityCoords(sourceCity);

  const destCoord =
    busSchedule?.destLat !== undefined && busSchedule?.destLng !== undefined
      ? { lat: busSchedule.destLat, lng: busSchedule.destLng }
      : getCityCoords(destCity);

  // Reset stale route summary/error when switching buses or corridors
  useEffect(() => {
    setRouteSummary(null);
    setRouteError(null);
    setProgressPercent(42);
    setSpeed(busSchedule?.liveStatus?.speedKmph || 72);
    setSosActive(false);
  }, [originCoord.lat, originCoord.lng, destCoord.lat, destCoord.lng, busNumber, busSchedule?.liveStatus?.speedKmph]);

  // Move bus marker smoothly along the live Routes polyline (or interpolated corridor)
  const busPosition = React.useMemo(() => {
    const t = Math.max(0.02, Math.min(0.98, progressPercent / 100));
    if (routeSummary?.path && routeSummary.path.length > 1) {
      const idx = Math.floor(t * (routeSummary.path.length - 1));
      return routeSummary.path[idx];
    }
    return interpolateLatLng(originCoord, destCoord, t);
  }, [routeSummary, progressPercent, originCoord, destCoord]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSpeed((prev) => Math.min(88, Math.max(58, prev + Math.floor(Math.random() * 5) - 2)));
      setProgressPercent((prev) => (prev >= 96 ? 96 : Number((prev + 0.15).toFixed(2))));
    }, 4000);
    return () => window.clearInterval(interval);
  }, []);

  const handleShareTracking = async () => {
    const link = `${window.location.origin}/?track=${encodeURIComponent(busNumber)}${
      ticket?.pnr ? `&pnr=${encodeURIComponent(ticket.pnr)}` : ''
    }`;
    try {
      await navigator.clipboard.writeText(link);
      showToast('Live tracking link copied to clipboard.', 'success');
    } catch {
      showToast('Unable to access clipboard. Copy URL from address bar.', 'info');
    }
  };

  const handleTriggerSOS = async () => {
    if (sosActive || sosSending) return;
    setSosSending(true);
    try {
      await createSosAlert({
        busNumber,
        pnr: ticket?.pnr,
        routeId: busSchedule?.id || ticket?.busId,
        message: `Emergency SOS triggered on ${sourceCity} → ${destCity} (${busNumber}).`,
        latitude: busPosition.lat,
        longitude: busPosition.lng,
      });
      setSosActive(true);
      showToast('Emergency SOS logged with BharatBus control room and live GPS.', 'error');
    } catch (err) {
      showToast(
        err instanceof Error && err.message.includes('sign in')
          ? 'Please sign in with Google to dispatch an SOS alert.'
          : 'Unable to dispatch SOS right now. Call 112 directly for emergencies.',
        'error'
      );
    } finally {
      setSosSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl overflow-hidden my-auto flex flex-col max-h-[94vh]">
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-white truncate">
              Live Route Map — {sourceCity} to {destCity}
            </h3>
            <p className="text-xs text-slate-400 font-mono tabular-nums truncate mt-0.5">
              {operatorName} · {busNumber}
              {ticket?.pnr ? ` · PNR ${ticket.pnr}` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center shrink-0"
            aria-label="Close tracker"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-6 space-y-5">
          {/* Telemetry strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Gauge className="w-3.5 h-3.5 text-amber-400" /> Speed
              </div>
              <div className="text-lg font-bold text-white font-mono tabular-nums mt-1">
                {speed} <span className="text-xs font-normal text-slate-400">km/h</span>
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Clock className="w-3.5 h-3.5 text-sky-400" /> Route Distance / ETA
              </div>
              <div className="text-sm font-bold text-white font-mono tabular-nums mt-1">
                {routeSummary ? formatDistanceKm(routeSummary.distanceMeters) : `${busSchedule?.distanceKm || '—'} km`}
              </div>
              <div className="text-[11px] text-slate-400 font-mono tabular-nums">
                {routeSummary ? formatDurationMillis(routeSummary.durationMillis) : busSchedule?.duration || 'Calculating...'}
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Punctuality
              </div>
              <div
                className={`text-sm font-bold mt-1 ${
                  delayMinutes === 0 ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {delayMinutes === 0 ? 'On Time' : `${delayMinutes} min delayed`}
              </div>
              <div className="text-[11px] text-slate-500">
                Next: {busSchedule?.liveStatus?.nextStop || 'Highway Toll'}
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Compass className="w-3.5 h-3.5 text-slate-300" /> Progress
              </div>
              <div className="text-lg font-bold text-white font-mono tabular-nums mt-1">
                {Math.round(progressPercent)}%
              </div>
              <div className="text-[11px] text-slate-500 font-mono tabular-nums">
                {busPosition.lat.toFixed(3)}, {busPosition.lng.toFixed(3)}
              </div>
            </div>
          </div>

          {/* Interactive Google Map */}
          <div className="space-y-2">
            {routeError && (
              <div className="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">
                {routeError} Showing direct corridor coordinates.
              </div>
            )}
            <div className="h-[360px] w-full rounded-xl overflow-hidden border border-slate-800">
              <GoogleMap
                mapId="DEMO_MAP_ID"
                defaultCenter={busPosition}
                defaultZoom={6}
                gestureHandling="greedy"
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                style={{ width: '100%', height: '100%' }}
              >
                <TrackerBoundsSync origin={originCoord} dest={destCoord} />

                <MapRouteDisplay
                  origin={originCoord}
                  destination={destCoord}
                  strokeColor="#f59e0b"
                  strokeWeight={5}
                  onRouteSummary={(s) => {
                    setRouteSummary(s);
                    setRouteError(null);
                  }}
                  onRouteError={setRouteError}
                />

                <AdvancedMarker position={originCoord} title={`Origin: ${sourceStand}`}>
                  <Pin background="#0ea5e9" borderColor="#0c4a6e" glyphColor="#020617" />
                </AdvancedMarker>

                <AdvancedMarker position={destCoord} title={`Destination: ${destStand}`}>
                  <Pin background="#16a34a" borderColor="#14532d" glyphColor="#020617" />
                </AdvancedMarker>

                <AdvancedMarker position={busPosition} title={`Live Bus: ${busNumber}`}>
                  <div className="px-2 py-1 rounded-md bg-amber-500 text-slate-950 font-mono text-[10px] font-bold border border-amber-200 shadow-lg whitespace-nowrap">
                    {busNumber} · {speed} km/h
                  </div>
                </AdvancedMarker>
              </GoogleMap>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>
                Origin: <strong className="text-slate-200">{sourceStand}</strong>
              </span>
              <span>
                Destination: <strong className="text-slate-200">{destStand}</strong>
              </span>
            </div>
          </div>

          {/* Crew & Safety Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white truncate">{driverName}</div>
                  <div className="text-[11px] text-slate-400">Assigned Bus Captain</div>
                </div>
              </div>
              <a
                href={`tel:${driverPhone.replace(/\s+/g, '')}`}
                className="p-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-lg transition-colors shrink-0"
                title="Call Captain"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleShareTracking}
                className="flex-1 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs rounded-lg flex items-center justify-center gap-1.5"
              >
                <Share2 className="w-3.5 h-3.5 text-amber-400" />
                Share Link
              </button>
              <button
                type="button"
                disabled={sosSending}
                onClick={handleTriggerSOS}
                className={`flex-1 px-3 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors ${
                  sosActive
                    ? 'bg-rose-600 text-white'
                    : 'bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                {sosActive ? 'SOS Sent' : sosSending ? 'Sending...' : 'Emergency SOS'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
