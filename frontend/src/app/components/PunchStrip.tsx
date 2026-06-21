import { Box, Tooltip } from '@mui/material';
import { fontMono } from '../theme/tokens';

interface PunchStripProps {
  /** 7 valores, do mais antigo (6 dias atrás) ao mais recente (hoje). */
  progress: boolean[];
  color: string;
  size?: number;
}

function lastNDaysLabels(n: number): string[] {
  const labels: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    labels.push(d.toLocaleDateString('pt-BR', { weekday: 'narrow' }).toUpperCase());
  }
  return labels;
}

/**
 * A semana representada como um cartão de carimbos perfurado — a metáfora
 * central do app: cada dia concluído é um carimbo cravado; um buraco vazio
 * é um dia em aberto. O dia de hoje ganha um anel de destaque.
 */
export function PunchStrip({ progress, color, size = 26 }: PunchStripProps) {
  const labels = lastNDaysLabels(progress.length);
  const todayIndex = progress.length - 1;

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          borderBottom: '1.5px dashed',
          borderColor: 'divider',
          pb: 0.75,
          mb: 0.75,
        }}
      >
        {labels.map((label, i) => (
          <Box
            key={i}
            sx={{
              width: size,
              textAlign: 'center',
              fontFamily: fontMono,
              fontSize: '0.6rem',
              fontWeight: 600,
              color: i === todayIndex ? color : 'text.secondary',
              opacity: i === todayIndex ? 1 : 0.65,
            }}
          >
            {label}
          </Box>
        ))}
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        {progress.map((done, i) => {
          const isToday = i === todayIndex;
          return (
            <Tooltip key={i} title={isToday ? 'Hoje' : ''} disableHoverListener={!isToday}>
              <Box
                sx={{
                  width: size,
                  height: size,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  bgcolor: done ? color : 'transparent',
                  border: done ? 'none' : '1.5px solid',
                  borderColor: done ? 'transparent' : color,
                  opacity: done ? 1 : 0.45,
                  boxShadow: isToday
                    ? `0 0 0 2px ${done ? `${color}55` : 'transparent'}, 0 0 0 3px ${color}`
                    : 'none',
                  position: 'relative',
                  transition: 'transform 0.15s ease',
                }}
              >
                {done && (
                  <Box
                    component="span"
                    sx={{
                      width: '34%',
                      height: '34%',
                      borderRadius: '50%',
                      bgcolor: 'rgba(255,255,255,0.55)',
                    }}
                  />
                )}
              </Box>
            </Tooltip>
          );
        })}
      </Box>
    </Box>
  );
}
