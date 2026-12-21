import dns from "node:dns";
import { MongoClient } from "mongodb";

const DEFAULT_DB_NAME = "test";
const DEFAULT_COLLECTION_NAME = "works";
let dnsConfigured = false;

function ensureSrvDnsInDevelopment(uri) {
  if (
    dnsConfigured ||
    process.env.NODE_ENV === "production" ||
    !uri.startsWith("mongodb+srv://")
  ) {
    return;
  }

  try {
    // Work around Windows/ISP routers rejecting Node.js c-ares SRV lookups
    dns.setServers(["1.1.1.1", "8.8.8.8"]);
    dnsConfigured = true;
  } catch {
    // Keep system DNS if override is not permitted
  }
}

function getMongoConfig() {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    const error = new Error("MONGODB_URI is not configured.");
    error.code = "MISSING_MONGODB_URI";
    error.statusCode = 503;
    throw error;
  }

  return {
    uri,
    dbName: process.env.MONGODB_DB?.trim() || DEFAULT_DB_NAME,
    collectionName:
      process.env.MONGODB_COLLECTION?.trim() || DEFAULT_COLLECTION_NAME,
  };
}

export async function getMongoClient() {
  const { uri } = getMongoConfig();
  ensureSrvDnsInDevelopment(uri);

  if (!globalThis.__perfilMongoClientPromise) {
    const client = new MongoClient(uri);
    globalThis.__perfilMongoClientPromise = client.connect().catch((error) => {
      globalThis.__perfilMongoClientPromise = null;
      throw error;
    });
  }

  return globalThis.__perfilMongoClientPromise;
}

export async function getWorksCollection() {
  const { dbName, collectionName } = getMongoConfig();
  const client = await getMongoClient();
  return client.db(dbName).collection(collectionName);
}

/**
 * Fetches works ordered by explicit `order` ascending (items without `order` fall back after ordered items),
 * then by `_id` descending (newest first). Computed directly in MongoDB.
 */
export async function findOrderedWorks(collection) {
  return collection
    .aggregate([
      {
        $addFields: {
          _sortOrder: { $ifNull: ["$order", 999999] },
        },
      },
      { $sort: { _sortOrder: 1, _id: -1 } },
      { $project: { _sortOrder: 0 } },
    ])
    .toArray();
}
