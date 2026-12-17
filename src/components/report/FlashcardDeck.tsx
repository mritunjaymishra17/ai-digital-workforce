import {
  ChevronLeft,
  ChevronRight,
  Layers,
  LayoutGrid,
  RotateCw,
  Sparkles,
  Star,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { FlashcardCategory, FlashcardItem } from '../../types/workflow';

interface FlashcardDeckProps {
  cards: FlashcardItem[];
}

const CATEGORY_TABS: Array<{ id: FlashcardCategory; label: string }> = [
  { id: 'all', label: 'All Flashcards' },
  { id: 'financials', label: 'Financials' },
  { id: 'strategy', label: 'Strategy' },
  { id: 'risks', label: 'Risks & Mitigation' },
  { id: 'facts', label: 'Facts & Assumptions' },
];

const ACCENT_STYLES: Record<
  FlashcardItem['accent'],
  { pill: string; border: string; gradient: string }
> = {
  indigo: {
    pill: 'bg-indigo-100 text-indigo-800',
    border: 'border-indigo-200',
    gradient: 'from-indigo-50/70 via-white to-white',
  },
  emerald: {
    pill: 'bg-emerald-100 text-emerald-800',
    border: 'border-emerald-200',
    gradient: 'from-emerald-50/70 via-white to-white',
  },
  violet: {
    pill: 'bg-violet-100 text-violet-800',
    border: 'border-violet-200',
    gradient: 'from-violet-50/70 via-white to-white',
  },
  sky: {
    pill: 'bg-sky-100 text-sky-800',
    border: 'border-sky-200',
    gradient: 'from-sky-50/70 via-white to-white',
  },
  rose: {
    pill: 'bg-rose-100 text-rose-800',
    border: 'border-rose-200',
    gradient: 'from-rose-50/70 via-white to-white',
  },
  amber: {
    pill: 'bg-amber-100 text-amber-800',
    border: 'border-amber-200',
    gradient: 'from-amber-50/70 via-white to-white',
  },
};

export function FlashcardDeck({ cards }: FlashcardDeckProps) {
  const [category, setCategory] = useState<FlashcardCategory>('all');
  const [layoutMode, setLayoutMode] = useState<'deck' | 'grid'>('deck');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [gridFlipped, setGridFlipped] = useState<Record<string, boolean>>({});
  const [starred, setStarred] = useState<Record<string, boolean>>({});

  const filteredCards = useMemo(() => {
    if (category === 'all') return cards;
    return cards.filter((c) => c.category === category);
  }, [cards, category]);

  useEffect(() => {
    setActiveIndex(0);
    setIsFlipped(false);
  }, [category]);

  const currentCard = filteredCards[activeIndex] ?? filteredCards[0];

  const handleNext = useCallback(() => {
    if (filteredCards.length === 0) return;
    setIsFlipped(false);
    setActiveIndex((prev) => (prev + 1) % filteredCards.length);
  }, [filteredCards.length]);

  const handlePrev = useCallback(() => {
    if (filteredCards.length === 0) return;
    setIsFlipped(false);
    setActiveIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  }, [filteredCards.length]);

  useEffect(() => {
    if (layoutMode !== 'deck') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === ' ') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, layoutMode]);

  const toggleStar = (id: string) => {
    setStarred((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (cards.length === 0) return null;

  return (
    <section className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-white via-indigo-50/30 to-violet-50/40 p-6 shadow-sm">
      {/* Studio Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              AI Strategy Flashcards Studio
            </h2>
            <p className="text-xs text-slate-500">
              Click or press <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px]">Space</kbd> to flip •{' '}
              <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px]">←</kbd>{' '}
              <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px]">→</kbd> to navigate
            </p>
          </div>
        </div>

        {/* Deck vs Grid Toggle */}
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
          <button
            type="button"
            onClick={() => setLayoutMode('deck')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              layoutMode === 'deck'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Deck Mode</span>
          </button>
          <button
            type="button"
            onClick={() => setLayoutMode('grid')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              layoutMode === 'grid'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>All Cards ({filteredCards.length})</span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {CATEGORY_TABS.map((tab) => {
          const count =
            tab.id === 'all' ? cards.length : cards.filter((c) => c.category === tab.id).length;
          const active = category === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                active
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-slate-900'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                  active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Deck Spotlight Mode */}
      {layoutMode === 'deck' && currentCard && (
        <div className="mt-6">
          <div className="mx-auto max-w-2xl">
            <div className="perspective-1200 relative h-72 w-full sm:h-80">
              <div
                onClick={() => setIsFlipped((prev) => !prev)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setIsFlipped((prev) => !prev);
                }}
                className={`preserve-3d relative h-full w-full cursor-pointer transition-transform duration-500 ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Front Face */}
                <div
                  className={`backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border ${ACCENT_STYLES[currentCard.accent].border} bg-gradient-to-br ${ACCENT_STYLES[currentCard.accent].gradient} p-6 shadow-lg shadow-indigo-500/5 sm:p-8`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${ACCENT_STYLES[currentCard.accent].pill}`}
                    >
                      {currentCard.badge}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleStar(currentCard.id);
                        }}
                        aria-label="Star flashcard"
                        className={`rounded-full p-1.5 transition-colors ${
                          starred[currentCard.id]
                            ? 'bg-amber-100 text-amber-500'
                            : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                        }`}
                      >
                        <Star
                          className="h-4 w-4"
                          fill={starred[currentCard.id] ? 'currentColor' : 'none'}
                        />
                      </button>
                      <span className="font-mono text-xs font-semibold text-slate-400">
                        {activeIndex + 1} / {filteredCards.length}
                      </span>
                    </div>
                  </div>

                  <div className="my-auto py-3">
                    <h3 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
                      {currentCard.frontTitle}
                    </h3>
                    {currentCard.frontValue && (
                      <p className="mt-2 font-mono text-2xl font-extrabold text-indigo-700 sm:text-3xl">
                        {currentCard.frontValue}
                      </p>
                    )}
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
                      {currentCard.frontSubtitle}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-indigo-600">
                    <span>Front • Executive Summary</span>
                    <span className="inline-flex items-center gap-1.5">
                      <RotateCw className="h-3.5 w-3.5" />
                      Flip card for AI details
                    </span>
                  </div>
                </div>

                {/* Back Face */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-3xl border border-indigo-400/30 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 text-white shadow-xl sm:p-8">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-bold text-indigo-200">
                      {currentCard.backHeading}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-indigo-300">
                      <RotateCw className="h-3.5 w-3.5" />
                      Tap to flip back
                    </span>
                  </div>

                  <div className="my-auto max-h-44 overflow-y-auto pr-1">
                    <p className="whitespace-pre-line text-sm leading-relaxed text-slate-100 sm:text-base">
                      {currentCard.backBody}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                    <div className="flex flex-wrap gap-2">
                      {currentCard.backMeta?.map((meta) => (
                        <span
                          key={meta}
                          className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-indigo-200"
                        >
                          {meta}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="mt-4 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-2xs transition-colors hover:bg-slate-50"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>

              {/* Progress Dots */}
              <div className="hidden items-center gap-1.5 sm:flex">
                {filteredCards.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-label={`Jump to card ${idx + 1}`}
                    onClick={() => {
                      setIsFlipped(false);
                      setActiveIndex(idx);
                    }}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIndex
                        ? 'w-6 bg-indigo-600'
                        : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-2xs transition-colors hover:bg-slate-50"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Grid Mode */}
      {layoutMode === 'grid' && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCards.map((card) => {
            const flipped = Boolean(gridFlipped[card.id]);
            const accent = ACCENT_STYLES[card.accent];

            return (
              <button
                key={card.id}
                type="button"
                onClick={() =>
                  setGridFlipped((prev) => ({ ...prev, [card.id]: !prev[card.id] }))
                }
                className="perspective-1200 h-56 w-full cursor-pointer text-left focus:outline-none"
              >
                <div
                  className={`preserve-3d relative h-full w-full transition-transform duration-500 ${
                    flipped ? 'rotate-y-180' : ''
                  }`}
                >
                  <div
                    className={`backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border ${accent.border} bg-gradient-to-br ${accent.gradient} p-5 shadow-xs`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${accent.pill}`}>
                        {card.badge}
                      </span>
                      <RotateCw className="h-3.5 w-3.5 text-slate-400" />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-slate-900">
                        {card.frontTitle}
                      </h3>
                      {card.frontValue && (
                        <p className="mt-1 font-mono text-lg font-extrabold text-indigo-700">
                          {card.frontValue}
                        </p>
                      )}
                      <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-600">
                        {card.frontSubtitle}
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold text-indigo-600">
                      Tap to reveal →
                    </span>
                  </div>

                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-indigo-400/30 bg-slate-900 p-5 text-white shadow-md">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                      {card.backHeading}
                    </span>
                    <div className="my-2 max-h-36 overflow-y-auto pr-1">
                      <p className="whitespace-pre-line text-xs leading-relaxed text-slate-100">
                        {card.backBody}
                      </p>
                    </div>
                    <span className="text-[10px] text-indigo-300">Tap to flip back</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
