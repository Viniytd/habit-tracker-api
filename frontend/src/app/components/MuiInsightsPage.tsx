import { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  IconButton,
  AppBar,
  Toolbar,
  CircularProgress,
  useTheme,
} from '@mui/material';
import {
  ArrowBack,
  EmojiEvents as TrophyIcon,
  Whatshot as FireIcon,
  TrackChanges as TargetIcon,
  Insights as InsightsIcon,
  AutoStories as JournalIcon,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { toast } from 'sonner';
import {
  listHabitos,
  listRegistros,
  listCategorias,
  buildDayMap,
  computeStreak,
  computeLongestStreakEver,
  computeCompletionRate,
  computeDailyTrend,
  getCategoryVisual,
  type HabitoApi,
} from '../services/habits';
import { getApiErrorMessage } from '../services/api';
import { StatLedgerTile } from './StatLedgerTile';

interface User {
  id: number;
  email: string;
  name: string;
}

interface MuiInsightsPageProps {
  user: User;
  onBack: () => void;
}

interface HabitStat {
  id: number;
  nome: string;
  icon: string;
  color: string;
  completionRate: number;
  currentStreak: number;
  longestStreak: number;
}

export function MuiInsightsPage({ onBack }: MuiInsightsPageProps) {
  const theme = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const [habitos, setHabitos] = useState<HabitoApi[]>([]);
  const [habitStats, setHabitStats] = useState<HabitStat[]>([]);
  const [dailyTrend, setDailyTrend] = useState<{ label: string; taxa: number }[]>([]);
  const [categoryBreakdown, setCategoryBreakdown] = useState<{ name: string; value: number; color: string }[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const [habitosData, registros, categorias] = await Promise.all([
          listHabitos(),
          listRegistros(),
          listCategorias(),
        ]);

        setHabitos(habitosData);

        const idToNome = new Map(categorias.map((c) => [c.id, c.nome]));
        const meusHabitoIds = new Set(habitosData.map((h) => h.id));
        const registrosDoUsuario = registros.filter((r) => meusHabitoIds.has(r.habitoId));

        const dayMaps = habitosData.map((h) =>
          buildDayMap(registrosDoUsuario.filter((r) => r.habitoId === h.id))
        );

        const stats: HabitStat[] = habitosData.map((h, i) => {
          const visual = getCategoryVisual(idToNome.get(h.categoriaId) ?? 'Outro');
          return {
            id: h.id,
            nome: h.nome,
            icon: visual.icon,
            color: visual.color,
            completionRate: computeCompletionRate(dayMaps[i], 30),
            currentStreak: computeStreak(dayMaps[i]),
            longestStreak: computeLongestStreakEver(dayMaps[i]),
          };
        });
        setHabitStats(stats.sort((a, b) => b.completionRate - a.completionRate));

        const trend = computeDailyTrend(dayMaps, habitosData.length, 14);
        setDailyTrend(
          trend.map((t) => ({
            label: t.label,
            taxa: t.total > 0 ? Math.round((t.concluidos / t.total) * 100) : 0,
          }))
        );

        const categoryCounts = new Map<string, number>();
        habitosData.forEach((h) => {
          const nome = idToNome.get(h.categoriaId) ?? 'Outro';
          categoryCounts.set(nome, (categoryCounts.get(nome) ?? 0) + 1);
        });
        setCategoryBreakdown(
          [...categoryCounts.entries()].map(([name, value]) => ({
            name,
            value,
            color: getCategoryVisual(name).color,
          }))
        );
      } catch (error) {
        toast.error('Erro ao carregar estatísticas', { description: getApiErrorMessage(error) });
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const totalHabits = habitos.length;
  const bestCurrentStreak = habitStats.reduce((max, h) => Math.max(max, h.currentStreak), 0);
  const longestStreakEver = habitStats.reduce((max, h) => Math.max(max, h.longestStreak), 0);
  const averageCompletionRate = totalHabits
    ? Math.round(habitStats.reduce((sum, h) => sum + h.completionRate, 0) / totalHabits)
    : 0;

  const gridStroke = theme.palette.divider;
  const accent = theme.palette.primary.main;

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
          <IconButton onClick={onBack} edge="start" color="primary">
            <ArrowBack />
          </IconButton>
          <Typography variant="h5" sx={{ ml: 2, fontStyle: 'italic' }}>
            Estatísticas
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
            <CircularProgress />
          </Box>
        ) : totalHabits === 0 ? (
          <Card sx={{ py: 10, textAlign: 'center' }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                <JournalIcon sx={{ fontSize: 56, color: 'text.secondary' }} />
              </Box>
              <Typography variant="h5" gutterBottom sx={{ fontStyle: 'italic' }}>
                Ainda não há dados suficientes
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Crie hábitos e marque suas conclusões para ver suas estatísticas aqui.
              </Typography>
            </CardContent>
          </Card>
        ) : (
          <>
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} sm={6} md={3}>
                <StatLedgerTile icon={<TargetIcon fontSize="small" />} label="Hábitos" value={totalHabits} />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <StatLedgerTile
                  icon={<FireIcon fontSize="small" />}
                  label="Maior Sequência Atual"
                  value={bestCurrentStreak}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <StatLedgerTile
                  icon={<TrophyIcon fontSize="small" />}
                  label="Recorde de Sequência"
                  value={longestStreakEver}
                  color={theme.palette.mode === 'light' ? '#B2812E' : '#E0B452'}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <StatLedgerTile
                  icon={<InsightsIcon fontSize="small" />}
                  label="Taxa Média (30 dias)"
                  value={`${averageCompletionRate}%`}
                />
              </Grid>
            </Grid>

            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Card>
                  <CardContent>
                    <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: '0.06em' }}>
                      Taxa de conclusão — últimos 14 dias
                    </Typography>
                    <Box sx={{ width: '100%', height: 280, mt: 1 }}>
                      <ResponsiveContainer>
                        <LineChart data={dailyTrend}>
                          <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                          <XAxis dataKey="label" fontSize={11} stroke={gridStroke} />
                          <YAxis domain={[0, 100]} fontSize={11} unit="%" stroke={gridStroke} />
                          <RechartsTooltip formatter={(value: number) => [`${value}%`, 'Conclusão']} />
                          <Line
                            type="monotone"
                            dataKey="taxa"
                            stroke={accent}
                            strokeWidth={3}
                            dot={{ r: 3, fill: accent }}
                            name="Conclusão"
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12}>
                <Card>
                  <CardContent>
                    <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: '0.06em' }}>
                      Hábitos por categoria
                    </Typography>
                    <Box sx={{ width: '100%', maxWidth: 460, height: 380, mx: 'auto', mt: 1 }}>
                      <ResponsiveContainer>
                        <PieChart margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
                          <Pie
                            data={categoryBreakdown}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="46%"
                            outerRadius="72%"
                            label={(entry) => entry.name}
                          >
                            {categoryBreakdown.map((entry) => (
                              <Cell key={entry.name} fill={entry.color} />
                            ))}
                          </Pie>
                          <RechartsTooltip />
                          <Legend wrapperStyle={{ paddingTop: 16 }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12}>
                <Card>
                  <CardContent>
                    <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: '0.06em' }}>
                      Taxa de conclusão por hábito (últimos 30 dias)
                    </Typography>
                    <Box sx={{ width: '100%', height: Math.max(220, habitStats.length * 50), mt: 1 }}>
                      <ResponsiveContainer>
                        <BarChart data={habitStats} layout="vertical" margin={{ left: 24 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                          <XAxis type="number" domain={[0, 100]} unit="%" fontSize={11} stroke={gridStroke} />
                          <YAxis type="category" dataKey="nome" width={140} fontSize={11} stroke={gridStroke} />
                          <RechartsTooltip formatter={(value: number) => [`${value}%`, 'Conclusão']} />
                          <Bar dataKey="completionRate" radius={[0, 6, 6, 0]}>
                            {habitStats.map((h) => (
                              <Cell key={h.id} fill={h.color} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </>
        )}
      </Container>
    </Box>
  );
}
