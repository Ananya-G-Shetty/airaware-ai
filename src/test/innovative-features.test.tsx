import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { DiurnalSmogVisualizer } from '@/components/DiurnalSmogVisualizer';
import { InteractiveSim } from '@/components/InteractiveSim';
import { RoomInspector } from '@/components/RoomInspector';

describe('Innovative Air Features & Interactive Simulator', () => {
  it('renders 24-hour diurnal curve and updates selected atmospheric state upon click', () => {
    render(<DiurnalSmogVisualizer aqiCategory="Very Unhealthy" city="New Delhi" />);

    expect(screen.getByText(/24-Hour Diurnal Smog & Solar Lift Curve/i)).toBeInTheDocument();
    expect(screen.getByText(/Best Window: 1:00 PM – 3:30 PM/i)).toBeInTheDocument();

    // Click on 8 AM bar
    const eightAmButton = screen.getByTitle(/8 AM/i);
    fireEvent.click(eightAmButton);

    expect(screen.getByText(/Atmospheric State at 8 AM/i)).toBeInTheDocument();
    expect(screen.getByText(/Mandatory N95 mask/i)).toBeInTheDocument();
  });

  it('calculates personal particulate and emissions reduction dynamically in InteractiveSim', () => {
    render(<InteractiveSim />);

    expect(screen.getByText(/What-If\? Daily Exposure & Emissions Simulator/i)).toBeInTheDocument();
    expect(screen.getByText(/Personal Inhaled PM2.5 Dose Reduction/i)).toBeInTheDocument();
    expect(screen.getByText(/Direct Tailpipe & Combustion Emissions Cut/i)).toBeInTheDocument();

    // Toggle choices
    const carpoolBtn = screen.getByRole('button', { name: /Carpool/i });
    fireEvent.click(carpoolBtn);

    const inductionBtn = screen.getByRole('button', { name: /Induction Plate/i });
    fireEvent.click(inductionBtn);

    expect(screen.getByText(/lower deep-lung deposition/i)).toBeInTheDocument();
  });

  it('allows room switching in RoomInspector and displays zone protocols', () => {
    render(<RoomInspector />);

    expect(screen.getByText(/Room-by-Room Clean Air Inspector/i)).toBeInTheDocument();

    // Switch to Bedroom
    const bedroomBtn = screen.getByRole('button', { name: /Bedroom/i });
    fireEvent.click(bedroomBtn);

    expect(screen.getByText(/Bedroom Sanctuary/i)).toBeInTheDocument();
    expect(screen.getByText(/true HEPA purifier/i)).toBeInTheDocument();
  });
});
