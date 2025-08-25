// /lib/utils/formatters.js

/**
 * Formats a number as Algerian Dinar (DZD).
 * Can format in a detailed or compact style, perfect for different UI contexts.
 *
 * @param {number | string} amount - The numeric value to format.
 * @param {object} [options] - Formatting options.
 * @param {boolean} [options.compact=false] - If true, formats as "3500 DZD". Otherwise, "DZD 3,500.00".
 * @returns {string} The formatted currency string.
 */
export function formatCurrency(amount, options = {}) {
  const { compact = false } = options;
  const numericAmount = Number(amount);

  // Handle invalid number inputs gracefully
  if (isNaN(numericAmount)) {
    if (compact) {
      return "0 DZD";
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'DZD',
      minimumFractionDigits: 2
    }).format(0);
  }

  // New Compact Style: No decimals, no grouping comma, currency code at the end.
  if (compact) {
    const roundedAmount = Math.round(numericAmount);
    return `${roundedAmount.toLocaleString('en-US', { useGrouping: false })} DZD`;
  } 
  
  // Original Detailed Style: Good for checkout, invoices, etc.
  else {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'DZD',
      minimumFractionDigits: 2,
    }).format(numericAmount);
  }
}

/**
 * Formats a date string into a more readable format.
 * @param {string} dateString The ISO date string to format.
 * @returns {string} The formatted date string (e.g., "January 1, 2024").
 */
export function formatDate(dateString) {
  if (!dateString) return '';
  try {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch (error) {
    console.error("Invalid date string provided to formatDate:", dateString);
    return "Invalid Date";
  }
}

/**
 * Formats a date to a relative time string (e.g., "2 hours ago").
 * @param {string | Date} date - The date to format.
 * @returns {string} The relative time string.
 */
export const formatRelativeTime = (date) => {
  const now = new Date();
  const diffInSeconds = Math.floor((now - new Date(date)) / 1000);
  
  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  return `${Math.floor(diffInSeconds / 86400)}d ago`;
};

/**
 * Formats a string of digits into a standard US phone number format.
 * @param {string} phone - The phone number string.
 * @returns {string} The formatted phone number.
 */
export const formatPhone = (phone) => {
  if (!phone) return '';
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  return match ? `(${match[1]}) ${match[2]}-${match[3]}` : phone;
};

/**
 * Truncates a string to a specified length and appends '...'.
 * @param {string} text - The text to truncate.
 *  @param {number} [maxLength=100] - The maximum length of the string.
 * @returns {string} The truncated string.
 */
export const truncateText = (text, maxLength = 100) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Capitalizes the first letter of a string.
 * @param {string} str - The string to capitalize.
 * @returns {string} The capitalized string.
 */
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};