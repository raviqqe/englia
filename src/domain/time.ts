import { DateTime } from "luxon";

export const getToday = (): Date => getLuxonToday().toJSDate();

export const getYesterday = (): Date =>
  getLuxonToday().minus({ day: 1 }).toJSDate();

export const getThisWeek = (): Date =>
  getLuxonToday().minus({ week: 1 }).toJSDate();

export const getThisMonth = (): Date =>
  getLuxonToday().minus({ month: 1 }).toJSDate();

export const getThisYear = (): Date =>
  getLuxonToday().minus({ year: 1 }).toJSDate();

const getLuxonToday = () => DateTime.local().startOf("day");
