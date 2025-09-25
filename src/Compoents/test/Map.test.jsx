import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Map from '../Map';
import axios from 'axios';
import '@testing-library/jest-dom';


vi.mock('axios');


vi.mock('../MapDisplay', () => ({
  default: ({ data }) => <div data-testid="map-display">Map with {data?.length ?? 0} points</div>
}));
vi.mock('../InfoPopup', () => ({
  default: ({ dis, onClose }) => dis ? <div data-testid="info-popup"><button onClick={onClose}>Close</button></div> : null
}));

const mockData = [
  { 
    geometry: { coordinates: [77, 28, 10] }, 
    properties: { mag: 5.2, place: 'Test Place', time: Date.now(), updated: Date.now(), tz: 330, url: 'url', detail: 'detail', felt: null, cdi: null, mmi: null, alert: null, status: 'reviewed', tsunami: 0, sig: 100, net: 'us', code: '123', id: 'abc', magType: 'mb', title: 'Test Title' }
  }
];

describe('Map Component', () => {
  beforeEach(() => {
    axios.get.mockResolvedValue({ status: 200, data: { features: mockData } });
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  test('renders Map component and child components', async () => {
    render(<Map />);
    
    // InfoPopup should render initially
    expect(screen.getByTestId('info-popup')).toBeInTheDocument();
    
    // MapDisplay should render after data fetch
    await waitFor(() => {
      expect(screen.getByTestId('map-display')).toBeInTheDocument();
      expect(screen.getByText(/Map with 1 points/i)).toBeInTheDocument();
    });
  });

  test('closes InfoPopup when close button is clicked', async () => {
    render(<Map />);
    
    const closeBtn = screen.getByText('Close');
    fireEvent.click(closeBtn);
    
    await waitFor(() => {
      expect(screen.queryByTestId('info-popup')).not.toBeInTheDocument();
    });
  });

  test('applies filters when Apply button is clicked', async () => {
    render(<Map />);
    

    await waitFor(() => screen.getByTestId('map-display'));

    // Change magnitude min
    const magMinInput = screen.getByLabelText(/Magnitude Min/i);
    fireEvent.change(magMinInput, { target: { value: '6' } });

    // Click Apply button
    const applyBtn = screen.getByText('Apply');
    fireEvent.click(applyBtn);

    await waitFor(() => {
      // MapDisplay should now receive filtered data
      expect(screen.getByTestId('map-display')).toHaveTextContent('Map with 0 points');
    });
  });

  test('resets filters when Reset Filters button is clicked', async () => {
    render(<Map />);

    await waitFor(() => screen.getByTestId('map-display'));

    const resetBtn = screen.getByText('Reset Filters');
    fireEvent.click(resetBtn);

    // Inputs should reset to defaults
    expect(screen.getByLabelText(/Magnitude Min/i)).toHaveValue(0);
    expect(screen.getByLabelText(/Magnitude Max/i)).toHaveValue(10);
  });

  test('refresh data button toggles trigger', async () => {
    render(<Map />);

    await waitFor(() => screen.getByTestId('map-display'));

    const refreshBtn = screen.getByText('Refresh Data');
    fireEvent.click(refreshBtn);

    await waitFor(() => {
      expect(axios.get).toHaveBeenCalledTimes(2);
    });
  });
});
