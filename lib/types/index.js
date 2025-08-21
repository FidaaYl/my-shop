/**
 * Type definitions for the e-commerce application
 * Using JSDoc comments for type checking without TypeScript
 */

/**
 * @typedef {Object} Product
 * @property {string} id - Unique identifier
 * @property {string} name - Product name
 * @property {string} description - Product description
 * @property {number} price - Product price
 * @property {number} originalPrice - Original price (for discounts)
 * @property {string[]} images - Array of image URLs
 * @property {string} slug - URL-friendly identifier
 * @property {string} categoryId - Category identifier
 * @property {string} category - Category name
 * @property {number} stock - Available quantity
 * @property {string[]} tags - Product tags
 * @property {ProductVariant[]} variants - Product variants
 * @property {Object} attributes - Additional attributes
 * @property {boolean} featured - Whether product is featured
 * @property {string} status - Product status (active, inactive, draft)
 * @property {Date} createdAt - Creation date
 * @property {Date} updatedAt - Last update date
 */

/**
 * @typedef {Object} ProductVariant
 * @property {string} id - Variant identifier
 * @property {string} name - Variant name (e.g., "Red - Large")
 * @property {number} price - Variant price
 * @property {string} sku - Stock keeping unit
 * @property {number} stock - Available stock
 * @property {Object} attributes - Variant attributes (color, size, etc.)
 */

/**
 * @typedef {Object} Category
 * @property {string} id - Unique identifier
 * @property {string} name - Category name
 * @property {string} slug - URL-friendly identifier
 * @property {string} description - Category description
 * @property {string} image - Category image URL
 * @property {string} parentId - Parent category ID
 * @property {boolean} active - Whether category is active
 * @property {number} sortOrder - Display order
 */

/**
 * @typedef {Object} CartItem
 * @property {string} id - Product ID
 * @property {string} name - Product name
 * @property {number} price - Product price
 * @property {string} image - Product image
 * @property {string} slug - Product slug
 * @property {number} quantity - Quantity in cart
 * @property {string} variantId - Selected variant ID
 * @property {Object} variant - Variant details
 */

/**
 * @typedef {Object} User
 * @property {string} id - User ID
 * @property {string} email - User email
 * @property {string} name - User full name
 * @property {string} firstName - First name
 * @property {string} lastName - Last name
 * @property {string} phone - Phone number
 * @property {string} avatar - Avatar image URL
 * @property {string} role - User role (customer, admin, moderator)
 * @property {Address[]} addresses - User addresses
 * @property {Date} createdAt - Account creation date
 * @property {boolean} emailVerified - Email verification status
 */

/**
 * @typedef {Object} Address
 * @property {string} id - Address ID
 * @property {string} type - Address type (billing, shipping)
 * @property {string} firstName - First name
 * @property {string} lastName - Last name
 * @property {string} company - Company name (optional)
 * @property {string} street - Street address
 * @property {string} city - City
 * @property {string} state - State/Province
 * @property {string} zipCode - ZIP/Postal code
 * @property {string} country - Country
 * @property {boolean} isDefault - Whether this is the default address
 */

/**
 * @typedef {Object} Order
 * @property {string} id - Order ID
 * @property {string} orderNumber - Human-readable order number
 * @property {string} userId - Customer ID
 * @property {OrderItem[]} items - Order items
 * @property {number} subtotal - Items subtotal
 * @property {number} tax - Tax amount
 * @property {number} shipping - Shipping cost
 * @property {number} discount - Discount amount
 * @property {number} total - Total amount
 * @property {string} status - Order status
 * @property {Address} shippingAddress - Shipping address
 * @property {Address} billingAddress - Billing address
 * @property {PaymentInfo} payment - Payment information
 * @property {Date} createdAt - Order creation date
 * @property {Date} updatedAt - Last update date
 */

/**
 * @typedef {Object} OrderItem
 * @property {string} productId - Product ID
 * @property {string} name - Product name
 * @property {string} image - Product image
 * @property {number} price - Price at time of order
 * @property {number} quantity - Quantity ordered
 * @property {string} variantId - Variant ID if applicable
 * @property {Object} variant - Variant details
 */

/**
 * @typedef {Object} PaymentInfo
 * @property {string} method - Payment method (stripe, paypal, etc.)
 * @property {string} status - Payment status
 * @property {string} transactionId - Transaction ID
 * @property {Object} details - Additional payment details
 */

/**
 * @typedef {Object} ApiResponse
 * @property {boolean} success - Whether request was successful
 * @property {any} data - Response data
 * @property {string} message - Response message
 * @property {ApiError} error - Error details (if any)
 */

/**
 * @typedef {Object} ApiError
 * @property {string} code - Error code
 * @property {string} message - Error message
 * @property {Object} details - Additional error details
 */

/**
 * @typedef {Object} PaginationMeta
 * @property {number} page - Current page
 * @property {number} limit - Items per page
 * @property {number} total - Total items
 * @property {number} totalPages - Total pages
 * @property {boolean} hasNext - Whether there's a next page
 * @property {boolean} hasPrev - Whether there's a previous page
 */

/**
 * @typedef {Object} PaginatedResponse
 * @property {any[]} data - Paginated data
 * @property {PaginationMeta} meta - Pagination metadata
 */

/**
 * @typedef {Object} FilterOptions
 * @property {string} category - Category filter
 * @property {number[]} priceRange - Min/max price
 * @property {string[]} tags - Tag filters
 * @property {string} search - Search query
 * @property {string} sortBy - Sort field
 * @property {string} sortOrder - Sort direction (asc, desc)
 */

/**
 * @typedef {Object} Theme
 * @property {'light' | 'dark'} mode - Theme mode
 * @property {Object} colors - Theme colors
 * @property {Object} fonts - Theme fonts
 */

/**
 * @typedef {Object} AppConfig
 * @property {string} name - App name
 * @property {string} version - App version
 * @property {string} description - App description
 * @property {string} url - App URL
 * @property {Object} features - Feature flags
 */

// Export all types for JSDoc usage
export const Types = {
  Product: /** @type {Product} */ ({}),
  Category: /** @type {Category} */ ({}),
  CartItem: /** @type {CartItem} */ ({}),
  User: /** @type {User} */ ({}),
  Address: /** @type {Address} */ ({}),
  Order: /** @type {Order} */ ({}),
  ApiResponse: /** @type {ApiResponse} */ ({}),
  FilterOptions: /** @type {FilterOptions} */ ({}),
};