import type { Station } from '../types/station';

interface StationsListProps {
  stations: Station[];
  selectedStation: Station | null;
  onStationSelect: (station: Station) => void;
  isLoading: boolean;
}

export function StationsList({
  stations,
  selectedStation,
  onStationSelect,
  isLoading,
}: StationsListProps) {
  if (isLoading) {
    return (
      <div className='flex items-center justify-center p-6 bg-white rounded-lg shadow'>
        <div className='animate-spin h-6 w-6 border-4 border-gray-200 border-t-black rounded-full mr-3' />
        <p className='text-gray-700'>Loading stations...</p>
      </div>
    );
  }

  if (stations.length === 0) {
    return (
      <div className='p-6 bg-white rounded-lg shadow text-center text-gray-600'>
        No stations found. Try adjusting your filter.
      </div>
    );
  }

  return (
    <div className='flex flex-col bg-white rounded-lg shadow overflow-hidden h-full min-h-0'>
      <div className='px-4 py-3 border-b font-semibold text-black'>
        Stations ({stations.length})
      </div>
      <ul className='overflow-y-auto flex-1 min-h-0' role='list'>
        {stations.map((station) => (
          <li key={station.id} className='border-b last:border-b-0'>
            <button
              type='button'
              className={`station-item w-full text-left px-4 py-3 flex items-center justify-between hover:bg-gray-50 ${
                selectedStation?.id === station.id
                  ? 'selected bg-blue-50 text-blue-700'
                  : ''
              }`}
              onClick={() => onStationSelect(station)}
            >
              <div className='truncate'>
                <div className='font-medium truncate'>{station.name}</div>
                <div className='text-sm text-gray-500 truncate'>
                  {station.city}
                </div>
              </div>
              <div className='ml-4 text-gray-400'>→</div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
