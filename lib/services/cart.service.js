/**
 * Cart Service - Business Logic Layer
 * Handles all cart-related operations
 */

import { supabase } from '../config/database';
import { createError } from '../utils/helpers';
import { CART_CONFIG } from '../config/constants';

/**
 * Get user's cart items
 * @param {string} userId - User ID
 * @returns {Promise<Object>} Cart items
 */
export const getCartItems = async (userId) => {
  try {
    if (!userId) {
      throw createError('User ID is required', 'MISSING_USER_ID');
    }

    const { data, error } = await supabase
      .from('cart_items')
      .select(`
        *,
        product:products(
          id, name, slug, price, original_price, stock, status,
          images:product_images(url, alt_text, sort_order)
        ),
        variant:product_variants(
          id, name, price, stock, attributes
        )
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      throw createError('Failed to fetch cart items', 'FETCH_ERROR', error);
    }

    // Filter out items with inactive products
    const activeItems = data?.filter(item => 
      item.product && item.product.status === 'active'
    ) || [];

    // Transform cart items
    const cartItems = activeItems.map(transformCartItem);

    // Calculate totals
    const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

    return {
      success: true,
      data: {
        items: cartItems,
        subtotal,
        itemCount,
        tax: calculateTax(subtotal),
        total: subtotal + calculateTax(subtotal)
      }
    };

  } catch (error) {
    console.error('Error fetching cart items:', error);
    return {
      success: false,
      error: {
        message: error.message || 'Failed to fetch cart items',
        code: error.code || 'UNKNOWN_ERROR'
      }
    };
  }
};

/**
 * Add item to cart
 * @param {string} userId - User ID
 * @param {Object} itemData - Cart item data
 * @returns {Promise<Object>} Add result
 */
export const addToCart = async (userId, itemData) => {
  try {
    if (!userId) {
      throw createError('User ID is required', 'MISSING_USER_ID');
    }

    const { productId, variantId, quantity = 1 } = itemData;

    // Validate quantity
    if (quantity < CART_CONFIG.minQuantity || quantity > CART_CONFIG.maxQuantity) {
      throw createError(
        `Quantity must be between ${CART_CONFIG.minQuantity} and ${CART_CONFIG.maxQuantity}`,
        'INVALID_QUANTITY'
      );
    }

    // Check if product exists and is active
    const { data: product, error: productError } = await supabase
      .from('products')
      .select('id, name, price, stock, status')
      .eq('id', productId)
      .single();

    if (productError || !product) {
      throw createError('Product not found', 'PRODUCT_NOT_FOUND');
    }

    if (product.status !== 'active') {
      throw createError('Product is not available', 'PRODUCT_INACTIVE');
    }

    // Check stock availability
    let availableStock = product.stock;
    let itemPrice = product.price;

    if (variantId) {
      const { data: variant, error: variantError } = await supabase
        .from('product_variants')
        .select('stock, price')
        .eq('id', variantId)
        .single();

      if (variantError || !variant) {
        throw createError('Product variant not found', 'VARIANT_NOT_FOUND');
      }

      availableStock = variant.stock;
      itemPrice = variant.price;
    }

    if (availableStock < quantity) {
      throw createError(`Only ${availableStock} items available in stock`, 'INSUFFICIENT_STOCK');
    }

    // Check if item already exists in cart
    const { data: existingItem } = await supabase
      .from('cart_items')
      .select('id, quantity')
      .eq('user_id', userId)
      .eq('product_id', productId)
      .eq('variant_id', variantId || null)
      .single();

    if (existingItem) {
      // Update existing item
      const newQuantity = existingItem.quantity + quantity;
      
      if (newQuantity > CART_CONFIG.maxQuantity) {
        throw createError(`Maximum quantity of ${CART_CONFIG.maxQuantity} exceeded`, 'MAX_QUANTITY_EXCEEDED');
      }

      if (newQuantity > availableStock) {
        throw createError(`Only ${availableStock} items available in stock`, 'INSUFFICIENT_STOCK');
      }

      const { data, error } = await supabase
        .from('cart_items')
        .update({ 
          quantity: newQuantity,
          updated_at: new Date().toISOString()
        })
        .eq('id', existingItem.id)
        .select()
        .single();

      if (error) {
        throw createError('Failed to update cart item', 'UPDATE_ERROR', error);
      }

      return {
        success: true,
        data: transformCartItem(data),
        message: 'Cart updated successfully'
      };
    } else {
      // Add new item
      const { data, error } = await supabase
        .from('cart_items')
        .insert({
          user_id: userId,
          product_id: productId,
          variant_id: variantId,
          quantity,
          price: itemPrice
        })
        .select()
        .single();

      if (error) {
        throw createError('Failed to add item to cart', 'ADD_ERROR', error);
      }

      return {
        success: true,
        data: transformCartItem(data),
        message: 'Item added to cart successfully'
      };
    }

  } catch (error) {
    console.error('Error adding to cart:', error);
    return {
      success: false,
      error: {
        message: error.message || 'Failed to add item to cart',
        code: error.code || 'UNKNOWN_ERROR'
      }
    };
  }
};

/**
 * Update cart item quantity
 * @param {string} userId - User ID
 * @param {string} itemId - Cart item ID
 * @param {number} quantity - New quantity
 * @returns {Promise<Object>} Update result
 */
export const updateCartItemQuantity = async (userId, itemId, quantity) => {
  try {
    if (!userId) {
      throw createError('User ID is required', 'MISSING_USER_ID');
    }

    if (quantity < CART_CONFIG.minQuantity || quantity > CART_CONFIG.maxQuantity) {
      throw createError(
        `Quantity must be between ${CART_CONFIG.minQuantity} and ${CART_CONFIG.maxQuantity}`,
        'INVALID_QUANTITY'
      );
    }

    // Get cart item with product info
    const { data: cartItem, error: fetchError } = await supabase
      .from('cart_items')
      .select(`
        *,
        product:products(stock),
        variant:product_variants(stock)
      `)
      .eq('id', itemId)
      .eq('user_id', userId)
      .single();

    if (fetchError || !cartItem) {
      throw createError('Cart item not found', 'ITEM_NOT_FOUND');
    }

    // Check stock availability
    const availableStock = cartItem.variant?.stock ?? cartItem.product.stock;
    
    if (quantity > availableStock) {
      throw createError(`Only ${availableStock} items available in stock`, 'INSUFFICIENT_STOCK');
    }

    // Update quantity
    const { data, error } = await supabase
      .from('cart_items')
      .update({ 
        quantity,
        updated_at: new Date().toISOString()
      })
      .eq('id', itemId)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) {
      throw createError('Failed to update cart item', 'UPDATE_ERROR', error);
    }

    return {
      success: true,
      data: transformCartItem(data),
      message: 'Cart item updated successfully'
    };

  } catch (error) {
    console.error('Error updating cart item:', error);
    return {
      success: false,
      error: {
        message: error.message || 'Failed to update cart item',
        code: error.code || 'UNKNOWN_ERROR'
      }
    };
  }
};

/**
 * Remove item from cart
 * @param {string} userId - User ID
 * @param {string} itemId - Cart item ID
 * @returns {Promise<Object>} Remove result
 */
export const removeFromCart = async (userId, itemId) => {
  try {
    if (!userId) {
      throw createError('User ID is required', 'MISSING_USER_ID');
    }

    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('id', itemId)
      .eq('user_id', userId);

    if (error) {
      throw createError('Failed to remove item from cart', 'REMOVE_ERROR', error);
    }

    return {
      success: true,
      message: 'Item removed from cart successfully'
    };

  } catch (error) {
    console.error('Error removing from cart:', error);
    return {
      success: false,
      error: {
        message: error.message || 'Failed to remove item from cart',
        code: error.code || 'UNKNOWN_ERROR'
      }
    };
  }
};

/**
 * Clear entire cart
 * @param {string} userId - User ID
 * @returns {Promise<Object>} Clear result
 */
export const clearCart = async (userId) => {
  try {
    if (!userId) {
      throw createError('User ID is required', 'MISSING_USER_ID');
    }

    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('user_id', userId);

    if (error) {
      throw createError('Failed to clear cart', 'CLEAR_ERROR', error);
    }

    return {
      success: true,
      message: 'Cart cleared successfully'
    };

  } catch (error) {
    console.error('Error clearing cart:', error);
    return {
      success: false,
      error: {
        message: error.message || 'Failed to clear cart',
        code: error.code || 'UNKNOWN_ERROR'
      }
    };
  }
};

/**
 * Sync local cart with server cart
 * @param {string} userId - User ID
 * @param {Array} localCartItems - Local cart items
 * @returns {Promise<Object>} Sync result
 */
export const syncCart = async (userId, localCartItems = []) => {
  try {
    if (!userId || !Array.isArray(localCartItems) || localCartItems.length === 0) {
      return await getCartItems(userId);
    }

    // Get current server cart
    const serverCart = await getCartItems(userId);
    
    if (!serverCart.success) {
      return serverCart;
    }

    // Merge local cart with server cart
    const mergePromises = localCartItems.map(async (localItem) => {
      try {
        return await addToCart(userId, {
          productId: localItem.productId || localItem.id,
          variantId: localItem.variantId,
          quantity: localItem.quantity || 1
        });
      } catch (error) {
        console.error(`Failed to sync item ${localItem.id}:`, error);
        return { success: false, error };
      }
    });

    await Promise.all(mergePromises);

    // Return updated cart
    return await getCartItems(userId);

  } catch (error) {
    console.error('Error syncing cart:', error);
    return {
      success: false,
      error: {
        message: error.message || 'Failed to sync cart',
        code: error.code || 'UNKNOWN_ERROR'
      }
    };
  }
};

/**
 * Get cart item count for user
 * @param {string} userId - User ID
 * @returns {Promise<Object>} Item count
 */
export const getCartItemCount = async (userId) => {
  try {
    if (!userId) {
      return { success: true, data: { count: 0 } };
    }

    const { data, error } = await supabase
      .from('cart_items')
      .select('quantity')
      .eq('user_id', userId);

    if (error) {
      throw createError('Failed to get cart count', 'FETCH_ERROR', error);
    }

    const count = data?.reduce((total, item) => total + item.quantity, 0) || 0;

    return {
      success: true,
      data: { count }
    };

  } catch (error) {
    console.error('Error getting cart count:', error);
    return {
      success: false,
      error: {
        message: error.message || 'Failed to get cart count',
        code: error.code || 'UNKNOWN_ERROR'
      }
    };
  }
};

/**
 * Validate cart before checkout
 * @param {string} userId - User ID
 * @returns {Promise<Object>} Validation result
 */
export const validateCart = async (userId) => {
  try {
    const cartResult = await getCartItems(userId);
    
    if (!cartResult.success) {
      return cartResult;
    }

    const { items } = cartResult.data;
    const issues = [];

    if (items.length === 0) {
      issues.push({
        type: 'empty_cart',
        message: 'Your cart is empty'
      });
    }

    // Check each item for availability and stock
    for (const item of items) {
      if (!item.product || item.product.status !== 'active') {
        issues.push({
          type: 'unavailable_product',
          productId: item.productId,
          message: `${item.name} is no longer available`
        });
        continue;
      }

      const availableStock = item.variant?.stock ?? item.product.stock;
      
      if (item.quantity > availableStock) {
        issues.push({
          type: 'insufficient_stock',
          productId: item.productId,
          variantId: item.variantId,
          available: availableStock,
          requested: item.quantity,
          message: `Only ${availableStock} units of ${item.name} are available`
        });
      }

      // Check for price changes
      const currentPrice = item.variant?.price ?? item.product.price;
      if (Math.abs(item.price - currentPrice) > 0.01) {
        issues.push({
          type: 'price_change',
          productId: item.productId,
          variantId: item.variantId,
          oldPrice: item.price,
          newPrice: currentPrice,
          message: `The price of ${item.name} has changed`
        });
      }
    }

    return {
      success: true,
      data: {
        isValid: issues.length === 0,
        issues,
        items
      }
    };

  } catch (error) {
    console.error('Error validating cart:', error);
    return {
      success: false,
      error: {
        message: error.message || 'Failed to validate cart',
        code: error.code || 'UNKNOWN_ERROR'
      }
    };
  }
};

/**
 * Transform cart item data
 * @param {Object} rawItem - Raw cart item data
 * @returns {Object} Transformed cart item
 */
const transformCartItem = (rawItem) => {
  if (!rawItem) return null;

  const product = rawItem.product;
  const variant = rawItem.variant;

  return {
    id: rawItem.id,
    productId: rawItem.product_id,
    variantId: rawItem.variant_id,
    quantity: rawItem.quantity,
    price: parseFloat(rawItem.price),
    
    // Product details
    name: variant?.name ? `${product.name} - ${variant.name}` : product.name,
    slug: product.slug,
    image: product.images?.[0]?.url || '/placeholder-product.jpg',
    stock: variant?.stock ?? product.stock,
    
    // Calculated fields
    subtotal: parseFloat(rawItem.price) * rawItem.quantity,
    inStock: (variant?.stock ?? product.stock) > 0,
    
    // Raw data for reference
    product,
    variant,
    
    createdAt: rawItem.created_at,
    updatedAt: rawItem.updated_at
  };
};

/**
 * Calculate tax amount
 * @param {number} subtotal - Subtotal amount
 * @returns {number} Tax amount
 */
const calculateTax = (subtotal) => {
  // Simple tax calculation - replace with your tax logic
  const TAX_RATE = 0.08; // 8% tax rate
  return Math.round(subtotal * TAX_RATE * 100) / 100;
};