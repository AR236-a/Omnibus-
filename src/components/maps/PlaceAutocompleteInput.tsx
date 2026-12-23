import React, { useEffect, useRef, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { MapPin, Loader2, Search, AlertCircle } from 'lucide-react';

export interface SelectedPlaceResult {
  name: string;
  address: string;
  lat: number;
  lng: number;
  placeId: string;
}

interface PlaceAutocompleteInputProps {
  placeholder?: string;
  value?: string;
  onPlaceSelect: (place: SelectedPlaceResult) => void;
  className?: string;
}

export const PlaceAutocompleteInput: React.FC<PlaceAutocompleteInputProps> = ({
  placeholder = 'Search boarding landmark, terminal, or street...',
  value = '',
  onPlaceSelect,
  className = '',
}) => {
  const placesLib = useMapsLibrary('places');
  const [input, setInput] = useState(value);
  const [suggestions, setSuggestions] = useState<google.maps.places.AutocompleteSuggestion[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sessionTokenRef = useRef<google.maps.places.AutocompleteSessionToken | null>(null);
  const lastKeyRef = useRef<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInput(value);
  }, [value]);

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', onOutsideClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onOutsideClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!placesLib) return;
    const trimmed = input.trim();
    if (trimmed.length < 3 || !isOpen) {
      if (trimmed.length < 3) setSuggestions([]);
      return;
    }

    if (lastKeyRef.current === trimmed) return;

    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (cancelled) return;
      lastKeyRef.current = trimmed;
      if (!sessionTokenRef.current) {
        sessionTokenRef.current = new placesLib.AutocompleteSessionToken();
      }
      setIsLoading(true);
      setError(null);

      placesLib.AutocompleteSuggestion.fetchAutocompleteSuggestions({
        input: trimmed,
        includedRegionCodes: ['in'],
        sessionToken: sessionTokenRef.current,
      })
        .then((res) => {
          if (cancelled) return;
          setSuggestions(res.suggestions || []);
          setIsLoading(false);
        })
        .catch((err: unknown) => {
          if (cancelled) return;
          lastKeyRef.current = null;
          const msg = String(err ?? '');
          if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429') || msg.includes('Quota')) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
          setSuggestions([]);
          setIsLoading(false);
          setError('Autocomplete unavailable right now.');
        });
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [placesLib, input, isOpen]);

  const handleSelectSuggestion = async (suggestion: google.maps.places.AutocompleteSuggestion) => {
    const prediction = suggestion.placePrediction;
    if (!prediction) return;

    try {
      setIsLoading(true);
      setIsOpen(false);
      const place = prediction.toPlace();
      await place.fetchFields({
        fields: ['displayName', 'formattedAddress', 'location', 'id'],
      });
      sessionTokenRef.current = null;
      lastKeyRef.current = null;

      if (place.location) {
        const name = place.displayName || prediction.mainText?.text || input;
        const address = place.formattedAddress || prediction.text?.text || name;
        setInput(name);
        onPlaceSelect({
          name,
          address,
          lat: place.location.lat(),
          lng: place.location.lng(),
          placeId: place.id || prediction.placeId || '',
        });
      }
    } catch (err) {
      const msg = String(err ?? '');
      if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429') || msg.includes('Quota')) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
      setError('Could not load location details.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={input}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setInput(e.target.value);
            setIsOpen(true);
          }}
          placeholder={placeholder}
          className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-9 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
        />
        {isLoading && (
          <Loader2 className="w-3.5 h-3.5 text-amber-400 animate-spin absolute right-3 top-1/2 -translate-y-1/2" />
        )}
      </div>

      {isOpen && (suggestions.length > 0 || error) && (
        <div className="absolute left-0 right-0 mt-1.5 bg-slate-900 border border-slate-700 rounded-lg shadow-xl z-50 max-h-56 overflow-y-auto divide-y divide-slate-800">
          {error ? (
            <div className="p-3 text-xs text-amber-300 flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{error}</span>
            </div>
          ) : (
            suggestions.map((s, idx) => {
              const pred = s.placePrediction;
              if (!pred) return null;
              return (
                <button
                  key={pred.placeId || idx}
                  type="button"
                  onClick={() => handleSelectSuggestion(s)}
                  className="w-full text-left px-3 py-2.5 hover:bg-slate-800 transition-colors flex items-start gap-2.5"
                >
                  <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-white truncate">
                      {pred.mainText?.text || pred.text?.text}
                    </div>
                    {pred.secondaryText?.text && (
                      <div className="text-[11px] text-slate-400 truncate">
                        {pred.secondaryText.text}
                      </div>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
