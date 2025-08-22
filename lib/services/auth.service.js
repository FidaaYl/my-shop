// lib/services/auth.service.js
import { supabase } from '@/lib/config/database';

class AuthService {
  /**
   * Signs up a new user with email, password, and additional data.
   */
   async updateUser(userId, dataToUpdate) {
    // We must use the admin client to update user_metadata.
    // This function should ONLY be called from a secure server environment (like a Server Action).
    // It's not safe to expose the service role key on the client.
    
    // NOTE: This will require the SERVICE_ROLE_KEY to be set up.
    // For now, we will create this logic inside the Server Action directly.
    // The service method is here as a placeholder for our architecture.
  }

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
       console.log("hey");
      return { success: false, error: { message: error.message } };
    }
    console.log("User signed in successfully");
    console.log(email, password);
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