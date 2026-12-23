import React, { useEffect } from 'react';
import {
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  useMap,
} from '@vis.gl/react-google-maps';
import { PlaceAutocompleteInput, SelectedPlaceResult } from './PlaceAutocompleteInput';
import { getCityCoords } from '../../data/cityCoordinates';

interface BoardingPointMapPickerProps {
  city: string;
  selectedLat?: number;
  selectedLng?: number;
  selectedLabel: string;
  onPickPlace: (place: SelectedPlaceResult) => void;
}

const CameraRecenter: React.FC<{ lat: number; lng: number }> = ({ lat, lng }) => {
  const map = useMap();
  useEffect(() => {
    if (map) {
      map.panTo({ lat, lng });
      map.setZoom(13);
    }
  }, [map, lat, lng]);
  return null;
};

export const BoardingPointMapPicker: React.FC<BoardingPointMapPickerProps> = ({
  city,
  selectedLat,
  selectedLng,
  selectedLabel,
  onPickPlace,
}) => {
  const fallback = getCityCoords(city);
  const lat = selectedLat ?? fallback.lat;
  const lng = selectedLng ?? fallback.lng;

  return (
    <div className="space-y-2.5">
      <PlaceAutocompleteInput
        placeholder={`Search custom boarding point in ${city}...`}
        onPlaceSelect={onPickPlace}
      />

      <div className="h-[220px] w-full rounded-xl overflow-hidden border border-slate-800">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={{ lat, lng }}
          defaultZoom={12}
          gestureHandling="greedy"
          disableDefaultUI={true}
          zoomControl={true}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <CameraRecenter lat={lat} lng={lng} />
          <AdvancedMarker position={{ lat, lng }} title={selectedLabel}>
            <Pin background="#f59e0b" borderColor="#78350f" glyphColor="#020617" />
          </AdvancedMarker>
        </GoogleMap>
      </div>
      <p className="text-[11px] text-slate-400 truncate">
        Selected pin: <span className="text-slate-200 font-medium">{selectedLabel}</span>
        <span className="mx-1.5 text-slate-600">·</span>
        <span className="font-mono tabular-nums">
          {lat.toFixed(4)}, {lng.toFixed(4)}
        </span>
      </p>
    </div>
  );
};
