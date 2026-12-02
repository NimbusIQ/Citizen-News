/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CloudRain,
  Cpu,
  Expand,
  Headphones,
  Moon,
  Newspaper,
  Radio,
  Search,
  Shield,
  Sun,
  Trophy,
  X,
} from 'lucide-react';
import {
  CITIZEN_MAIN_LOGO_IMAGE,
  DKR_STADIUM_IMAGE,
  FEATURED_STORIES,
  HERO_SPACE_IMAGE,
  NewsArticle,
  PersonaId,
  PREDICTION_MARKETS,
  SPORTS_HIGHLIGHTS,
  STUDIO_NEWSROOM_BOARD_IMAGE,
  STUDIO_TEXAS_DIORAMA_IMAGE,
  STUDIO_TEXAS_SURFER_IMAGE,
  TECH_DESK_ITEMS,
  WEATHER_DESK_ITEMS,
  WIRE_SIGNALS,
  WireSignal,
} from './data/citizenNewsData';
import { AmericaDashboard } from './components/AmericaDashboard';
import { IntelligenceMap } from './components/IntelligenceMap';
import { ExecutiveBriefStudio } from './components/ExecutiveBriefStudio';
import { NimbusOpsCenter } from './components/NimbusOpsCenter';
import { CinephileWatchHub } from './components/CinephileWatchHub';

type CategoryFilter = 'All' | NewsArticle['category'];
type WireFilter = 'All' | WireSignal['channelGroup'];

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
  const [wireFilter, setWireFilter] = useState<WireFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStory, setActiveStory] = useState<NewsArticle | null>(null);
  const [imageModal, setImageModal] = useState<{
    src: string;
    title: string;
    caption: string;
  } | null>(null);

  const [selectedPersona, setSelectedPersona] = useState<PersonaId>('cronkite');
  const [briefTopic, setBriefTopic] = useState('');
  const [briefLocationContext, setBriefLocationContext] = useState<string | undefined>(undefined);
  const [autoTriggerSignal, setAutoTriggerSignal] = useState(0);

  // Sync Tailwind .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Listen for Google Maps Platform Tier 1 & Tier 2 quota events
  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const filteredStories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FEATURED_STORIES.filter((story) => {
      const matchesCat = categoryFilter === 'All' || story.category === categoryFilter;
      const matchesQuery =
        !q ||
        story.headline.toLowerCase().includes(q) ||
        story.summary.toLowerCase().includes(q) ||
        story.personaLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [categoryFilter, searchQuery]);

  const filteredWires = useMemo(() => {
    return WIRE_SIGNALS.filter((w) => wireFilter === 'All' || w.channelGroup === wireFilter);
  }, [wireFilter]);

  const jumpToBriefing = (topic: string, persona: PersonaId, locationCtx?: string) => {
    setSelectedPersona(persona);
    setBriefTopic(topic);
    setBriefLocationContext(locationCtx);
    setAutoTriggerSignal((n) => n + 1);
    const el = document.getElementById('ai-reporters');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070B14] text-slate-900 dark:text-slate-100 transition-colors">
      {/* Mandatory Demo Key Quota Defense Banner */}
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#070B14]/95 backdrop-blur sticky top-0 z-40">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="flex items-center gap-3 text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            <img
              src={CITIZEN_MAIN_LOGO_IMAGE}
              alt="CitizenAI News Logo"
              referrerPolicy="no-referrer"
              className="h-9 w-16 rounded-md object-cover border border-slate-300 dark:border-slate-700/80 shadow-sm shrink-0"
            />
            <span>CitizenAI News</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <button
              type="button"
              onClick={() => scrollToSection('newsroom-pods')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Newsroom
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('intelligence-map')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Intelligence Map
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('nimbus-ops')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Nimbus Ops
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('cinephile-watch')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Cinephile Watch
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('ai-reporters')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              AI Reporters
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() =>
                jumpToBriefing(
                  'Deliver today’s CitizenAI executive briefing covering U.S. energy, AI infrastructure, Texas highlights, and economic outlook.',
                  'cronkite'
                )
              }
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-sky-600 hover:bg-sky-500 text-white transition-colors whitespace-nowrap shrink-0"
            >
              Daily Briefing
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Workspace Utility Toolbar (below header, honoring Top Bar Contract) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800/80">
          <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
            <span className="font-medium text-slate-900 dark:text-slate-200">
              Transforming Global Noise into Citizen-First Understanding
            </span>
            <span aria-hidden="true">·</span>
            <span>Texas &amp; National Edition</span>
          </div>

          <button
            type="button"
            onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 transition-colors whitespace-nowrap shrink-0"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>Broadsheet Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-sky-600" />
                <span>Command Dark</span>
              </>
            )}
          </button>
        </div>

        {/* Hero Vista + Texas Identity Emblem */}
        <section className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950">
          <img
            src={HERO_SPACE_IMAGE}
            alt="Orbital twilight view of the United States from California to the Atlantic Ocean"
            referrerPolicy="no-referrer"
            className="w-full h-[290px] sm:h-[350px] object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/20" />
          <div className="absolute inset-0 p-5 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <button
                  type="button"
                  onClick={() =>
                    setImageModal({
                      src: CITIZEN_MAIN_LOGO_IMAGE,
                      title: 'CitizenAI News — Official Emblem & Broadcast Shield',
                      caption:
                        'Global datastreams, satellite intelligence, and citizen-first news synthesis.',
                    })
                  }
                  aria-label="Inspect CitizenAI News Logo"
                  className="rounded-lg overflow-hidden border border-white/25 hover:border-sky-400/80 transition-colors shrink-0"
                >
                  <img
                    src={CITIZEN_MAIN_LOGO_IMAGE}
                    alt="CitizenAI News Official Logo"
                    referrerPolicy="no-referrer"
                    className="h-11 w-20 object-cover"
                  />
                </button>
                <div className="text-xs text-sky-300 font-medium">
                  Citizens First · AI Powered · Future Focused
                </div>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold text-white max-w-2xl text-balance leading-tight">
                Understanding America &amp; the Future in Real Time
              </h1>
              <p className="text-sm sm:text-base text-slate-200 max-w-2xl mt-2">
                Continuous wire monitoring, optimistic solution journalism, Texas energy &amp; collegiate sports coverage, Nimbus operational telemetry, and live Google Maps geospatial intelligence.
              </p>
              <div className="flex flex-wrap items-center gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('intelligence-map')}
                  className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Live Map
                </button>
                <button
                  type="button"
                  onClick={() =>
                    jumpToBriefing(
                      'Give me a high-signal CitizenAI morning briefing on American energy, AI compute, and markets.',
                      'cronkite'
                    )
                  }
                  className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <Headphones className="w-4 h-4" />
                  <span>Start Audio Briefing</span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setImageModal({
                  src: STUDIO_TEXAS_SURFER_IMAGE,
                  title: 'CitizenAI News — Lone Star AI Surfer Emblem',
                  caption:
                    '3D Texas emblem combining frontier American enterprise, Lone Star identity, and CitizenAI news intelligence.',
                })
              }
              className="hidden lg:block w-52 shrink-0 rounded-xl overflow-hidden border border-white/20 bg-slate-900/80 text-left group hover:border-sky-400/70 transition-colors"
            >
              <img
                src={STUDIO_TEXAS_SURFER_IMAGE}
                alt="CitizenAI News 3D Texas emblem with AI cowboy surfer"
                referrerPolicy="no-referrer"
                className="w-full h-32 object-cover group-hover:scale-105 transition-transform"
              />
              <div className="px-3 py-2 text-[11px] text-slate-200 flex items-center justify-between">
                <span className="font-medium">Texas Edition Emblem</span>
                <Expand className="w-3 h-3 text-sky-400" />
              </div>
            </button>
          </div>
        </section>

        {/* Texas Touch & CitizenAI Visual Editions Strip */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden flex flex-col">
            <div className="relative">
              <img
                src={STUDIO_TEXAS_SURFER_IMAGE}
                alt="CitizenAI News Lone Star state 3D cutout with AI surfer"
                referrerPolicy="no-referrer"
                className="w-full h-40 object-cover border-b border-slate-200 dark:border-slate-800"
              />
              <button
                type="button"
                onClick={() =>
                  setImageModal({
                    src: STUDIO_TEXAS_SURFER_IMAGE,
                    title: 'CitizenAI News · Lone Star Surfer Emblem',
                    caption: 'Texas-first reporting across energy, semiconductor fabs, and civic resilience.',
                  })
                }
                aria-label="Inspect Lone Star Surfer Emblem"
                className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-slate-950/75 text-white hover:bg-slate-900 border border-white/20"
              >
                <Expand className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-2">
              <div>
                <div className="text-[11px] font-medium text-sky-700 dark:text-sky-400">
                  Texas Identity · Frontier Energy
                </div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                  Riding the Texas Compute &amp; Energy Wave
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  jumpToBriefing(
                    'Report on how Texas energy, ERCOT power capacity, and Austin/DFW AI hubs are leading American growth.',
                    'rather',
                    'Texas Innovation & Energy Corridor'
                  )
                }
                className="text-left text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline"
              >
                Launch Rather Report →
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden flex flex-col">
            <div className="relative">
              <img
                src={STUDIO_TEXAS_DIORAMA_IMAGE}
                alt="CitizenAI News 3D metallic diorama featuring oil pumpjack, stadium lights, and Texas Longhorns"
                referrerPolicy="no-referrer"
                className="w-full h-40 object-cover border-b border-slate-200 dark:border-slate-800"
              />
              <button
                type="button"
                onClick={() =>
                  setImageModal({
                    src: STUDIO_TEXAS_DIORAMA_IMAGE,
                    title: 'CitizenAI News · Texas Heritage & Enterprise Diorama',
                    caption: 'Permian pumpjacks, Friday night gridiron stadiums, Texas Longhorns, and sovereign AI infrastructure.',
                  })
                }
                aria-label="Inspect Texas Diorama Badge"
                className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-slate-950/75 text-white hover:bg-slate-900 border border-white/20"
              >
                <Expand className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-2">
              <div>
                <div className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
                  Texas Touch · Collegiate &amp; Industry
                </div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                  Permian Oil Patch to DKR Stadium Lights
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  jumpToBriefing(
                    'Cover UT Longhorns camp at DKR, Texas High School football recruiting, and Texas energy milestones.',
                    'sports'
                  )
                }
                className="text-left text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline"
              >
                Ask Sports Desk →
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden flex flex-col">
            <div className="relative">
              <img
                src={STUDIO_NEWSROOM_BOARD_IMAGE}
                alt="CitizenAI News Specialist AI Avatars, Plastic News Sports Desk diorama, Breaking Hits, and Texas Touch concept"
                referrerPolicy="no-referrer"
                className="w-full h-40 object-cover border-b border-slate-200 dark:border-slate-800"
              />
              <button
                type="button"
                onClick={() =>
                  setImageModal({
                    src: STUDIO_NEWSROOM_BOARD_IMAGE,
                    title: 'CitizenAI News · Specialist AI Avatars & Plastic News Desk',
                    caption: 'Full newsroom blueprint integrating Sports Desk, Meteorologist, War Correspondent, Critic, Breaking Hits, and Prediction Markets.',
                  })
                }
                aria-label="Inspect Newsroom Concept Board"
                className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-slate-950/75 text-white hover:bg-slate-900 border border-white/20"
              >
                <Expand className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-2">
              <div>
                <div className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                  Specialist AI Avatars · All 8 Desks Live
                </div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                  Sports, Weather, War Correspondent &amp; Critic
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  jumpToBriefing(
                    'Provide a verified global security and shipping-lane situation report from the CitizenAI War Correspondent desk.',
                    'war'
                  )
                }
                className="text-left text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Brief War Correspondent →</span>
              </button>
            </div>
          </div>
        </section>

        {/* Master HUD: America Dashboard */}
        <AmericaDashboard />

        {/* Interactive Google Maps Geospatial Intelligence Section */}
        <section id="intelligence-map">
          <IntelligenceMap
            theme={theme}
            onRequestLocationBrief={(topic, locContext, persona) =>
              jumpToBriefing(topic, persona, locContext)
            }
          />
        </section>

        {/* Drudge-Inspired 3-Column Modular Pod Newsroom */}
        <section id="newsroom-pods" className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-lg">
              {(
                ['All', 'Lead', 'Rather Report', 'Future Watch', 'Economic Watch', 'Texas & Sports'] as CategoryFilter[]
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    categoryFilter === cat
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter headlines or agents..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Pod 2 (Left): Breaking News Wire & Public Signals Firehose */}
            <div className="lg:col-span-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2.5">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Radio className="w-4 h-4 text-sky-500" />
                  <span>Breaking News Wire</span>
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400">Firehose</span>
              </div>

              <div className="flex flex-wrap gap-1">
                {(['All', 'Wires', 'X', 'LinkedIn', 'YouTube'] as WireFilter[]).map((wf) => (
                  <button
                    key={wf}
                    type="button"
                    onClick={() => setWireFilter(wf)}
                    className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                      wireFilter === wf
                        ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {wf}
                  </button>
                ))}
              </div>

              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredWires.map((sig) => (
                  <li key={sig.id} className="py-3 first:pt-1 last:pb-1">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold text-sky-700 dark:text-sky-400">{sig.source}</span>
                      <span aria-hidden="true">·</span>
                      <span>{sig.handleOrOutlet}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{sig.time}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => jumpToBriefing(sig.topicPrompt, 'cronkite')}
                      className="text-left text-xs font-medium text-slate-900 dark:text-slate-100 hover:text-sky-600 dark:hover:text-sky-400 mt-1 leading-snug block transition-colors"
                    >
                      {sig.headline}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pod 1 & Pod 3 (Center): Lead Story + Intelligence Center */}
            <div className="lg:col-span-5 space-y-4">
              {filteredStories.length === 0 ? (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-6 text-sm text-slate-500 dark:text-slate-400">
                  No stories match that filter. Clear the search box or switch back to All.
                </div>
              ) : (
                filteredStories.map((story) => (
                  <article
                    key={story.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden"
                  >
                    {story.image && (
                      <img
                        src={story.image}
                        alt={story.imageAlt || story.headline}
                        referrerPolicy="no-referrer"
                        className="w-full h-48 object-cover border-b border-slate-200 dark:border-slate-800"
                      />
                    )}
                    <div className="p-5 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-medium text-sky-700 dark:text-sky-400">
                          {story.podLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{story.personaLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{story.timestamp}</span>
                      </div>

                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white leading-snug text-balance">
                        {story.headline}
                      </h3>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {story.summary}
                      </p>

                      <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-medium">
                        <button
                          type="button"
                          onClick={() => setActiveStory(story)}
                          className="text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
                        >
                          <Newspaper className="w-3.5 h-3.5" />
                          <span>Read Full Dispatch</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => jumpToBriefing(story.headline, story.personaId)}
                          className="text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 inline-flex items-center gap-1"
                        >
                          <Headphones className="w-3.5 h-3.5" />
                          <span>Synthesize &amp; Listen</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>

            {/* Pod 4 & Pod 5 (Right): Specialist Desks (Sports, Tech, Weather) + Drudge Section */}
            <div id="markets-drudge" className="lg:col-span-4 space-y-4">
              {/* Pod 4A: Sports Desk */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden">
                <img
                  src={DKR_STADIUM_IMAGE}
                  alt="DKR Texas Memorial Stadium in Austin at night"
                  referrerPolicy="no-referrer"
                  className="w-full h-36 object-cover border-b border-slate-200 dark:border-slate-800"
                />
                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                    <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Trophy className="w-4 h-4 text-amber-500" />
                      <span>Sports Desk · Texas &amp; Collegiate</span>
                    </h2>
                    <button
                      type="button"
                      onClick={() =>
                        jumpToBriefing(
                          'Summarize Texas High School football recruiting, UT Longhorns camp, Cowboys, and F1 Austin updates.',
                          'sports'
                        )
                      }
                      className="text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline"
                    >
                      Ask Desk
                    </button>
                  </div>

                  <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                    {SPORTS_HIGHLIGHTS.map((item) => (
                      <li key={item.id} className="py-2.5 first:pt-0 last:pb-0">
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
                          <span className="font-medium text-amber-700 dark:text-amber-400">
                            {item.league}
                          </span>
                          <span className="font-mono tabular-nums">{item.time}</span>
                        </div>
                        <p className="text-xs font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                          {item.headline}
                        </p>
                        <p className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400 mt-0.5">
                          {item.statLine}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Pod 4B: Tech & Weather Specialist Desks */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-4 space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                    <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Cpu className="w-4 h-4 text-sky-500" />
                      <span>Tech Desk</span>
                    </h2>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">AI · Fab · Space</span>
                  </div>
                  <ul className="space-y-2.5">
                    {TECH_DESK_ITEMS.map((item) => (
                      <li key={item.id}>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {item.tag} · <span className="font-mono tabular-nums">{item.time}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => jumpToBriefing(item.headline, item.personaId)}
                          className="text-left text-xs font-medium text-slate-900 dark:text-slate-100 hover:text-sky-600 dark:hover:text-sky-400 mt-0.5 transition-colors"
                        >
                          {item.headline}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <CloudRain className="w-4 h-4 text-emerald-500" />
                      <span>Weather Desk</span>
                    </h2>
                    <button
                      type="button"
                      onClick={() => scrollToSection('intelligence-map')}
                      className="text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline"
                    >
                      Open Live Map Weather
                    </button>
                  </div>
                  <ul className="space-y-2.5">
                    {WEATHER_DESK_ITEMS.map((item) => (
                      <li key={item.id}>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {item.tag} · <span className="font-mono tabular-nums">{item.time}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => jumpToBriefing(item.headline, item.personaId)}
                          className="text-left text-xs font-medium text-slate-900 dark:text-slate-100 hover:text-sky-600 dark:hover:text-sky-400 mt-0.5 transition-colors"
                        >
                          {item.headline}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Pod 5: The Drudge Section & Prediction Markets */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-4 space-y-3">
                <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                    The Drudge Section &amp; Prediction Markets
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    2028 forecasts, high-sentiment watch items, and eye-opening market oddities.
                  </p>
                </div>

                <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                  {PREDICTION_MARKETS.map((pm) => (
                    <li key={pm.id} className="py-3 first:pt-1 last:pb-1 space-y-1">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                        <span>{pm.category}</span>
                        <span className="font-mono tabular-nums">Vol {pm.volume}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          jumpToBriefing(
                            `Analyze the forecast and citizen implications of: ${pm.question}`,
                            pm.category === 'Drudge Oddities' ? 'rogan' : 'beck'
                          )
                        }
                        className="text-left text-xs font-semibold text-slate-900 dark:text-slate-100 hover:text-sky-600 dark:hover:text-sky-400 flex items-start justify-between gap-2 w-full transition-colors"
                      >
                        <span className={pm.category === 'Drudge Oddities' ? 'underline decoration-slate-400/60' : ''}>
                          {pm.question}
                        </span>
                        <span className="font-mono tabular-nums text-emerald-600 dark:text-emerald-400 shrink-0 inline-flex items-center gap-0.5">
                          {pm.oddsYes}% YES
                          <ArrowUpRight className="w-3 h-3" />
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Nimbus Agentic Ecosystem, Sovereignty Portal & Family Operations Hub */}
        <NimbusOpsCenter
          onOpenImageModal={(src, title, caption) => setImageModal({ src, title, caption })}
          onRequestBrief={(topic, persona, locCtx) => jumpToBriefing(topic, persona, locCtx)}
          onJumpToMap={() => scrollToSection('intelligence-map')}
        />

        {/* Cinephile Group Watch, Taste Map & Culture Critic Hub */}
        <CinephileWatchHub
          onOpenImageModal={(src, title, caption) => setImageModal({ src, title, caption })}
          onRequestCriticBrief={(topic, persona) => jumpToBriefing(topic, persona)}
        />

        {/* AI Newsroom Personas & Gemini Executive Synthesizer */}
        <ExecutiveBriefStudio
          selectedPersona={selectedPersona}
          onSelectPersona={setSelectedPersona}
          topicInput={briefTopic}
          onTopicChange={setBriefTopic}
          locationContext={briefLocationContext}
          autoTriggerSignal={autoTriggerSignal}
        />
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 mt-12 py-6 px-4 sm:px-6 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <img
              src={CITIZEN_MAIN_LOGO_IMAGE}
              alt="CitizenAI News"
              referrerPolicy="no-referrer"
              className="h-6 w-11 rounded object-cover border border-slate-300 dark:border-slate-800"
            />
            <span>CitizenAI News · Citizens First, AI Powered · Nimbus IQ OS &amp; Cinephile Watch Integrated.</span>
          </div>
          <span>Truth · Context · Perspective</span>
        </div>
      </footer>

      {/* Image / Blueprint Lightbox Modal */}
      {imageModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="image-modal-title"
          onClick={() => setImageModal(null)}
        >
          <div
            className="max-w-5xl w-full rounded-xl border border-slate-700 bg-slate-950 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between gap-4">
              <div>
                <h2 id="image-modal-title" className="text-sm sm:text-base font-semibold text-white">
                  {imageModal.title}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">{imageModal.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setImageModal(null)}
                aria-label="Close visual preview"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[80vh] overflow-auto">
              <img
                src={imageModal.src}
                alt={imageModal.title}
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[78vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Story Dispatch Reader Modal */}
      {activeStory && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
        >
          <div className="max-w-2xl w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden shadow-2xl">
            {activeStory.image && (
              <img
                src={activeStory.image}
                alt={activeStory.imageAlt || activeStory.headline}
                referrerPolicy="no-referrer"
                className="w-full h-56 object-cover border-b border-slate-200 dark:border-slate-800"
              />
            )}
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {activeStory.podLabel} · {activeStory.personaLabel} · {activeStory.timestamp}
                  </div>
                  <h2
                    id="story-modal-title"
                    className="text-xl font-semibold text-slate-900 dark:text-white mt-1"
                  >
                    {activeStory.headline}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveStory(null)}
                  aria-label="Close dispatch"
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {activeStory.summary}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeStory.fullBrief}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveStory(null)}
                  className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const story = activeStory;
                    setActiveStory(null);
                    jumpToBriefing(story.headline, story.personaId);
                  }}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-sky-600 hover:bg-sky-500 text-white"
                >
                  Generate Audio &amp; AI Brief
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
