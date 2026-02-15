import { describe, it, expect } from 'vitest';
import type { Station } from '../types/station';
import {
  filterStationsByCity,
  getUniqueCities,
  fetchStations,
} from '../services/stationService';

describe('stationService', () => {
  const mockStations: Station[] = [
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
      name: 'Köln Hauptbahnhof',
      city: 'Köln',
      latitude: 50.9427,
      longitude: 6.9603,
    },
  ];

  describe('filterStationsByCity', () => {
    it('should return all stations when city is empty', () => {
      const result = filterStationsByCity(mockStations, '');
      expect(result).toEqual(mockStations);
    });

    it('should return all stations when city is whitespace', () => {
      const result = filterStationsByCity(mockStations, '   ');
      expect(result).toEqual(mockStations);
    });

    it('should filter stations by city name', () => {
      const result = filterStationsByCity(mockStations, 'Berlin');
      expect(result).toHaveLength(2);
      expect(result[0].city).toBe('Berlin');
      expect(result[1].city).toBe('Berlin');
    });

    it('should perform case-insensitive filtering', () => {
      const result = filterStationsByCity(mockStations, 'berlin');
      expect(result).toHaveLength(2);
    });

    it('should return empty array when no matches found', () => {
      const result = filterStationsByCity(mockStations, 'Hamburg');
      expect(result).toHaveLength(0);
    });

    it('should handle partial city name matching', () => {
      const result = filterStationsByCity(mockStations, 'Mün');
      expect(result).toHaveLength(1);
      expect(result[0].city).toBe('München');
    });
  });

  describe('getUniqueCities', () => {
    it('should return unique city names sorted alphabetically', () => {
      const result = getUniqueCities(mockStations);
      expect(result).toEqual(['Berlin', 'Köln', 'München']);
    });

    it('should return empty array for empty stations', () => {
      const result = getUniqueCities([]);
      expect(result).toEqual([]);
    });

    it('should handle single city', () => {
      const result = getUniqueCities([mockStations[0]]);
      expect(result).toEqual(['Berlin']);
    });
  });

  describe('fetchStations', () => {
    it('should fetch stations and return an array', async () => {
      const result = await fetchStations();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
    });

    it('should return stations with required properties', async () => {
      const result = await fetchStations();
      const station = result[0];
      expect(station).toHaveProperty('id');
      expect(station).toHaveProperty('name');
      expect(station).toHaveProperty('city');
      expect(station).toHaveProperty('latitude');
      expect(station).toHaveProperty('longitude');
    });

    it('should include valid station data', async () => {
      const result = await fetchStations();
      const station = result.find((s) =>
        s.name.includes('Berlin Hauptbahnhof'),
      );
      expect(station).toBeDefined();
      expect(station?.city).toBe('Berlin');
      expect(station?.latitude).toBeCloseTo(52.5256, 3);
      expect(station?.longitude).toBeCloseTo(13.3686, 3);
    });
  });
});
