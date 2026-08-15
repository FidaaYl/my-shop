// lib/services/storage.service.js
import { createClient } from '@/lib/utils/supabase/client'; // ✅ Use CLIENT-SIDE supabase

class StorageService {
  constructor() {
    // ✅ Use browser client for uploads
    this.supabase = createClient(); // No await needed for client
  }

  async uploadProductImage(file) {
    try {
      console.log(`Uploading file: ${file.name} Size: ${file.size} Type: ${file.type}`);
      
      // Check authentication first
      const { data: { user }, error: authError } = await this.supabase.auth.getUser();
      if (authError || !user) {
        console.error('User not authenticated:', authError);
        throw new Error('User not authenticated');
      }

      // Generate unique filename
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}_${Math.random().toString(36).substring(2)}.${fileExt}`;

      // Upload to Supabase Storage
      const { data, error } = await this.supabase.storage
        .from('product_images')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false
        });

      if (error) {
        console.error('Upload error:', error);
        throw error;
      }

      // Get public URL
      const { data: { publicUrl } } = this.supabase.storage
        .from('product_images')
        .getPublicUrl(fileName);

      console.log('Upload successful:', publicUrl);
      return publicUrl;

    } catch (error) {
      console.error('Upload failed:', error);
      console.log('Image upload failed');
      return null;
    }
  }

  async deleteProductImage(imagePath) {
    try {
      const { error } = await this.supabase.storage
        .from('product_images')
        .remove([imagePath]);

      if (error) {
        console.error('Delete error:', error);
        return false;
      }

      return true;
    } catch (error) {
      console.error('Delete failed:', error);
      return false;
    }
  }
}

export const storageService = new StorageService();