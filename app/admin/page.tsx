import { Admin } from "../../components/admin";
import { isAdmin } from "../../lib/admin-auth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const { NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  const cloudinary = Boolean(NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME && CLOUDINARY_API_KEY && CLOUDINARY_API_SECRET);
  return <Admin initiallyAuthenticated={await isAdmin()} cloudinary={cloudinary} />;
}
