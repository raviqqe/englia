import { range } from "es-toolkit";
import dayjs from "dayjs";

export const getToday = (): Date => getDate().toDate();

export const inclusiveDayRange = (start: Date, end: Date): Date[] => {
  const startDay = dayjs(start).startOf("day");
  const endDay = dayjs(end).startOf("day");

  return range(endDay.diff(startDay, "day") + 1).map((days) =>
    startDay.add(days, "day").toDate(),
  );
};

const getDate = () => dayjs().startOf("day");
