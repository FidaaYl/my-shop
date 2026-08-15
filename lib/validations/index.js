/**
 * Validation schemas for forms and data
 * Using custom validation functions (can be replaced with Zod/Yup)
 */

import { isValidEmail, isValidPhone, isStrongPassword } from '../utils/helpers';

// Base validation function
const createValidator = (rules) => {
  return (data) => {
    const errors = {};
    let isValid = true;

    Object.entries(rules).forEach(([field, fieldRules]) => {
      const value = data[field];
      const fieldErrors = [];

      fieldRules.forEach(rule => {
        const result = rule.validate(value, data);
        if (!result.valid) {
          fieldErrors.push(result.message);
          isValid = false;
        }
      });

      if (fieldErrors.length > 0) {
        errors[field] = fieldErrors;
      }
    });

    return { isValid, errors };
  };
};

// Common validation rules
const rules = {
  required: (message = 'This field is required') => ({
    validate: (value) => ({
      valid: value !== undefined && value !== null && value !== '',
      message
    })
  }),

  minLength: (min, message) => ({
    validate: (value) => ({
      valid: !value || value.length >= min,
      message: message || `Must be at least ${min} characters`
    })
  }),

  maxLength: (max, message) => ({
    validate: (value) => ({
      valid: !value || value.length <= max,
      message: message || `Must be no more than ${max} characters`
    })
  }),

  email: (message = 'Please enter a valid email address') => ({
    validate: (value) => ({
      valid: !value || isValidEmail(value),
      message
    })
  }),

  phone: (message = 'Please enter a valid phone number') => ({
    validate: (value) => ({
      valid: !value || isValidPhone(value),
      message
    })
  }),

  password: (message = 'Password must be at least 8 characters with uppercase, lowercase, and number') => ({
    validate: (value) => ({
      valid: !value || isStrongPassword(value),
      message
    })
  }),

  confirmPassword: (message = 'Passwords do not match') => ({
    validate: (value, data) => ({
      valid: !value || value === data.password,
      message
    })
  }),

  min: (min, message) => ({
    validate: (value) => ({
      valid: value === undefined || value === null || Number(value) >= min,
      message: message || `Must be at least ${min}`
    })
  }),

  max: (max, message) => ({
    validate: (value) => ({
      valid: value === undefined || value === null || Number(value) <= max,
      message: message || `Must be no more than ${max}`
    })
  }),

  positive: (message = 'Must be a positive number') => ({
    validate: (value) => ({
      valid: value === undefined || value === null || Number(value) > 0,
      message
    })
  }),

  integer: (message = 'Must be a whole number') => ({
    validate: (value) => ({
      valid: value === undefined || value === null || Number.isInteger(Number(value)),
      message
    })
  }),

  url: (message = 'Please enter a valid URL') => ({
    validate: (value) => {
      if (!value) return { valid: true, message };
      try {
        new URL(value);
        return { valid: true, message };
      } catch {
        return { valid: false, message };
      }
    }
  }),

  oneOf: (options, message) => ({
    validate: (value) => ({
      valid: !value || options.includes(value),
      message: message || `Must be one of: ${options.join(', ')}`
    })
  }),

  custom: (validator, message) => ({
    validate: (value, data) => {
      const result = validator(value, data);
      return {
        valid: result,
        message: message || 'Invalid value'
      };
    }
  })
};

// Authentication Schemas
export const loginSchema = createValidator({
  email: [
    rules.required('Email is required'),
    rules.email()
  ],
  password: [
    rules.required('Password is required')
  ]
});

export const registerSchema = createValidator({
  firstName: [
    rules.required('First name is required'),
    rules.minLength(2),
    rules.maxLength(50)
  ],
  lastName: [
    rules.required('Last name is required'),
    rules.minLength(2),
    rules.maxLength(50)
  ],
  email: [
    rules.required('Email is required'),
    rules.email()
  ],
  password: [
    rules.required('Password is required'),
    rules.password()
  ],
  confirmPassword: [
    rules.required('Please confirm your password'),
    rules.confirmPassword()
  ]
});

export const forgotPasswordSchema = createValidator({
  email: [
    rules.required('Email is required'),
    rules.email()
  ]
});

export const resetPasswordSchema = createValidator({
  password: [
    rules.required('Password is required'),
    rules.password()
  ],
  confirmPassword: [
    rules.required('Please confirm your password'),
    rules.confirmPassword()
  ]
});

// Product Schemas
export const productSchema = createValidator({
  name: [
    rules.required('Product name is required'),
    rules.minLength(2),
    rules.maxLength(100)
  ],
  description: [
    rules.required('Product description is required'),
    rules.minLength(10),
    rules.maxLength(1000)
  ],
  price: [
    rules.required('Price is required'),
    rules.positive(),
    rules.max(999999, 'Price cannot exceed $999,999')
  ],
  categoryId: [
    rules.required('Category is required')
  ],
  stock: [
    rules.required('Stock quantity is required'),
    rules.integer(),
    rules.min(0, 'Stock cannot be negative')
  ],
  images: [
    rules.custom((value) => value && value.length > 0, 'At least one image is required')
  ]
});

export const productFilterSchema = createValidator({
  search: [
    rules.maxLength(100, 'Search term is too long')
  ],
  minPrice: [
    rules.min(0, 'Minimum price cannot be negative')
  ],
  maxPrice: [
    rules.positive('Maximum price must be positive'),
    rules.custom((value, data) => !data.minPrice || Number(value) >= Number(data.minPrice), 
      'Maximum price must be greater than minimum price')
  ],
  category: [
    rules.maxLength(50)
  ],
  sortBy: [
    rules.oneOf(['name', 'price', 'createdAt', 'rating'], 'Invalid sort field')
  ],
  sortOrder: [
    rules.oneOf(['asc', 'desc'], 'Sort order must be asc or desc')
  ]
});

// User Profile Schema
export const profileSchema = createValidator({
  firstName: [
    rules.required('First name is required'),
    rules.minLength(2),
    rules.maxLength(50)
  ],
  lastName: [
    rules.required('Last name is required'),
    rules.minLength(2),
    rules.maxLength(50)
  ],
  email: [
    rules.required('Email is required'),
    rules.email()
  ],
  phone: [
    rules.phone()
  ]
});

// Address Schema
export const addressSchema = createValidator({
  firstName: [
    rules.required('First name is required'),
    rules.maxLength(50)
  ],
  lastName: [
    rules.required('Last name is required'),
    rules.maxLength(50)
  ],
  street: [
    rules.required('Street address is required'),
    rules.maxLength(100)
  ],
  city: [
    rules.required('City is required'),
    rules.maxLength(50)
  ],
  state: [
    rules.required('State is required'),
    rules.maxLength(50)
  ],
  zipCode: [
    rules.required('ZIP code is required'),
    rules.minLength(5, 'ZIP code must be at least 5 characters'),
    rules.maxLength(10, 'ZIP code cannot exceed 10 characters')
  ],
  country: [
    rules.required('Country is required'),
    rules.maxLength(50)
  ]
});

// Checkout Schema
export const checkoutSchema = createValidator({
  shippingAddress: [
    rules.required('Shipping address is required'),
    rules.custom((value) => {
      if (!value) return false;
      const addressValidation = addressSchema(value);
      return addressValidation.isValid;
    }, 'Please provide a valid shipping address')
  ],
  billingAddress: [
    rules.custom((value, data) => {
      if (data.useShippingAsBilling) return true;
      if (!value) return false;
      const addressValidation = addressSchema(value);
      return addressValidation.isValid;
    }, 'Please provide a valid billing address')
  ],
  paymentMethod: [
    rules.required('Payment method is required'),
    rules.oneOf(['credit_card', 'debit_card', 'paypal', 'apple_pay', 'google_pay'], 'Invalid payment method')
  ],
  useShippingAsBilling: [
    rules.custom((value) => typeof value === 'boolean', 'Must be true or false')
  ]
});

// Payment Schema
export const paymentSchema = createValidator({
  cardNumber: [
    rules.required('Card number is required'),
    rules.custom((value) => {
      // Remove spaces and check if it's a valid card number format
      const cleanValue = value?.replace(/\s/g, '');
      return /^\d{13,19}$/.test(cleanValue);
    }, 'Please enter a valid card number')
  ],
  expiryMonth: [
    rules.required('Expiry month is required'),
    rules.oneOf(['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'], 'Invalid month')
  ],
  expiryYear: [
    rules.required('Expiry year is required'),
    rules.custom((value) => {
      const currentYear = new Date().getFullYear();
      const year = parseInt(value);
      return year >= currentYear && year <= currentYear + 20;
    }, 'Invalid expiry year')
  ],
  cvv: [
    rules.required('CVV is required'),
    rules.custom((value) => /^\d{3,4}$/.test(value), 'CVV must be 3 or 4 digits')
  ],
  cardholderName: [
    rules.required('Cardholder name is required'),
    rules.minLength(2),
    rules.maxLength(50)
  ]
});

// Review Schema
export const reviewSchema = createValidator({
  rating: [
    rules.required('Rating is required'),
    rules.integer(),
    rules.min(1, 'Rating must be at least 1'),
    rules.max(5, 'Rating cannot exceed 5')
  ],
  title: [
    rules.required('Review title is required'),
    rules.minLength(5, 'Title must be at least 5 characters'),
    rules.maxLength(100, 'Title cannot exceed 100 characters')
  ],
  comment: [
    rules.required('Review comment is required'),
    rules.minLength(10, 'Comment must be at least 10 characters'),
    rules.maxLength(1000, 'Comment cannot exceed 1000 characters')
  ]
});

// Contact Form Schema
export const contactSchema = createValidator({
  name: [
    rules.required('Name is required'),
    rules.minLength(2),
    rules.maxLength(100)
  ],
  email: [
    rules.required('Email is required'),
    rules.email()
  ],
  subject: [
    rules.required('Subject is required'),
    rules.minLength(5),
    rules.maxLength(200)
  ],
  message: [
    rules.required('Message is required'),
    rules.minLength(20, 'Message must be at least 20 characters'),
    rules.maxLength(2000, 'Message cannot exceed 2000 characters')
  ],
  category: [
    rules.oneOf(['general', 'support', 'billing', 'feedback', 'other'], 'Invalid category')
  ]
});

// Newsletter Schema
export const newsletterSchema = createValidator({
  email: [
    rules.required('Email is required'),
    rules.email()
  ],
  preferences: [
    rules.custom((value) => {
      if (!Array.isArray(value)) return false;
      const validPreferences = ['promotions', 'new_products', 'newsletters', 'updates'];
      return value.every(pref => validPreferences.includes(pref));
    }, 'Invalid preferences selected')
  ]
});

// Search Schema
export const searchSchema = createValidator({
  query: [
    rules.required('Search query is required'),
    rules.minLength(1),
    rules.maxLength(200, 'Search query is too long')
  ],
  filters: [
    rules.custom((value) => {
      if (!value) return true;
      return typeof value === 'object' && !Array.isArray(value);
    }, 'Filters must be an object')
  ]
});

// Settings Schema
export const settingsSchema = createValidator({
  notifications: [
    rules.custom((value) => typeof value === 'boolean', 'Must be true or false')
  ],
  emailUpdates: [
    rules.custom((value) => typeof value === 'boolean', 'Must be true or false')
  ],
  language: [
    rules.oneOf(['en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko'], 'Unsupported language')
  ],
  currency: [
    rules.oneOf(['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD'], 'Unsupported currency')
  ],
  timezone: [
    rules.maxLength(50, 'Timezone name is too long')
  ]
});

// Export all schemas and utilities
export {
  createValidator,
  rules
};

// Helper function to validate specific fields
export const validateField = (fieldName, value, schema) => {
  const result = schema({ [fieldName]: value });
  return {
    isValid: !result.errors[fieldName],
    errors: result.errors[fieldName] || []
  };
};

// Helper function to get first error for a field
export const getFieldError = (fieldName, errors) => {
  return errors[fieldName] && errors[fieldName][0];
};

// Helper function to check if any errors exist
export const hasErrors = (errors) => {
  return Object.keys(errors).length > 0;
};