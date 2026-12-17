import { MAX_IMAGE_BYTES } from '@/lib/constants';

const MAX_SIDE = 2000;

/**
 * Downscales large photos in the browser (phone photos are often 5-12 MB) so they fit the
 * server's upload limit. The server still re-validates and re-encodes everything it receives.
 */
export async function prepareImage(file: File): Promise<File> {
  const isRaster = /^image\/(jpeg|png|webp)$/.test(file.type);
  if (!isRaster) return file; // let the server reject it with a proper message
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.size <= 1.5 * 1024 * 1024) { bitmap.close(); return file; }
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.86));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' });
  } catch {
    return file;
  }
}

export const exceedsLimit = (file: File) => file.size > MAX_IMAGE_BYTES;
