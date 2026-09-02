# ScoutSignal

ScoutSignal explores football player value and possible transfers.

## What works today

- Search for a player.
- View a basic three-year value estimate.
- See which information is missing.
- Review the factors ScoutSignal will use for transfer predictions.
- See a sourced destination ranking for regression-tested player cases.

## How predictions work

The current value estimate uses the player's age and position. It is a starting point, not a professional valuation.

Transfer analysis looks at squad needs, tactical fit, performance, affordability, contract status, club strategy, recruitment links, leadership, and replacement activity.

Completed transfers help us improve these factors. Every example includes official club or Premier League sources. Rumors are not treated as completed transfers.

ScoutSignal does not show a destination probability when important evidence is missing.

## Regression cases

Cases are added one at a time. Gabriel Jesus is the first resolved destination case: Barcelona confirmed his transfer on 1 September 2026. Tests now close the old forecast and correct stale club data using the official announcement.

The Jordan Henderson move adds one useful lesson: a contract exit can suddenly make an experienced leader available. It does not justify changing the model weights on its own.

Lucca Brughmans adds another: a transfer can be complete even when the player stays at his former club on loan. ScoutSignal must track ownership and current playing club separately.

## Data limits

Player names, clubs, ages, positions, and photos come from TheSportsDB. We still need reliable feeds for match performance, contracts, injuries, salaries, club budgets, and completed transfer fees.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

Before committing, run `npm run format`, `npm test`, `npm run lint`, and `npm run build`.
