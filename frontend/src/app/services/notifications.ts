import { api } from './api';

export interface NotificacaoApi {
  id: number;
  mensagem: string;
  dataEnvio: string;
  lida: boolean;
  usuarioId: number;
}

/**
 * GET /notificacoes retorna as notificações de TODOS os usuários (o backend
 * não filtra por usuário), então filtramos no cliente pelo usuarioId logado.
 */
export async function listNotificacoes(usuarioId: number): Promise<NotificacaoApi[]> {
  const { data } = await api.get<NotificacaoApi[]>('/notificacoes');
  return data
    .filter((n) => n.usuarioId === usuarioId)
    .sort((a, b) => new Date(b.dataEnvio).getTime() - new Date(a.dataEnvio).getTime());
}

export async function createNotificacao(usuarioId: number, mensagem: string): Promise<NotificacaoApi> {
  const { data } = await api.post<NotificacaoApi>('/notificacoes', { mensagem, usuarioId });
  return data;
}

export async function markNotificacaoAsRead(id: number): Promise<NotificacaoApi> {
  const { data } = await api.put<NotificacaoApi>(`/notificacoes/${id}`, { lida: true });
  return data;
}

export async function deleteNotificacao(id: number): Promise<void> {
  await api.delete(`/notificacoes/${id}`);
}

const REMINDER_PREFIX = '📋 Lembrete:';

/**
 * Cria (no máximo uma vez por dia) uma notificação avisando quais hábitos
 * ativos ainda não foram concluídos hoje. Evita duplicar se já existir uma
 * notificação de lembrete criada hoje.
 */
export async function ensureDailyReminder(
  usuarioId: number,
  pendingHabitNames: string[],
  existingNotificacoes: NotificacaoApi[]
): Promise<void> {
  if (pendingHabitNames.length === 0) return;

  const today = new Date().toDateString();
  const alreadyRemindedToday = existingNotificacoes.some(
    (n) => n.mensagem.startsWith(REMINDER_PREFIX) && new Date(n.dataEnvio).toDateString() === today
  );
  if (alreadyRemindedToday) return;

  const lista = pendingHabitNames.slice(0, 3).join(', ');
  const extra = pendingHabitNames.length > 3 ? ` e mais ${pendingHabitNames.length - 3}` : '';

  await createNotificacao(
    usuarioId,
    `${REMINDER_PREFIX} você ainda não marcou ${lista}${extra} hoje.`
  );
}

const MILESTONES = [3, 7, 14, 21, 30, 60, 100, 200, 365];

/** Cria uma notificação de comemoração quando um hábito atinge uma sequência marcante. */
export async function notifyStreakMilestoneIfReached(
  usuarioId: number,
  habitName: string,
  streak: number
): Promise<void> {
  if (!MILESTONES.includes(streak)) return;

  await createNotificacao(
    usuarioId,
    `🔥 Você atingiu uma sequência de ${streak} dias em "${habitName}". Continue assim!`
  );
}
