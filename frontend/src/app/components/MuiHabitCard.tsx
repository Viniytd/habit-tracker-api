import { Card, CardContent, Box, Typography, Chip } from '@mui/material';
import { PauseCircleOutline, TrackChanges as TargetIcon } from '@mui/icons-material';
import { PunchStrip } from './PunchStrip';
import { fontMono } from '../theme/tokens';

interface Habit {
  id: string;
  name: string;
  category: string;
  icon: string;
  color: string;
  streak: number;
  completedToday: boolean;
  weekProgress: boolean[];
  goal: number;
  currentProgress: number;
  ativo?: boolean;
}

interface MuiHabitCardProps {
  habit: Habit;
  onToggle: (id: string) => void;
  onClick: (habit: Habit) => void;
}

export function MuiHabitCard({ habit, onToggle, onClick }: MuiHabitCardProps) {
  const isPaused = habit.ativo === false;

  return (
    <Card
      sx={{
        cursor: 'pointer',
        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        opacity: isPaused ? 0.55 : 1,
        '&:hover': isPaused
          ? undefined
          : {
              transform: 'translateY(-3px)',
              boxShadow: (t) => `4px 5px 0 ${t.palette.divider}`,
            },
      }}
      onClick={() => onClick(habit)}
    >
      <CardContent sx={{ p: 2.5 }}>
        {/* Cabeçalho: medalhão da categoria + nome + selo de carimbar */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', minWidth: 0 }}>
            <Box
              sx={{
                width: 46,
                height: 46,
                borderRadius: '50%',
                border: `1.5px solid ${habit.color}`,
                bgcolor: `${habit.color}14`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.3rem',
                flexShrink: 0,
              }}
            >
              {habit.icon}
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                <Typography variant="h6" noWrap sx={{ fontSize: '1.05rem' }}>
                  {habit.name}
                </Typography>
                {isPaused && (
                  <Chip size="small" icon={<PauseCircleOutline />} label="Pausado" variant="outlined" />
                )}
              </Box>
              <Typography variant="body2" color="text.secondary">
                {habit.category}
              </Typography>
            </Box>
          </Box>

          {/* Botão de carimbar o dia */}
          <Box
            onClick={(e) => {
              e.stopPropagation();
              if (!isPaused) onToggle(habit.id);
            }}
            sx={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: isPaused ? 'default' : 'pointer',
              bgcolor: habit.completedToday ? habit.color : 'transparent',
              border: habit.completedToday ? 'none' : '1.5px dashed',
              borderColor: 'divider',
              transition: 'transform 0.15s ease',
              '&:hover': isPaused ? undefined : { transform: 'scale(1.08) rotate(-4deg)' },
            }}
          >
            {habit.completedToday ? (
              <Box component="span" sx={{ color: '#fff', fontSize: '1.1rem', lineHeight: 1 }}>
                ✓
              </Box>
            ) : (
              <Box component="span" sx={{ color: 'text.secondary', fontSize: '1rem', opacity: 0.6 }}>
                +
              </Box>
            )}
          </Box>
        </Box>

        {/* Sequência, estampada como número de ficha */}
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'baseline',
            gap: 0.75,
            mb: 2,
            px: 1.25,
            py: 0.5,
            borderRadius: 1.5,
            bgcolor: 'action.hover',
          }}
        >
          <Typography
            sx={{ fontFamily: fontMono, fontWeight: 700, fontSize: '1.1rem', color: habit.color }}
          >
            {habit.streak}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'none' }}>
            {habit.streak === 1 ? 'dia de sequência' : 'dias de sequência'}
          </Typography>
        </Box>

        {/* Assinatura visual: semana como cartão de carimbos */}
        <Box sx={{ mb: 2 }}>
          <PunchStrip progress={habit.weekProgress} color={habit.color} />
        </Box>

        {/* Meta semanal */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <TargetIcon sx={{ fontSize: 15, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">
              Meta semanal
            </Typography>
          </Box>
          <Typography sx={{ fontFamily: fontMono, fontWeight: 600, fontSize: '0.85rem' }}>
            {habit.currentProgress}/{habit.goal}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
