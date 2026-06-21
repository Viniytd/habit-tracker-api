/**
 * Sistema de design do Habbit Tracker — conceito "Caderneta de Carimbos".
 *
 * A metáfora: um cartão de fidelidade / caderneta de selos de papelaria.
 * Cada dia concluído é um "carimbo" cravado num cartão; a sequência (streak)
 * é a fileira de carimbos sem buraco. Paleta de papel + tinta, tipografia
 * serifada de carimbo para títulos e monoespaçada para números/datas.
 */

export const tokens = {
  light: {
    paper: '#EFEAD9', // papel/linho — fundo
    paperDeep: '#E3DBC3', // papel "recuado" — superfícies de cartão
    paperRaised: '#FBF8EE', // papel "elevado" — cartões em destaque
    ink: '#1B2630', // tinta — texto principal
    inkMuted: '#5A6B79', // tinta desbotada — texto secundário
    accent: '#2A4D6E', // azul-tinta — cor de marca / ação primária
    accentBright: '#4F7CA3', // azul-aço — hover / realces
    stamp: '#A53A28', // vermelho-carimbo — alertas, exclusão
    gold: '#B2812E', // latão — marcos, conquistas
    line: 'rgba(27, 38, 48, 0.16)', // linhas/hairlines
  },
  dark: {
    paper: '#141A1F', // fundo — tinta azul-escura quase preta
    paperDeep: '#0F1317', // superfícies recuadas
    paperRaised: '#1B2530', // cartões em destaque
    ink: '#EFEAD9', // texto principal (papel sobre tinta)
    inkMuted: '#9CAAB8', // texto secundário
    accent: '#7FB2DE', // azul claro — ação primária no escuro
    accentBright: '#5B95C2',
    stamp: '#E2785F',
    gold: '#E0B452',
    line: 'rgba(239, 234, 217, 0.14)',
  },
} as const;

export const fontDisplay = '"Fraunces", "Iowan Old Style", Georgia, serif';
export const fontBody = '"IBM Plex Sans", "Inter", system-ui, sans-serif';
export const fontMono = '"IBM Plex Mono", "SF Mono", Menlo, monospace';

/** Categorias de hábito: nome, emoji e cor de tinta — usado em toda a UI. */
export const CATEGORY_PRESETS = [
  { name: 'Exercícios', icon: '💪', color: '#2F5233' },
  { name: 'Estudo', icon: '📚', color: '#3A5A8C' },
  { name: 'Sono', icon: '😴', color: '#5B4A8C' },
  { name: 'Saúde', icon: '❤️', color: '#A53A28' },
  { name: 'Alimentação', icon: '🥗', color: '#5C7A4C' },
  { name: 'Trabalho', icon: '💼', color: '#8C6A2A' },
  { name: 'Bem-estar', icon: '🧘', color: '#3A7A6E' },
  { name: 'Outro', icon: '✨', color: '#5B6B62' },
] as const;

export function getCategoryVisual(categoryName: string) {
  const found = CATEGORY_PRESETS.find(
    (c) => c.name.toLowerCase() === categoryName.toLowerCase()
  );
  return found ?? CATEGORY_PRESETS[CATEGORY_PRESETS.length - 1];
}

/** Linhas finas horizontais, como papel de caderneta — fundo de página. */
export function ledgerBackground(mode: 'light' | 'dark') {
  const t = tokens[mode];
  return {
    backgroundColor: t.paper,
    backgroundImage: `repeating-linear-gradient(
      to bottom,
      transparent,
      transparent 35px,
      ${t.line} 35px,
      ${t.line} 36px
    )`,
  };
}
