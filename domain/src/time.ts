import { addDays, differenceInDays, startOfDay } from "date-fns";
import { range } from "es-toolkit";

export const getToday = (): Date => startOfDay(new Date());

export const inclusiveDayRange = (start: Date, end: Date): Date[] => {
  const startDay = startOfDay(start);
  const endDay = startOfDay(end);

  return range(differenceInDays(endDay, startDay) + 1).map((days) =>
    addDays(startDay, days),
  );
};
