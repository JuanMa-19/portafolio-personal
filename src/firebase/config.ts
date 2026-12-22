import type { FirebaseApp } from 'firebase/app';
import type { Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY?.trim() ?? '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() ?? '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim() ?? '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim() ?? '',
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() ?? '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID?.trim() ?? '',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID?.trim() ?? '',
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.appId,
);

let cachedApp: FirebaseApp | null = null;
let cachedDb: Firestore | null = null;

async function ensureFirebaseApp(): Promise<FirebaseApp | null> {
  if (!isFirebaseConfigured) return null;
  if (cachedApp) return cachedApp;

  const { getApp, getApps, initializeApp } = await import('firebase/app');
  cachedApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  return cachedApp;
}

async function ensureFirestore(): Promise<Firestore | null> {
  if (cachedDb) return cachedDb;
  const app = await ensureFirebaseApp();
  if (!app) return null;

  const { getFirestore } = await import('firebase/firestore');
  cachedDb = getFirestore(app);
  return cachedDb;
}

export function initFirebaseAnalyticsSafely(): void {
  if (!isFirebaseConfigured || !firebaseConfig.measurementId) {
    if (import.meta.env.DEV && !isFirebaseConfigured) {
      console.info(
        '[Firebase] Variables VITE_FIREBASE_* no configuradas. Modo seguro activo (fallback a mailto en Contacto).',
      );
    }
    return;
  }

  if (typeof window === 'undefined') return;

  void (async () => {
    try {
      const app = await ensureFirebaseApp();
      if (!app) return;
      const { getAnalytics, isSupported } = await import('firebase/analytics');
      const supported = await isSupported();
      if (supported) {
        getAnalytics(app);
      }
    } catch {
      // Ignore analytics errors in restricted browsers or adblockers
    }
  })();
}

// Initialize analytics non-blockingly when configured
initFirebaseAnalyticsSafely();

export interface ContactMessagePayload {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export type ContactSubmitResult =
  | { status: 'firestore'; id: string }
  | { status: 'fallback-mailto' };

export async function submitContactMessage(
  payload: ContactMessagePayload,
): Promise<ContactSubmitResult> {
  const db = await ensureFirestore();
  if (!db) {
    return { status: 'fallback-mailto' };
  }

  const { addDoc, collection, serverTimestamp } = await import(
    'firebase/firestore'
  );

  const docRef = await addDoc(collection(db, 'contact_messages'), {
    name: payload.name,
    email: payload.email,
    topic: payload.topic,
    message: payload.message,
    createdAt: serverTimestamp(),
  });

  return { status: 'firestore', id: docRef.id };
}
