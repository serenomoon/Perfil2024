import { NextResponse } from "next/server";
import { isAdminRequestAuthenticated } from "../../../../shared/server/adminAuth";
import {
  findOrderedWorks,
  getWorksCollection,
} from "../../../../shared/server/mongodb";
import {
  serializeWorkDocument,
  validateWorkPayload,
} from "../../../../features/works/lib/workValidation";

export const dynamic = "force-dynamic";

function unauthorizedResponse() {
  return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
}

export async function GET(request) {
  if (!isAdminRequestAuthenticated(request)) {
    return unauthorizedResponse();
  }

  try {
    const collection = await getWorksCollection();
    const docs = await findOrderedWorks(collection);

    const works = docs.map(serializeWorkDocument).filter(Boolean);
    return NextResponse.json({ works });
  } catch (error) {
    if (error?.code === "MISSING_MONGODB_URI" || error?.statusCode === 503) {
      return NextResponse.json(
        { error: "Database is not configured." },
        { status: 503 }
      );
    }

    console.error("[api/admin/works] GET failed", error);
    return NextResponse.json(
      { error: "Failed to load works." },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  if (!isAdminRequestAuthenticated(request)) {
    return unauthorizedResponse();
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
    validated = validateWorkPayload(body, { partial: false });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || "Invalid work payload." },
      { status: error.statusCode || 400 }
    );
  }

  try {
    const collection = await getWorksCollection();
    // Place newly created works at the very top of the reel
    const firstOrdered = await collection
      .find({ order: { $type: "number" } })
      .sort({ order: 1 })
      .limit(1)
      .toArray();
    const nextOrder =
      firstOrdered.length > 0 ? firstOrdered[0].order - 1 : 0;

    const docToInsert = { ...validated, order: nextOrder };
    const result = await collection.insertOne(docToInsert);
    const work = serializeWorkDocument({
      _id: result.insertedId,
      ...docToInsert,
    });

    return NextResponse.json({ work }, { status: 201 });
  } catch (error) {
    if (error?.code === "MISSING_MONGODB_URI" || error?.statusCode === 503) {
      return NextResponse.json(
        { error: "Database is not configured." },
        { status: 503 }
      );
    }

    console.error("[api/admin/works] POST failed", error);
    return NextResponse.json(
      { error: "Failed to create work." },
      { status: 500 }
    );
  }
}
