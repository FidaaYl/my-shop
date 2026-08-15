// contexts/AuthContext.jsx
"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { createClient } from "@/lib/utils/supabase/client";

const AuthContext = createContext({
  user: null,
  isAdmin: false,
  loading: true,
});

export const AuthProvider = ({ children }) => {
  const supabase = createClient();
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("🔴 AuthContext: useEffect is running. Setting up listener.");

    // The onAuthStateChange listener is the single source of truth.
    // It fires once on initial load, and again whenever the auth state changes.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      console.log(`🔴 AuthContext: onAuthStateChange fired! Event: ${event}`);
      const currentUser = session?.user ?? null;

      setUser(currentUser);

      const userIsAdmin = currentUser?.app_metadata?.user_role === "admin";
      setIsAdmin(userIsAdmin);

      console.log("🔴 AuthContext: User object is:", currentUser);
      console.log("🔴 AuthContext: Is user admin?", userIsAdmin);

      setLoading(false);
    });

    // Cleanup function to remove the listener when the component unmounts
    return () => {
      console.log("🔴 AuthContext: Cleaning up auth listener.");
      subscription?.unsubscribe();
    };
  }, [supabase]);

  const value = { user, isAdmin, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
