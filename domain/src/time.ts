import { range } from "es-toolkit";
import dayjs from "dayjs";

export const getToday = (): Date => getDate().toDate();

export const dayRange = (start: Date, end: Date): Date[] => {
  const startDay = dayjs(start).startOf("day");
  const endDay = dayjs(end).startOf("day");

  return range(endDay.diff(startDay, "day")).map((days) =>
    startDay.subtract(days, "day"),
  );
};

const getDate = () => dayjs().startOf("day");
