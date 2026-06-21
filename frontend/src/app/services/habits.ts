import { api } from './api';

// ---------------------------------------------------------------------------
// Tipos que refletem exatamente o schema.prisma do backend
// ---------------------------------------------------------------------------

export interface CategoriaApi {
  id: number;
  nome: string;
}

export interface HabitoApi {
  id: number;
  nome: string;
  descricao: string;
  frequencia: string;
  ativo: boolean;
  usuarioId: number;
  categoriaId: number;
}

export interface RegistroApi {
  id: number;
  data: string; // ISO date-time
  concluido: boolean;
  habitoId: number;
}

export interface MetaApi {
  id: number;
  descricao: string;
  valorObjetivo: number;
  dataLimite: string;
  habitoId: number;
}

// ---------------------------------------------------------------------------
// Categorias visuais (ícone/cor) — o backend só guarda o nome da categoria,
// então o restante do "estilo" vive só no frontend, igual ao protótipo original.
// ---------------------------------------------------------------------------

// As cores/ícones de categoria vivem no sistema de design (tema visual);
// re-exportados aqui para manter compatibilidade com quem já importa daqui.
export { CATEGORY_PRESETS, getCategoryVisual } from '../theme/tokens';

// ---------------------------------------------------------------------------
// Categorias
// ---------------------------------------------------------------------------

export async function listCategorias(): Promise<CategoriaApi[]> {
  const { data } = await api.get<CategoriaApi[]>('/categorias');
  return data;
}

/** Procura uma categoria pelo nome; cria automaticamente se não existir. */
export async function ensureCategoriaId(nome: string): Promise<number> {
  const categorias = await listCategorias();
  const found = categorias.find((c) => c.nome.toLowerCase() === nome.toLowerCase());
  if (found) return found.id;

  const { data } = await api.post<CategoriaApi>('/categorias', { nome });
  return data.id;
}

// ---------------------------------------------------------------------------
// Hábitos (GET já vem filtrado pelo usuário logado, conforme o backend)
// ---------------------------------------------------------------------------

export async function listHabitos(): Promise<HabitoApi[]> {
  const { data } = await api.get<HabitoApi[]>('/habitos');
  return data;
}

export interface CreateHabitoInput {
  nome: string;
  descricao: string;
  frequencia: string;
  ativo: boolean;
  categoriaId: number;
  usuarioId: number;
}

/**
 * O backend exige `usuarioId` no corpo (validação de schema), mas o
 * controller sempre sobrescreve esse valor pelo usuário autenticado no
 * token — ou seja, o valor enviado aqui é só para passar a validação,
 * não é possível criar um hábito para outro usuário.
 */
export async function createHabito(payload: CreateHabitoInput): Promise<HabitoApi> {
  const { data } = await api.post<HabitoApi>('/habitos', payload);
  return data;
}

export async function deleteHabito(id: number): Promise<void> {
  await api.delete(`/habitos/${id}`);
}

export interface UpdateHabitoInput {
  nome?: string;
  descricao?: string;
  frequencia?: string;
  ativo?: boolean;
}

/** Atualiza dados do hábito (nome, descrição, frequência) e/ou pausa/reativa (`ativo`). */
export async function updateHabito(id: number, payload: UpdateHabitoInput): Promise<HabitoApi> {
  const { data } = await api.put<HabitoApi>(`/habitos/${id}`, payload);
  return data;
}

// ---------------------------------------------------------------------------
// Metas (1 meta por hábito - usada como "meta semanal")
// ---------------------------------------------------------------------------

export async function listMetas(): Promise<MetaApi[]> {
  const { data } = await api.get<MetaApi[]>('/metas');
  return data;
}

export async function createMeta(habitoId: number, valorObjetivo: number): Promise<MetaApi> {
  const dataLimite = new Date();
  dataLimite.setDate(dataLimite.getDate() + 7);

  const { data } = await api.post<MetaApi>('/metas', {
    descricao: `Meta semanal (${valorObjetivo} dias)`,
    valorObjetivo,
    dataLimite: dataLimite.toISOString(),
    habitoId,
  });
  return data;
}

/** Atualiza o valor de uma meta já existente (ex: ao editar a meta semanal de um hábito). */
export async function updateMetaValor(id: number, valorObjetivo: number): Promise<MetaApi> {
  const { data } = await api.put<MetaApi>(`/metas/${id}`, {
    valorObjetivo,
    descricao: `Meta semanal (${valorObjetivo} dias)`,
  });
  return data;
}

/** Cria a meta se o hábito ainda não tiver uma, ou atualiza o valor se já tiver. */
export async function upsertMeta(
  habitoId: number,
  metaIdExistente: number | null,
  valorObjetivo: number
): Promise<MetaApi> {
  if (metaIdExistente) {
    return updateMetaValor(metaIdExistente, valorObjetivo);
  }
  return createMeta(habitoId, valorObjetivo);
}

// ---------------------------------------------------------------------------
// Registros de hábito (check-in diário)
// ---------------------------------------------------------------------------

export async function listRegistros(): Promise<RegistroApi[]> {
  const { data } = await api.get<RegistroApi[]>('/registros');
  return data;
}

export async function createRegistro(habitoId: number, data: string, concluido: boolean): Promise<RegistroApi> {
  const { data: registro } = await api.post<RegistroApi>('/registros', { habitoId, data, concluido });
  return registro;
}

export async function updateRegistro(id: number, concluido: boolean): Promise<RegistroApi> {
  const { data } = await api.put<RegistroApi>(`/registros/${id}`, { concluido });
  return data;
}

// ---------------------------------------------------------------------------
// Helpers de data / cálculo de sequência (streak), semana e mês
// ---------------------------------------------------------------------------

/** Retorna a data (yyyy-mm-dd) no fuso local, sem hora. */
export function dayKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function todayKey(): string {
  return dayKey(new Date());
}

/** ISO (meia-noite UTC) representando "hoje", usado para criar/atualizar registros. */
export function todayIso(): string {
  return new Date(`${todayKey()}T00:00:00.000Z`).toISOString();
}

/** Agrupa os registros de um hábito por dia (yyyy-mm-dd) -> concluido. */
export function buildDayMap(registros: RegistroApi[]): Map<string, RegistroApi> {
  const map = new Map<string, RegistroApi>();
  for (const r of registros) {
    map.set(r.data.slice(0, 10), r);
  }
  return map;
}

/** Calcula a sequência (streak) de dias consecutivos concluídos, terminando hoje ou ontem. */
export function computeStreak(dayMap: Map<string, RegistroApi>): number {
  const cursor = new Date();
  const isTodayDone = dayMap.get(dayKey(cursor))?.concluido ?? false;
  if (!isTodayDone) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while (dayMap.get(dayKey(cursor))?.concluido) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/** Retorna os últimos 7 dias (do mais antigo ao mais recente) como booleanos concluído/não. */
export function computeWeekProgress(dayMap: Map<string, RegistroApi>): boolean[] {
  const days: boolean[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(dayMap.get(dayKey(d))?.concluido ?? false);
  }
  return days;
}

/** Retorna o progresso do mês atual (dia 1 até hoje) para o calendário do modal de detalhes. */
export function computeMonthProgress(
  dayMap: Map<string, RegistroApi>
): { day: number; completed: boolean; isFuture: boolean }[] {
  const now = new Date();
  const todayDate = now.getDate();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const result: { day: number; completed: boolean; isFuture: boolean }[] = [];

  for (let day = 1; day <= daysInMonth; day++) {
    const d = new Date(now.getFullYear(), now.getMonth(), day);
    result.push({
      day,
      completed: dayMap.get(dayKey(d))?.concluido ?? false,
      isFuture: day > todayDate,
    });
  }
  return result;
}

/**
 * Maior sequência de dias consecutivos concluídos já alcançada (não precisa
 * terminar hoje) — usada na página de Estatísticas como "recorde" do hábito.
 */
export function computeLongestStreakEver(dayMap: Map<string, RegistroApi>): number {
  const doneDates = [...dayMap.entries()]
    .filter(([, registro]) => registro.concluido)
    .map(([day]) => day)
    .sort();

  if (doneDates.length === 0) return 0;

  let longest = 1;
  let current = 1;

  for (let i = 1; i < doneDates.length; i++) {
    const prev = new Date(doneDates[i - 1] + 'T00:00:00');
    const curr = new Date(doneDates[i] + 'T00:00:00');
    const diffDays = Math.round((curr.getTime() - prev.getTime()) / 86400000);

    if (diffDays === 1) {
      current++;
    } else {
      current = 1;
    }
    longest = Math.max(longest, current);
  }

  return longest;
}

/**
 * Taxa de conclusão (%) nos últimos `days` dias, considerando todos os dias
 * do período (não só os que têm registro) como denominador.
 */
export function computeCompletionRate(dayMap: Map<string, RegistroApi>, days = 30): number {
  let completed = 0;
  for (let i = 0; i < days; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    if (dayMap.get(dayKey(d))?.concluido) completed++;
  }
  return Math.round((completed / days) * 100);
}

/**
 * Série dos últimos `days` dias com quantos hábitos (de uma lista de
 * dayMaps) foram concluídos em cada dia — usada no gráfico de tendência.
 */
export function computeDailyTrend(
  dayMaps: Map<string, RegistroApi>[],
  totalHabits: number,
  days = 14
): { label: string; concluidos: number; total: number }[] {
  const result: { label: string; concluidos: number; total: number }[] = [];

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = dayKey(d);
    const concluidos = dayMaps.filter((map) => map.get(key)?.concluido).length;

    result.push({
      label: d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
      concluidos,
      total: totalHabits,
    });
  }

  return result;
}
