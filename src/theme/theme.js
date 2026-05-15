import { createTheme, alpha } from '@mui/material/styles';

export const BLUE        = '#1D4ED8';   // primary blue
export const BLUE_DARK   = '#1E3A8A';   // dark blue
export const BLUE_MID    = '#0A1628';   // deep navy background
export const BLUE_LIGHT  = '#60A5FA';   // light blue
export const PURPLE_BG   = '#1E3A8A';
export const WHITE       = '#FFFFFF';
export const OFF_WHITE   = '#F4F6FB';
export const LIGHT_GRAY  = '#E8ECF4';
export const DARK_BG     = '#1A1A2E';
export const SLATE       = '#6B7A95';
export const TEXT_DARK   = '#1a1a2e';

// Keep these exports for any components still referencing old names
export const GOLD        = BLUE;
export const GOLD_LIGHT  = BLUE_LIGHT;
export const GOLD_PALE   = '#D4BCFF';
export const NAVY        = DARK_BG;
export const NAVY_MID    = BLUE_MID;
export const TEAL        = '#3B82F6';   // accent blue
export const TEAL_DARK   = '#1D4ED8';

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary:   { main: BLUE, light: BLUE_LIGHT, dark: BLUE_DARK, contrastText: WHITE },
    secondary: { main: '#3B82F6', light: '#60A5FA', dark: '#1D4ED8', contrastText: WHITE },
    background: { default: DARK_BG, paper: BLUE_MID },
    text: { primary: WHITE, secondary: SLATE },
    divider: alpha(BLUE, 0.25),
  },
  typography: {
    fontFamily: '"DM Sans", sans-serif',
    h1: { fontFamily: '"Playfair Display", serif', fontWeight: 900, lineHeight: 1.05 },
    h2: { fontFamily: '"Playfair Display", serif', fontWeight: 700, lineHeight: 1.15 },
    h3: { fontFamily: '"DM Serif Display", serif', fontWeight: 400, lineHeight: 1.2 },
    h4: { fontFamily: '"DM Serif Display", serif', fontWeight: 400 },
    h5: { fontFamily: '"DM Sans", sans-serif', fontWeight: 600 },
    h6: { fontFamily: '"DM Sans", sans-serif', fontWeight: 600 },
    subtitle1: { fontFamily: '"DM Sans", sans-serif', fontWeight: 300, letterSpacing: '0.08em' },
    button: { fontWeight: 600, textTransform: 'none', letterSpacing: '0.04em' },
    overline: { fontFamily: '"DM Sans", sans-serif', fontWeight: 600, letterSpacing: '0.2em', fontSize: '0.7rem' },
  },
  shape: { borderRadius: 4 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*': { boxSizing: 'border-box', margin: 0, padding: 0 },
        body: { overflowX: 'hidden', background: DARK_BG },
        '::-webkit-scrollbar': { width: 5 },
        '::-webkit-scrollbar-track': { background: DARK_BG },
        '::-webkit-scrollbar-thumb': { background: alpha(BLUE, 0.45), borderRadius: 3 },
        '::-webkit-scrollbar-thumb:hover': { background: alpha(BLUE, 0.7) },
        '::selection': { background: alpha(BLUE, 0.35), color: WHITE },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 50,
          padding: '10px 28px',
          fontSize: '0.85rem',
          fontWeight: 600,
          letterSpacing: '0.04em',
          textTransform: 'none',
          transition: 'all 0.3s ease',
        },
        containedPrimary: {
          background: BLUE,
          color: WHITE,
          boxShadow: `0 4px 20px ${alpha(BLUE, 0.4)}`,
          '&:hover': {
            background: BLUE_DARK,
            boxShadow: `0 8px 32px ${alpha(BLUE, 0.55)}`,
            transform: 'translateY(-2px)',
          },
        },
        outlinedPrimary: {
          borderColor: alpha(WHITE, 0.6),
          color: WHITE,
          '&:hover': {
            borderColor: WHITE,
            background: alpha(WHITE, 0.1),
          },
        },
        outlinedSecondary: {
          borderColor: alpha(WHITE, 0.5),
          color: WHITE,
          '&:hover': {
            borderColor: WHITE,
            background: alpha(WHITE, 0.08),
          },
        },
        containedSecondary: {
          background: '#3B82F6',
          color: WHITE,
          '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 28px ${alpha('#3B82F6', 0.45)}` },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: { root: { backgroundImage: 'none' } },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600, letterSpacing: '0.06em', fontSize: '0.72rem' },
      },
    },
  },
});