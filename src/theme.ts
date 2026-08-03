export const colors = {
  primary: '#BA002B',
  primaryDark: '#92001F',
  primarySoft: '#FFDAD9',
  secondary: '#5E5E5E',
  secondarySoft: '#E1DFDF',
  pink: '#FA2D48',
  pinkSoft: '#FFE1E6',
  teal: '#595C61',
  tealSoft: '#E1E2E7',
  amber: '#F5A623',
  amberSoft: '#FEF1DC',
  background: '#F9F9F9',
  surface: '#FFFFFF',
  surfaceContainer: '#F3F3F3',
  text: '#1B1B1B',
  textMuted: '#5D3F3F',
  border: '#E6BDBC',
  success: '#12B76A',
  successSoft: '#E3FBEF',
  danger: '#BA1A1A',
  dangerSoft: '#FFDAD6',
  warning: '#F79009',
  warningSoft: '#FFF4E5',
  drawerBg: '#231316',
  drawerInactive: '#C7A9A8',
};

export const gradients = {
  hero: ['#FA2D48', '#92001F'] as const,
  sunset: ['#FA2D48', '#F5A623'] as const,
  ocean: ['#BA002B', '#5E5E5E'] as const,
  grape: ['#FA2D48', '#BA002B'] as const,
  header: ['#FA2D48', '#BA002B', '#92001F'] as const,
};

export const fonts = {
  display: 'HankenGrotesk_800ExtraBold',
  headline: 'HankenGrotesk_700Bold',
  headlineMedium: 'HankenGrotesk_600SemiBold',
  body: 'Inter_400Regular',
  bodyBold: 'Inter_700Bold',
  label: 'Inter_500Medium',
  labelBold: 'Inter_600SemiBold',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
};

export const shadow = {
  card: {
    boxShadow: '0px 4px 24px rgba(186, 0, 43, 0.06)',
    elevation: 3,
  },
  glow: {
    boxShadow: '0px 8px 28px rgba(250, 45, 72, 0.28)',
    elevation: 6,
  },
};
