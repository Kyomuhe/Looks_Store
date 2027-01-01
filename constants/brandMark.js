// Logo geometry, shared by components/Logo.jsx and scripts/generate-brand-assets.js.
// The hanger and the letters are all one wire: same stroke width, round caps.
export const LOGO_WIDTH = 300;
export const LOGO_HEIGHT = 165;
export const WIRE_WIDTH = 5;

const HOOK = 'M136 26 a14 14 0 1 1 20 12.6 c-4 2 -6 4.5 -6 9 V62';
const LEFT_SHOULDER = 'M150 62 L30 121 C17 128 20 140 34 140';
const RIGHT_SHOULDER = 'M150 62 L270 121 C283 128 280 140 266 140';

// The bottom bar is left open where the wordmark completes it.
export const HANGER_PATH = `${HOOK} ${LEFT_SHOULDER} H59 ${RIGHT_SHOULDER} H234`;
export const CLOSED_HANGER_PATH = `${HOOK} ${LEFT_SHOULDER} H266 ${RIGHT_SHOULDER}`;

export const WORDMARK_PATH = [
  'M59 140 V118 M59 125 a6.5 6.5 0 0 1 13 0 V140 M72 125 a6.5 6.5 0 0 1 13 0 V140', // m
  'M94 118 V131.5 a8.5 8.5 0 0 0 17 0 M111 118 V143 a8.5 8.5 0 0 1 -15.5 5', // y
  'M120 104 V140 H136', // L
  'M144 129 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0', // o
  'M173 129 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0', // o
  'M203 104 V140 M217 118 L203 131 M208.5 126.5 L218 140', // k
  'M239.5 121 C237.5 119 235 118 232.5 118 C228.5 118 226 120.5 226 123.3 C226 131 241 127 241 134.3 C241 138 237.5 140 233.5 140 C230 140 227.5 139 225.5 136.8', // s
].join(' ');

export const GRADIENT_LINE = { x1: 20, y1: 20, x2: 280, y2: 150 };
