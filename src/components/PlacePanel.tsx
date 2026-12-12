/**
 * Place card shown when the map is tapped or a search result is chosen:
 * name, full address, coordinates, and the Directions / Measure /
 * Destination actions. Destination starts the two-point (A → B) flow
 * with this place as Point B.
 */
import { Flag, LoaderCircle, Navigation, Ruler } from 'lucide-react';
import type { PlaceInfo } from '../types';

interface PlacePanelProps {
  place: PlaceInfo;
  onDirections: () => void;
  onMeasure: () => void;
  onDestination: () => void;
}

export function PlacePanel({ place, onDirections, onMeasure, onDestination }: PlacePanelProps) {
  return (
    <div className="space-y-4">
      <div className="ui-card p-4">
        <p className="text-xl font-semibold leading-snug">{place.name}</p>
        {place.subtitle && !place.loading && (
          <>
            <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] ui-muted">Full address</p>
            <p className="mt-0.5 text-sm leading-snug">{place.subtitle}</p>
          </>
        )}
        {place.loading && (
          <p className="mt-2 flex items-center gap-2 text-sm ui-muted">
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            Looking up the address…
          </p>
        )}
        <p className="mt-3 font-mono text-xs tabular-nums ui-muted">
          {place.lat.toFixed(5)}, {place.lng.toFixed(5)}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onDirections}
          className="ui-primary flex h-12 items-center justify-center gap-2 rounded-2xl text-[15px] font-semibold"
        >
          <Navigation className="h-5 w-5" aria-hidden="true" />
          Directions
        </button>
        <button
          type="button"
          onClick={onMeasure}
          className="ui-btn flex h-12 items-center justify-center gap-2 rounded-2xl text-[15px] font-semibold"
        >
          <Ruler className="h-5 w-5" aria-hidden="true" />
          Measure
        </button>
        <button
          type="button"
          onClick={onDestination}
          className="ui-btn col-span-2 flex h-12 items-center justify-center gap-2 rounded-2xl text-[15px] font-semibold"
        >
          <Flag className="h-5 w-5" aria-hidden="true" />
          Destination — set Point A &amp; B
        </button>
      </div>
    </div>
  );
}
