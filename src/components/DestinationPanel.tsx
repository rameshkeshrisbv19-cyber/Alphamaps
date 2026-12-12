/**
 * Destination mode panel: pick Point A (start) and Point B (destination)
 * anywhere — tap the map, search a place name, or (for A) use my location.
 * Works far from your GPS position (e.g. Delhi → Mumbai while you are in
 * Saharsa district). Once both points exist, the shared Directions UI with
 * route alternatives is shown below (passed as children).
 */
import { useState, type ReactNode } from 'react';
import { LocateFixed, Repeat, Search, Trash2 } from 'lucide-react';
import { SearchBox } from './SearchBox';
import type { PlaceResult } from '../lib/geocode';
import type { DestinationPoint, GeoFix } from '../types';

interface DestinationPanelProps {
  a: DestinationPoint | null;
  b: DestinationPoint | null;
  lang: string;
  fix: GeoFix | null;
  onUseLocationA: () => void;
  onSearchPoint: (which: 'a' | 'b', place: PlaceResult) => void;
  onSwap: () => void;
  onClear: () => void;
  children?: ReactNode;
}

export function DestinationPanel(p: DestinationPanelProps) {
  const [searching, setSearching] = useState<'a' | 'b' | null>(null);
  const stage = !p.a ? 'a' : !p.b ? 'b' : 'done';

  const row = (which: 'a' | 'b', letter: string, title: string, point: DestinationPoint | null) => {
    const active = (which === 'a' && stage === 'a') || (which === 'b' && stage === 'b');
    return (
      <div
        className="ui-card p-3.5"
        style={active ? { borderColor: 'var(--ui-accent)', boxShadow: '0 0 0 1px var(--ui-accent) inset' } : undefined}
      >
        <div className="flex items-start gap-3">
          <span className="pin-badge">{letter}</span>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] ui-muted">{title}</p>
            <p className="mt-0.5 truncate font-medium">
              {point ? point.name : which === 'a' ? 'Tap the map to set Point A' : 'Tap the map to set Point B'}
            </p>
            {point?.subtitle && <p className="truncate text-sm ui-muted">{point.subtitle}</p>}
            {point && (
              <p className="mt-1 font-mono text-[11px] tabular-nums ui-muted">
                {point.lat.toFixed(5)}, {point.lng.toFixed(5)}
              </p>
            )}
          </div>
        </div>
        <div className="mt-2.5 flex gap-2">
          {which === 'a' && (
            <button
              type="button"
              onClick={p.onUseLocationA}
              className="ui-btn flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl text-sm font-semibold"
            >
              <LocateFixed className="h-4 w-4" aria-hidden="true" />
              My location
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearching(searching === which ? null : which)}
            aria-expanded={searching === which}
            className="ui-btn flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl text-sm font-semibold"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            Search place
          </button>
        </div>
        {searching === which && (
          <div className="mt-2.5">
            <SearchBox
              lang={p.lang}
              near={p.fix}
              onSelect={(place) => {
                p.onSearchPoint(which, place);
                setSearching(null);
              }}
            />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-3">
      <p className="text-sm ui-muted">
        {stage === 'a' && 'Step 1: tap the map for Point A (start), use My location, or search a place — anywhere in the world.'}
        {stage === 'b' && 'Step 2: tap the map for Point B (destination), or search a place.'}
        {stage === 'done' && 'Route below — tap an alternative route option to follow it.'}
      </p>

      {row('a', 'A', 'Point A · Start', p.a)}

      <div className="flex gap-2">
        <button
          type="button"
          onClick={p.onSwap}
          disabled={!p.a || !p.b}
          className="ui-btn flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl text-sm font-semibold"
        >
          <Repeat className="h-4 w-4" aria-hidden="true" />
          Swap A ↔ B
        </button>
        <button
          type="button"
          onClick={p.onClear}
          disabled={!p.a && !p.b}
          className="ui-btn flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl text-sm font-semibold"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          Clear points
        </button>
      </div>

      {row('b', 'B', 'Point B · Destination', p.b)}

      {p.children}
    </div>
  );
}
