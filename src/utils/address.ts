export const formatAddress = (address: { street: string; city: string; state: string; zip: string; country: string }) => {
  return `${address.street}, ${address.city}, ${address.state}, ${address.zip}, ${address.country}`;
};