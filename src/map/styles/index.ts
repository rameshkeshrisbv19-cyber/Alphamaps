/**
 * Theme registry. Each theme is a separate style-JSON builder.
 *   Noir  — monochrome black/silver (default)
 *   Light — a bright street map
 *   Dark  — a low-glare charcoal map
 *   LIGNOIR — GTA 6-style teal ocean, green land, yellow beaches, grey cities
 *   Satellite — real Esri imagery with OSM labels overlaid
 * Add a new theme by creating a Palette file and registering it here.
 */
import type { StyleSpecification } from 'maplibre-gl';
import type { ThemeId } from '../../types';
import { noirStyle } from './noir';
import { normalStyle } from './normal';
import { darkStyle } from './dark';
import { lignoirStyle } from './lignoir';
import { satelliteStyle } from './satellite';

export const THEME_OPTIONS: { id: ThemeId; label: string; color: string }[] = [
  { id: 'noir', label: 'Noir', color: '#000000' },
  { id: 'normal', label: 'Light', color: '#f2efe9' },
  { id: 'dark', label: 'Dark', color: '#1b1f24' },
  { id: 'lignoir', label: 'LIGNOIR', color: '#1f9fc4' },
  { id: 'satellite', label: 'Satellite', color: '#10151a' },
];

/** Returns the MapLibre style JSON for a theme and label language. */
export function getStyle(theme: ThemeId, lang: string): StyleSpecification {
  switch (theme) {
    case 'normal':
      return normalStyle(lang);
    case 'dark':
      return darkStyle(lang);
    case 'lignoir':
      return lignoirStyle(lang);
    case 'satellite':
      return satelliteStyle(lang);
    default:
      return noirStyle(lang);
  }
}
