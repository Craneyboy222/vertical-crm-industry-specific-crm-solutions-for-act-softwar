export const convertCurrency = (amount: number, rate: number) => amount * rate;
export const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
};