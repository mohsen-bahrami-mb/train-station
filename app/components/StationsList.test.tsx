import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { StationsList } from '../components/StationsList';
import type { Station } from '../types/station';

describe('StationsList Component', () => {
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
      name: 'München Hauptbahnhof',
      city: 'München',
      latitude: 48.1408,
      longitude: 11.5581,
    },
  ];

  it('should render loading state', () => {
    const mockOnSelect = vi.fn();
    render(
      <StationsList
        stations={[]}
        selectedStation={null}
        onStationSelect={mockOnSelect}
        isLoading={true}
      />,
    );

    expect(screen.getByText(/loading stations/i)).toBeInTheDocument();
  });

  it('should render empty state when no stations', () => {
    const mockOnSelect = vi.fn();
    render(
      <StationsList
        stations={[]}
        selectedStation={null}
        onStationSelect={mockOnSelect}
        isLoading={false}
      />,
    );

    expect(screen.getByText(/no stations found/i)).toBeInTheDocument();
  });

  it('should render list of stations', () => {
    const mockOnSelect = vi.fn();
    render(
      <StationsList
        stations={mockStations}
        selectedStation={null}
        onStationSelect={mockOnSelect}
        isLoading={false}
      />,
    );

    expect(screen.getByText('Berlin Hauptbahnhof')).toBeInTheDocument();
    expect(screen.getByText('München Hauptbahnhof')).toBeInTheDocument();
    expect(screen.getByText('Berlin')).toBeInTheDocument();
    expect(screen.getByText('München')).toBeInTheDocument();
  });

  it('should display correct station count', () => {
    const mockOnSelect = vi.fn();
    render(
      <StationsList
        stations={mockStations}
        selectedStation={null}
        onStationSelect={mockOnSelect}
        isLoading={false}
      />,
    );

    expect(screen.getByText(/stations \(2\)/i)).toBeInTheDocument();
  });

  it('should call onStationSelect when station is clicked', () => {
    const mockOnSelect = vi.fn();
    const { container } = render(
      <StationsList
        stations={mockStations}
        selectedStation={null}
        onStationSelect={mockOnSelect}
        isLoading={false}
      />,
    );

    const buttons = container.querySelectorAll('.station-item');
    const firstButton = buttons[0] as HTMLElement;
    firstButton.click();

    expect(mockOnSelect).toHaveBeenCalledWith(mockStations[0]);
    expect(mockOnSelect).toHaveBeenCalledTimes(1);
  });

  it('should highlight selected station', () => {
    const mockOnSelect = vi.fn();
    const { container } = render(
      <StationsList
        stations={mockStations}
        selectedStation={mockStations[0]}
        onStationSelect={mockOnSelect}
        isLoading={false}
      />,
    );

    const buttons = container.querySelectorAll('.station-item');
    const firstButton = buttons[0] as HTMLElement;

    expect(firstButton).toHaveClass('selected');
  });
});
