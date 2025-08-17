import { format } from 'date-fns';

export const formatDate = (date: Date, dateFormat: string) => format(date, dateFormat);
export const addDays = (date: Date, days: number) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};