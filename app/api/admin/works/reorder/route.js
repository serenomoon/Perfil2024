import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { isAdminRequestAuthenticated } from "../../../../../shared/server/adminAuth";
import { getWorksCollection } from "../../../../../shared/server/mongodb";

export const dynamic = "force-dynamic";

export async function PUT(request) {
  if (!isAdminRequestAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const { orderedIds } = body ?? {};
  if (!Array.isArray(orderedIds) || orderedIds.length === 0) {
    return NextResponse.json(
      { error: "orderedIds must be a non-empty array of work IDs." },
      { status: 400 }
    );
  }

  const operations = [];
  for (let index = 0; index < orderedIds.length; index += 1) {
    const id = orderedIds[index];
    if (typeof id !== "string" || !ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: `Invalid work ID at position ${index}.` },
        { status: 400 }
      );
    }

    operations.push({
      updateOne: {
        filter: { _id: new ObjectId(id) },
        update: { $set: { order: index } },
      },
    });
  }

  try {
    const collection = await getWorksCollection();
    await collection.bulkWrite(operations, { ordered: false });
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error?.code === "MISSING_MONGODB_URI" || error?.statusCode === 503) {
      return NextResponse.json(
        { error: "Database is not configured." },
        { status: 503 }
      );
    }

    console.error("[api/admin/works/reorder] PUT failed", error);
    return NextResponse.json(
      { error: "Failed to save work order." },
      { status: 500 }
    );
  }
}
