import React, { useState, useRef, useEffect } from 'react';
import {
  Map as GoogleMap,
  AdvancedMarker,
  InfoWindow,
  Pin,
  useMapsLibrary,
  useMap,
} from '@vis.gl/react-google-maps';
import { Search, MapPin, Loader2, Navigation } from 'lucide-react';
import { cleanCityName, getCityCoords } from '../../data/cityCoordinates';

interface FoundTerminal {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  rating?: number;
}

interface TerminalLocatorMapProps {
  city: string;
  onSelectTerminal: (name: string, address: string, lat: number, lng: number) => void;
}

const PlacesSearchController: React.FC<{
  searchText: string;
  center: { lat: number; lng: number };
  triggerCount: number;
  onResults: (items: FoundTerminal[]) => void;
  onLoading: (loading: boolean) => void;
  onError: (msg: string | null) => void;
}> = ({ searchText, center, triggerCount, onResults, onLoading, onError }) => {
  const placesLib = useMapsLibrary('places');
  const map = useMap();
  const lastKeyRef = useRef<string | null>(null);
  const onResultsRef = useRef(onResults);
  const onLoadingRef = useRef(onLoading);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onResultsRef.current = onResults;
    onLoadingRef.current = onLoading;
    onErrorRef.current = onError;
  });

  // Always recenter camera when the requested city coordinates change
  useEffect(() => {
    if (!map) return;
    map.panTo(center);
    map.setZoom(11);
  }, [map, center.lat, center.lng]);

  useEffect(() => {
    if (!placesLib || !searchText.trim()) return;
    const key = `${searchText.trim()}::${triggerCount}`;
    if (lastKeyRef.current === key) return;
    lastKeyRef.current = key;

    let cancelled = false;
    onLoadingRef.current(true);
    onErrorRef.current(null);

    placesLib.Place.searchByText({
      textQuery: searchText.trim(),
      fields: ['id', 'displayName', 'formattedAddress', 'location', 'rating'],
      maxResultCount: 8,
      region: 'IN',
      locationBias: {
        center,
        radius: 30000,
      },
    })
      .then(({ places }) => {
        if (cancelled) return;
        const mapped: FoundTerminal[] = (places || [])
          .filter((p) => p.location)
          .map((p, i) => ({
            id: p.id || `place-${i}`,
            name: p.displayName || 'Bus Terminal',
            address: p.formattedAddress || '',
            lat: p.location!.lat(),
            lng: p.location!.lng(),
            rating: typeof p.rating === 'number' ? p.rating : undefined,
          }));
        onResultsRef.current(mapped);
        onLoadingRef.current(false);

        if (map) {
          if (mapped.length > 1) {
            const bounds = new google.maps.LatLngBounds();
            mapped.forEach((m) => bounds.extend({ lat: m.lat, lng: m.lng }));
            map.fitBounds(bounds, 48);
          } else if (mapped.length === 1) {
            map.panTo({ lat: mapped[0].lat, lng: mapped[0].lng });
            map.setZoom(14);
          } else {
            map.panTo(center);
            map.setZoom(11);
            onErrorRef.current('No bus terminals returned for this search. Try another city or keyword.');
          }
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastKeyRef.current = null;
        const msg = String(err ?? '');
        if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429') || msg.includes('Quota')) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onResultsRef.current([]);
        onLoadingRef.current(false);
        onErrorRef.current('Unable to search terminals via Google Places right now.');
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, map, searchText, triggerCount, center.lat, center.lng]);

  return null;
};

export const TerminalLocatorMap: React.FC<TerminalLocatorMapProps> = ({
  city,
  onSelectTerminal,
}) => {
  const normalizedCity = cleanCityName(city) || 'Ranchi';
  const [queryInput, setQueryInput] = useState(`bus stand in ${normalizedCity}`);
  const [submittedQuery, setSubmittedQuery] = useState(`bus stand in ${normalizedCity}`);
  const [triggerCount, setTriggerCount] = useState(1);
  const [results, setResults] = useState<FoundTerminal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeMarker, setActiveMarker] = useState<FoundTerminal | null>(null);

  const center = getCityCoords(normalizedCity);

  useEffect(() => {
    const next = `bus stand in ${normalizedCity}`;
    setQueryInput(next);
    setSubmittedQuery(next);
    setTriggerCount((c) => c + 1);
    setActiveMarker(null);
    setResults([]);
    setError(null);
  }, [normalizedCity]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryInput.trim()) return;
    setSubmittedQuery(queryInput.trim());
    setTriggerCount((c) => c + 1);
  };

  return (
    <div className="space-y-3">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder="Search bus stands, ISBTs, Volvo pick-up points..."
            className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
        >
          {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Navigation className="w-3.5 h-3.5" />}
          Find on Map
        </button>
      </form>

      {error && (
        <div className="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      <div className="h-[320px] w-full rounded-xl overflow-hidden border border-slate-800 relative">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={center}
          defaultZoom={11}
          gestureHandling="greedy"
          disableDefaultUI={false}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <PlacesSearchController
            searchText={submittedQuery}
            center={center}
            triggerCount={triggerCount}
            onResults={setResults}
            onLoading={setLoading}
            onError={setError}
          />

          {results.map((item) => (
            <AdvancedMarker
              key={item.id}
              position={{ lat: item.lat, lng: item.lng }}
              title={item.name}
              onClick={() => setActiveMarker(item)}
            >
              <Pin background="#f59e0b" borderColor="#92400e" glyphColor="#020617" />
            </AdvancedMarker>
          ))}

          {activeMarker && (
            <InfoWindow
              position={{ lat: activeMarker.lat, lng: activeMarker.lng }}
              onCloseClick={() => setActiveMarker(null)}
            >
              <div className="text-slate-900 p-1 max-w-[220px] space-y-1">
                <div className="font-semibold text-xs leading-snug">{activeMarker.name}</div>
                <div className="text-[11px] text-slate-600 leading-snug">{activeMarker.address}</div>
                {activeMarker.rating !== undefined && (
                  <div className="text-[11px] text-amber-700 font-medium tabular-nums">
                    Rating {activeMarker.rating.toFixed(1)} / 5
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onSelectTerminal(
                      activeMarker.name,
                      activeMarker.address,
                      activeMarker.lat,
                      activeMarker.lng
                    );
                    setActiveMarker(null);
                  }}
                  className="mt-1 inline-flex items-center gap-1 px-2.5 py-1 bg-slate-900 text-white text-[11px] font-medium rounded-md hover:bg-slate-800"
                >
                  <MapPin className="w-3 h-3" />
                  Use This Terminal
                </button>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>

      {results.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto">
          {results.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveMarker(item)}
              className={`text-left p-2.5 rounded-lg border transition-colors ${
                activeMarker?.id === item.id
                  ? 'bg-amber-500/10 border-amber-500/50'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="text-xs font-medium text-white truncate">{item.name}</div>
              <div className="text-[11px] text-slate-400 truncate mt-0.5">{item.address}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
