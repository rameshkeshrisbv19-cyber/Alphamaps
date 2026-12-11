/**
 * LIGNOIR theme — a GTA 6-style map palette modelled on the reference
 * Leonida / Key Lento maps, built entirely from OpenStreetMap data:
 *  - ocean: saturated teal-blue, inland lakes a lighter turquoise
 *  - natural land: sage-green grassland, darker green forest, teal wetlands
 *  - desert / beach / farmland: pale yellow
 *  - city: light grey blocks (Vice City / Key Lento town areas)
 *  - roads: white minor/major streets, pale-yellow highways, thin
 *    blue-grey casing; country borders are white lines
 *  - buildings: grey flat footprints, extruded in grey 3D from zoom 13.5
 *    with OSM heights exaggerated x1.35
 *  - labels: dark ink with a fat white halo, like the reference map labels
 *  - globe sky: teal, matching the surrounding ocean colour
 *
 * No pink or cream palette is used. No game artwork, tiles or fonts are
 * copied — only the colour design applied to OSM vector data.
 *
 * Legacy aliases: this theme was briefly called Lighted Nor / Light Nor
 * Noir / Light Null; the URL/storage values `lightednor`, `lighted-nor`,
 * `lightnull`, `light-nor-noir` etc. are all still accepted (see App.tsx).
 */
import type { StyleSpecification } from 'maplibre-gl';
import { buildStyle, type Palette } from './builder';

export const LIGNOIR_PALETTE: Palette = {
  id: 'lignoir',
  name: 'LIGNOIR',
  background: '#1f9fc4',
  landcover: '#8fbc94',
  landuse: '#bfc9bb',
  park: '#6fa863',
  water: '#1f9fc4',
  waterway: '#1f9fc4',
  building: '#aeb6ba',
  buildingOutline: '#7f888e',
  extrusion: '#bfc6c9',
  extrusionOpacity: 0.97,
  roadMajor: '#ffffff',
  roadMinor: '#f4f4ee',
  roadPath: '#d9dcc9',
  roadHighway: '#fdf3cf',
  roadCasing: '#6f9aa8',
  roadCasingDelta: 1.1,
  rail: '#8a948f',
  boundaryCountry: '#ffffff',
  boundaryState: '#dcebe8',
  boundaryWidthScale: 1.1,
  label: '#17303c',
  labelMinor: '#47616b',
  labelHalo: '#ffffff',
  labelHaloScale: 1.6,
  roadLabel: '#3d545e',
  routeLabel: '#17303c',
  waterLabel: '#065a73',
  poi: '#3f6b76',
  building3dMinZoom: 13.5,
  buildingHeightScale: 1.35,
  areaClassColors: {
    // Natural land: green areas green, desert/beach/farmland yellow.
    landcover: {
      wood: '#5f9e68',
      forest: '#5f9e68',
      grass: '#9cc49a',
      meadow: '#9cc49a',
      farmland: '#d9c26a',
      agriculture: '#d9c26a',
      beach: '#f0dc92',
      sand: '#f0dc92',
      scrub: '#a9b07a',
      heath: '#a9b07a',
      wetland: '#7fb5a8',
      marsh: '#7fb5a8',
      rock: '#a8a69c',
      glacier: '#eef4f2',
    },
    // City land: light grey, like Vice City and Key Lento in the references.
    landuse: {
      residential: '#c9ced0',
      commercial: '#bcc3c6',
      retail: '#c9ced0',
      industrial: '#aeb6b9',
      cemetery: '#9db38a',
      military: '#a9b39a',
      railway: '#b9c0c2',
      agriculture: '#d9c26a',
      farmland: '#d9c26a',
      grass: '#9cc49a',
      forest: '#5f9e68',
      meadow: '#9cc49a',
    },
    park: {
      park: '#6fa863',
      nature_reserve: '#57895c',
      protected_area: '#57895c',
      national_park: '#57895c',
    },
    water: {
      ocean: '#1f9fc4',
      sea: '#1f9fc4',
      lake: '#57bcd6',
      reservoir: '#57bcd6',
      river: '#3aa7c6',
    },
  },
  sky: {
    'sky-color': '#2aa7c9',
    'horizon-color': '#7fc9dd',
    'fog-color': '#a8d8e6',
    'fog-ground-blend': 0.6,
    'horizon-fog-blend': 0.6,
    'sky-horizon-blend': 0.7,
    'atmosphere-blend': 0.7,
  },
};

/** Legacy alias (this theme was previously named Lighted Nor / Light Null). */
export const LIGHTEDNOR_PALETTE = LIGNOIR_PALETTE;

/** Full MapLibre style JSON for the LIGNOIR theme. */
export function lignoirStyle(lang: string): StyleSpecification {
  return buildStyle(LIGNOIR_PALETTE, lang);
}

/** Legacy alias for lignoirStyle. */
export const lightedNorStyle = lignoirStyle;
