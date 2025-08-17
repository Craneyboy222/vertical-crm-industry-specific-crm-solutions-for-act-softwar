/* Form configuration */
export const FORM_CONFIG = {
  validation: {
    emailPattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, // Regex pattern for email validation
    phonePattern: /^\+?[1-9]\d{1,14}$/, // Regex pattern for international phone validation
  },
  maxFieldLength: 255, // Maximum length for text fields
  autoSaveInterval: 300000 // Auto-save form data every 5 minutes
};