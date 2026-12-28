import type { DPDayInteger, DPExcludeConfig } from '../types';
import { getDateParts } from './date';

export const isExcludedDay = (d: number, eDays?: DPDayInteger[]): boolean =>
  eDays ? eDays.includes(d as DPDayInteger) : false;

export const isExcludedDate = (d: Date, dates: Date[] = []): boolean => {
  const { Y, M, D } = getDateParts(d);
  return dates.some((date: Date) => {
    const { Y: yd, M: md, D: dd } = getDateParts(date);
    return Y === yd && M === md && D === dd;
  });
};

export const isExcluded = (
  d: Date,
  { day, date }: DPExcludeConfig = {},
): boolean => isExcludedDay(d.getDay(), day) || isExcludedDate(d, date);
