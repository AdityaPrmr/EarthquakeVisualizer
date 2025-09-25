# Earthquake Visualizer Web Application

## Overview
This project is an interactive Earthquake Visualizer web application built using **React** and **Leaflet**. The app fetches real-time earthquake data from the **USGS Earthquake API** and displays it on a map with markers. Clicking on a marker shows detailed information about the earthquake event. The application also includes filtering options to refine the displayed results.

## Features
- **Interactive Map:** Displays earthquake events on a Leaflet map.
- **Marker Details:** Click on any marker to view detailed earthquake information.
- **Filtering:** Multiple filters to refine earthquake results (e.g., magnitude, date).
- **Loading Spinner:** Indicates data fetching in progress.
- **Error Handling:** Gracefully displays errors if API call fails.
- **Empty Results Handling:** Shows appropriate messages when no data matches the filters.
- **Responsive Design:** Optimized for both desktop and mobile views.
- **Dark Mode Toggle:** Switch between light and dark themes.
- **Clean Code & Comments:** Organized components with clear comments.

## Tech Stack
- **Framework:** React (Vite)
- **Mapping Library:** Leaflet (via react-leaflet)
- **Styling:** Tailwind CSS
- **Data Fetching:** Fetch API
- **State Management:** React useState & useEffect hooks

## Installation
1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd <repo-folder>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser at `http://localhost:5173`

## Usage
- Explore the map to see earthquake markers.
- Click on a marker to view details.
- Use the filter panel to refine displayed earthquakes.
- Toggle dark mode using the switch in the navbar.

## Testing
This project uses **Vitest** for unit testing.

### Run Tests
```bash
npx vitest
```

### Test Coverage
You can configure Vitest to report coverage as needed. Add tests inside the `src/tests` folder and follow the Vitest setup.

## Deployment
The app can be deployed on free hosting platforms like Vercel, Netlify, or GitHub Pages.
- Build the project:
  ```bash
  npm run build
  ```
- Deploy the `dist` folder to your preferred hosting service.

## Notes
- Ensure that your API calls are correct and the endpoints are up-to-date.
- Dark mode and mobile responsiveness are implemented for better UX.
- Comments are included in all major components for clarity.


