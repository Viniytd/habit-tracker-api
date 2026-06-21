import { createTheme, type ThemeOptions } from '@mui/material/styles';
import { tokens, fontDisplay, fontBody, fontMono } from './tokens';

function buildTheme(mode: 'light' | 'dark') {
  const t = tokens[mode];

  const base: ThemeOptions = {
    palette: {
      mode,
      primary: {
        main: t.accent,
        light: t.accentBright,
        dark: mode === 'light' ? '#162E42' : '#A9CEEA',
        contrastText: mode === 'light' ? t.paperRaised : t.paperDeep,
      },
      secondary: {
        main: t.gold,
        light: mode === 'light' ? '#D4A85C' : '#EFCB7E',
        dark: mode === 'light' ? '#8C641F' : '#B2812E',
        contrastText: mode === 'light' ? t.paperRaised : t.ink,
      },
      background: {
        default: t.paper,
        paper: t.paperRaised,
      },
      text: {
        primary: t.ink,
        secondary: t.inkMuted,
      },
      error: {
        main: t.stamp,
      },
      divider: t.line,
    },
    typography: {
      fontFamily: fontBody,
      h1: { fontFamily: fontDisplay, fontWeight: 600, letterSpacing: '-0.01em' },
      h2: { fontFamily: fontDisplay, fontWeight: 600, letterSpacing: '-0.01em' },
      h3: { fontFamily: fontDisplay, fontWeight: 600 },
      h4: { fontFamily: fontDisplay, fontWeight: 600 },
      h5: { fontFamily: fontDisplay, fontWeight: 600 },
      h6: { fontFamily: fontDisplay, fontWeight: 600 },
      button: { fontFamily: fontBody, fontWeight: 600 },
      body1: { fontFamily: fontBody },
      body2: { fontFamily: fontBody },
      caption: { fontFamily: fontMono, letterSpacing: '0.03em' },
    },
    shape: {
      borderRadius: 10,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          '*:focus-visible': {
            outline: `2px solid ${t.gold}`,
            outlineOffset: 2,
          },
          '@media (prefers-reduced-motion: reduce)': {
            '*': {
              animationDuration: '0.001ms !important',
              transitionDuration: '0.001ms !important',
            },
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: 8,
            boxShadow: 'none',
            transition: 'transform 0.15s ease, box-shadow 0.15s ease',
          },
          contained: {
            boxShadow: `2px 2px 0 ${t.line}`,
            '&:hover': {
              boxShadow: `2px 2px 0 ${t.line}`,
              transform: 'translate(-1px, -1px)',
            },
            '&:active': {
              transform: 'translate(0, 0)',
              boxShadow: 'none',
            },
          },
          outlined: {
            borderWidth: 1.5,
            borderColor: t.ink,
            color: t.ink,
            '&:hover': {
              borderWidth: 1.5,
              borderColor: t.accent,
              backgroundColor: mode === 'light' ? 'rgba(42, 77, 110, 0.06)' : 'rgba(127, 178, 222, 0.08)',
            },
          },
          text: {
            '&:hover': { backgroundColor: 'transparent', textDecoration: 'underline' },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor: t.paperRaised,
            backgroundImage: 'none',
            border: `1px solid ${t.line}`,
            borderRadius: 12,
            boxShadow: mode === 'light' ? `3px 3px 0 ${t.line}` : '3px 3px 0 rgba(0,0,0,0.35)',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            backgroundColor: t.paperRaised,
            border: `1px solid ${t.line}`,
            borderRadius: 14,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontFamily: fontMono,
            fontWeight: 600,
            fontSize: '0.7rem',
            letterSpacing: '0.02em',
            borderRadius: 6,
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            '& fieldset': {
              borderColor: t.line,
            },
            '&:hover fieldset': {
              borderColor: t.inkMuted,
            },
            '&.Mui-focused fieldset': {
              borderColor: t.accent,
              borderWidth: 1.5,
            },
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            borderBottom: `1px solid ${t.line}`,
          },
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: {
            borderRadius: 4,
            height: 6,
            backgroundColor: t.line,
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: t.ink,
            color: t.paper,
            fontFamily: fontBody,
            fontSize: '0.75rem',
          },
        },
      },
    },
  };

  return createTheme(base);
}

export const getLightTheme = () => buildTheme('light');
export const getDarkTheme = () => buildTheme('dark');
