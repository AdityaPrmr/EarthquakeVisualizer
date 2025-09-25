import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect } from 'vitest';
import MapDisplay from '../MapDisplay';

// mock data
const mockData = [
  {
    geometry: { coordinates: [78.9629, 20.5937, 10] }, // lng, lat, depth
    properties: {
      mag: 5.2,
      place: "India",
      time: 1695640000000,
      updated: 1695645000000,
      tz: 330,
      url: "https://example.com",
      detail: "https://example.com/detail",
      felt: 2,
      cdi: 3.4,
      mmi: 4.5,
      alert: null,
      status: "reviewed",
      tsunami: 0,
      sig: 420,
      net: "us",
      code: "abcd",
      id: "usabcd123",
      magType: "mb",
      title: "M 5.2 - India"
    }
  }
];

describe('MapDisplay Component', () => {
  it('renders the map container', () => {
    render(<MapDisplay data={mockData} />);
    
    const mapElement = document.querySelector('.leaflet-container');
    expect(mapElement).toBeInTheDocument();
  });

  it('renders a marker for each data point', () => {
    render(<MapDisplay data={mockData} />);
    
    const markers = document.querySelectorAll('.leaflet-marker-icon');
    expect(markers.length).toBe(mockData.length);
  });
});
