import React, { useEffect, useMemo, useState } from 'react';
import {
  Clapperboard,
  Clock,
  Disc3,
  Expand,
  Film,
  Sparkles,
  Tv,
  Users,
} from 'lucide-react';
import {
  PersonaId,
  STUDIO_CINEPHILE_BOARD_IMAGE,
  TASTE_MAP_NODES,
  TasteNode,
  WATCHER_PROFILES,
} from '../data/citizenNewsData';

interface CinephileWatchHubProps {
  onOpenImageModal: (src: string, title: string, caption: string) => void;
  onRequestCriticBrief: (topic: string, persona: PersonaId) => void;
}

type GenreFilter = 'All' | 'Action' | 'Crime' | 'Mindbend';

function formatZoneClock(date: Date, timeZone: string): string {
  return date.toLocaleTimeString('en-US', {
    timeZone,
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function CinephileWatchHub({
  onOpenImageModal,
  onRequestCriticBrief,
}: CinephileWatchHubProps) {
  const [selectedWatcherId, setSelectedWatcherId] = useState<string>('dustin');
  const [genreFilter, setGenreFilter] = useState<GenreFilter>('All');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('sicario');
  const [now, setNow] = useState<Date>(() => new Date());
  const [activePlatform, setActivePlatform] = useState<string>('All');

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(id);
  }, []);

  const selectedWatcher = useMemo(
    () => WATCHER_PROFILES.find((w) => w.id === selectedWatcherId) || WATCHER_PROFILES[0],
    [selectedWatcherId]
  );

  const filteredNodes = useMemo(() => {
    return TASTE_MAP_NODES.filter((node) => {
      if (genreFilter !== 'All' && !node.genres.includes(genreFilter)) {
        return false;
      }
      return true;
    });
  }, [genreFilter]);

  const selectedNode: TasteNode = useMemo(
    () => TASTE_MAP_NODES.find((n) => n.id === selectedNodeId) || TASTE_MAP_NODES[0],
    [selectedNodeId]
  );

  return (
    <section
      id="cinephile-watch"
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden"
    >
      {/* Header Strip */}
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-amber-600 dark:text-amber-400">
            Culture &amp; Critic Desk · Group Watch Network
          </div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mt-0.5 flex items-center gap-2">
            <Clapperboard className="w-5 h-5 text-amber-500" />
            <span>Cinephile Group Watch &amp; The Taste Map</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Shared watchlists across Landon, Kirk, Josh, Dustin, and Uriyah — mapping cinema, nocturnal scores, live sports sync, and CitizenAI Critic reviews.
          </p>
        </div>

        {/* Multi-Timezone Clocks + Live Score Snippet */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090E1A] font-mono tabular-nums">
            <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>CT {formatZoneClock(now, 'America/Chicago')}</span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span>EST {formatZoneClock(now, 'America/New_York')}</span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span>GMT {formatZoneClock(now, 'UTC')}</span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span>JST {formatZoneClock(now, 'Asia/Tokyo')}</span>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: The Watchers + Exploration Links */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Users className="w-4 h-4 text-sky-500" />
                <span>The Watchers</span>
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                5 Active Profiles
              </span>
            </div>

            <div className="grid grid-cols-5 gap-1.5">
              {WATCHER_PROFILES.map((watcher) => {
                const active = watcher.id === selectedWatcherId;
                return (
                  <button
                    key={watcher.id}
                    type="button"
                    onClick={() => {
                      setSelectedWatcherId(watcher.id);
                      if (watcher.connectedNodes.length > 0) {
                        setSelectedNodeId(watcher.connectedNodes[0]);
                      }
                    }}
                    className={`py-2 px-1.5 rounded-lg border text-center transition-colors ${
                      active
                        ? 'border-amber-500 bg-amber-500/10 text-slate-900 dark:text-white'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="w-7 h-7 mx-auto rounded-full bg-slate-200 dark:bg-slate-800 text-xs font-semibold flex items-center justify-center text-slate-800 dark:text-slate-200">
                      {watcher.name[0]}
                    </div>
                    <div className="text-[11px] font-medium mt-1 truncate">{watcher.name}</div>
                  </button>
                );
              })}
            </div>

            {/* Selected Watcher Card */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090E1A] p-4 space-y-3">
              <div>
                <div className="text-[11px] text-amber-600 dark:text-amber-400 font-medium">
                  {selectedWatcher.name}’s Signature Orbit
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                  {selectedWatcher.signatureTheme}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Directors: {selectedWatcher.favoriteDirectors}
                </div>
              </div>

              <ul className="divide-y divide-slate-200 dark:divide-slate-800">
                {selectedWatcher.picks.map((pick) => (
                  <li key={pick.title} className="py-2 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between text-xs font-medium text-slate-900 dark:text-white">
                      <span>{pick.title}</span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {pick.format}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                      {pick.note}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cinephile Board Visual Reference */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-950 relative">
              <img
                src={STUDIO_CINEPHILE_BOARD_IMAGE}
                alt="Cinephile Group Watch interface concept with Live Feed, Taste Map, Watchers, and Exploration Hub"
                referrerPolicy="no-referrer"
                className="w-full h-44 object-cover"
              />
              <button
                type="button"
                onClick={() =>
                  onOpenImageModal(
                    STUDIO_CINEPHILE_BOARD_IMAGE,
                    'Cinephile Group Watch & Taste Map Concept',
                    'Shared multi-watcher interface linking Action, Crime, and Mindbend cinema with Tool, Incubus, and Deftones soundtracks.'
                  )
                }
                className="absolute bottom-2.5 right-2.5 px-2.5 py-1.5 rounded-lg bg-slate-950/85 hover:bg-slate-900 text-white text-xs font-medium inline-flex items-center gap-1.5 border border-white/20 transition-colors"
              >
                <Expand className="w-3.5 h-3.5" />
                <span>Inspect Board</span>
              </button>
            </div>
          </div>

          {/* Right: Interactive Taste Map & Exploration Hub */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-lg">
                {(['All', 'Action', 'Crime', 'Mindbend'] as GenreFilter[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGenreFilter(g)}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      genreFilter === g
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>

              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                DAL 24 @ NYG 17 · TEX 38 vs BAMA 31 (F)
              </div>
            </div>

            {/* Interactive Film & Music Node Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {filteredNodes.map((node) => {
                const isSelected = node.id === selectedNode.id;
                const matchesWatcher = selectedWatcher.connectedNodes.includes(node.id);
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`text-left p-3 rounded-lg border transition-colors ${
                      isSelected
                        ? 'border-amber-500 bg-amber-500/10'
                        : matchesWatcher
                        ? 'border-sky-500/40 bg-sky-500/5 hover:border-sky-500/70'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        {node.kind === 'Film' ? (
                          <Film className="w-3 h-3 text-amber-500" />
                        ) : (
                          <Disc3 className="w-3 h-3 text-sky-500" />
                        )}
                        <span>{node.kind}</span>
                      </span>
                      <span className="font-mono">{node.year}</span>
                    </div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-white mt-1 truncate">
                      {node.label}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {node.genres.join(' · ')}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Node Critic Detail */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090E1A] p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {selectedNode.kind} · {selectedNode.year} · {selectedNode.genres.join(' · ')}
                  </div>
                  <h4 className="text-base font-semibold text-slate-900 dark:text-white mt-0.5">
                    {selectedNode.label}
                  </h4>
                </div>

                <button
                  type="button"
                  onClick={() => onRequestCriticBrief(selectedNode.criticPrompt, 'critic')}
                  className="px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors self-start sm:self-auto whitespace-nowrap shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Ask The Critic AI</span>
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {selectedNode.blurb}
              </p>
            </div>

            {/* Exploration Hub Platforms & Next Watch */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Tv className="w-4 h-4 text-sky-500" />
                  <span>Exploration Hub · Streaming &amp; Natural Next</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['All', 'Netflix', 'Prime Video', 'Apple TV+', 'Criterion'].map((plat) => (
                    <button
                      key={plat}
                      type="button"
                      onClick={() => setActivePlatform(plat)}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded border transition-colors ${
                        activePlatform === plat
                          ? 'border-sky-500 bg-sky-500/10 text-sky-700 dark:text-sky-300'
                          : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {plat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                {[
                  { title: 'Primer (2004)', platform: 'Prime Video', score: 'Mindbend Essential' },
                  { title: 'The Equalizer', platform: 'Netflix', score: 'Action / Justice' },
                  { title: 'Drive (2011)', platform: 'Apple TV+', score: 'Neo-Noir Synth' },
                ]
                  .filter((rec) => activePlatform === 'All' || rec.platform === activePlatform)
                  .map((rec) => (
                    <button
                      key={rec.title}
                      type="button"
                      onClick={() =>
                        onRequestCriticBrief(
                          `Compare ${rec.title} with ${selectedWatcher.name}’s favorite picks and suggest a double-feature pairing.`,
                          'critic'
                        )
                      }
                      className="text-left p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 hover:border-sky-500/60 transition-colors"
                    >
                      <div className="font-semibold text-slate-900 dark:text-white">{rec.title}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {rec.platform} · {rec.score}
                      </div>
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
