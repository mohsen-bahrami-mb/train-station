import { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { LatLngBoundsExpression, LatLngExpression } from 'leaflet';
import type { Station } from '../types/station';
import 'leaflet/dist/leaflet.css';

interface MapComponentProps {
  stations: Station[];
  selectedStation: Station | null;
  onStationSelect: (station: Station) => void;
}

// Custom marker icons
const defaultMarkerIcon = L.icon({
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const selectedMarkerIcon = L.icon({
  iconUrl:
    'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export function MapComponent({
  stations,
  selectedStation,
  onStationSelect,
}: MapComponentProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    // Germany center coordinates
    const germanyCenterLat = 51.165;
    const germanyCenterLng = 10.451;

    map.current = L.map(mapContainer.current, {
      center: [germanyCenterLat, germanyCenterLng],
      zoom: 6,
      zoomControl: true,
      attributionControl: true,
    });

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map.current);
  }, []);

  // Add/update markers when stations change
  useEffect(() => {
    if (!map.current) return;

    // Clear existing markers
    markersRef.current.forEach((marker) => {
      map.current?.removeLayer(marker);
    });
    markersRef.current.clear();

    // Add new markers
    stations.forEach((station) => {
      const marker = L.marker([station.latitude, station.longitude], {
        icon:
          selectedStation?.id === station.id
            ? selectedMarkerIcon
            : defaultMarkerIcon,
        title: station.name,
      })
        .bindPopup(
          `<div style="font-size:14px;line-height:1.4"><strong style="display:block;margin-bottom:4px">${station.name}</strong>${station.city}</div>`,
          { maxWidth: 300 },
        )
        .on('click', () => {
          onStationSelect(station);
        })
        .addTo(map.current!);

      markersRef.current.set(station.id, marker);
    });

    // Fit bounds if stations exist
    if (stations.length > 0) {
      const bounds = stations.map(
        (s) => [s.latitude, s.longitude] as [number, number],
      );
      if (bounds.length > 1) {
        map.current.fitBounds(bounds as LatLngBoundsExpression, {
          padding: [50, 50],
        });
      } else if (bounds.length === 1) {
        map.current.setView(bounds[0], 10);
      }
    }
  }, [stations, selectedStation, onStationSelect]);

  // Update selected marker
  useEffect(() => {
    if (!map.current || !selectedStation) return;

    // Update all markers
    markersRef.current.forEach((marker, stationId) => {
      const isSelected = stationId === selectedStation.id;
      marker.setIcon(isSelected ? selectedMarkerIcon : defaultMarkerIcon);

      if (isSelected) {
        // Zoom to selected station
        map.current?.setView(
          [selectedStation.latitude, selectedStation.longitude],
          13,
        );
        marker.openPopup();
      }
    });
  }, [selectedStation]);

  return (
    <div
      ref={mapContainer}
      className='w-full h-[600px] rounded-lg overflow-hidden shadow'
    />
  );
}
