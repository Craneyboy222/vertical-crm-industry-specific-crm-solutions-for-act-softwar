import Joi from 'joi';

export type ValidationResult = {
  error?: Error;
  value?: any;
};

export const userSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  role: Joi.string().valid('admin', 'user').required(),
});

export const contactSchema = Joi.object({
  user_id: Joi.number().integer().required(),
  name: Joi.string().min(3).max(50).required(),
  phone: Joi.string().min(10).max(15).allow(null, ''),
  email: Joi.string().email().allow(null, ''),
  company: Joi.string().max(100).allow(null, ''),
});
