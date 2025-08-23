// lib/utils/supabase-image.js
import { createClient } from '@/lib/utils/supabase/client';

/**
 * Get the public URL for a file in Supabase storage
 * @param {string} bucket - The storage bucket name
 * @param {string} path - The file path in the bucket
 * @returns {string} The public URL for the image
 */
export function getSupabaseImageUrl(bucket, path) {
  if (!bucket || !path) {
    console.error('Missing bucket or path for image URL');
    return '/placeholder-image.jpg'; // fallback
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!supabaseUrl) {
    console.error('Missing NEXT_PUBLIC_SUPABASE_URL');
    return '/placeholder-image.jpg';
  }

  // Remove leading slash if present
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  
  const publicUrl = `${supabaseUrl}/storage/v1/object/public/${bucket}/${cleanPath}`;
  console.log('🖼️ Generated image URL:', publicUrl);
  
  return publicUrl;
}

/**
 * Upload a file to Supabase storage
 * @param {File} file - The file to upload
 * @param {string} bucket - The storage bucket name
 * @param {string} path - The desired file path in the bucket
 * @returns {Promise<{url: string, error: null} | {url: null, error: string}>}
 */
export async function uploadToSupabase(file, bucket, path) {
  try {
    const supabase = createClient();
    
    console.log('📤 Uploading file:', { 
      fileName: file.name, 
      fileSize: file.size,
      bucket, 
      path 
    });

    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, file, {
        cacheControl: '3600',
        upsert: false, // Change to true if you want to overwrite existing files
      });

    if (error) {
      console.error('❌ Upload error:', error);
      return { url: null, error: error.message };
    }

    console.log('✅ Upload successful:', data);
    
    // Get the public URL
    const publicUrl = getSupabaseImageUrl(bucket, data.path);
    
    return { url: publicUrl, error: null };
  } catch (error) {
    console.error('💥 Upload exception:', error);
    return { url: null, error: error.message };
  }
}

/**
 * Check if a Supabase storage bucket exists and is accessible
 * @param {string} bucket - The storage bucket name
 * @returns {Promise<boolean>}
 */
export async function checkBucketAccess(bucket) {
  try {
    const supabase = createClient();
    
    const { data, error } = await supabase.storage
      .from(bucket)
      .list('', { limit: 1 });

    if (error) {
      console.error(`❌ Bucket ${bucket} access error:`, error);
      return false;
    }

    console.log(`✅ Bucket ${bucket} is accessible`);
    return true;
  } catch (error) {
    console.error(`💥 Bucket ${bucket} check exception:`, error);
    return false;
  }
}