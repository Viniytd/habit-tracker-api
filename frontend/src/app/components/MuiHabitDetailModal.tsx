import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  IconButton,
  Grid,
  Chip,
} from '@mui/material';
import {
  Close as CloseIcon,
  TrendingUp,
  TrackChanges as TargetIcon,
  CalendarMonth as CalendarIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  PauseCircleOutline,
  PlayCircleOutline,
} from '@mui/icons-material';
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
  monthProgress?: { day: number; completed: boolean; isFuture?: boolean }[];
  ativo?: boolean;
}

interface MuiHabitDetailModalProps {
  habit: Habit;
  onClose: () => void;
  onDelete: (id: string) => void;
  onEdit: (habit: Habit) => void;
  onTogglePause: (id: string) => void;
}

function StatTile({
  icon,
  label,
  value,
  caption,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  caption: string;
  color: string;
}) {
  return (
    <Box
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        p: 2,
        height: '100%',
        bgcolor: 'action.hover',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, color }}>
        {icon}
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
      </Box>
      <Typography sx={{ fontFamily: fontMono, fontWeight: 700, fontSize: '2rem', color, lineHeight: 1 }}>
        {value}
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'none' }}>
        {caption}
      </Typography>
    </Box>
  );
}

export function MuiHabitDetailModal({
  habit,
  onClose,
  onDelete,
  onEdit,
  onTogglePause,
}: MuiHabitDetailModalProps) {
  const isPaused = habit.ativo === false;
  const monthProgress = habit.monthProgress || generateMonthProgress();
  const elapsedDays = monthProgress.filter((d) => !d.isFuture);
  const completedDays = elapsedDays.filter((d) => d.completed).length;
  const totalDays = elapsedDays.length;
  const completionRate = totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0;

  const today = new Date();
  const firstWeekdayOffset = new Date(today.getFullYear(), today.getMonth(), 1).getDay();

  return (
    <Dialog open onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ pb: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                border: `1.5px solid ${habit.color}`,
                bgcolor: `${habit.color}14`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.8rem',
                flexShrink: 0,
              }}
            >
              {habit.icon}
            </Box>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                <Typography variant="h5">{habit.name}</Typography>
                {isPaused && (
                  <Chip size="small" label="Pausado" icon={<PauseCircleOutline />} variant="outlined" />
                )}
              </Box>
              <Typography variant="body2" color="text.secondary">
                {habit.category}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <IconButton onClick={() => onEdit(habit)} title="Editar hábito">
              <EditIcon fontSize="small" />
            </IconButton>
            <IconButton onClick={onClose}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>
      </DialogTitle>

      <DialogContent>
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={4}>
            <StatTile
              icon={<TrendingUp fontSize="small" />}
              label="Sequência"
              value={habit.streak}
              caption="dias seguidos"
              color={habit.color}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <StatTile
              icon={<TargetIcon fontSize="small" />}
              label="Progresso"
              value={`${completionRate}%`}
              caption="no mês"
              color={habit.color}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <StatTile
              icon={<CalendarIcon fontSize="small" />}
              label="Meta semanal"
              value={`${habit.currentProgress}/${habit.goal}`}
              caption="esta semana"
              color={habit.color}
            />
          </Grid>
        </Grid>

        <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: '0.08em' }}>
          Calendário do mês
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            gap: 0.75,
            mt: 1,
          }}
        >
          {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((day, i) => (
            <Typography
              key={i}
              variant="caption"
              textAlign="center"
              display="block"
              fontWeight={600}
              color="text.secondary"
            >
              {day}
            </Typography>
          ))}

          {/* espaços vazios antes do dia 1, para alinhar com o dia da semana certo */}
          {Array.from({ length: firstWeekdayOffset }).map((_, i) => <Box key={`blank-${i}`} />)}

          {monthProgress.map((day) => (
            <Box
              key={day.day}
              sx={{
                aspectRatio: '1',
                borderRadius: 1.5,
                bgcolor: day.completed ? habit.color : 'transparent',
                border: day.completed ? 'none' : '1.5px dashed',
                borderColor: day.isFuture ? 'transparent' : 'divider',
                color: day.completed ? '#fff' : 'text.secondary',
                opacity: day.isFuture ? 0.35 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: fontMono,
                fontSize: '0.75rem',
                fontWeight: 600,
              }}
            >
              {day.day}
            </Box>
          ))}
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, justifyContent: 'space-between' }}>
        <Button
          onClick={() => {
            if (confirm('Tem certeza que deseja excluir este hábito?')) {
              onDelete(habit.id);
              onClose();
            }
          }}
          color="error"
          startIcon={<DeleteIcon />}
        >
          Excluir
        </Button>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            onClick={() => onTogglePause(habit.id)}
            variant="outlined"
            startIcon={isPaused ? <PlayCircleOutline /> : <PauseCircleOutline />}
          >
            {isPaused ? 'Reativar' : 'Pausar'}
          </Button>
          <Button onClick={onClose} variant="contained">
            Fechar
          </Button>
        </Box>
      </DialogActions>
    </Dialog>
  );
}

function generateMonthProgress() {
  const now = new Date();
  const todayDate = now.getDate();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const days = [];
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({
      day: i,
      completed: i <= todayDate && Math.random() > 0.3,
      isFuture: i > todayDate,
    });
  }
  return days;
}
