import { format, formatDistanceToNow, parseISO } from 'date-fns';

export const formatNumber = (num) => {
  if (num == null) return '0';
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
  return num.toLocaleString();
};

export const formatDate = (dateStr, formatPattern = 'MMM dd, yyyy') => {
  if (!dateStr) return 'N/A';
  try {
    const d = typeof dateStr === 'string' ? parseISO(dateStr) : new Date(dateStr);
    return format(d, formatPattern);
  } catch (e) {
    return dateStr;
  }
};

export const formatTimeAgo = (dateStr) => {
  if (!dateStr) return 'recently';
  try {
    const d = typeof dateStr === 'string' ? parseISO(dateStr) : new Date(dateStr);
    return formatDistanceToNow(d, { addSuffix: true });
  } catch (e) {
    return 'recently';
  }
};

export const formatHoursToDays = (hours) => {
  if (hours == null) return 'N/A';
  if (hours < 24) return `${hours}h`;
  const days = (hours / 24).toFixed(1);
  return `${days}d`;
};
