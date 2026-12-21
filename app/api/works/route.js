import { NextResponse } from "next/server";
import {
  findOrderedWorks,
  getWorksCollection,
} from "../../../shared/server/mongodb";
import { serializeWorkDocument } from "../../../features/works/lib/workValidation";

export const dynamic = "force-dynamic";

export async function GET() {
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

    console.error("[api/works] GET failed", error);
    return NextResponse.json(
      { error: "Failed to load works." },
      { status: 500 }
    );
  }
}
