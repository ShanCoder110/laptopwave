import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const sessionName = "lw_admin_session";
export const sessionAge = 60 * 60 * 8;

export function passwordMatches(input: string, password: string) {
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(input), digest(password));
}

function signature(payload: string, password: string) {
  return createHmac("sha256", process.env.SHAN_ADMIN_SESSION_SECRET || password)
    .update("laptopwave/admin/v1:" + payload).digest("hex");
}

export function signSession(password: string) {
  const payload = `${Math.floor(Date.now() / 1000) + sessionAge}.${randomBytes(24).toString("hex")}`;
  return `${payload}.${signature(payload, password)}`;
}

export async function isAdmin() {
  const password = process.env.SHAN_ADMIN_PASSWORD;
  const token = (await cookies()).get(sessionName)?.value ?? "";
  const match = /^(\d{10})\.([a-f0-9]{48})\.([a-f0-9]{64})$/.exec(token);
  if (!password || !match || Number(match[1]) <= Date.now() / 1000) return false;
  return timingSafeEqual(Buffer.from(match[3], "hex"), Buffer.from(signature(`${match[1]}.${match[2]}`, password), "hex"));
}
