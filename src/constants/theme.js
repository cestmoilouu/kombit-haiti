// Kombit theme - inspired by the Haitian flag
// Blue (#00209F), Red (#D21034), and warm accents

export const colors = {
  primary: '#00209F',        // Haitian flag blue
  primaryDark: '#001870',
  primaryLight: '#3B5FD9',
  accent: '#D21034',         // Haitian flag red
  accentDark: '#A0001E',

  // Service colors
  taptap: '#F5A623',         // Bright orange - taptap signature
  moto: '#7B61FF',           // Purple - moto-taxi
  taxi: '#FFC32B',           // Yellow - taxi
  food: '#E74C3C',           // Red - food
  rental: '#16A085',         // Teal - rentals

  // UI
  background: '#F7F8FA',
  surface: '#FFFFFF',
  text: '#1A1A2E',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  border: '#E5E7EB',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  overlay: 'rgba(0, 0, 0, 0.5)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radii = {
  sm: 6,
  md: 12,
  lg: 18,
  xl: 24,
  full: 999,
};

export const typography = {
  h1: { fontSize: 28, fontWeight: '700', color: colors.text },
  h2: { fontSize: 22, fontWeight: '700', color: colors.text },
  h3: { fontSize: 18, fontWeight: '600', color: colors.text },
  body: { fontSize: 15, color: colors.text },
  bodySmall: { fontSize: 13, color: colors.textSecondary },
  caption: { fontSize: 11, color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.6 },
  button: { fontSize: 16, fontWeight: '600' },
};

export const shadows = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  modal: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 12,
  },
};

export default { colors, spacing, radii, typography, shadows };
