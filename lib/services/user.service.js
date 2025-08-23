// lib/services/user.service.js

// This service is now "pure" - it accepts a client as an argument.
class UserService {
  async getAllUsers(supabaseAdmin) {
    if (!supabaseAdmin || typeof supabaseAdmin.auth?.admin?.listUsers !== 'function') {
      console.error("UserService Error: Invalid Supabase admin client provided.");
      return [];
    }

    const { data: { users }, error } = await supabaseAdmin.auth.admin.listUsers();
    
    if (error) {
      console.error('Service Error: getAllUsers', error.message);
      return [];
    }
    return users;
  }
}

export const userService = new UserService();