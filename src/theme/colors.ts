export const colors = {
  primary: '#2563EB',
  primaryLight: '#DBEAFE',
  primaryDark: '#1D4ED8',

  surface: '#FFFFFF',
  surfaceSubtle: '#F8FAFC',
  surfaceMuted: '#F1F5F9',

  border: '#E2E8F0',
  borderStrong: '#CBD5E1',

  text: '#0F172A',
  textSecondary: '#475569',
  textDisabled: '#94A3B8',
  textOnPrimary: '#FFFFFF',

  success: '#16A34A',
  successLight: '#DCFCE7',
  warning: '#D97706',
  warningLight: '#FEF3C7',
  error: '#DC2626',
  errorLight: '#FEE2E2',
  info: '#0284C7',
  infoLight: '#E0F2FE',

  draft: '#78716C',
  review: '#D97706',
  published: '#16A34A',

  tabBar: '#FFFFFF',
  tabBarBorder: '#E2E8F0',
  tabBarActive: '#2563EB',
  tabBarInactive: '#94A3B8',

  headerBackground: '#FFFFFF',
  headerBorder: '#E2E8F0',
  headerText: '#0F172A',

  backdrop: 'rgba(0,0,0,0.4)',
} as const;

export type ColorKey = keyof typeof colors;
