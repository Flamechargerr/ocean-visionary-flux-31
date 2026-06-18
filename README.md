# OceanScope

A 3D ocean data visualization platform built for the Smart India Hackathon 2025. OceanScope renders an interactive Earth with real-time oceanographic data overlays, ARGO float tracking, and analytical dashboards.

## Architecture

```
src/
  components/
    EarthCanvas.tsx          # Three.js 3D globe with procedural ocean texture
    StatusHeader.tsx         # Top navigation bar with platform status
    FloatingNavigation.tsx   # Left-side section navigation
    FloatingSearch.tsx       # Global search with region filters
    DataPanel.tsx            # Regional data panel (temperature, salinity, currents)
    LiveDataStream.tsx       # Real-time data feed from ARGO floats
    OceanAnalytics.tsx       # Analytics dashboard with regional performance
    ARGOFloatManager.tsx     # ARGO float inventory and status monitor
    FloatChatAI.tsx          # Conversational AI assistant for ocean data queries
    OceanInsightsDashboard.tsx # AI-powered anomaly detection and insights
  pages/
    Index.tsx                # Main application shell
    NotFound.tsx             # 404 page
  App.tsx                    # Router and providers
```

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Bundler:** Vite
- **Styling:** Tailwind CSS + shadcn/ui
- **3D Rendering:** Three.js + @react-three/fiber + @react-three/drei
- **Animation:** Framer Motion
- **State Management:** React Query (TanStack Query)
- **Routing:** React Router DOM

## Design System

- **Palette:** Dark scientific interface with a single ocean-blue accent
- **Typography:** System font stack with monospace for data values
- **Motion:** Restrained -- entry transitions only, no infinite loops or decorative effects
- **Cards:** `border-border/50 bg-card/95 backdrop-blur-md` for floating panels

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Data Sources

This application uses demo data for visualization purposes. In production, it would integrate with:

- **ARGO Program** (argo.ucsd.edu) for float telemetry
- **NOAA** for ocean temperature and salinity profiles
- **Copernicus Marine Service** for current and sea level data

## Deployment

```bash
# Build
npm run build

# Deploy to Vercel
vercel --prod
```

## License

MIT
