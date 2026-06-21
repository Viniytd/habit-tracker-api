import { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  IconButton,
  AppBar,
  Toolbar,
  CircularProgress,
  Tooltip,
} from '@mui/material';
import {
  Add as AddIcon,
  Logout as LogoutIcon,
  Settings as SettingsIcon,
  EmojiEvents as TrophyIcon,
  TrackChanges as TargetIcon,
  TrendingUp,
  Insights as InsightsIcon,
  AutoStories as JournalIcon,
} from '@mui/icons-material';
import { MuiHabitCard } from './MuiHabitCard';
import { MuiNewHabitModal } from './MuiNewHabitModal';
import { MuiHabitDetailModal } from './MuiHabitDetailModal';
import { MuiNotificationCenter } from './MuiNotificationCenter';
import { BrandMark } from './BrandMark';
import { StatLedgerTile } from './StatLedgerTile';
import { toast } from 'sonner';
import {
  listHabitos,
  listRegistros,
  listMetas,
  listCategorias,
  createHabito,
  updateHabito,
  deleteHabito,
  createRegistro,
  updateRegistro,
  upsertMeta,
  ensureCategoriaId,
  getCategoryVisual,
  buildDayMap,
  computeStreak,
  computeWeekProgress,
  computeMonthProgress,
  todayIso,
  todayKey,
  type HabitoApi,
  type RegistroApi,
  type MetaApi,
} from '../services/habits';
import {
  listNotificacoes,
  markNotificacaoAsRead,
  deleteNotificacao,
  ensureDailyReminder,
  notifyStreakMilestoneIfReached,
  type NotificacaoApi,
} from '../services/notifications';
import { getApiErrorMessage } from '../services/api';

interface User {
  id: number;
  email: string;
  name: string;
}

export interface Habit {
  id: string;
  habitoId: number;
  name: string;
  category: string;
  icon: string;
  color: string;
  streak: number;
  completedToday: boolean;
  weekProgress: boolean[];
  goal: number;
  currentProgress: number;
  monthProgress: { day: number; completed: boolean }[];
  registroHojeId: number | null;
  metaId: number | null;
  ativo: boolean;
}

interface MuiDashboardProps {
  user: User;
  onLogout: () => void;
  onOpenSettings: () => void;
  onOpenInsights: () => void;
}

/** Combina hábitos + registros + metas (vindos da API) em hábitos prontos para a UI. */
function buildHabitsViewModel(
  habitos: HabitoApi[],
  registros: RegistroApi[],
  metas: MetaApi[],
  categoriaNomeById: Map<number, string>
): Habit[] {
  return habitos
    .map((habito) => {
      const registrosDoHabito = registros.filter((r) => r.habitoId === habito.id);
      const dayMap = buildDayMap(registrosDoHabito);
      const registroHoje = dayMap.get(todayKey());
      const weekProgress = computeWeekProgress(dayMap);
      const categoryName = categoriaNomeById.get(habito.categoriaId) ?? 'Outro';
      const visual = getCategoryVisual(categoryName);
      const meta = metas.find((m) => m.habitoId === habito.id);
      const goal = meta?.valorObjetivo ?? 7;

      return {
        id: String(habito.id),
        habitoId: habito.id,
        name: habito.nome,
        category: categoryName,
        icon: visual.icon,
        color: visual.color,
        streak: computeStreak(dayMap),
        completedToday: registroHoje?.concluido ?? false,
        weekProgress,
        goal,
        currentProgress: weekProgress.filter(Boolean).length,
        monthProgress: computeMonthProgress(dayMap),
        registroHojeId: registroHoje?.id ?? null,
        metaId: meta?.id ?? null,
        ativo: habito.ativo,
      };
    })
    // hábitos ativos primeiro; pausados ficam ao final da lista
    .sort((a, b) => Number(b.ativo) - Number(a.ativo));
}

export function MuiDashboard({ user, onLogout, onOpenSettings, onOpenInsights }: MuiDashboardProps) {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showNewHabitModal, setShowNewHabitModal] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);
  const [notifications, setNotifications] = useState<NotificacaoApi[]>([]);

  const loadNotifications = async () => {
    try {
      const notifs = await listNotificacoes(user.id);
      setNotifications(notifs);
      return notifs;
    } catch {
      return [];
    }
  };

  const loadData = async () => {
    try {
      const [habitos, registros, metas, categorias] = await Promise.all([
        listHabitos(),
        listRegistros(),
        listMetas(),
        listCategorias(),
      ]);

      const idToNome = new Map(categorias.map((c) => [c.id, c.nome]));

      const meusHabitoIds = new Set(habitos.map((h) => h.id));
      const registrosDoUsuario = registros.filter((r) => meusHabitoIds.has(r.habitoId));
      const metasDoUsuario = metas.filter((m) => meusHabitoIds.has(m.habitoId));

      const viewModel = buildHabitsViewModel(habitos, registrosDoUsuario, metasDoUsuario, idToNome);
      setHabits(viewModel);

      // Lembrete diário: avisa sobre hábitos ativos ainda não concluídos hoje.
      const existingNotifs = await loadNotifications();
      const pendentes = viewModel
        .filter((h) => h.ativo && !h.completedToday)
        .map((h) => h.name);

      if (pendentes.length > 0) {
        await ensureDailyReminder(user.id, pendentes, existingNotifs);
        await loadNotifications();
      }
    } catch (error) {
      toast.error('Erro ao carregar hábitos', { description: getApiErrorMessage(error) });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggleHabit = async (id: string) => {
    const habit = habits.find((h) => h.id === id);
    if (!habit || !habit.ativo) return;

    const newCompletedToday = !habit.completedToday;
    const newStreak = newCompletedToday ? habit.streak + 1 : Math.max(0, habit.streak - 1);

    try {
      if (habit.registroHojeId) {
        await updateRegistro(habit.registroHojeId, newCompletedToday);
      } else {
        await createRegistro(habit.habitoId, todayIso(), newCompletedToday);
      }

      if (newCompletedToday) {
        toast.success(`${habit.icon} Hábito concluído!`, {
          description: `Continue assim! Você está em uma sequência de ${newStreak} dias.`,
        });
        await notifyStreakMilestoneIfReached(user.id, habit.name, newStreak);
        await loadNotifications();
      }

      await loadData();
    } catch (error) {
      toast.error('Não foi possível atualizar o hábito', { description: getApiErrorMessage(error) });
    }
  };

  const handleSaveHabit = async (data: {
    name: string;
    category: string;
    icon: string;
    color: string;
    goal: number;
  }) => {
    try {
      const categoriaId = await ensureCategoriaId(data.category);

      if (editingHabit) {
        await updateHabito(editingHabit.habitoId, {
          nome: data.name,
          descricao: `Hábito de ${data.category.toLowerCase()}`,
        });
        await upsertMeta(editingHabit.habitoId, editingHabit.metaId, data.goal);

        toast.success('Hábito atualizado!', {
          description: `${data.icon} ${data.name} foi salvo com sucesso.`,
        });
      } else {
        const habito = await createHabito({
          nome: data.name,
          descricao: `Hábito de ${data.category.toLowerCase()}`,
          frequencia: 'semanal',
          ativo: true,
          categoriaId,
          usuarioId: user.id,
        });

        // Cria a meta semanal; se falhar, o hábito continua existindo com meta padrão (7).
        try {
          await upsertMeta(habito.id, null, data.goal);
        } catch {
          // não bloqueia a criação do hábito
        }

        toast.success('Novo hábito criado!', {
          description: `${data.icon} ${data.name} foi adicionado aos seus hábitos.`,
        });
      }

      setEditingHabit(null);
      await loadData();
    } catch (error) {
      toast.error('Não foi possível salvar o hábito', { description: getApiErrorMessage(error) });
    }
  };

  const handleDeleteHabit = async (id: string) => {
    const habit = habits.find((h) => h.id === id);
    if (!habit) return;

    try {
      await deleteHabito(habit.habitoId);
      toast.success('Hábito excluído', {
        description: `${habit.icon} ${habit.name} foi removido.`,
      });
      await loadData();
    } catch (error) {
      toast.error('Não foi possível excluir o hábito', {
        description: getApiErrorMessage(
          error,
          'Verifique se não há registros vinculados a este hábito.'
        ),
      });
    }
  };

  const handleTogglePause = async (id: string) => {
    const habit = habits.find((h) => h.id === id);
    if (!habit) return;

    try {
      await updateHabito(habit.habitoId, { ativo: !habit.ativo });
      toast.success(habit.ativo ? 'Hábito pausado' : 'Hábito reativado', {
        description: `${habit.icon} ${habit.name}`,
      });
      setSelectedHabit(null);
      await loadData();
    } catch (error) {
      toast.error('Não foi possível alterar o hábito', { description: getApiErrorMessage(error) });
    }
  };

  const handleMarkAsRead = async (id: number) => {
    try {
      await markNotificacaoAsRead(id);
      await loadNotifications();
    } catch (error) {
      toast.error('Não foi possível atualizar a notificação', { description: getApiErrorMessage(error) });
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await Promise.all(notifications.filter((n) => !n.lida).map((n) => markNotificacaoAsRead(n.id)));
      await loadNotifications();
    } catch (error) {
      toast.error('Não foi possível atualizar as notificações', { description: getApiErrorMessage(error) });
    }
  };

  const handleDeleteNotification = async (id: number) => {
    try {
      await deleteNotificacao(id);
      await loadNotifications();
    } catch (error) {
      toast.error('Não foi possível excluir a notificação', { description: getApiErrorMessage(error) });
    }
  };

  const activeHabits = habits.filter((h) => h.ativo);
  const totalHabits = habits.length;
  const completedToday = activeHabits.filter((h) => h.completedToday).length;
  const averageStreak = Math.round(
    activeHabits.reduce((sum, h) => sum + h.streak, 0) / (activeHabits.length || 1)
  );
  const completionRate =
    activeHabits.length > 0 ? Math.round((completedToday / activeHabits.length) * 100) : 0;

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: 'background.default',
        backgroundImage: (t) =>
          `repeating-linear-gradient(to bottom, transparent, transparent 35px, ${t.palette.divider} 35px, ${t.palette.divider} 36px)`,
      }}
    >
      <AppBar position="static" color="transparent" elevation={0} sx={{ bgcolor: 'transparent' }}>
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexGrow: 1 }}>
            <BrandMark size={42} />
            <Box>
              <Typography variant="h6" sx={{ fontStyle: 'italic', lineHeight: 1.1 }}>
                Habbit Tracker
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Olá, {user.name}
              </Typography>
            </Box>
          </Box>
          <Tooltip title="Estatísticas">
            <IconButton onClick={onOpenInsights} color="primary">
              <InsightsIcon />
            </IconButton>
          </Tooltip>
          <MuiNotificationCenter
            notifications={notifications}
            onMarkAsRead={handleMarkAsRead}
            onMarkAllAsRead={handleMarkAllAsRead}
            onDelete={handleDeleteNotification}
          />
          <IconButton onClick={onOpenSettings} color="primary">
            <SettingsIcon />
          </IconButton>
          <IconButton onClick={onLogout} color="primary">
            <LogoutIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} sm={6} md={3}>
                <StatLedgerTile icon={<TrophyIcon fontSize="small" />} label="Total de Hábitos" value={totalHabits} />
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <StatLedgerTile
                  icon={<TargetIcon fontSize="small" />}
                  label="Concluídos Hoje"
                  value={`${completedToday}/${activeHabits.length}`}
                />
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <StatLedgerTile icon={<TrendingUp fontSize="small" />} label="Sequência Média" value={averageStreak} />
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <StatLedgerTile icon={<InsightsIcon fontSize="small" />} label="Taxa de Conclusão" value={`${completionRate}%`} />
              </Grid>
            </Grid>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h4" sx={{ fontStyle: 'italic' }}>
                Meus Hábitos
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => {
                  setEditingHabit(null);
                  setShowNewHabitModal(true);
                }}
              >
                Novo Hábito
              </Button>
            </Box>

            {habits.length === 0 ? (
              <Card sx={{ py: 10, textAlign: 'center' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                    <JournalIcon sx={{ fontSize: 56, color: 'text.secondary' }} />
                  </Box>
                  <Typography variant="h5" gutterBottom sx={{ fontStyle: 'italic' }}>
                    Sua caderneta está em branco
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                    Crie o primeiro hábito e comece a carimbar os dias.
                  </Typography>
                  <Button variant="contained" onClick={() => setShowNewHabitModal(true)}>
                    Criar Primeiro Hábito
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Grid container spacing={3}>
                {habits.map((habit) => (
                  <Grid item xs={12} sm={6} md={4} key={habit.id}>
                    <MuiHabitCard habit={habit} onToggle={handleToggleHabit} onClick={setSelectedHabit} />
                  </Grid>
                ))}
              </Grid>
            )}
          </>
        )}
      </Container>

      {(showNewHabitModal || editingHabit) && (
        <MuiNewHabitModal
          onClose={() => {
            setShowNewHabitModal(false);
            setEditingHabit(null);
          }}
          onSave={handleSaveHabit}
          editingHabit={
            editingHabit
              ? { name: editingHabit.name, category: editingHabit.category, goal: editingHabit.goal }
              : null
          }
        />
      )}

      {selectedHabit && (
        <MuiHabitDetailModal
          habit={selectedHabit}
          onClose={() => setSelectedHabit(null)}
          onDelete={handleDeleteHabit}
          onTogglePause={handleTogglePause}
          onEdit={(habit) => {
            setSelectedHabit(null);
            setEditingHabit(habit as Habit);
          }}
        />
      )}
    </Box>
  );
}
