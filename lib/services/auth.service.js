// lib/services/auth.service.js
import { supabase } from '@/lib/config/database';

class AuthService {
  /**
   * Signs up a new user with email, password, and additional data.
   */
  async signUp({ email, password, firstName, lastName }) {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        // This stores the user's name in the 'user_metadata' in Supabase
        data: {
          first_name: firstName,
          last_name: lastName,
        },
      },
    });

    if (error) {
      // Return a structured error object
      return { success: false, error: { message: error.message } };
    }
    // Supabase sends a confirmation email, so we just return success.
    return { success: true };
  }
  
  /**
   * Signs in a user.
   */
  async signIn({ email, password }) {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    if (error) {
      return { success: false, error: { message: error.message } };
    }
    return { success: true };
  }

  /**
   * Signs out the current user.
   */
  async signOut() {
    await supabase.auth.signOut();
  }
}

export const authService = new AuthService();