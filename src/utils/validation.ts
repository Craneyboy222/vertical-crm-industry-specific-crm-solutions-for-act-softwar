import * as yup from 'yup';

export const emailSchema = yup.string().email('Invalid email format').required('Email is required');
export const phoneSchema = yup.string().matches(/^[0-9]{10}$/, 'Phone number is not valid');

export const validateEmail = (email: string) => emailSchema.validate(email);
export const validatePhone = (phone: string) => phoneSchema.validate(phone);