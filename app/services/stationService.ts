import type { Station } from '../types/station';

// Mock German train stations data
// Based on actual Deutsche Bahn stations with approximate coordinates
const MOCK_STATIONS: Station[] = [
  {
    id: '1',
    name: 'Berlin Hauptbahnhof',
    city: 'Berlin',
    latitude: 52.5256,
    longitude: 13.3686,
  },
  {
    id: '2',
    name: 'Berlin-Spandau',
    city: 'Berlin',
    latitude: 52.5396,
    longitude: 13.1975,
  },
  {
    id: '3',
    name: 'München Hauptbahnhof',
    city: 'München',
    latitude: 48.1408,
    longitude: 11.5581,
  },
  {
    id: '4',
    name: 'München-Pasing',
    city: 'München',
    latitude: 48.1508,
    longitude: 11.4693,
  },
  {
    id: '5',
    name: 'Köln Hauptbahnhof',
    city: 'Köln',
    latitude: 50.9427,
    longitude: 6.9603,
  },
  {
    id: '6',
    name: 'Köln-Ehrenfeld',
    city: 'Köln',
    latitude: 50.9575,
    longitude: 6.8935,
  },
  {
    id: '7',
    name: 'Frankfurt Hauptbahnhof',
    city: 'Frankfurt am Main',
    latitude: 50.1069,
    longitude: 8.6632,
  },
  {
    id: '8',
    name: 'Frankfurt-Süd',
    city: 'Frankfurt am Main',
    latitude: 50.0934,
    longitude: 8.6709,
  },
  {
    id: '9',
    name: 'Hamburg Hauptbahnhof',
    city: 'Hamburg',
    latitude: 53.5527,
    longitude: 10.0067,
  },
  {
    id: '10',
    name: 'Hamburg-Altona',
    city: 'Hamburg',
    latitude: 53.5505,
    longitude: 9.9351,
  },
  {
    id: '11',
    name: 'Stuttgart Hauptbahnhof',
    city: 'Stuttgart',
    latitude: 48.7847,
    longitude: 9.1801,
  },
  {
    id: '12',
    name: 'Düsseldorf Hauptbahnhof',
    city: 'Düsseldorf',
    latitude: 51.2207,
    longitude: 6.7922,
  },
  {
    id: '13',
    name: 'Dortmund Hauptbahnhof',
    city: 'Dortmund',
    latitude: 51.5175,
    longitude: 7.4394,
  },
  {
    id: '14',
    name: 'Essen Hauptbahnhof',
    city: 'Essen',
    latitude: 51.4519,
    longitude: 7.0114,
  },
  {
    id: '15',
    name: 'Leipzig Hauptbahnhof',
    city: 'Leipzig',
    latitude: 51.3447,
    longitude: 12.3802,
  },
  {
    id: '16',
    name: 'Dresden Hauptbahnhof',
    city: 'Dresden',
    latitude: 51.0404,
    longitude: 13.6332,
  },
  {
    id: '17',
    name: 'Hannover Hauptbahnhof',
    city: 'Hannover',
    latitude: 52.375,
    longitude: 9.7417,
  },
  {
    id: '18',
    name: 'Nürnberg Hauptbahnhof',
    city: 'Nürnberg',
    latitude: 49.446,
    longitude: 11.0821,
  },
  {
    id: '19',
    name: 'Augsburg Hauptbahnhof',
    city: 'Augsburg',
    latitude: 48.3649,
    longitude: 10.8917,
  },
  {
    id: '20',
    name: 'Mannheim Hauptbahnhof',
    city: 'Mannheim',
    latitude: 49.2402,
    longitude: 8.4671,
  },
];

export async function fetchStations(): Promise<Station[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // In a real application, you would fetch from an actual API
  // For example: https://api.deutschebahn.com/stada/v2/stations
  // But for this demo, we're using mock data

  return MOCK_STATIONS;
}

export function filterStationsByCity(
  stations: Station[],
  city: string,
): Station[] {
  if (!city || city.trim() === '') {
    return stations;
  }

  return stations.filter((station) =>
    station.city.toLowerCase().includes(city.toLowerCase()),
  );
}

export function getUniqueCities(stations: Station[]): string[] {
  const cities = new Set(stations.map((station) => station.city));
  return Array.from(cities).sort();
}
