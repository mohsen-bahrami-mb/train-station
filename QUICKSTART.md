# ⚡ Quick Start Guide

## 🎯 1-Minute Setup

```bash
cd train-station
pnpm install
pnpm run dev
```

Visit: **<http://localhost:5173>**

## 🔧 Useful Commands

```bash
# Development
pnpm run dev           # Start dev server (hot reload)
pnpm run build         # Create production bundle  
pnpm run test --run    # Run tests once
pnpm run test:ui       # Open test dashboard

# Production
pnpm run start         # Run production build locally
pnpm run typecheck     # Check TypeScript

# Deployment
# See DEPLOYMENT.md for detailed steps
```

## 🗺️ How It Works

1. **User opens app** → Map shows all 20 German train stations
2. **User types city** → Filter dropdown shows matches
3. **User selects city** → Map & list update in real-time
4. **User clicks station** → Map zooms, marker highlights, popup shows
5. **User clicks marker** → Station gets selected in list

## 📁 Key Files

| File | Purpose | Edit for |
|------|---------|----------|
| [app/components/MapComponent.tsx](./app/components/MapComponent.tsx) | Leaflet map | Map styling, behavior |
| [app/components/StationsList.tsx](./app/components/StationsList.tsx) | Stations list | List display |
| [app/components/CityFilter.tsx](./app/components/CityFilter.tsx) | Filter dropdown | Filter behavior |
| [app/services/stationService.ts](./app/services/stationService.ts) | Data & logic | API integration, filters |
| [app/routes/train-stations.tsx](./app/routes/train-stations.tsx) | Main page | Page layout, state |

## 🚀 Deploy in 5 Minutes

### Vercel (Easiest)

```bash
git init && git add . && git commit -m "Initial"
# Push to GitHub
# Visit vercel.com → Import repo → Deploy ✨
```

### Netlify

```bash
pnpm run build
npx netlify-cli deploy --prod --dir=build/client
```

### Docker (any cloud)

```bash
docker build -t train-station .
docker run -p 3000:3000 train-station
```

**Full guide**: [DEPLOYMENT.md](./DEPLOYMENT.md)

## ✅ Tests

```bash
# Run all 18 tests
pnpm run test --run

# Expected output
# ✓ 2 test files
# ✓ 18 tests passing
```

## 🎨 Customize

### Change Map Center

Edit [app/components/MapComponent.tsx](./app/components/MapComponent.tsx#L45):

```typescript
const germanyCenterLat = 51.165;  // Your latitude
const germanyCenterLng = 10.451;  // Your longitude
```

### Add Real API Data

Edit [app/services/stationService.ts](./app/services/stationService.ts#L43):

```typescript
export async function fetchStations(): Promise<Station[]> {
  const response = await fetch('https://your-api/stations');
  return response.json();
}
```

### Change Colors

Edit CSS files in `app/components/` folder

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| App won't start | `pnpm install && pnpm run dev` |
| Map not showing | Check container height in `.map-container` CSS |
| Tests fail | `rm -rf node_modules && pnpm install` |
| Build fails | `pnpm run typecheck` to find issues |

## 📖 Documentation

- **[README.md](./README.md)** - Feature overview
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Deploy to Vercel/Netlify/Docker
- **[CONTRIBUTING.md](./CONTRIBUTING.md)** - Code guidelines & development
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Complete project details

## 🔗 Useful Links

- [React Docs](https://react.dev)
- [Leaflet Docs](https://leafletjs.com)
- [React Router Guide](https://reactrouter.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## ✨ Features

✅ Interactive Leaflet map  
✅ 20 real German train stations  
✅ Real-time city filter  
✅ Click to zoom & highlight  
✅ Responsive design  
✅ 18 passing tests  
✅ TypeScript throughout  
✅ Production-ready  

## 🎯 Next Step

**Read**: [DEPLOYMENT.md](./DEPLOYMENT.md) → **Deploy** → **Share URL** 🚀

---

Happy exploring! 🚂✨
