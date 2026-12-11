/**
 * Light Nor Noir theme — an original, GTA-style (Vice City / Leonida-inspired)
 * saturated map palette built entirely from OpenStreetMap vector data.
 * No game artwork, tiles or fonts are used — only the colour language:
 * turquoise ocean, sun-baked sandy land, deep-green forests, golden beaches
 * and farmland, teal wetlands, beige/pink city blocks, white roads edged in
 * neon pink with yellow highways, cream-to-pink extruded buildings and a
 * sunset sky around the globe.
 *
 * On top of the shared builder it uses the palette extensions:
 *  - areaClassColors: a different fill per OSM landcover/landuse/park/water
 *    class, so forests, beaches, wetlands, residential and commercial areas,
 *    oceans and lakes each read in their own colour.
 *  - bolder lining: wider pink road casings, thicker purple/pink borders
 *    and fatter label halos.
 *  - chunkier 3D: buildings extrude from zoom 13.5 (instead of 14.5) with
 *    OSM heights exaggerated x1.7. Tilt with the 3D button to see them.
 *
 * Legacy aliases: the theme was briefly called "Lighted Nor" / "Light Null";
 * the URL/storage values `lightednor`, `lighted-nor`, `lightnull` and
 * `light-nor-noir` are all accepted and map to this theme.
 */
import type { StyleSpecification } from 'maplibre-gl';
import { buildStyle, type Palette } from './builder';

export const LIGHTEDNOR_PALETTE: Palette = {
  id: 'lightednor',
  name: 'Light Nor Noir',
  background: '#ffd9a8',
  landcover: '#eecf8f',
  landuse: '#e9c47c',
  park: '#74c365',
  water: '#1fb6cf',
  waterway: '#1fb6cf',
  building: '#fef3d8',
  // Pink-tan outline: flat buildings get a neon lining, tall 3D towers fade to it.
  buildingOutline: '#e56b9f',
  extrusion: '#ffe3b3',
  extrusionOpacity: 0.97,
  roadMajor: '#ffffff',
  roadMinor: '#fff6e0',
  roadPath: '#e6cf9e',
  roadHighway: '#ffe066',
  // Neon-pink road casing is the signature GTA/Vice City touch.
  roadCasing: '#ff2e88',
  roadCasingDelta: 2.4,
  rail: '#c26d8a',
  boundaryCountry: '#9333ea',
  boundaryState: '#c2185b',
  boundaryWidthScale: 1.5,
  label: '#14213d',
  labelMinor: '#3d4c63',
  labelHalo: '#fff7e6',
  labelHaloScale: 1.5,
  roadLabel: '#2f3e46',
  routeLabel: '#ff2e88',
  waterLabel: '#0b6e7e',
  poi: '#ff2e88',
  building3dMinZoom: 13.5,
  buildingHeightScale: 1.7,
  areaClassColors: {
    // Natural areas: forests, beaches, fields, swamps and rock read separately.
    landcover: {
      wood: '#2e7d32',
      forest: '#2e7d32',
      grass: '#8fca5a',
      meadow: '#8fca5a',
      farmland: '#d9b64f',
      agriculture: '#d9b64f',
      beach: '#f7e3ac',
      sand: '#f7e3ac',
      scrub: '#b5a642',
      heath: '#b5a642',
      wetland: '#5da9a7',
      marsh: '#5da9a7',
      rock: '#b8b0a4',
      glacier: '#eef6f8',
    },
    // City areas: warm residential blocks, pink commercial / Vice City blocks.
    landuse: {
      residential: '#eed9ae',
      commercial: '#f0a8bc',
      retail: '#f0a8bc',
      industrial: '#b0a89f',
      cemetery: '#9db38a',
      military: '#a8b08a',
      railway: '#c9b8a3',
      agriculture: '#d9b64f',
      farmland: '#d9b64f',
      grass: '#8fca5a',
      forest: '#2e7d32',
      meadow: '#8fca5a',
    },
    park: {
      park: '#69b94d',
      nature_reserve: '#3f8f4f',
      protected_area: '#3f8f4f',
      national_park: '#3f8f4f',
    },
    water: {
      ocean: '#1fb6cf',
      sea: '#1fb6cf',
      lake: '#3fc1d4',
      reservoir: '#3fc1d4',
      river: '#2bb3c0',
    },
  },
  sky: {
    'sky-color': '#ffb26b',
    'horizon-color': '#ff8fab',
    'fog-color': '#ffe5d9',
    'fog-ground-blend': 0.6,
    'horizon-fog-blend': 0.6,
    'sky-horizon-blend': 0.7,
    'atmosphere-blend': 0.85,
  },
};

/** Legacy alias (the theme was briefly named Light Null). */
export const LIGHTNULL_PALETTE = LIGHTEDNOR_PALETTE;

/** Full MapLibre style JSON for the Light Nor Noir theme. */
export function lightedNorStyle(lang: string): StyleSpecification {
  return buildStyle(LIGHTEDNOR_PALETTE, lang);
}

/** Legacy alias for lightedNorStyle. */
export const lightNullStyle = lightedNorStyle;
