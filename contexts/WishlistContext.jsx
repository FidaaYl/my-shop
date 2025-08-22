// contexts/WishlistContext.jsx
"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { createClient } from "@/lib/utils/supabase/client";
import { wishlistService } from "@/lib/services/wishlist.service";

const WishlistContext = createContext();

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  const fetchWishlist = useCallback(async (userId) => {
    setIsLoading(true);
    const items = await wishlistService.getWishlist(userId);
    setWishlistItems(items);
    setIsLoading(false);
  }, []);

  // Listen for authentication changes to fetch/clear the wishlist
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user;
      setUser(currentUser);
      if (currentUser) {
        fetchWishlist(currentUser.id);
      } else {
        // Clear wishlist on logout
        setWishlistItems([]);
      }
    });

    // Initial fetch on load
    const getInitialSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      const currentUser = session?.user;
      setUser(currentUser);
      if (currentUser) {
        fetchWishlist(currentUser.id);
      } else {
        setIsLoading(false);
      }
    };
    getInitialSession();

    return () => subscription?.unsubscribe();
  }, [supabase.auth, fetchWishlist]);

  const addToWishlist = async (productId) => {
    if (!user) {
      // Could redirect to login or show a toast
      alert("Please log in to add items to your wishlist.");
      return;
    }

    const result = await wishlistService.addToWishlist(user.id, productId);
    if (!result.error) {
      // Optimistically update the UI, then re-fetch for consistency
      fetchWishlist(user.id);
    }
  };

  const removeFromWishlist = async (productId) => {
    if (!user) return;

    const result = await wishlistService.removeFromWishlist(user.id, productId);
    if (result.success) {
      // Optimistically update the UI
      setWishlistItems((prev) =>
        prev.filter((item) => item.product_id !== productId)
      );
    }
  };

  // A helper function to quickly check if a product is in the wishlist
  const isInWishlist = (productId) => {
    return wishlistItems.some((item) => item.product_id === productId);
  };

  const value = {
    wishlistItems,
    isLoading,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}
