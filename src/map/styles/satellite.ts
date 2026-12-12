/**
 * Satellite theme — real satellite/aerial imagery (Esri World Imagery, see
 * config.ts) with OpenStreetMap labels, borders and route numbers drawn on
 * top, like Google Maps "Satellite" view. The builder skips vector ground
 * fills and roads for this palette (the photo already shows them) and
 * draws the raster first, then flat buildings, 3D building extrusions
 * (from zoom 13.5, OSM heights ×1.5 — tilt with the 3D button), boundaries
 * and every label layer. Label colours are white with a dark halo so text
 * stays readable over any terrain. Route lines here are blue (MapController).
 */
import type { StyleSpecification } from 'maplibre-gl';
import { buildStyle, type Palette } from './builder';

export const SATELLITE_PALETTE: Palette = {
  id: 'satellite',
  name: 'Satellite',
  satellite: true,
  background: '#000000',
  landcover: '#33403a',
  landuse: '#3c4443',
  park: '#2f4a2f',
  water: '#0b3b4d',
  waterway: '#0b3b4d',
  building: '#9fb2bd',
  buildingOutline: '#6e8896',
  extrusion: '#aebfc7',
  extrusionOpacity: 0.96,
  building3dMinZoom: 13.5,
  buildingHeightScale: 1.5,
  roadMajor: '#ffffff',
  roadMinor: '#ffffff',
  roadPath: '#cccccc',
  roadHighway: '#ffe9a8',
  roadCasing: 'rgba(0,0,0,0.4)',
  rail: '#888888',
  boundaryCountry: '#ffffff',
  boundaryState: '#e8e8e8',
  label: '#ffffff',
  labelMinor: '#eef2f2',
  labelHalo: '#000000',
  labelHaloScale: 1.5,
  roadLabel: '#ffffff',
  routeLabel: '#ffffff',
  waterLabel: '#cfeeff',
  poi: null,
  sky: {
    'sky-color': '#000000',
    'horizon-color': '#000000',
    'fog-color': '#000000',
    'fog-ground-blend': 0.5,
    'horizon-fog-blend': 0.5,
    'sky-horizon-blend': 0.5,
    'atmosphere-blend': 0,
  },
};

/** Full MapLibre style JSON for the Satellite theme. */
export function satelliteStyle(lang: string): StyleSpecification {
  return buildStyle(SATELLITE_PALETTE, lang);
}
