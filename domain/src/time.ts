import { TZDate } from "@date-fns/tz";
import { addDays, differenceInDays, startOfDay, subDays } from "date-fns";
import { range } from "es-toolkit";

export const today = (): Date => startOfDay(new TZDate());

export const yesterday = (): Date => subDays(startOfDay(new Date()), 1);

export const formatDate = (time: Date): string =>
  time === today()
    ? "Today"
    : time === yesterday()
      ? "Yesterday"
      : time.toDateString();

export const inclusiveDayRange = (start: Date, end: Date): Date[] => {
  const startDay = startOfDay(start);
  const endDay = startOfDay(end);

  return range(differenceInDays(endDay, startDay) + 1).map((days) =>
    addDays(startDay, days),
  );
};
