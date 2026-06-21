import { Card, CardContent, Box, Typography } from '@mui/material';
import { fontMono } from '../theme/tokens';

interface StatLedgerTileProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color?: string;
}

/**
 * Ficha de estatística no estilo "ficha de caderneta": rótulo discreto em
 * cima, número grande em monoespaçada (como um carimbo numerado) embaixo.
 */
export function StatLedgerTile({ icon, label, value, color }: StatLedgerTileProps) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5, color: color ?? 'text.secondary' }}>
          {icon}
          <Typography variant="body2" color="text.secondary">
            {label}
          </Typography>
        </Box>
        <Typography
          sx={{
            fontFamily: fontMono,
            fontWeight: 700,
            fontSize: '2.1rem',
            color: color ?? 'primary.main',
            lineHeight: 1,
          }}
        >
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}
