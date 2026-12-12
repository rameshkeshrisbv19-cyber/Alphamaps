/**
 * Minimised distance tool window (same pattern as MiniDirections): stays on
 * screen while measuring, showing point count and live straight/road totals.
 * Expand restores the full Distance sheet; close hides the panel (points
 * remain on the map, as with closing the full sheet).
 */
import { LoaderCircle, Maximize2, Ruler, X } from 'lucide-react';
import { formatDistance, haversine } from '../lib/geo';
import type { DistancePoint, RoadState, Units } from '../types';

interface MiniDistanceProps {
  points: DistancePoint[];
  road: RoadState;
  units: Units;
  onExpand: () => void;
  onClose: () => void;
}

export function MiniDistance({ points, road, units, onExpand, onClose }: MiniDistanceProps) {
  const straightTotal = points.slice(1).reduce((sum, p, i) => sum + haversine(points[i], p), 0);
  const roadText =
    road.status === 'ok'
      ? formatDistance(road.total, units)
      : road.status === 'loading'
        ? 'Calculating…'
        : road.status === 'error'
          ? 'Unavailable'
          : '—';

  return (
    <section className="mini-directions ui-surface" aria-label="Distance (minimised)">
      <header className="mini-directions-head">
        <span className="mini-mode">
          <Ruler className="h-4 w-4" aria-hidden="true" />
          Distance · {points.length} point{points.length === 1 ? '' : 's'}
        </span>
        <div className="mini-actions">
          <button type="button" onClick={onExpand} aria-label="Expand distance tool" title="Expand distance tool">
            <Maximize2 className="h-4 w-4" />
          </button>
          <button type="button" onClick={onClose} aria-label="Close distance tool" title="Close">
            <X className="h-4 w-4" />
          </button>
        </div>
      </header>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] ui-muted">Straight line</p>
          <p className="mt-0.5 text-lg font-bold tabular-nums">
            {points.length > 1 ? formatDistance(straightTotal, units) : 'Tap map for A'}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] ui-muted">By road</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-lg font-bold tabular-nums">
            {road.status === 'loading' && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />}
            {points.length > 1 ? roadText : '—'}
          </p>
        </div>
      </div>
    </section>
  );
}
