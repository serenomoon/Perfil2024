import { createHash } from "node:crypto";

const CLOUDINARY_FOLDER = "profilepage";
const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024;

function getCloudinaryConfig() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

  const missing = [];
  if (!cloudName) missing.push("CLOUDINARY_CLOUD_NAME");
  if (!apiKey) missing.push("CLOUDINARY_API_KEY");
  if (!apiSecret) missing.push("CLOUDINARY_API_SECRET");

  if (missing.length > 0) {
    const error = new Error(
      `Cloudinary is not configured. Missing: ${missing.join(", ")}.`
    );
    error.code = "MISSING_CLOUDINARY_CONFIG";
    error.statusCode = 503;
    throw error;
  }

  return { cloudName, apiKey, apiSecret };
}

function createUploadError(message, statusCode = 400) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

export async function uploadImageToCloudinary(file) {
  const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();

  if (
    !file ||
    typeof file !== "object" ||
    typeof file.arrayBuffer !== "function"
  ) {
    throw createUploadError("Image file is required.", 400);
  }

  if (typeof file.type !== "string" || !file.type.startsWith("image/")) {
    throw createUploadError("Only image files are allowed.", 400);
  }

  if (typeof file.size !== "number" || file.size <= 0) {
    throw createUploadError("Image file cannot be empty.", 400);
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    throw createUploadError("Image file must be 10MB or smaller.", 400);
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const signaturePayload = `folder=${CLOUDINARY_FOLDER}&timestamp=${timestamp}${apiSecret}`;
  const signature = createHash("sha1").update(signaturePayload).digest("hex");

  const formData = new FormData();
  formData.append("file", file);
  formData.append("api_key", apiKey);
  formData.append("timestamp", String(timestamp));
  formData.append("folder", CLOUDINARY_FOLDER);
  formData.append("signature", signature);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok || !data?.secure_url) {
    const remoteMessage =
      data?.error?.message || `Cloudinary upload failed (${response.status}).`;
    throw createUploadError(remoteMessage, 502);
  }

  return {
    url: data.secure_url,
    publicId: data.public_id,
  };
}
