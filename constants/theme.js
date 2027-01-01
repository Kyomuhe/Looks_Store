// Single source of truth for color, spacing and shadow tokens.
// The brand palette is one pink -> purple ramp: use `gradient` for real
// gradients (logo, FAB, primary actions) and `accent` as the one flat
// mid-tone stand-in everywhere a gradient isn't practical.
export const colors = {
  pink: '#ec4899',
  accent: '#d946ef',
  purple: '#a855f7',

  background: '#fdf2f8',
  surface: '#ffffff',
  surfaceTint: '#f3e8ff',

  text: {
    primary: '#1f2937',
    secondary: '#6b7280',
    muted: '#9ca3af',
    inverse: '#ffffff',
  },

  border: '#f3e8ff',
};

export const gradient = {
  brand: [colors.pink, colors.purple],
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
};

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  round: 999,
};

export const typography = {
  title: { fontSize: 34, fontWeight: 'bold', color: colors.purple },
  heading: { fontSize: 20, fontWeight: 'bold', color: colors.text.primary },
  subtitle: { fontSize: 16, color: colors.text.secondary },
  body: { fontSize: 16, color: colors.text.primary },
  label: { fontSize: 13, color: colors.text.secondary },
};

export const shadows = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  fab: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
};

const theme = { colors, gradient, spacing, radii, typography, shadows };
export default theme;
