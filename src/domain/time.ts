import dayjs from "dayjs";

export const getToday = (): Date => getDate().toDate();

export const getYesterday = (): Date => getDate().subtract(1, "day").toDate();

export const getThisWeek = (): Date => getDate().subtract(1, "week").toDate();

export const getThisMonth = (): Date => getDate().subtract(1, "month").toDate();

export const getThisYear = (): Date => getDate().subtract(1, "year").toDate();

const getDate = () => dayjs().startOf("day");
