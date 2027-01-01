import { PROPHET_HISTORIES_PART1 } from './prophetHistoriesPart1';
import { PROPHET_HISTORIES_PART2 } from './prophetHistoriesPart2';
import { PROPHET_HISTORIES_PART3 } from './prophetHistoriesPart3';
import type { ProphetFullHistory } from './prophetHistoriesTypes';

export type { ProphetEventDetail, ProphetFullHistory } from './prophetHistoriesTypes';

export const PROPHET_FULL_HISTORIES: Record<string, ProphetFullHistory> = {
  ...PROPHET_HISTORIES_PART1,
  ...PROPHET_HISTORIES_PART2,
  ...PROPHET_HISTORIES_PART3,
};

export function getProphetFullHistory(slug: string): ProphetFullHistory | undefined {
  return PROPHET_FULL_HISTORIES[slug];
}
