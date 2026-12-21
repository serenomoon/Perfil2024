import { NextResponse } from "next/server";
import { isAdminRequestAuthenticated } from "../../../../shared/server/adminAuth";
import { uploadImageToCloudinary } from "../../../../shared/server/cloudinary";

export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!isAdminRequestAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let formData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Expected multipart/form-data request." },
      { status: 400 }
    );
  }

  const file = formData.get("file");

  try {
    const result = await uploadImageToCloudinary(file);
    return NextResponse.json(result);
  } catch (error) {
    const statusCode = error?.statusCode || 500;
    if (statusCode >= 500) {
      console.error("[api/admin/upload] POST failed", error);
    }

    return NextResponse.json(
      { error: error.message || "Failed to upload image." },
      { status: statusCode }
    );
  }
}
