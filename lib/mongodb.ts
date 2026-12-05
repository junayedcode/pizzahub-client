import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient, type Db } from "mongodb";

const DATABASE_NAME = "pizzahub-client";

type MongoState = {
  client: MongoClient;
  db: Db;
};

type MongoGlobal = typeof globalThis & {
  pizzahubAuthMongo?: MongoState;
};

const globalForMongo = globalThis as MongoGlobal;

const isClosedTopologyError = (error: unknown) => {
  const name = (error as { name?: string } | null)?.name;

  return (
    name === "MongoTopologyClosedError" || name === "MongoNotConnectedError"
  );
};

const openMongo = (): MongoState => {
  const client = new MongoClient(process.env.MONGODB_URL as string, {
    serverSelectionTimeoutMS: 10000,
    connectTimeoutMS: 10000,
  });

  // A closed topology is terminal for that client. Drop the cached handle so
  // the next operation opens a new client instead of failing forever.
  client.on("topologyClosed", () => {
    if (globalForMongo.pizzahubAuthMongo?.client === client) {
      globalForMongo.pizzahubAuthMongo = undefined;
    }
  });

  return { client, db: client.db(DATABASE_NAME) };
};

const liveMongo = (): MongoState => {
  globalForMongo.pizzahubAuthMongo ??= openMongo();
  return globalForMongo.pizzahubAuthMongo;
};

const resetMongo = (state: MongoState) => {
  if (globalForMongo.pizzahubAuthMongo === state) {
    globalForMongo.pizzahubAuthMongo = undefined;
  }
};

// Better Auth resolves the adapter's database and client handles once. Wrap
// them so every access follows the current connection after a reconnect.
const forwardTo = <T extends object>(resolve: () => T): T =>
  new Proxy({} as T, {
    get(_target, property) {
      const current = resolve();
      const value = Reflect.get(current, property, current);

      return typeof value === "function" ? value.bind(current) : value;
    },
  });

const client = forwardTo(() => liveMongo().client);
const db = forwardTo(() => liveMongo().db);

const adapter = mongodbAdapter(db, { client });

// Retry once on a closed topology. This handles the first request after a
// failed cold-start connection instead of returning a 500 for that request.
export const authDatabase = new Proxy(adapter, {
  get(target, property, receiver) {
    const value = Reflect.get(target, property, receiver);

    if (typeof value !== "function") {
      return value;
    }

    return async (...args: unknown[]) => {
      const state = liveMongo();

      try {
        return await Reflect.apply(value, target, args);
      } catch (error) {
        if (!isClosedTopologyError(error)) {
          throw error;
        }

        resetMongo(state);

        const next = liveMongo();
        const nextValue = Reflect.get(adapter, property, receiver);

        if (typeof nextValue !== "function") {
          throw error;
        }

        return await Promise.resolve(
          Reflect.apply(nextValue, adapter, args)
        ).catch((retryError: unknown) => {
          resetMongo(next);
          throw retryError;
        });
      }
    };
  },
});
