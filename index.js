import { z } from 'zod';
import { deriveTurnTokenUsage } from '@deepseek-ai/dsh-token-meter/client';

const DAY_LIMIT = 2600;
const EVENT_LIMIT = 8192;
const USAGE_EVENT_TYPES = new Set([
  'turn/start', 'turn/end', 'step/start', 'step/end',
  'assistant/message', 'assistant/attempt', 'llm/retry', 'llm/retry-started',
]);
const daySchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  tokens: z.number().int().nonnegative(),
}).strict();
const stateSchema = z.object({
  days: z.array(daySchema).max(DAY_LIMIT),
  inheritedEventCount: z.number().int().nonnegative(),
  openTurn: z.object({
    turn: z.number().int().nonnegative(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    events: z.array(z.unknown()).max(EVENT_LIMIT),
    overflowed: z.boolean(),
  }).strict().nullable(),
}).strict();
const viewSchema = z.array(daySchema).max(DAY_LIMIT);

function dayKey(time) {
  const date = new Date(time);
  if (!Number.isFinite(date.getTime())) return undefined;
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;
}

function trimDays(days, cutoff) {
  const next = days.filter(day => day.date >= cutoff).slice(-DAY_LIMIT);
  return next.length === days.length ? days : next;
}

function addUsage(days, date, amount, cutoff) {
  if (!Number.isSafeInteger(amount) || amount < 0) return days;
  const current = days.find(day => day.date === date)?.tokens ?? 0;
  const total = current + amount;
  if (!Number.isSafeInteger(total)) return days;
  const next = days.filter(day => day.date !== date);
  next.push({ date, tokens: total });
  next.sort((a, b) => a.date.localeCompare(b.date));
  return trimDays(next, cutoff);
}

function compressedEvent(event) {
  const data = event.data;
  if (event.type === 'assistant/message') {
    const usageStream = Array.isArray(data.stream)
      ? data.stream.filter(record => record?.type === 'chunk' && record.chunk?.type === 'usage').slice(-1)
      : [];
    return {
      type: event.type,
      data: {
        turn: data.turn,
        step: data.step,
        ...(data.usage === undefined ? {} : { usage: data.usage }),
        stream: usageStream,
        message: { source: { provider: data.message.source.provider, model: data.message.source.model } },
      },
    };
  }
  if (event.type === 'assistant/attempt') {
    const usageStream = Array.isArray(data.stream)
      ? data.stream.filter(record => record?.type === 'chunk' && record.chunk?.type === 'usage').slice(-1)
      : [];
    return { type: event.type, data: { turn: data.turn, step: data.step, stream: usageStream } };
  }
  if (event.type === 'turn/start' || event.type === 'turn/end') {
    return { type: event.type, data: { turn: data.turn } };
  }
  return { type: event.type, data: { turn: data.turn, step: data.step } };
}

function applyUsage(state, event) {
  if (event.seq < state.inheritedEventCount || !USAGE_EVENT_TYPES.has(event.type)) return state;

  if (event.type === 'turn/start') {
    const date = dayKey(event.time);
    if (date === undefined) return { ...state, openTurn: null };
    const cutoffDate = new Date(event.time - DAY_LIMIT * 86400000);
    const cutoff = dayKey(cutoffDate.getTime()) ?? '0000-00-00';
    return {
      days: trimDays(state.days, cutoff),
      inheritedEventCount: state.inheritedEventCount,
      openTurn: { turn: event.data.turn, date, events: [compressedEvent(event)], overflowed: false },
    };
  }
  if (state.openTurn === null) return state;

  if (event.data?.turn !== undefined && event.data.turn !== state.openTurn.turn) {
    return { ...state, openTurn: null };
  }
  const cutoffDate = new Date(`${state.openTurn.date}T00:00:00Z`);
  cutoffDate.setUTCDate(cutoffDate.getUTCDate() - DAY_LIMIT);
  const cutoff = dayKey(cutoffDate.getTime()) ?? '0000-00-00';

  if (event.type === 'turn/end') {
    const usage = state.openTurn.overflowed
      ? undefined
      : deriveTurnTokenUsage([...state.openTurn.events, compressedEvent(event)]);
    const days = usage === undefined
      ? state.days
      : addUsage(state.days, state.openTurn.date, usage.totalTokens, cutoff);
    return { days, inheritedEventCount: state.inheritedEventCount, openTurn: null };
  }
  if (state.openTurn.events.length >= EVENT_LIMIT) {
    return { ...state, openTurn: { ...state.openTurn, overflowed: true } };
  }
  return {
    ...state,
    openTurn: {
      ...state.openTurn,
      events: [...state.openTurn.events, compressedEvent(event)],
    },
  };
}

export const dailyTokenUsageProjection = {
  key: 'localTokenUsageDays',
  stateVersion: 3,
  stateSchema,
  init: (_header, inheritedEventCount = 0) => ({
    days: [],
    inheritedEventCount,
    openTurn: null,
  }),
  apply: applyUsage,
  wire: {
    viewSchema,
    view: state => state.days,
  },
};

export const inject = ['sessionProjections'];

export async function apply(ctx) {
  await ctx.sessionProjections.register(dailyTokenUsageProjection);
}
