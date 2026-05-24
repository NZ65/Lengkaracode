import "server-only";
import { GetObjectCommand, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { r2BucketName, r2Client } from "./client";

export async function createSignedUploadUrl(params: {
  key: string;
  contentType: string;
  expiresIn?: number;
}) {
  const command = new PutObjectCommand({
    Bucket: r2BucketName,
    Key: params.key,
    ContentType: params.contentType,
  });

  return getSignedUrl(r2Client, command, {
    expiresIn: params.expiresIn ?? 60 * 5,
  });
}

export async function createSignedDownloadUrl(params: {
  key: string;
  fileName?: string;
  expiresIn?: number;
}) {
  const command = new GetObjectCommand({
    Bucket: r2BucketName,
    Key: params.key,
    ResponseContentDisposition: params.fileName
      ? `attachment; filename="${params.fileName.replace(/"/g, "")}"`
      : undefined,
  });

  return getSignedUrl(r2Client, command, {
    expiresIn: params.expiresIn ?? 60 * 5,
  });
}

export async function deleteR2Object(key: string) {
  const command = new DeleteObjectCommand({
    Bucket: r2BucketName,
    Key: key,
  });

  return r2Client.send(command);
}
