export const formatWithCommas = (value: string | undefined) => {
  if (!value) return '';
  const num = Number(value.replace(/,/g, ''));
  return isNaN(num) ? value : num.toLocaleString('en-US');
};

export const unformat = (value: string) => value?.replace(/,/g, '');
