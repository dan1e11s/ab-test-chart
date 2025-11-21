import { format, parse } from 'date-fns';

const DATE_FORMAT = 'yyyy-MM-dd';

export const formatDateForDisplay = (dateStr: string): string => {
  try {
    const date = parse(dateStr, DATE_FORMAT, new Date());
    return format(date, 'dd/MM/yyyy');
  } catch {
    return dateStr;
  }
};

export const formatDateForAxis = (dateStr: string): string => {
  try {
    const date = parse(dateStr, DATE_FORMAT, new Date());
    return format(date, 'MMM');
  } catch {
    return dateStr;
  }
};

export const parseDate = (dateStr: string): Date => {
  return parse(dateStr, DATE_FORMAT, new Date());
};
