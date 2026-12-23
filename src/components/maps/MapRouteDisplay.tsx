import { useEffect, useRef } from 'react';
import { useMap, useMapsLibrary } from '@vis.gl/react-google-maps';

export interface RouteSummary {
  distanceMeters: number;
  durationMillis: number;
  path?: Array<{ lat: number; lng: number }>;
}

interface MapRouteDisplayProps {
  origin: { lat: number; lng: number } | string;
  destination: { lat: number; lng: number } | string;
  strokeColor?: string;
  strokeWeight?: number;
  fitBounds?: boolean;
  onRouteSummary?: (summary: RouteSummary) => void;
  onRouteError?: (message: string) => void;
}

function serializeEndpoint(ep: { lat: number; lng: number } | string): string {
  if (typeof ep === 'string') return ep.trim().toLowerCase();
  if (ep && typeof ep.lat === 'number' && typeof ep.lng === 'number') {
    return `${ep.lat.toFixed(4)},${ep.lng.toFixed(4)}`;
  }
  return '';
}

function handleQuotaError(err: unknown) {
  const msg = String(err ?? '');
  if (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('429') ||
    msg.includes('Quota')
  ) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
}

export function MapRouteDisplay({
  origin,
  destination,
  strokeColor = '#f59e0b',
  strokeWeight = 5,
  fitBounds = true,
  onRouteSummary,
  onRouteError,
}: MapRouteDisplayProps) {
  const map = useMap();
  const routesLib = useMapsLibrary('routes');

  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{
    key: string;
    promise: ReturnType<typeof google.maps.routes.Route.computeRoutes>;
  } | null>(null);

  const originRef = useRef(origin);
  const destRef = useRef(destination);
  const onSummaryRef = useRef(onRouteSummary);
  const onErrorRef = useRef(onRouteError);

  useEffect(() => {
    originRef.current = origin;
    destRef.current = destination;
    onSummaryRef.current = onRouteSummary;
    onErrorRef.current = onRouteError;
  });

  const originKey = serializeEndpoint(origin);
  const destKey = serializeEndpoint(destination);

  useEffect(() => {
    if (!originKey || !destKey || !map) return;

    // Short-circuit when origin and destination resolve to the same coordinates/city
    if (originKey === destKey) {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastFetchedKeyRef.current = null;
      if (typeof originRef.current !== 'string') {
        map.panTo(originRef.current);
        map.setZoom(11);
      }
      onErrorRef.current?.('Origin and destination resolve to the same location.');
      return;
    }

    if (!routesLib) return;

    const requestKey = `${originKey}->${destKey}`;
    if (lastFetchedKeyRef.current === requestKey) {
      polylinesRef.current.forEach((p) => {
        if (p.getMap() !== map) p.setMap(map);
      });
      return;
    }

    let cancelled = false;
    let promise: ReturnType<typeof google.maps.routes.Route.computeRoutes>;

    if (inFlightRef.current?.key === requestKey) {
      promise = inFlightRef.current.promise;
    } else {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastFetchedKeyRef.current = null;

      promise = routesLib.Route.computeRoutes({
        origin: originRef.current,
        destination: destRef.current,
        travelMode: 'DRIVING' as google.maps.TravelMode,
        fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
      });
      inFlightRef.current = { key: requestKey, promise };
    }

    promise
      .then(({ routes }) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) inFlightRef.current = null;

        const primaryRoute = routes?.[0];
        if (!primaryRoute) {
          onErrorRef.current?.('No driving route found between these terminals.');
          return;
        }

        lastFetchedKeyRef.current = requestKey;
        const newPolylines = primaryRoute.createPolylines();
        const extractedPath: Array<{ lat: number; lng: number }> = [];

        newPolylines.forEach((polyline: google.maps.Polyline) => {
          polyline.setOptions({
            strokeColor,
            strokeWeight,
            strokeOpacity: 0.92,
          });
          polyline.setMap(map);
          const pts = polyline.getPath();
          if (pts) {
            for (let i = 0; i < pts.getLength(); i++) {
              const p = pts.getAt(i);
              extractedPath.push({ lat: p.lat(), lng: p.lng() });
            }
          }
        });
        polylinesRef.current = newPolylines;

        if (fitBounds) {
          if (primaryRoute.viewport) {
            map.fitBounds(primaryRoute.viewport, 48);
          } else if (extractedPath.length > 1) {
            const bounds = new google.maps.LatLngBounds();
            extractedPath.forEach((pt) => bounds.extend(pt));
            map.fitBounds(bounds, 48);
          }
        }

        onSummaryRef.current?.({
          distanceMeters: primaryRoute.distanceMeters ?? 0,
          durationMillis: primaryRoute.durationMillis ?? 0,
          path: extractedPath,
        });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) inFlightRef.current = null;
        // Do not lock lastFetchedKeyRef on error so switching back retries cleanly
        lastFetchedKeyRef.current = null;
        handleQuotaError(err);

        // Fit map cleanly to origin + destination markers as fallback viewport
        if (
          fitBounds &&
          typeof originRef.current !== 'string' &&
          typeof destRef.current !== 'string'
        ) {
          const bounds = new google.maps.LatLngBounds();
          bounds.extend(originRef.current);
          bounds.extend(destRef.current);
          map.fitBounds(bounds, 64);
        }

        onErrorRef.current?.('Live highway route unavailable right now.');
      });

    return () => {
      cancelled = true;
    };
  }, [map, routesLib, originKey, destKey, strokeColor, strokeWeight, fitBounds]);

  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  return null;
}

export function formatDistanceKm(meters: number): string {
  if (!meters) return '—';
  return `${Math.round(meters / 1000).toLocaleString('en-IN')} km`;
}

export function formatDurationMillis(ms: number): string {
  if (!ms) return '—';
  const totalMinutes = Math.round(ms / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
}
