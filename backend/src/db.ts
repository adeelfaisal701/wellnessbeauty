import { MongoClient, type Db } from "mongodb";

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error("MONGODB_URI is not configured");
}

const client = new MongoClient(mongoUri, {
  tls: true,
  family: 4,
});
let databasePromise: Promise<Db> | null = null;

export const getDatabase = (): Promise<Db> => {
  if (!databasePromise) {
    databasePromise = client.connect().then(() => {
      const databaseName = new URL(mongoUri).pathname.slice(1) || "wellness-beauty";
      return client.db(databaseName);
    });
  }
  return databasePromise;
};

export const ordersCollectionName = "orders";
