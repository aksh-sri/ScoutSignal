# Production roadmap

## Milestone 1 — trustworthy foundation (current)

- Typed domain model and isolated data-provider adapter
- Validated, timeout-protected player search
- Versioned baseline forecast with uncertainty ranges
- Transparent age/position priors instead of player-ID randomness
- Evidence-weighted transfer framework informed by completed 2026 cases
- Candidate scoring reports evidence coverage and missing drivers; it does not present an unsupported probability
- Clear separation of verified identity data and model output
- Unsupported performance and transfer claims suppressed

## Milestone 2 — licensed data pipeline

- Choose a football data provider with player-match statistics and stable IDs
- Ingest appearances, minutes, goals, assists, xG/xA, injuries, contracts, leagues, and completed transfers
- Store normalized, time-stamped observations and data lineage
- Add freshness checks, reconciliation, and scheduled ingestion

## Milestone 3 — valuation model

- Create time-aware training and validation splits
- Establish age/position/league baselines
- Train gradient-boosted and comparable-player models
- Calibrate prediction intervals against completed transfer fees
- Publish offline evaluation by cohort and season

## Milestone 4 — destination model

- Build club squad-needs, budget, style, geography, and recruitment-history features
- Maintain a time-stamped completed-transfer case table with source URLs and coded reasons
- Train a ranked-destination model with a no-transfer outcome
- Backtest top-k accuracy by transfer window

## Milestone 5 — product operations

- Persistent watchlists and accounts
- Model/data monitoring, drift alerts, audit trails, and rollback
- Rate limiting, observability, privacy review, and data-provider compliance
