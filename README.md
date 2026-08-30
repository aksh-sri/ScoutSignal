# ScoutSignal

ScoutSignal is an experimental football intelligence dashboard for exploring player profiles, modelled market-value trajectories, and potential transfer destinations.

## Features

- Live football-player search backed by TheSportsDB
- Player identity, club, nationality, age, and position data
- Base, breakout, and injury valuation scenarios
- Experimental next-club and form visualizations
- Responsive dark sports-analytics interface

The live player identity data comes from TheSportsDB. The current `baseline-0.1.0` valuation is explicitly low-confidence and includes uncertainty ranges and limitations. It is not yet calibrated against licensed performance, contract, injury, salary, or completed-transfer data.

See [Production roadmap](docs/PRODUCTION_ROADMAP.md) for the path to a trained, monitored forecasting system.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.
