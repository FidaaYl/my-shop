// contexts/WishlistContext.jsx

"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { wishlistService } from "@/lib/services/wishlist.service";
import { useAuth } from "./AuthContext"; // <-- 1. IMPORT USEAUTH

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth(); // <-- 2. GET THE USER FROM OUR CENTRAL CONTEXT
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = useCallback(async () => {
    if (!user) {
      // <-- 3. DON'T FETCH IF THERE'S NO USER
      setWishlistItems([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      // The service call is now protected by the user check
      const items = await wishlistService.getWishlist(user.id);
      setWishlistItems(items);
    } catch (error) {
      console.error("Failed to fetch wishlist:", error);
      // Handle error state if needed
    } finally {
      setLoading(false);
    }
  }, [user]); // <-- 4. RE-FETCH WHENEVER THE USER LOGS IN OR OUT

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const addToWishlist = async (productId) => {
    if (!user) return; // Guard clause
    const { data } = await wishlistService.addToWishlist(user.id, productId);
    if (data) {
      // Re-fetch the whole wishlist to get full product details
      await fetchWishlist();
    }
  };

  const removeFromWishlist = async (productId) => {
    if (!user) return; // Guard clause
    const { success } = await wishlistService.removeFromWishlist(
      user.id,
      productId
    );
    if (success) {
      setWishlistItems((prev) =>
        prev.filter((item) => item.product_id !== productId)
      );
    }
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some((item) => item.product_id === productId);
  };

  const value = {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    loading,
    wishlistCount: wishlistItems.length,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
};
