import libphonenumber from 'libphonenumber-js';

export const formatPhoneNumber = (phone: string, country: string) => {
  const phoneNumber = libphonenumber.parsePhoneNumberFromString(phone, country);
  return phoneNumber ? phoneNumber.formatInternational() : null;
};

export const isValidPhoneNumber = (phone: string, country: string) => {
  const phoneNumber = libphonenumber.parsePhoneNumberFromString(phone, country);
  return phoneNumber ? phoneNumber.isValid() : false;
};