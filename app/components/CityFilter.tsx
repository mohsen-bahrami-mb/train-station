import { useState, useEffect, useRef } from 'react';

interface CityFilterProps {
  cities: string[];
  selectedCity: string;
  onCityChange: (city: string) => void;
}

export function CityFilter({
  cities,
  selectedCity,
  onCityChange,
}: CityFilterProps) {
  const [searchInput, setSearchInput] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Filter cities based on search input
  const filteredCities = cities.filter((city) =>
    city.toLowerCase().includes(searchInput.toLowerCase()),
  );

  useEffect(() => {
    setSearchInput('');
  }, [selectedCity]);

  const handleCitySelect = (city: string) => {
    onCityChange(selectedCity === city ? '' : city);
    setIsDropdownOpen(false);
    setSearchInput('');
  };

  const handleClear = () => {
    onCityChange('');
    setSearchInput('');
    setIsDropdownOpen(false);
  };

  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    function handleOutside(e: MouseEvent | TouchEvent) {
      if (!containerRef.current) return;
      const target = e.target as Node | null;
      if (target && !containerRef.current.contains(target)) {
        setIsDropdownOpen(false);
      }
    }

    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setIsDropdownOpen(false);
    }

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleKey);

    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  return (
    <div ref={containerRef} className='relative bg-white rounded-lg p-4 shadow'>
      <div className='flex items-start justify-between mb-3'>
        <h3 className='text-sm font-semibold text-black'>Filter by City</h3>
        {selectedCity && (
          <button
            className='text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded'
            onClick={handleClear}
            type='button'
            aria-label='Clear filter'
          >
            Clear
          </button>
        )}
      </div>

      <div className='relative'>
        <input
          type='text'
          placeholder={
            selectedCity ? selectedCity : 'Search or select a city...'
          }
          value={searchInput}
          onChange={(e) => {
            setSearchInput(e.target.value);
            setIsDropdownOpen(true);
          }}
          onFocus={() => setIsDropdownOpen(true)}
          className='w-full border text-black border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200'
          aria-label='Search cities'
          aria-expanded={isDropdownOpen}
          aria-controls='city-dropdown'
        />
        {searchInput && (
          <button
            className='absolute right-2 top-2 text-gray-500 hover:text-gray-700'
            onClick={() => setSearchInput('')}
            type='button'
            aria-label='Clear search'
          >
            ✕
          </button>
        )}
      </div>

      {isDropdownOpen && (
        <div
          className='absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded-b shadow max-h-60 overflow-y-auto z-20'
          id='city-dropdown'
        >
          {filteredCities.length > 0 ? (
            <ul className='divide-y'>
              {filteredCities.map((city) => (
                <li key={city}>
                  <button
                    className={`w-full text-left px-3 py-2 hover:bg-gray-50 flex justify-between items-center ${
                      selectedCity === city
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-black'
                    }`}
                    onClick={() => handleCitySelect(city)}
                    type='button'
                  >
                    <span>{city}</span>
                    {selectedCity === city && (
                      <span className='text-blue-600'>✓</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className='p-3 text-center text-sm text-gray-500'>
              No cities match your search
            </div>
          )}
        </div>
      )}

      {selectedCity && (
        <div className='mt-3 text-sm text-blue-700 bg-blue-50 px-3 py-2 rounded'>
          Selected: <strong className='ml-1'>{selectedCity}</strong>
        </div>
      )}
    </div>
  );
}
