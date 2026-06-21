import { Box } from '@mui/material';
import { fontDisplay } from '../theme/tokens';

interface BrandMarkProps {
  size?: number;
}

/**
 * Marca do app: um selo circular, como um carimbo de papelaria/correios,
 * com o monograma "H" em itálico serifado. Substitui o ícone de
 * "sparkles" genérico nos cabeçalhos e telas de autenticação.
 */
export function BrandMark({ size = 48 }: BrandMarkProps) {
  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: '50%',
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        flexShrink: 0,
        boxShadow: (theme) =>
          `inset 0 0 0 ${Math.max(2, size * 0.04)}px ${
            theme.palette.mode === 'light' ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.18)'
          }`,
        '&::after': {
          content: '""',
          position: 'absolute',
          inset: size * 0.08,
          borderRadius: '50%',
          border: '1px dashed currentColor',
          opacity: 0.35,
        },
      }}
    >
      <Box
        component="span"
        sx={{
          fontFamily: fontDisplay,
          fontWeight: 700,
          fontStyle: 'italic',
          fontSize: size * 0.46,
          lineHeight: 1,
          transform: 'translateY(-1px)',
        }}
      >
        H
      </Box>
    </Box>
  );
}
