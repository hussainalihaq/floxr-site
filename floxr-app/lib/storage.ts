import {
  CompleteMultipartUploadCommand,
  CreateMultipartUploadCommand,
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  ListPartsCommand,
  S3Client,
  UploadPartCommand,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

/**
 * Private file storage. Works with AWS S3 (leave STORAGE_ENDPOINT unset) or any
 * S3-compatible service such as Cloudflare R2. The bucket must block public access.
 */
const { STORAGE_BUCKET, STORAGE_ACCESS_KEY_ID, STORAGE_SECRET_ACCESS_KEY, STORAGE_REGION, STORAGE_ENDPOINT, FORM_SECRET } =
  process.env;

export const PART_BYTES = 8 * 1024 * 1024;

export const uploadsReady = () =>
  Boolean(STORAGE_BUCKET && STORAGE_ACCESS_KEY_ID && STORAGE_SECRET_ACCESS_KEY && FORM_SECRET);

let cached: S3Client | undefined;
const s3 = () =>
  (cached ??= new S3Client({
    region: STORAGE_REGION || 'auto',
    endpoint: STORAGE_ENDPOINT || undefined,
    forcePathStyle: Boolean(STORAGE_ENDPOINT),
    credentials: { accessKeyId: STORAGE_ACCESS_KEY_ID!, secretAccessKey: STORAGE_SECRET_ACCESS_KEY! },
    // Browsers upload the parts, so the SDK must not require its own checksum.
    requestChecksumCalculation: 'WHEN_REQUIRED',
  }));

const at = (Key: string) => ({ Bucket: STORAGE_BUCKET!, Key });

export async function startUpload(key: string): Promise<string> {
  const res = await s3().send(new CreateMultipartUploadCommand({ ...at(key), ContentType: 'application/pdf' }));
  return res.UploadId!;
}

/** Signed URL for one part. The exact byte count is signed, so it can't be exceeded. */
export function partUrl(key: string, uploadId: string, partNumber: number, bytes: number): Promise<string> {
  return getSignedUrl(
    s3(),
    new UploadPartCommand({ ...at(key), UploadId: uploadId, PartNumber: partNumber, ContentLength: bytes }),
    { expiresIn: 3600, signableHeaders: new Set(['host', 'content-length']) },
  );
}

export type FinishResult = 'stored' | 'incomplete' | 'not-pdf';

export async function finishUpload(key: string, uploadId: string, size: number): Promise<FinishResult> {
  // Storage is the source of truth for which parts arrived.
  let parts;
  try {
    parts = (await s3().send(new ListPartsCommand({ ...at(key), UploadId: uploadId }))).Parts ?? [];
  } catch (error) {
    // Already completed by an earlier try whose reply was lost.
    if ((error as Error).name !== 'NoSuchUpload') throw error;
    const head = await s3().send(new HeadObjectCommand(at(key)));
    return head.ContentLength === size ? 'stored' : 'incomplete';
  }
  if (parts.reduce((sum, p) => sum + (p.Size ?? 0), 0) !== size) return 'incomplete';

  await s3().send(
    new CompleteMultipartUploadCommand({
      ...at(key),
      UploadId: uploadId,
      MultipartUpload: { Parts: parts.map(({ PartNumber, ETag }) => ({ PartNumber, ETag })) },
    }),
  );

  const first = await s3().send(new GetObjectCommand({ ...at(key), Range: 'bytes=0-1023' }));
  if (!(await first.Body!.transformToString('latin1')).includes('%PDF-')) {
    await s3().send(new DeleteObjectCommand(at(key)));
    return 'not-pdf';
  }
  return 'stored';
}


/** Five-minute download link. Only call after checking the admin sign-in. */
export function downloadUrl(key: string, fileName: string): Promise<string> {
  const safe = fileName.replace(/[^\w.\- ]/g, '_');
  return getSignedUrl(
    s3(),
    new GetObjectCommand({ ...at(key), ResponseContentDisposition: `attachment; filename="${safe}"` }),
    { expiresIn: 300 },
  );
}
