import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { isAdminRequestAuthenticated } from "../../../../../shared/server/adminAuth";
import { getWorksCollection } from "../../../../../shared/server/mongodb";
import {
  serializeWorkDocument,
  validateWorkPayload,
} from "../../../../../features/works/lib/workValidation";

export const dynamic = "force-dynamic";

function unauthorizedResponse() {
  return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
}

export async function PATCH(request, context) {
  if (!isAdminRequestAuthenticated(request)) {
    return unauthorizedResponse();
  }

  const { id } = await context.params;
  if (!id || !ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid work id." }, { status: 400 });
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

  let validated;
  try {
    validated = validateWorkPayload(body, { partial: true });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || "Invalid update payload." },
      { status: error.statusCode || 400 }
    );
  }

  try {
    const collection = await getWorksCollection();
    const updatedDoc = await collection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: validated },
      { returnDocument: "after" }
    );

    if (!updatedDoc) {
      return NextResponse.json({ error: "Work not found." }, { status: 404 });
    }

    return NextResponse.json({ work: serializeWorkDocument(updatedDoc) });
  } catch (error) {
    if (error?.code === "MISSING_MONGODB_URI" || error?.statusCode === 503) {
      return NextResponse.json(
        { error: "Database is not configured." },
        { status: 503 }
      );
    }

    console.error("[api/admin/works/[id]] PATCH failed", { id, error });
    return NextResponse.json(
      { error: "Failed to update work." },
      { status: 500 }
    );
  }
}

export async function DELETE(request, context) {
  if (!isAdminRequestAuthenticated(request)) {
    return unauthorizedResponse();
  }

  const { id } = await context.params;
  if (!id || !ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid work id." }, { status: 400 });
  }

  try {
    const collection = await getWorksCollection();
    const result = await collection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "Work not found." }, { status: 404 });
    }

    return NextResponse.json({ deletedId: id });
  } catch (error) {
    if (error?.code === "MISSING_MONGODB_URI" || error?.statusCode === 503) {
      return NextResponse.json(
        { error: "Database is not configured." },
        { status: 503 }
      );
    }

    console.error("[api/admin/works/[id]] DELETE failed", { id, error });
    return NextResponse.json(
      { error: "Failed to delete work." },
      { status: 500 }
    );
  }
}
