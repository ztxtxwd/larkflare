import type { SchemaDefinition } from '@larkflare/db'

/** Name of the Bitable table that stores objects inside a bucket Base. */
export const R2_OBJECTS_TABLE = 'objects'

/**
 * Row schema. `_id` is the object key; `token` stores the Feishu media
 * file_token as plain text; the remaining columns carry the S3-style object
 * metadata.
 *
 * `data` is the legacy attachment column. Rows written by older versions keep
 * their media token there, and new writes leave it empty: binding media to a
 * Bitable attachment field makes Feishu process the file again on every write,
 * while a text token is enough for `drive/v1/medias/:token/download` and
 * `batch_get_tmp_download_url`. The column stays declared so `ensure()` does
 * not try to retype existing buckets.
 */
export const R2_OBJECTS_SCHEMA: SchemaDefinition = {
  token: 'text',
  data: 'attachment',
  size: 'number',
  etag: 'text',
  content_type: 'text',
  metadata: 'json',
  updated_at: 'date',
}

/** Accepted request bodies for {@link R2Bucket.putObject}. */
export type R2Body = Buffer | Uint8Array | ArrayBuffer | string | Blob | AsyncIterable<Uint8Array>

export interface R2ObjectMetadata {
  key: string
  size: number
  etag: string
  contentType: string
  metadata: Record<string, string>
  lastModified: Date
}

export interface R2HeadObjectResult extends R2ObjectMetadata {
  /** Feishu Drive media token backing the object bytes. */
  fileToken: string
}

export interface R2Object extends R2HeadObjectResult {
  body: Buffer
}

export interface PutObjectOptions {
  contentType?: string
  metadata?: Record<string, string>
  fileName?: string
}

export interface ListObjectsOptions {
  prefix?: string
  delimiter?: string
  cursor?: string
  startAfter?: string
  limit?: number
}

export interface R2ListObjectsResult {
  objects: R2ObjectMetadata[]
  commonPrefixes: string[]
  isTruncated: boolean
  nextContinuationToken?: string
}

export interface R2BucketInfo {
  name: string
  baseToken: string
}
