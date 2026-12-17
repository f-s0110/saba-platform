import 'server-only';
import sharp from 'sharp';
import { ALLOWED_IMAGE_EXT, ALLOWED_IMAGE_MIME, MAX_IMAGE_BYTES, MAX_IMAGE_MB } from '@/lib/constants';

export type SniffedType = 'image/jpeg' | 'image/png' | 'image/webp';

/** Identifies an image by its magic bytes (never trust the filename or the client-sent MIME). */
export function sniffImageType(buf: Uint8Array): SniffedType | null {
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (
    buf.length >= 8 &&
    buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47 &&
    buf[4] === 0x0d && buf[5] === 0x0a && buf[6] === 0x1a && buf[7] === 0x0a
  ) {
    return 'image/png';
  }
  if (
    buf.length >= 12 &&
    buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 && // RIFF
    buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50 // WEBP
  ) {
    return 'image/webp';
  }
  return null;
}

const EXT_TO_MIME: Record<string, SniffedType> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
};

export type ImageCheck = { ok: true; webp: Buffer } | { ok: false; status: number; error: string };

/**
 * Full upload validation + normalisation:
 *  1. size limit  2. extension allow-list  3. MIME allow-list  4. extension/MIME agreement
 *  5. magic bytes match  6. decode + re-encode to WebP (max 2000px, EXIF/GPS metadata stripped,
 *  pixel-count cap against decompression bombs). The re-encoded buffer is what gets stored.
 */
export async function validateAndNormalizeImage(file: File): Promise<ImageCheck> {
  if (file.size === 0) return { ok: false, status: 400, error: 'Датотеката е празна.' };
  if (file.size > MAX_IMAGE_BYTES) {
    return { ok: false, status: 413, error: `Сликата е преголема (максимум ${MAX_IMAGE_MB} MB).` };
  }

  const ext = file.name.includes('.') ? file.name.split('.').pop()!.toLowerCase() : '';
  if (!(ALLOWED_IMAGE_EXT as readonly string[]).includes(ext)) {
    return { ok: false, status: 415, error: 'Дозволени се само JPG, PNG или WebP слики.' };
  }
  if (!(ALLOWED_IMAGE_MIME as readonly string[]).includes(file.type)) {
    return { ok: false, status: 415, error: 'Дозволени се само JPG, PNG или WebP слики.' };
  }
  if (EXT_TO_MIME[ext] !== file.type) {
    return { ok: false, status: 415, error: 'Наставката не одговара на типот на датотеката.' };
  }

  const input = Buffer.from(await file.arrayBuffer());
  if (input.length > MAX_IMAGE_BYTES) return { ok: false, status: 413, error: `Сликата е преголема (максимум ${MAX_IMAGE_MB} MB).` };

  const sniffed = sniffImageType(input);
  if (!sniffed || sniffed !== file.type) {
    return { ok: false, status: 415, error: 'Содржината на датотеката не е валидна слика.' };
  }

  try {
    const webp = await sharp(input, { limitInputPixels: 50_000_000, failOn: 'error' })
      .rotate() // honour EXIF orientation, then metadata is dropped by default
      .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
    return { ok: true, webp };
  } catch {
    return { ok: false, status: 415, error: 'Сликата не може да се обработи. Обидете се со друга датотека.' };
  }
}
