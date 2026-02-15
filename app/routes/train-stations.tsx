import { useState, useEffect, lazy, Suspense } from 'react';
import { StationsList } from '../components/StationsList';
import { CityFilter } from '../components/CityFilter';
import {
  fetchStations,
  filterStationsByCity,
  getUniqueCities,
} from '../services/stationService';
import type { Station } from '../types/station';
// Styles replaced with Tailwind classes in JSX

// Lazy load MapComponent to avoid SSR issues with Leaflet (browser-only library)
const MapComponent = lazy(() =>
  import('../components/MapComponent').then((m) => ({
    default: m.MapComponent,
  })),
);

export default function TrainStations() {
  const [allStations, setAllStations] = useState<Station[]>([]);
  const [filteredStations, setFilteredStations] = useState<Station[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch stations on component mount
  useEffect(() => {
    const loadStations = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const stations = await fetchStations();
        setAllStations(stations);
        setCities(getUniqueCities(stations));
        setFilteredStations(stations);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Failed to load stations',
        );
        console.error('Error loading stations:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadStations();
  }, []);

  // Filter stations when city selection changes
  useEffect(() => {
    const filtered = filterStationsByCity(allStations, selectedCity);
    setFilteredStations(filtered);

    // Clear selection if the selected station is filtered out
    if (selectedStation && !filtered.find((s) => s.id === selectedStation.id)) {
      setSelectedStation(null);
    }
  }, [selectedCity, allStations, selectedStation]);

  const handleCityChange = (city: string) => {
    setSelectedCity(city);
  };

  const handleStationSelect = (station: Station) => {
    setSelectedStation(station);
  };

  if (error) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-gray-100'>
        <div className='text-center p-8 bg-white rounded-lg shadow max-w-lg'>
          <h1 className='text-xl font-semibold text-red-600'>
            Error Loading Stations
          </h1>
          <p className='mt-2 text-gray-700'>{error}</p>
          <button
            onClick={() => window.location.reload()}
            className='mt-4 px-4 py-2 bg-blue-600 text-white rounded'
            type='button'
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gray-100 flex flex-col'>
      <header className='bg-gradient-to-br from-blue-600 to-blue-700 text-white py-8 shadow'>
        <div className='max-w-[1400px] mx-auto px-4'>
          <h1 className='text-2xl font-bold'>German Train Stations</h1>
          <p className='mt-1'>
            Explore and filter train stations across Germany
          </p>
        </div>
      </header>

      <main className='flex-1 py-8'>
        <div className='max-w-[1400px] mx-auto px-4'>
          <div className='grid lg:grid-cols-[350px_1fr] grid-cols-1 gap-8 min-h-[600px]'>
            <aside className='flex flex-col gap-4'>
              <CityFilter
                cities={cities}
                selectedCity={selectedCity}
                onCityChange={handleCityChange}
              />
              <div className='h-[600px] min-h-0'>
                <StationsList
                  stations={filteredStations}
                  selectedStation={selectedStation}
                  onStationSelect={handleStationSelect}
                  isLoading={isLoading}
                />
              </div>
            </aside>

            <section className='relative'>
              <Suspense
                fallback={
                  <div className='h-[600px] flex items-center justify-center'>
                    Loading map...
                  </div>
                }
              >
                <MapComponent
                  stations={filteredStations}
                  selectedStation={selectedStation}
                  onStationSelect={handleStationSelect}
                />
              </Suspense>
            </section>
          </div>
        </div>
      </main>

      <footer className='bg-white border-t border-gray-200 py-6 mt-8'>
        <div className='max-w-[1400px] mx-auto px-4 text-center text-sm text-gray-600'>
          <p>
            Showing {filteredStations.length} of {allStations.length} stations
            {selectedCity && ` in ${selectedCity}`}
          </p>
          <p className='text-gray-400 mt-2'>
            Data source: Deutsche Bahn | Map: OpenStreetMap
          </p>
        </div>
      </footer>
    </div>
  );
}
