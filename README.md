# ScoutSignal

ScoutSignal is an experimental football intelligence dashboard for exploring player profiles, modelled market-value trajectories, and potential transfer destinations.

## Features

- Live football-player search backed by TheSportsDB
- Player identity, club, nationality, age, and position data
- Base, breakout, and injury valuation scenarios
- Experimental next-club and form visualizations
- Responsive dark sports-analytics interface

The live player identity data comes from TheSportsDB. `baseline-0.2.0` replaces the old hash-based estimate with transparent age and position priors. The separate `transfer-evidence-0.2.0` framework ranks squad need, tactical fit, performance trajectory, financial feasibility, contract leverage, project change, and recruitment relationships. It is still low-confidence until licensed performance, contract, injury, salary, club-budget, and candidate-club feeds are connected.

See [Production roadmap](docs/PRODUCTION_ROADMAP.md) for the path to a trained, monitored forecasting system.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.
