import { TextStyle } from 'react-native';

export const fontSize = {
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  '2xl': 28,
  '3xl': 34,
} as const;

export const fontWeight: Record<string, TextStyle['fontWeight']> = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
};

export const lineHeight = {
  tight: 1.2,
  snug: 1.375,
  normal: 1.5,
  relaxed: 1.625,
} as const;

export const typography = {
  h1: { fontSize: fontSize['3xl'], fontWeight: fontWeight.bold, lineHeight: fontSize['3xl'] * lineHeight.tight } satisfies TextStyle,
  h2: { fontSize: fontSize['2xl'], fontWeight: fontWeight.bold, lineHeight: fontSize['2xl'] * lineHeight.tight } satisfies TextStyle,
  h3: { fontSize: fontSize.xl, fontWeight: fontWeight.semibold, lineHeight: fontSize.xl * lineHeight.snug } satisfies TextStyle,
  h4: { fontSize: fontSize.lg, fontWeight: fontWeight.semibold, lineHeight: fontSize.lg * lineHeight.snug } satisfies TextStyle,
  bodyLarge: { fontSize: fontSize.md, fontWeight: fontWeight.regular, lineHeight: fontSize.md * lineHeight.normal } satisfies TextStyle,
  body: { fontSize: fontSize.base, fontWeight: fontWeight.regular, lineHeight: fontSize.base * lineHeight.normal } satisfies TextStyle,
  bodySmall: { fontSize: fontSize.sm, fontWeight: fontWeight.regular, lineHeight: fontSize.sm * lineHeight.normal } satisfies TextStyle,
  caption: { fontSize: fontSize.xs, fontWeight: fontWeight.regular, lineHeight: fontSize.xs * lineHeight.normal } satisfies TextStyle,
  label: { fontSize: fontSize.sm, fontWeight: fontWeight.medium, lineHeight: fontSize.sm * lineHeight.snug } satisfies TextStyle,
  button: { fontSize: fontSize.base, fontWeight: fontWeight.semibold, lineHeight: fontSize.base * lineHeight.tight } satisfies TextStyle,
} as const;
