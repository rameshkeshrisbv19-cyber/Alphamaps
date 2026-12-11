/**
 * LIGNOIR theme — a GTA 6-style map palette modelled on the reference
 * Leonida / Key Lento maps, built entirely from OpenStreetMap data:
 *  - ocean: saturated teal-blue, inland lakes a lighter turquoise
 *  - natural land: sage-green grassland, darker green forest, teal wetlands
 *  - desert / beach / farmland: pale yellow
 *  - city: light grey blocks (Vice City / Key Lento town areas)
 *  - roads: white minor/major streets, pale-yellow highways, thin
 *    blue-grey casing; country borders are white lines
 *  - buildings: blue-grey flat footprints, extruded in blue-grey 3D from
 *    zoom 13.3 with OSM heights exaggerated x1.5
 *  - labels: dark ink with a fat white halo, like the reference map labels
 *  - background/land bases: GREY, never ocean teal and never blanket
 *    green. OpenMapTiles has no land-polygon layer, so unmapped land —
 *    including most city/village/town ground, which often has no
 *    landuse=residential polygon — falls back to the style background.
 *    That fallback (and the landcover base) is light grey like Key Lento,
 *    so towns of every size sit on grey. Green is painted ONLY where OSM
 *    actually maps forest/wood, grass, parks, wetlands or scrub; desert
 *    classes (beach/sand/farmland) are yellow, and the water layer alone
 *    paints the oceans teal. The sky is a pale, desaturated teal-grey.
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
  // Land fallback (unmapped land incl. most towns) — grey, NOT blue/green.
  background: '#c9ced0',
  // Unclassified landcover is grey too; only mapped vegetation classes
  // below (wood/forest/grass/meadow/scrub/wetland, parks) turn green.
  landcover: '#c4cbcc',
  // City landuse base is grey, so every mapped urban polygon reads grey.
  landuse: '#c9ced0',
  park: '#6fa863',
  water: '#1f9fc4',
  waterway: '#1f9fc4',
  building: '#9fb2bd',
  buildingOutline: '#6e8896',
  extrusion: '#b7c6cd',
  extrusionOpacity: 0.97,
  roadMajor: '#ffffff',
  roadMinor: '#f4f4ee',
  roadPath: '#d9dcc9',
  roadHighway: '#fdf3cf',
  roadCasing: '#93a8ab',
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
  building3dMinZoom: 13.3,
  buildingHeightScale: 1.5,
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
    // City land: grey, like Vice City and Key Lento in the references.
    landuse: {
      residential: '#c6cbcd',
      commercial: '#b7bfc2',
      retail: '#c6cbcd',
      industrial: '#a9b2b5',
      hospital: '#d3d8da',
      school: '#c9ced0',
      parking: '#b4bcbe',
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
    'sky-color': '#bcd8dd',
    'horizon-color': '#e6f2f2',
    'fog-color': '#dfeeea',
    'fog-ground-blend': 0.6,
    'horizon-fog-blend': 0.6,
    'sky-horizon-blend': 0.7,
    'atmosphere-blend': 0.35,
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
