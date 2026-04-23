/**
 * Video Upload Service
 * Handles video uploads to Cloudinary (free tier supports up to 25GB)
 */

import fetch from 'node-fetch';

interface UploadResponse {
  public_id: string;
  secure_url: string;
  duration: number;
  size: number;
}

interface VideoMetadata {
  title: string;
  description: string;
  lessonId: number;
  duration: number;
  url: string;
  uploadedAt: Date;
}

const CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME || 'demo';
const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY || 'demo';
const CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET || 'demo';

/**
 * Upload video to Cloudinary
 * Free tier: 25GB storage, unlimited bandwidth
 */
export async function uploadVideo(
  videoBuffer: Buffer,
  filename: string,
  lessonId: number
): Promise<UploadResponse | null> {
  try {
    const formData = new FormData();
    const blob = new Blob([videoBuffer], { type: 'video/mp4' });
    
    formData.append('file', blob, filename);
    formData.append('upload_preset', 'forex_academy'); // Must be created in Cloudinary
    formData.append('resource_type', 'video');
    formData.append('public_id', `lessons/${lessonId}/${filename}`);
    formData.append('tags', `lesson-${lessonId},forex-academy`);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/video/upload`,
      {
        method: 'POST',
        body: formData as any,
      }
    );

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }

    const data = await response.json() as any;
    
    return {
      public_id: data.public_id,
      secure_url: data.secure_url,
      duration: data.duration || 0,
      size: data.bytes || 0,
    };
  } catch (error) {
    console.error('Video upload error:', error);
    return null;
  }
}

/**
 * Get video URL with transformations
 * Cloudinary allows free transformations: quality, format, size, etc.
 */
export function getVideoUrl(
  publicId: string,
  options?: {
    quality?: 'auto' | 'low' | 'medium' | 'high';
    format?: 'mp4' | 'webm' | 'ogv';
    width?: number;
    height?: number;
  }
): string {
  const transformations = [];

  if (options?.quality) {
    transformations.push(`q_${options.quality}`);
  }

  if (options?.format) {
    transformations.push(`f_${options.format}`);
  }

  if (options?.width && options?.height) {
    transformations.push(`w_${options.width},h_${options.height},c_fill`);
  }

  const transform = transformations.length > 0 ? `/${transformations.join('/')}` : '';
  
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/video/upload${transform}/${publicId}`;
}

/**
 * Get streaming URL for video player
 */
export function getStreamingUrl(publicId: string): string {
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/video/upload/fl_streaming_profile_auto/so_0/${publicId}.m3u8`;
}

/**
 * Delete video from Cloudinary
 */
export async function deleteVideo(publicId: string): Promise<boolean> {
  try {
    const timestamp = Math.floor(Date.now() / 1000);
    const signature = generateSignature(`public_id=${publicId}&timestamp=${timestamp}${CLOUDINARY_API_SECRET}`);

    const formData = new FormData();
    formData.append('public_id', publicId);
    formData.append('timestamp', timestamp.toString());
    formData.append('api_key', CLOUDINARY_API_KEY);
    formData.append('signature', signature);
    formData.append('resource_type', 'video');

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/resources/video/upload`,
      {
        method: 'DELETE',
        body: formData as any,
      }
    );

    return response.ok;
  } catch (error) {
    console.error('Video deletion error:', error);
    return false;
  }
}

/**
 * Generate SHA-1 signature for Cloudinary API
 */
function generateSignature(message: string): string {
  const crypto = require('crypto');
  return crypto.createHash('sha1').update(message).digest('hex');
}

/**
 * Get video analytics
 */
export async function getVideoAnalytics(publicId: string): Promise<any> {
  try {
    // Cloudinary free tier provides basic analytics
    // For detailed analytics, use Cloudinary dashboard
    return {
      publicId,
      views: 0, // Would require paid plan for real-time analytics
      bandwidth: 0,
    };
  } catch (error) {
    console.error('Analytics error:', error);
    return null;
  }
}

export default {
  uploadVideo,
  getVideoUrl,
  getStreamingUrl,
  deleteVideo,
  getVideoAnalytics,
};
