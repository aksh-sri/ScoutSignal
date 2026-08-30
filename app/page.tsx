'use client';
/* eslint-disable @typescript-eslint/no-explicit-any, react-hooks/set-state-in-effect */
import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Bell,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Command,
  Database,
  GitCompare,
  Home,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  Star,
  Users,
  X,
} from 'lucide-react';
import { Sparkline } from '../components/sparkline';
import { demoPlayers, type DemoName } from '../lib/demo';

const readiness = [
  ['Player identity', 100],
  ['Match performance', 0],
  ['Contracts', 0],
  ['Injuries', 0],
  ['Transfer history', 0],
] as const;

export default function HomePage() {
  const [selected, setSelected] = useState<DemoName | null>(null),
    [query, setQuery] = useState(''),
    [scenario, setScenario] = useState<'Base' | 'Breakout' | 'Injury'>('Base'),
    [live, setLive] = useState<any>(null),
    [searching, setSearching] = useState(false),
    [searched, setSearched] = useState(false),
    [mobileNav, setMobileNav] = useState(false);
  const p: any = live ?? (selected ? demoPlayers[selected] : null);
  const factor = scenario === 'Breakout' ? 1.14 : scenario === 'Injury' ? 0.78 : 1;
  const projection = useMemo(
    () => (p ? p.forecast.map((value: number) => Math.round(value * factor)) : []),
    [p, factor],
  );
  const local = (Object.keys(demoPlayers) as DemoName[]).filter((name) =>
    name.toLowerCase().includes(query.toLowerCase()),
  );
  const chartMetrics = p?.isLive
    ? [
        ['Current estimate', `€${p.value}M`],
        ['Annual trend', `${p.change >= 0 ? '+' : ''}${p.change}%`],
        ['Data coverage', 'Identity only'],
        ['Case status', p.transferOutlook ? 'Reviewed' : 'Not reviewed'],
      ]
    : (p?.stats ?? []);
  useEffect(() => {
    if (query.trim().length < 3) {
      setSearched(false);
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      setSearched(false);
      try {
        const response = await fetch(`/api/player?q=${encodeURIComponent(query.trim())}`),
          data = await response.json();
        setLive(response.ok ? data.player : null);
      } catch {
        setLive(null);
      } finally {
        setSearching(false);
        setSearched(true);
      }
    }, 450);
    return () => clearTimeout(timer);
  }, [query]);
  const chooseDemo = (name: DemoName) => {
    setSelected(name);
    setLive(null);
    setQuery('');
  };
  return (
    <div className="appShell">
      <aside className={`sidebar ${mobileNav ? 'open' : ''}`}>
        <div className="logo">
          <span>S</span>
          <b>
            Scout<span>Signal</span>
          </b>
          <button onClick={() => setMobileNav(false)} aria-label="Close navigation">
            <X size={18} />
          </button>
        </div>
        <nav>
          <a className="selected">
            <Home size={18} />
            Overview
          </a>
          <a>
            <Users size={18} />
            Players
          </a>
          <a>
            <GitCompare size={18} />
            Compare
          </a>
          <a>
            <Activity size={18} />
            Models
          </a>
          <a>
            <Star size={18} />
            Watchlist
          </a>
          <a>
            <BookOpen size={18} />
            Reports
          </a>
          <a>
            <Database size={18} />
            Data hub
          </a>
        </nav>
        <div className="engine">
          <i />
          <div>
            <b>Baseline model</b>
            <small>v0.1.0 · experimental</small>
          </div>
        </div>
        <a className="settings">
          <Settings size={17} />
          Settings
        </a>
      </aside>
      <main className="main">
        <header className="topbar">
          <button className="menu" onClick={() => setMobileNav(true)} aria-label="Open navigation">
            <Menu size={20} />
          </button>
          <div className="globalSearch">
            <Search size={17} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search players, clubs, leagues…"
            />
            <kbd>
              <Command size={11} />K
            </kbd>
            {query && (
              <div className="searchResults">
                {local.map((name) => (
                  <button key={name} onClick={() => chooseDemo(name)}>
                    <span style={{ background: demoPlayers[name].color }}>
                      {demoPlayers[name].initials}
                    </span>
                    <div>
                      <b>{name}</b>
                      <small>{demoPlayers[name].club} · demo profile</small>
                    </div>
                    <ChevronRight size={15} />
                  </button>
                ))}
                {live && (
                  <button onClick={() => setQuery('')}>
                    <span className="photo" style={{ backgroundImage: `url(${live.photo})` }} />
                    <div>
                      <b>{live.name}</b>
                      <small>{live.club} · verified profile</small>
                    </div>
                    <ChevronRight size={15} />
                  </button>
                )}
                {searching && <p>Searching player database…</p>}
                {searched && !searching && !live && !local.length && (
                  <p>No player found. Try the full name.</p>
                )}
              </div>
            )}
          </div>
          <button className="topAction">
            <Star size={16} />
            Watchlist
          </button>
          <button className="iconButton" aria-label="Notifications">
            <Bell size={17} />
            <i />
          </button>
          <div className="avatar">AS</div>
        </header>
        <div className="content">
          {!p ? (
            <section className="startScreen">
              <div className="startIntro">
                <span>Football transfer intelligence</span>
                <h1>Start with a player</h1>
                <p>
                  Search by full name to review identity, a basic value range, model limitations,
                  and sourced destination evidence when a case has been tested.
                </p>
                <button onClick={() => setQuery('Gabriel Jesus')}>
                  <Search size={16} />
                  Search Gabriel Jesus
                </button>
              </div>
              <div className="startGrid">
                <article className="reviewedCases">
                  <div className="panelHeader">
                    <div>
                      <h2>Reviewed cases</h2>
                      <p>Protected by regression tests</p>
                    </div>
                  </div>
                  <button onClick={() => setQuery('Gabriel Jesus')}>
                    <ShieldCheck size={18} />
                    <span>
                      <b>Gabriel Jesus</b>
                      <small>Arsenal · destination case</small>
                    </span>
                    <ChevronRight size={16} />
                  </button>
                </article>
                <article className="modelRules">
                  <div className="panelHeader">
                    <div>
                      <h2>What ScoutSignal shows</h2>
                      <p>Clear boundaries for every result</p>
                    </div>
                  </div>
                  {[
                    ['Verified identity', 'Current player and club data'],
                    ['Evidence ranking', 'A fit score, never a fake probability'],
                    ['Missing-data guardrail', 'No destination when evidence is too thin'],
                  ].map(([label, detail]) => (
                    <div key={label}>
                      <i />
                      <span>
                        <b>{label}</b>
                        <small>{detail}</small>
                      </span>
                    </div>
                  ))}
                </article>
              </div>
              <div className="demoChoices">
                <span>Optional demonstration profiles</span>
                {(Object.keys(demoPlayers) as DemoName[]).map((name) => (
                  <button key={name} onClick={() => chooseDemo(name)}>
                    {name}
                  </button>
                ))}
              </div>
            </section>
          ) : (
            <>
              <div className="breadcrumb">
                <ChevronLeft size={15} />
                All players <span>Updated on search</span>
              </div>
              <div className="pageHeading">
                <div>
                  <h1>
                    {p.name || selected}
                    <ShieldCheck size={20} />
                  </h1>
                  <p>
                    {p.pos} · {p.age} years · {p.club} · {p.country}
                  </p>
                </div>
                <button className="watchButton">
                  <Star size={16} />
                  Add to watchlist
                </button>
              </div>
              <div className="commandGrid">
                <aside className="playerRail">
                  <div
                    className="playerPortrait"
                    style={{
                      backgroundImage: p.photo ? `url(${p.photo})` : undefined,
                      backgroundColor: p.color,
                    }}
                  >
                    {!p.photo && p.initials}
                  </div>
                  <span className="profileStatus">
                    {p.isLive ? 'Verified identity' : 'Curated demo'}
                  </span>
                  <section className="valueCard">
                    <p>Current modelled value</p>
                    <strong>€{p.value}M</strong>
                    <span>
                      {p.isLive
                        ? 'Low-confidence baseline'
                        : `${p.change >= 0 ? '+' : ''}${p.change}% annual trend`}
                    </span>
                    <div className="valueMeta">
                      <div>
                        <small>Scenario</small>
                        <b>{scenario}</b>
                      </div>
                      <div>
                        <small>Model</small>
                        <b>{p.isLive ? p.modelVersion : 'Demo'}</b>
                      </div>
                    </div>
                  </section>
                  <section className="attributes">
                    <h2>Player profile</h2>
                    {p.stats.map(([label, value]: string[]) => (
                      <div key={label}>
                        <span>{label}</span>
                        <b>{value}</b>
                      </div>
                    ))}
                  </section>
                  <section className="playerFacts">
                    <div>
                      <span>Profile source</span>
                      <b>{p.isLive ? 'TheSportsDB' : 'ScoutSignal demo'}</b>
                    </div>
                    <div>
                      <span>Data coverage</span>
                      <b>{p.isLive ? 'Identity only' : 'Illustrative'}</b>
                    </div>
                  </section>
                </aside>
                <div className="centerColumn">
                  <section className="heroChart">
                    <div className="panelHeader">
                      <div>
                        <h2>Market value trajectory</h2>
                        <p>Observed baseline and three-year model range</p>
                      </div>
                      <div className="segments">
                        {(['Base', 'Breakout', 'Injury'] as const).map((item) => (
                          <button
                            key={item}
                            className={scenario === item ? 'active' : ''}
                            onClick={() => setScenario(item)}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="chartLegend">
                      <span>
                        <i />
                        Market value
                      </span>
                      <span>
                        <i />
                        Forecast
                      </span>
                      {p.isLive && (
                        <span>
                          <i />
                          Confidence range
                        </span>
                      )}
                    </div>
                    <div className="chart">
                      <Sparkline values={[...p.history, ...projection]} color="#c8f22d" />
                      <div className="forecastDivider" />
                    </div>
                    <div className="chartYears">
                      <span>2021</span>
                      <span>2023</span>
                      <span>Today</span>
                      <span>{new Date().getFullYear() + 3}</span>
                    </div>
                    <div className="metricBand">
                      {chartMetrics.map(([label, value]: string[]) => (
                        <div key={label}>
                          <span>{label}</span>
                          <strong>{value}</strong>
                          <small>{p.isLive ? 'Profile input' : '2025/26'}</small>
                        </div>
                      ))}
                    </div>
                  </section>
                  <section className="lowerPanel">
                    <div className="signals">
                      <div className="panelHeader">
                        <div>
                          <h2>{p.isLive ? 'Model limitations' : 'Recent performance'}</h2>
                          <p>
                            {p.isLive
                              ? 'Inputs required before production scoring'
                              : 'Last six appearances'}
                          </p>
                        </div>
                      </div>
                      {p.isLive ? (
                        <ul>
                          {p.limitations.map((item: string) => (
                            <li key={item}>
                              <i />
                              {item}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <>
                          <div className="miniChart">
                            <Sparkline values={p.form} color="#c8f22d" />
                          </div>
                          <div className="scoreRow">
                            {p.form.map((score: number, index: number) => (
                              <span key={index}>{score}</span>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                    <div className="sources">
                      <div className="panelHeader">
                        <div>
                          <h2>Input coverage</h2>
                          <p>Available production features</p>
                        </div>
                      </div>
                      {readiness.map(([label, value]) => (
                        <div className="sourceRow" key={label}>
                          <span>{label}</span>
                          <div>
                            <i style={{ width: `${value}%` }} />
                          </div>
                          <b>{value ? `${value}%` : 'Required'}</b>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
                <aside className="insightRail">
                  <section className="confidenceCard">
                    <div className="panelHeader">
                      <h2>Model confidence</h2>
                    </div>
                    <div className="gauge">
                      <div>
                        <strong>{p.isLive ? '34' : '78'}</strong>
                        <span>/100</span>
                      </div>
                    </div>
                    <p>{p.isLive ? 'Low confidence' : 'Demonstration score'}</p>
                    {[
                      ['Input coverage', p.isLive ? '20%' : '78%'],
                      ['Freshness', 'Live'],
                      ['Calibration', p.isLive ? 'Pending' : 'Demo'],
                      ['Model version', p.isLive ? p.modelVersion : 'Illustrative'],
                    ].map(([label, value]) => (
                      <div className="confidenceRow" key={label}>
                        <span>{label}</span>
                        <b>{value}</b>
                      </div>
                    ))}
                  </section>
                  <section className="readinessCard">
                    <div className="panelHeader">
                      <h2>Data readiness</h2>
                    </div>
                    <strong>{p.isLive ? '20%' : '78%'}</strong>
                    <span>of required inputs</span>
                    <div className="readinessBar">
                      <i style={{ width: p.isLive ? '20%' : '78%' }} />
                    </div>
                    {readiness.map(([label, value]) => (
                      <div className="readyItem" key={label}>
                        <i className={value ? 'on' : ''} />
                        <span>{label}</span>
                        <b>{value ? `${value}%` : '—'}</b>
                      </div>
                    ))}
                  </section>
                  <section className="destinationCard">
                    <div className="panelHeader">
                      <h2>Next-club outlook</h2>
                    </div>
                    {p.isLive && p.transferOutlook?.candidates.length ? (
                      <div className="destinationResults">
                        <p>
                          Evidence score, not probability · reviewed {p.transferOutlook.reviewedAt}
                        </p>
                        {p.transferOutlook.candidates.map(
                          (
                            candidate: {
                              club: string;
                              status: string;
                              reason: string;
                              evidenceScore: number;
                              confidence: string;
                            },
                            index: number,
                          ) => (
                            <article key={candidate.club} className="destinationResult">
                              <div>
                                <span>{index + 1}</span>
                                <b>{candidate.club}</b>
                                <strong>{candidate.evidenceScore}/100</strong>
                              </div>
                              <small>
                                {candidate.status === 'current-club'
                                  ? 'Stay outcome'
                                  : 'Reported candidate'}{' '}
                                · {candidate.confidence} confidence
                              </small>
                              <p>{candidate.reason}</p>
                            </article>
                          ),
                        )}
                      </div>
                    ) : p.isLive ? (
                      <div className="emptyState">
                        <Database size={24} />
                        <b>Candidate data required</b>
                        <p>
                          ScoutSignal now evaluates real transfer drivers, but it will not publish a
                          destination score until candidate-club evidence is available.
                        </p>
                        <div className="transferFactors">
                          {p.transferFramework?.drivers
                            .slice(0, 4)
                            .map(({ label, weight }: { label: string; weight: number }) => (
                              <div key={label}>
                                <span>{label}</span>
                                <strong>{weight}%</strong>
                              </div>
                            ))}
                        </div>
                        <small>{p.transferFramework?.version} · calibrated with 2026 cases</small>
                      </div>
                    ) : (
                      p.teams.map(([team, probability]: [string, number], index: number) => (
                        <div className="clubRow" key={team}>
                          <span>{index + 1}</span>
                          <b>{team}</b>
                          <strong>{probability}%</strong>
                        </div>
                      ))
                    )}
                  </section>
                </aside>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
