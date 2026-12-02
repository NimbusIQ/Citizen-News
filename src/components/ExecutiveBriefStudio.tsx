import React, { useEffect, useState } from 'react';
import { Headphones, Loader2, Play, Sparkles, Volume2 } from 'lucide-react';
import { PERSONA_PROFILES, PersonaId } from '../data/citizenNewsData';

export interface BriefingResult {
  headline: string;
  summary: string;
  whatHappened: string;
  whyItMatters: string;
  opportunityAndOutlook: string;
  watchNext: string;
}

interface ExecutiveBriefStudioProps {
  selectedPersona: PersonaId;
  onSelectPersona: (id: PersonaId) => void;
  topicInput: string;
  onTopicChange: (val: string) => void;
  locationContext?: string;
  autoTriggerSignal?: number;
}

export function ExecutiveBriefStudio({
  selectedPersona,
  onSelectPersona,
  topicInput,
  onTopicChange,
  locationContext,
  autoTriggerSignal = 0,
}: ExecutiveBriefStudioProps) {
  const [articleText, setArticleText] = useState('');
  const [showArticleInput, setShowArticleInput] = useState(false);
  const [loading, setLoading] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BriefingResult | null>(null);
  const [audioSrc, setAudioSrc] = useState<string | null>(null);

  const activeProfile =
    PERSONA_PROFILES.find((p) => p.id === selectedPersona) || PERSONA_PROFILES[0];

  const generateBriefing = async (overrideTopic?: string) => {
    const effectiveTopic = (overrideTopic ?? topicInput).trim();
    if (!effectiveTopic && !articleText.trim()) {
      setError('Enter a topic, question, or paste an article excerpt to synthesize.');
      return;
    }

    setLoading(true);
    setError(null);
    setAudioSrc(null);

    try {
      const res = await fetch('/api/briefing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: effectiveTopic,
          persona: selectedPersona,
          locationContext,
          articleText: showArticleInput ? articleText : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate CitizenAI briefing.');
      }
      setResult(data as BriefingResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to generate briefing right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (autoTriggerSignal > 0 && topicInput.trim()) {
      void generateBriefing(topicInput);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoTriggerSignal]);

  const handleSynthesizeAudio = async () => {
    const textToSpeak = result
      ? `${result.headline}. ${result.summary} Why it matters: ${result.whyItMatters}`
      : `Good day from CitizenAI News. ${activeProfile.name} reporting. ${topicInput || activeProfile.samplePrompt}`;

    setAudioLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: textToSpeak,
          persona: selectedPersona,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to synthesize audio.');
      }
      if (data.audio) {
        setAudioSrc(`data:audio/wav;base64,${data.audio}`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Audio briefing failed.');
    } finally {
      setAudioLoading(false);
    }
  };

  return (
    <section
      id="ai-reporters"
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-5 sm:p-6 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            AI Newsroom Personas &amp; Executive Synthesizer
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Select an editorial archetype or specialist desk to synthesize topics, wire articles, or live map locations.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowArticleInput((v) => !v)}
          className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors self-start lg:self-auto whitespace-nowrap shrink-0"
        >
          {showArticleInput ? 'Hide Source Article Box' : 'Paste Source Article / RSS'}
        </button>
      </div>

      {/* Persona Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {PERSONA_PROFILES.map((persona) => {
          const isSelected = persona.id === selectedPersona;
          return (
            <button
              key={persona.id}
              type="button"
              onClick={() => {
                onSelectPersona(persona.id);
                if (!topicInput.trim()) {
                  onTopicChange(persona.samplePrompt);
                }
              }}
              className={`text-left p-3.5 rounded-lg border transition-colors flex flex-col justify-between gap-2 ${
                isSelected
                  ? 'border-sky-500 bg-sky-500/10 dark:bg-sky-500/10'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{persona.archetype}</span>
                  <span className="font-mono">{persona.voiceLabel.split('·')[0].trim()}</span>
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white mt-1">
                  {persona.name}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">
                  {persona.description}
                </p>
              </div>
              <div className="text-[11px] italic text-sky-700 dark:text-sky-400">
                “{persona.motto}”
              </div>
            </button>
          );
        })}
      </div>

      {/* Prompt & Controls */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void generateBriefing();
        }}
        className="space-y-3"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={topicInput}
            onChange={(e) => onTopicChange(e.target.value)}
            placeholder={`Ask ${activeProfile.name}: e.g., "${activeProfile.samplePrompt}"`}
            className="flex-1 px-4 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Synthesizing...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Brief</span>
              </>
            )}
          </button>
        </div>

        {showArticleInput && (
          <textarea
            value={articleText}
            onChange={(e) => setArticleText(e.target.value)}
            rows={4}
            placeholder="Paste raw news wire copy, RSS excerpt, or movie/music review notes here..."
            className="w-full p-3.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        )}

        {locationContext && (
          <p className="text-xs text-sky-700 dark:text-sky-400">
            Map Context Attached: {locationContext}
          </p>
        )}
      </form>

      {error && (
        <div className="p-3.5 rounded-lg border border-red-500/30 bg-red-500/10 text-sm text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Output Area */}
      {result && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#090E1A] p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {activeProfile.name} · {activeProfile.role}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mt-1">
                {result.headline}
              </h3>
            </div>

            <button
              type="button"
              onClick={handleSynthesizeAudio}
              disabled={audioLoading}
              className="px-4 py-2 rounded-lg border border-sky-500/40 bg-sky-500/10 hover:bg-sky-500/20 text-sky-700 dark:text-sky-300 text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              {audioLoading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Rendering Voice...</span>
                </>
              ) : (
                <>
                  <Headphones className="w-3.5 h-3.5" />
                  <span>Listen to Audio Brief</span>
                </>
              )}
            </button>
          </div>

          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200 whitespace-pre-line">
            {result.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-lg bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-900 dark:text-white">What Happened</div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                {result.whatHappened}
              </p>
            </div>
            <div className="p-3.5 rounded-lg bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-900 dark:text-white">Why It Matters</div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                {result.whyItMatters}
              </p>
            </div>
            <div className="p-3.5 rounded-lg bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
              <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                Opportunity &amp; Outlook
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                {result.opportunityAndOutlook}
              </p>
            </div>
            <div className="p-3.5 rounded-lg bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
              <div className="text-xs font-semibold text-sky-700 dark:text-sky-400">What to Watch Next</div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                {result.watchNext}
              </p>
            </div>
          </div>

          {audioSrc && (
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex items-center gap-2 text-xs font-medium text-sky-700 dark:text-sky-300 shrink-0">
                <Volume2 className="w-4 h-4" />
                <span>CitizenAI Audio Broadcast</span>
              </div>
              <audio controls autoPlay src={audioSrc} className="w-full h-9" />
            </div>
          )}
        </div>
      )}

      {!result && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 px-4 py-3 text-xs text-slate-600 dark:text-slate-400">
          <span>
            Ready to anchor a briefing in <strong className="text-slate-900 dark:text-white">{activeProfile.name}</strong>’s voice.
          </span>
          <button
            type="button"
            onClick={() => {
              const prompt = topicInput.trim() || activeProfile.samplePrompt;
              onTopicChange(prompt);
              void generateBriefing(prompt);
            }}
            className="inline-flex items-center gap-1.5 font-semibold text-sky-600 dark:text-sky-400 hover:underline"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Run Sample Briefing</span>
          </button>
        </div>
      )}
    </section>
  );
}
