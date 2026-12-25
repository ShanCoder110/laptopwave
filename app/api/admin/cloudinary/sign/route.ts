import { createHash } from "node:crypto";
import { respond } from "../../../../../lib/api";

export function POST() {
  return respond(async () => {
    const { NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME: cloudName, CLOUDINARY_API_KEY: apiKey, CLOUDINARY_API_SECRET: secret } = process.env;
    if (!cloudName || !apiKey || !secret) return Response.json({ mode: "local" });

    const folder = "laptopwave/products";
    const timestamp = Math.floor(Date.now() / 1000);
    const signature = createHash("sha1").update(`folder=${folder}&timestamp=${timestamp}${secret}`).digest("hex");
    return Response.json({
      mode: "cloudinary", folder, timestamp, signature, apiKey, cloudName,
      uploadUrl: `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`,
    });
  }, true);
}
