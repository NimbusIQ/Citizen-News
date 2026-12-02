import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiIsLoaded,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  AlertTriangle,
  CloudRain,
  Compass,
  ExternalLink,
  Layers,
  MapPin,
  Navigation,
  Search,
  Sparkles,
  Thermometer,
  Wind,
} from 'lucide-react';
import { MAP_LAYER_QUERIES, MapLayerQuery, PersonaId } from '../data/citizenNewsData';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
const ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';

export interface LivePlaceSummary {
  id: string;
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
  googleMapsURI?: string;
}

export interface WeatherAlert {
  alertId: string;
  alertTitle?: { text?: string };
  eventType?: string;
  areaName?: string;
  severity?: string;
  urgency?: string;
  description?: string;
  dataSource?: {
    publisher?: string;
    name?: string;
    authorityUri?: string;
  };
}

export interface LiveWeatherPayload {
  current?: {
    weatherCondition?: {
      description?: { text?: string };
      iconBaseUri?: string;
    };
    temperature?: { degrees?: number; unit?: string };
    feelsLikeTemperature?: { degrees?: number; unit?: string };
    relativeHumidity?: number;
    wind?: {
      speed?: { value?: number; unit?: string };
      direction?: { cardinal?: string };
    };
    thunderstormProbability?: number;
  } | null;
  alerts?: WeatherAlert[];
  error?: string;
}

interface IntelligenceMapProps {
  theme: 'dark' | 'light';
  onRequestLocationBrief: (topic: string, locationContext: string, persona: PersonaId) => void;
}

function isQuotaError(err: unknown): boolean {
  const msg = String(err instanceof Error ? err.message : err || '').toUpperCase();
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QUOTA') ||
    msg.includes('429')
  );
}

function toLatLngLiteral(loc: google.maps.LatLng | google.maps.LatLngLiteral): google.maps.LatLngLiteral {
  if (typeof (loc as google.maps.LatLng).lat === 'function') {
    const ll = loc as google.maps.LatLng;
    return { lat: ll.lat(), lng: ll.lng() };
  }
  return loc as google.maps.LatLngLiteral;
}

interface MarkerWithWindowProps {
  place: LivePlaceSummary;
  pinColor: string;
  isSelected: boolean;
  onSelect: (place: LivePlaceSummary, marker: google.maps.marker.AdvancedMarkerElement) => void;
}

const MarkerItem: React.FC<MarkerWithWindowProps> = ({
  place,
  pinColor,
  isSelected,
  onSelect,
}) => {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <AdvancedMarker
      ref={markerRef}
      position={place.location}
      title={place.displayName}
      zIndex={isSelected ? 1000 : 10}
      onClick={() => {
        if (marker) {
          onSelect(place, marker);
        }
      }}
    >
      <Pin
        background={isSelected ? '#38bdf8' : pinColor}
        borderColor={isSelected ? '#ffffff' : '#0f172a'}
        glyphColor="#ffffff"
        scale={isSelected ? 1.2 : 1}
      />
    </AdvancedMarker>
  );
}

interface AutocompleteBoxProps {
  onPlacePicked: (place: LivePlaceSummary, viewport?: google.maps.LatLngBounds | null) => void;
}

function PlacesAutocompleteInput({ onPlacePicked }: AutocompleteBoxProps) {
  const placesLib = useMapsLibrary('places');
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<google.maps.places.AutocompleteSuggestion[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const sessionTokenRef = useRef<google.maps.places.AutocompleteSessionToken | null>(null);

  useEffect(() => {
    if (!placesLib) return;
    const trimmed = query.trim();
    if (!trimmed) {
      setSuggestions([]);
      setSearchError(null);
      return;
    }

    const { AutocompleteSessionToken, AutocompleteSuggestion } = placesLib;
    if (!sessionTokenRef.current) {
      sessionTokenRef.current = new AutocompleteSessionToken();
    }

    let cancelled = false;
    const timer = window.setTimeout(async () => {
      setIsSearching(true);
      setSearchError(null);
      try {
        const res = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
          input: trimmed,
          sessionToken: sessionTokenRef.current ?? undefined,
          includedRegionCodes: ['us'],
          language: 'en-US',
        });
        if (!cancelled) {
          setSuggestions(res.suggestions ?? []);
        }
      } catch (err) {
        if (!cancelled) {
          if (isQuotaError(err)) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
          setSearchError('Unable to fetch place suggestions right now.');
          setSuggestions([]);
        }
      } finally {
        if (!cancelled) setIsSearching(false);
      }
    }, 260);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [placesLib, query]);

  const handleSelectSuggestion = useCallback(
    async (suggestion: google.maps.places.AutocompleteSuggestion) => {
      if (!placesLib || !suggestion.placePrediction) return;
      try {
        const place = suggestion.placePrediction.toPlace();
        await place.fetchFields({
          fields: ['id', 'displayName', 'formattedAddress', 'location', 'viewport', 'googleMapsURI'],
        });

        sessionTokenRef.current = null;
        setSuggestions([]);
        setQuery(place.displayName || '');

        if (place.location) {
          onPlacePicked(
            {
              id: place.id,
              displayName: place.displayName || 'Selected Location',
              formattedAddress: place.formattedAddress || '',
              location: toLatLngLiteral(place.location),
              googleMapsURI: place.googleMapsURI ?? undefined,
            },
            place.viewport ?? null
          );
        }
      } catch (err) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setSearchError('Unable to load place details.');
      }
    },
    [placesLib, onPlacePicked]
  );

  return (
    <div className="relative w-full">
      <div className="relative flex items-center">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search U.S. or Texas city, stadium, energy corridor..."
          aria-label="Search U.S. or Texas places"
          className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
        {isSearching && (
          <span className="absolute right-3 text-xs text-slate-400">Searching...</span>
        )}
      </div>

      {searchError && (
        <p className="mt-1.5 text-xs text-amber-600 dark:text-amber-400">{searchError}</p>
      )}

      {suggestions.length > 0 && (
        <ul className="absolute z-30 mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl max-h-60 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
          {suggestions.map((item, idx) => (
            <li key={item.placePrediction?.placeId || idx}>
              <button
                type="button"
                onClick={() => handleSelectSuggestion(item)}
                className="w-full text-left px-3 py-2.5 text-sm text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                <span className="truncate">{item.placePrediction?.text.text}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function MapWorkspace({
  theme,
  onRequestLocationBrief,
}: IntelligenceMapProps) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const coreLib = useMapsLibrary('core');
  const isLoaded = useApiIsLoaded();
  const loadingStatus = useApiLoadingStatus();

  const [activeLayer, setActiveLayer] = useState<MapLayerQuery>(MAP_LAYER_QUERIES[0]);
  const [mapTypeId, setMapTypeId] = useState<'roadmap' | 'hybrid' | 'terrain'>('hybrid');
  const [layerPlacesCache, setLayerPlacesCache] = useState<Record<string, LivePlaceSummary[]>>({});
  const [customPlaces, setCustomPlaces] = useState<LivePlaceSummary[]>([]);
  const [loadingPlaces, setLoadingPlaces] = useState(false);
  const [placesError, setPlacesError] = useState<string | null>(null);

  const [selectedPlace, setSelectedPlace] = useState<LivePlaceSummary | null>(null);
  const [anchorMarker, setAnchorMarker] = useState<google.maps.marker.AdvancedMarkerElement | null>(null);
  const [weather, setWeather] = useState<LiveWeatherPayload | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);

  const activePlaces = layerPlacesCache[activeLayer.id] || [];
  const displayedPlaces = customPlaces.length > 0
    ? [...activePlaces, ...customPlaces.filter((cp) => !activePlaces.some((ap) => ap.id === cp.id))]
    : activePlaces;

  const fetchWeatherForPlace = useCallback(async (place: LivePlaceSummary) => {
    setWeatherLoading(true);
    setWeather(null);
    try {
      const res = await fetch(
        `/api/weather?lat=${encodeURIComponent(place.location.lat)}&lng=${encodeURIComponent(place.location.lng)}`
      );
      if (res.status === 429) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        setWeather({ error: 'Weather service quota reached.' });
        return;
      }
      const data = (await res.json()) as LiveWeatherPayload & { status?: string };
      if (data?.status === 'RESOURCE_EXHAUSTED') {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
      setWeather(data);
    } catch {
      setWeather({ error: 'Unable to load live weather conditions right now.' });
    } finally {
      setWeatherLoading(false);
    }
  }, []);

  // Fetch Places API (New) results once per layer tab and cache in memory
  useEffect(() => {
    if (!placesLib || !isLoaded) return;
    if (layerPlacesCache[activeLayer.id]) return;

    let cancelled = false;
    const loadLayer = async () => {
      setLoadingPlaces(true);
      setPlacesError(null);
      try {
        const { Place } = placesLib;
        const { places } = await Place.searchByText({
          textQuery: activeLayer.textQuery,
          fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          maxResultCount: 6,
          language: 'en-US',
          region: 'us',
        });

        if (cancelled) return;

        const mapped: LivePlaceSummary[] = (places ?? [])
          .filter((p) => p.location != null)
          .map((p) => ({
            id: p.id,
            displayName: p.displayName || 'Intelligence Node',
            formattedAddress: p.formattedAddress || '',
            location: toLatLngLiteral(p.location!),
            googleMapsURI: p.googleMapsURI ?? undefined,
          }));

        setLayerPlacesCache((prev) => ({
          ...prev,
          [activeLayer.id]: mapped,
        }));

        if (mapped.length > 0 && map && coreLib) {
          const bounds = new coreLib.LatLngBounds();
          mapped.forEach((m) => bounds.extend(m.location));
          map.fitBounds(bounds, 64);
        }
      } catch (err) {
        if (!cancelled) {
          if (isQuotaError(err)) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
          setPlacesError('Unable to load layer locations right now. Try searching a city directly.');
        }
      } finally {
        if (!cancelled) setLoadingPlaces(false);
      }
    };

    void loadLayer();
    return () => {
      cancelled = true;
    };
  }, [placesLib, coreLib, isLoaded, activeLayer, layerPlacesCache, map]);

  // Refit map bounds when switching to an already-cached layer
  const handleLayerSelect = useCallback(
    (layer: MapLayerQuery) => {
      setActiveLayer(layer);
      setSelectedPlace(null);
      setAnchorMarker(null);
      const cached = layerPlacesCache[layer.id];
      if (cached && cached.length > 0 && map && coreLib) {
        const bounds = new coreLib.LatLngBounds();
        cached.forEach((m) => bounds.extend(m.location));
        map.fitBounds(bounds, 64);
      }
    },
    [layerPlacesCache, map, coreLib]
  );

  const handleMarkerSelect = useCallback(
    (place: LivePlaceSummary, marker: google.maps.marker.AdvancedMarkerElement) => {
      setSelectedPlace(place);
      setAnchorMarker(marker);
      if (map) {
        map.panTo(place.location);
      }
      void fetchWeatherForPlace(place);
    },
    [map, fetchWeatherForPlace]
  );

  const handleAutocompletePlacePicked = useCallback(
    (place: LivePlaceSummary, viewport?: google.maps.LatLngBounds | null) => {
      setCustomPlaces((prev) => [place, ...prev.filter((p) => p.id !== place.id)].slice(0, 6));
      setSelectedPlace(place);
      setAnchorMarker(null);
      if (map) {
        if (viewport) {
          map.fitBounds(viewport);
        } else {
          map.panTo(place.location);
          map.setZoom(11);
        }
      }
      void fetchWeatherForPlace(place);
    },
    [map, fetchWeatherForPlace]
  );

  if (loadingStatus === APILoadingStatus.FAILED || loadingStatus === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-6 text-sm text-amber-200">
        Unable to initialize Google Maps right now. Please verify the Maps API key and quota settings.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden">
      {/* Toolbar */}
      <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col gap-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Compass className="w-5 h-5 text-sky-500" />
              <span>America &amp; Texas Live Geospatial Intelligence</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              Live Google Maps layers, Places API search, and real-time NOAA/Weather telemetry.
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-lg self-start lg:self-auto">
            {(['hybrid', 'roadmap', 'terrain'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setMapTypeId(type)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors whitespace-nowrap shrink-0 ${
                  mapTypeId === type
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {type === 'hybrid' ? 'Satellite' : type}
              </button>
            ))}
          </div>
        </div>

        {/* Layer Segmented Controls + Live Autocomplete Search */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
          <div className="lg:col-span-7 flex flex-wrap gap-1.5">
            {MAP_LAYER_QUERIES.map((layer) => {
              const active = activeLayer.id === layer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => handleLayerSelect(layer)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                    active
                      ? 'bg-sky-500/15 border-sky-500/60 text-sky-700 dark:text-sky-300'
                      : 'bg-slate-50 dark:bg-slate-900/70 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>{layer.label}</span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <PlacesAutocompleteInput onPlacePicked={handleAutocompletePlacePicked} />
          </div>
        </div>
      </div>

      {/* Map + Live Place & Weather Intelligence Side Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 relative h-[460px] lg:h-[540px] w-full bg-slate-950">
          {!isLoaded && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-950/80 text-slate-300 text-sm">
              Loading interactive Google Map...
            </div>
          )}

          <GoogleMap
            defaultCenter={{ lat: 31.26, lng: -98.54 }}
            defaultZoom={6}
            mapId="DEMO_MAP_ID"
            mapTypeId={mapTypeId}
            colorScheme={theme === 'dark' ? 'DARK' : 'LIGHT'}
            gestureHandling="greedy"
            streetViewControl={true}
            mapTypeControl={false}
            fullscreenControl={true}
            internalUsageAttributionIds={[ATTRIBUTION_ID]}
            style={{ width: '100%', height: '100%' }}
          >
            {displayedPlaces.map((place) => (
              <MarkerItem
                key={place.id}
                place={place}
                pinColor={activeLayer.pinColor}
                isSelected={selectedPlace?.id === place.id}
                onSelect={handleMarkerSelect}
              />
            ))}

            {selectedPlace && anchorMarker && (
              <InfoWindow
                anchor={anchorMarker}
                onCloseClick={() => {
                  setSelectedPlace(null);
                  setAnchorMarker(null);
                }}
              >
                <div className="p-1 max-w-[240px] text-slate-900">
                  <p className="font-semibold text-sm leading-snug">{selectedPlace.displayName}</p>
                  {selectedPlace.formattedAddress && (
                    <p className="text-xs text-slate-600 mt-1">{selectedPlace.formattedAddress}</p>
                  )}
                  {selectedPlace.googleMapsURI && (
                    <a
                      href={selectedPlace.googleMapsURI}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 hover:underline mt-2"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        </div>

        {/* Right Telemetry & Node Inspector */}
        <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 p-4 sm:p-5 flex flex-col justify-between gap-4 bg-slate-50/70 dark:bg-[#090E1A]">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-sky-600 dark:text-sky-400">
                {activeLayer.label}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                {activeLayer.description}
              </p>
            </div>

            {placesError && (
              <div className="p-3 rounded-lg border border-amber-500/30 bg-amber-500/10 text-xs text-amber-700 dark:text-amber-300">
                {placesError}
              </div>
            )}

            {/* Selected Location + Live Weather Card */}
            {selectedPlace ? (
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {selectedPlace.displayName}
                    </h3>
                    {selectedPlace.formattedAddress && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {selectedPlace.formattedAddress}
                      </p>
                    )}
                  </div>
                  <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                    {selectedPlace.location.lat.toFixed(2)}, {selectedPlace.location.lng.toFixed(2)}
                  </span>
                </div>

                {/* Live Weather Block */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                    <span className="flex items-center gap-1.5">
                      <CloudRain className="w-3.5 h-3.5 text-sky-500" />
                      Live Meteorological Telemetry
                    </span>
                    {weatherLoading && <span className="text-slate-400">Syncing...</span>}
                  </div>

                  {weather?.current && (
                    <div className="grid grid-cols-3 gap-2 pt-1">
                      <div className="p-2 rounded bg-slate-50 dark:bg-slate-800/70">
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                          <Thermometer className="w-3 h-3" /> Temp
                        </div>
                        <div className="text-sm font-mono font-semibold text-slate-900 dark:text-white tabular-nums mt-0.5">
                          {weather.current.temperature?.degrees !== undefined
                            ? `${Math.round(weather.current.temperature.degrees)}°F`
                            : '--'}
                        </div>
                      </div>
                      <div className="p-2 rounded bg-slate-50 dark:bg-slate-800/70">
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                          <Wind className="w-3 h-3" /> Wind
                        </div>
                        <div className="text-sm font-mono font-semibold text-slate-900 dark:text-white tabular-nums mt-0.5">
                          {weather.current.wind?.speed?.value !== undefined
                            ? `${Math.round(weather.current.wind.speed.value)} mph`
                            : '--'}
                        </div>
                      </div>
                      <div className="p-2 rounded bg-slate-50 dark:bg-slate-800/70">
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">Humidity</div>
                        <div className="text-sm font-mono font-semibold text-slate-900 dark:text-white tabular-nums mt-0.5">
                          {weather.current.relativeHumidity !== undefined
                            ? `${weather.current.relativeHumidity}%`
                            : '--'}
                        </div>
                      </div>
                    </div>
                  )}

                  {weather?.current?.weatherCondition?.description?.text && (
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Conditions: {weather.current.weatherCondition.description.text}
                      {typeof weather.current.thunderstormProbability === 'number'
                        ? ` · Storm risk ${weather.current.thunderstormProbability}%`
                        : ''}
                    </p>
                  )}

                  {weather?.alerts && weather.alerts.length > 0 && (
                    <div className="p-2.5 rounded-lg border border-amber-500/40 bg-amber-500/10 space-y-1">
                      {weather.alerts.slice(0, 2).map((alert) => (
                        <div key={alert.alertId} className="text-xs text-amber-800 dark:text-amber-200">
                          <div className="font-semibold flex items-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                            <span>{alert.alertTitle?.text || alert.eventType || 'Active Weather Alert'}</span>
                          </div>
                          {alert.dataSource?.name && (
                            <p className="text-[11px] mt-0.5 opacity-90">
                              Source:{' '}
                              {alert.dataSource.authorityUri ? (
                                <a
                                  href={alert.dataSource.authorityUri}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="underline"
                                >
                                  {alert.dataSource.name}
                                </a>
                              ) : (
                                alert.dataSource.name
                              )}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {weather?.error && (
                    <p className="text-xs text-slate-500 dark:text-slate-400">{weather.error}</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const weatherNote = weather?.current?.temperature?.degrees
                      ? `Current weather: ${Math.round(weather.current.temperature.degrees)}°F, ${weather.current.weatherCondition?.description?.text || 'clear'}.`
                      : '';
                    onRequestLocationBrief(
                      `Analyze local economic, energy, sports, and civic developments around ${selectedPlace.displayName}.`,
                      `${selectedPlace.displayName} (${selectedPlace.formattedAddress}). ${weatherNote}`,
                      activeLayer.id === 'texas-sports'
                        ? 'sports'
                        : activeLayer.id === 'weather-stations'
                        ? 'weather'
                        : 'rather'
                    );
                  }}
                  className="w-full py-2 px-4 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Generate CitizenAI Brief for This Location</span>
                </button>
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 p-4 text-xs text-slate-600 dark:text-slate-400">
                Select any pin on the map or search a U.S. location above to inspect live coordinates, meteorological telemetry, and CitizenAI field briefings.
              </div>
            )}

            {/* Quick Node List */}
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                <span>Active Nodes ({displayedPlaces.length})</span>
                {loadingPlaces && <span>Loading places...</span>}
              </div>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {displayedPlaces.map((place) => (
                  <button
                    key={place.id}
                    type="button"
                    onClick={() => {
                      setSelectedPlace(place);
                      setAnchorMarker(null);
                      if (map) {
                        map.panTo(place.location);
                        map.setZoom(11);
                      }
                      void fetchWeatherForPlace(place);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-colors flex items-center justify-between gap-2 ${
                      selectedPlace?.id === place.id
                        ? 'border-sky-500/60 bg-sky-500/10 text-slate-900 dark:text-white'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <span className="truncate font-medium">{place.displayName}</span>
                    <Navigation className="w-3 h-3 text-slate-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function IntelligenceMap(props: IntelligenceMapProps) {
  if (!MAPS_API_KEY) {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-6 text-sm text-slate-600 dark:text-slate-400">
        Google Maps Platform key is not configured yet. Configure <code className="font-mono">VITE_GOOGLE_MAPS_API_KEY</code> in Settings &gt; Secrets to enable the live geospatial intelligence map.
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      libraries={['places', 'marker', 'core']}
      language="en"
      region="US"
    >
      <MapWorkspace {...props} />
    </APIProvider>
  );
}
