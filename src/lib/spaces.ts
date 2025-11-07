import { S3Client, PutObjectCommand, DeleteObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

// Configure DigitalOcean Spaces client
const spacesClient = new S3Client({
  endpoint: process.env.DO_SPACES_ENDPOINT || 'https://nyc3.digitaloceanspaces.com',
  region: process.env.DO_SPACES_REGION || 'us-east-1',
  credentials: {
    accessKeyId: process.env.DO_SPACES_KEY || '',
    secretAccessKey: process.env.DO_SPACES_SECRET || '',
  },
  forcePathStyle: false,
});

const BUCKET_NAME = process.env.DO_SPACES_BUCKET || 'gaming-shop';
const CDN_ENDPOINT = process.env.DO_SPACES_CDN_ENDPOINT || '';

/**
 * Upload a file to DigitalOcean Spaces
 * @param file - File buffer
 * @param key - File path/name in the bucket
 * @param contentType - MIME type of the file
 * @returns Public URL of the uploaded file
 */
export async function uploadFile(
  file: Buffer,
  key: string,
  contentType: string = 'image/jpeg'
): Promise<string> {
  try {
    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
      Body: file,
      ACL: 'public-read',
      ContentType: contentType,
    });

    await spacesClient.send(command);

    // Return CDN URL if available, otherwise construct standard URL
    if (CDN_ENDPOINT) {
      return `${CDN_ENDPOINT}/${key}`;
    }

    const endpoint = process.env.DO_SPACES_ENDPOINT || 'https://nyc3.digitaloceanspaces.com';
    return `${endpoint.replace('https://', `https://${BUCKET_NAME}.`)}/${key}`;
  } catch (error) {
    console.error('Error uploading file to Spaces:', error);
    throw new Error('Failed to upload file');
  }
}

/**
 * Delete a file from DigitalOcean Spaces
 * @param key - File path/name in the bucket
 */
export async function deleteFile(key: string): Promise<void> {
  try {
    const command = new DeleteObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    });

    await spacesClient.send(command);
  } catch (error) {
    console.error('Error deleting file from Spaces:', error);
    throw new Error('Failed to delete file');
  }
}

/**
 * Generate a presigned URL for temporary access to a private file
 * @param key - File path/name in the bucket
 * @param expiresIn - Expiration time in seconds (default: 3600 = 1 hour)
 * @returns Presigned URL
 */
export async function getPresignedUrl(key: string, expiresIn: number = 3600): Promise<string> {
  try {
    const command = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    });

    const url = await getSignedUrl(spacesClient, command, { expiresIn });
    return url;
  } catch (error) {
    console.error('Error generating presigned URL:', error);
    throw new Error('Failed to generate presigned URL');
  }
}

/**
 * Extract file key from URL
 * @param url - Full URL of the file
 * @returns File key/path
 */
export function extractKeyFromUrl(url: string): string {
  try {
    const urlObj = new URL(url);
    return urlObj.pathname.substring(1); // Remove leading slash
  } catch (error) {
    console.error('Error extracting key from URL:', error);
    return url;
  }
}

/**
 * Generate a unique filename with timestamp
 * @param originalName - Original filename
 * @returns Unique filename
 */
export function generateUniqueFilename(originalName: string): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 15);
  const extension = originalName.split('.').pop();
  return `${timestamp}-${random}.${extension}`;
}

/**
 * Validate file type
 * @param mimetype - MIME type of the file
 * @returns Boolean indicating if file type is allowed
 */
export function isValidImageType(mimetype: string): boolean {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
  return allowedTypes.includes(mimetype);
}

/**
 * Get file extension from mimetype
 * @param mimetype - MIME type
 * @returns File extension
 */
export function getExtensionFromMimetype(mimetype: string): string {
  const map: { [key: string]: string } = {
    'image/jpeg': 'jpg',
    'image/jpg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/gif': 'gif',
  };
  return map[mimetype] || 'jpg';
}

