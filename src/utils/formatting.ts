export const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);
export const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
};