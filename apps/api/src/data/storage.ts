import { constants } from "node:fs";
import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

import {
  cert,
  getApps,
  initializeApp,
  type ServiceAccount,
} from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

import type { MockDatabase } from "./mock.js";

export type DataStoreMode = "mock" | "firestore";

const firestoreCollectionName =
  process.env.CHURCHOS_FIRESTORE_COLLECTION?.trim() || "runtime";
const firestoreDocumentId =
  process.env.CHURCHOS_FIRESTORE_DOCUMENT?.trim() || "churchos-local";
const repoRootPath = fileURLToPath(new URL("../../../../", import.meta.url));

let firestorePromise: Promise<Firestore> | null = null;

export function getDataStoreMode(): DataStoreMode {
  return process.env.CHURCHOS_DATA_MODE?.trim() === "firestore" ? "firestore" : "mock";
}

async function fileExists(path: string) {
  try {
    await access(path, constants.R_OK);
    return true;
  } catch {
    return false;
  }
}

async function resolveServiceAccountPath() {
  const configuredPaths = [
    process.env.FIRESTORE_SERVICE_ACCOUNT_PATH?.trim(),
    process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim(),
    "k.json",
  ].filter((value): value is string => Boolean(value));

  for (const candidate of configuredPaths) {
    const resolvedPath = resolve(repoRootPath, candidate);

    if (await fileExists(resolvedPath)) {
      return resolvedPath;
    }
  }

  return null;
}

async function getFirestoreClient() {
  if (!firestorePromise) {
    firestorePromise = (async () => {
      const serviceAccountPath = await resolveServiceAccountPath();

      if (!serviceAccountPath) {
        throw new Error(
          "Firestore mode was requested, but no service account key was found. Set FIRESTORE_SERVICE_ACCOUNT_PATH or GOOGLE_APPLICATION_CREDENTIALS.",
        );
      }

      const raw = await readFile(serviceAccountPath, "utf8");
      const serviceAccount = JSON.parse(raw) as ServiceAccount & {
        project_id?: string;
      };
      const projectId =
        process.env.FIRESTORE_PROJECT_ID?.trim() || serviceAccount.project_id;
      const appOptions = projectId
        ? {
            credential: cert(serviceAccount),
            projectId,
          }
        : {
            credential: cert(serviceAccount),
          };
      const app = getApps()[0] ?? initializeApp(appOptions);
      const databaseId = process.env.FIRESTORE_DATABASE_ID?.trim();

      return databaseId ? getFirestore(app, databaseId) : getFirestore(app);
    })();
  }

  return firestorePromise;
}

function getRuntimeDocumentRef(db: Firestore, documentId = firestoreDocumentId) {
  return db.collection(firestoreCollectionName).doc(documentId);
}

export async function loadFirestoreDatabase(createInitialDatabase: () => MockDatabase) {
  return loadFirestoreRuntimeDocument(firestoreDocumentId, createInitialDatabase);
}

export async function persistFirestoreDatabase(database: MockDatabase) {
  await persistFirestoreRuntimeDocument(firestoreDocumentId, database);
}

export async function loadFirestoreRuntimeDocument<T extends object>(
  documentId: string,
  createInitialValue: () => T,
) {
  const db = await getFirestoreClient();
  const snapshot = await getRuntimeDocumentRef(db, documentId).get();

  if (snapshot.exists) {
    return snapshot.data() as Partial<T>;
  }

  const initial = createInitialValue();
  await getRuntimeDocumentRef(db, documentId).set(initial);

  return initial;
}

export async function persistFirestoreRuntimeDocument<T extends object>(
  documentId: string,
  value: T,
) {
  const db = await getFirestoreClient();

  await getRuntimeDocumentRef(db, documentId).set(value as Record<string, unknown>);
}

export async function getDataStoreStatus() {
  const mode = getDataStoreMode();

  if (mode === "mock") {
    return {
      mode,
      target: "data/runtime/mock-db.json",
    };
  }

  return {
    mode,
    target: await resolveServiceAccountPath(),
  };
}
