import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { ok, badRequest, unauthorized, error } from "../shared/response";
import { getAuthUser } from "../shared/auth";
import { randomUUID } from "crypto";

const s3 = new S3Client({ region: process.env.AWS_REGION ?? "eu-central-1" });

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "video/mp4": "mp4",
  "video/quicktime": "mov",
};

const MAX_SIZES: Record<string, number> = {
  image: 5 * 1024 * 1024,  // 5 MB
  video: 50 * 1024 * 1024, // 50 MB
};

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  try {
    const user = await getAuthUser(event);
    if (!user) return unauthorized();

    const body = JSON.parse(event.body ?? "{}");
    const { contentType, fileSize, carId } = body;

    if (!contentType) return badRequest("contentType tələb olunur");
    if (!fileSize) return badRequest("fileSize tələb olunur");

    const ext = ALLOWED_TYPES[contentType];
    if (!ext) {
      return badRequest(
        `Dəstəklənməyən fayl növü. İcazə verilənlər: ${Object.keys(ALLOWED_TYPES).join(", ")}`
      );
    }

    const mediaType = contentType.startsWith("video") ? "video" : "image";
    const maxSize = MAX_SIZES[mediaType];
    if (fileSize > maxSize) {
      return badRequest(
        `Fayl ölçüsü ${mediaType === "video" ? "50MB" : "5MB"}-dən böyükdür`
      );
    }

    const fileKey = carId
      ? `cars/${carId}/${mediaType}s/${randomUUID()}.${ext}`
      : `users/${user.sub}/temp/${randomUUID()}.${ext}`;

    const command = new PutObjectCommand({
      Bucket: process.env.MEDIA_BUCKET!,
      Key: fileKey,
      ContentType: contentType,
      ContentLength: fileSize,
      Metadata: {
        uploadedBy: user.sub,
        carId: carId ?? "",
      },
    });

    const presignedUrl = await getSignedUrl(s3, command, {
      expiresIn: 300, // 5 minutes
    });

    const cdnUrl = `${process.env.CDN_URL}/${fileKey}`;

    return ok({
      uploadUrl: presignedUrl,
      fileKey,
      cdnUrl,
      expiresIn: 300,
    });
  } catch (err) {
    console.error("presignedUrl error:", err);
    return error("Yükləmə URL-i yaradılarkən xəta baş verdi");
  }
};
