import { Platform } from 'react-native';

// Paleta inspirată din aplicația web (negru + auriu, fundal alb-calduț).
export const colors = {
  background: '#FAFAFA',
  surface: '#FFFFFF',
  black: '#000000',
  text: '#111111',
  textMuted: '#666666',
  textLight: '#999999',
  gold: '#D4AF37',
  goldSoft: '#F3E7C3',
  border: '#EAEAEA',
  sale: '#E63946',
  success: '#2E7D32',
  successBg: '#E8F5E9',
  overlay: 'rgba(0,0,0,0.55)',
};

// Titlurile folosesc un serif elegant (Cinzel în varianta web).
export const fonts = {
  heading: Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia' }),
  body: Platform.select({ ios: 'System', android: 'sans-serif', default: 'System' }),
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  xxxl: 40,
};

export const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  pill: 999,
};
