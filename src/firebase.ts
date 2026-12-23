import { initializeApp } from 'firebase/app';
import {
  browserLocalPersistence,
  browserSessionPersistence,
  getAuth,
  GoogleAuthProvider,
  setPersistence,
  signInWithPopup,
  UserCredential,
} from 'firebase/auth';
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const BOOTSTRAPPED_ADMIN_EMAIL = 'arnavanand040@gmail.com';

const persistenceReady: Promise<void> = setPersistence(auth, browserLocalPersistence).catch(
  async () => {
    try {
      await setPersistence(auth, browserSessionPersistence);
    } catch {
      // Fall back silently to Firebase's default in-memory persistence if storage is blocked
    }
  }
);

let inFlightGoogleSignIn: Promise<UserCredential> | null = null;

export async function signInWithGoogle(): Promise<UserCredential> {
  if (inFlightGoogleSignIn) {
    return inFlightGoogleSignIn;
  }

  inFlightGoogleSignIn = (async () => {
    await persistenceReady;
    return signInWithPopup(auth, googleProvider);
  })();

  try {
    return await inFlightGoogleSignIn;
  } finally {
    inFlightGoogleSignIn = null;
  }
}

export interface AuthErrorDetails {
  title: string;
  message: string;
  code: string | null;
  severity: 'error' | 'warning';
  showCopyDomain?: boolean;
  hostname?: string;
}

export function getAuthErrorDetails(err: unknown): AuthErrorDetails {
  const errObj = err as { code?: unknown; message?: unknown } | null;
  const rawCode = typeof errObj?.code === 'string' ? errObj.code : '';
  const rawMsg = err instanceof Error ? err.message : String(errObj?.message || err || '');
  const hostname = typeof window !== 'undefined' ? window.location.hostname : '';

  const has = (token: string) => rawCode === token || rawMsg.includes(token);

  if (has('auth/unauthorized-domain')) {
    return {
      title: 'Domain not authorized for Google Sign-In',
      message:
        'Add this app domain to Firebase Console → Authentication → Settings → Authorized domains, then retry.',
      code: 'auth/unauthorized-domain',
      severity: 'warning',
      showCopyDomain: Boolean(hostname),
      hostname,
    };
  }

  if (has('auth/popup-blocked')) {
    return {
      title: 'Sign-in popup blocked',
      message:
        'Your browser blocked the Google popup window. Allow popups for this site in the address bar and click Continue with Google again.',
      code: 'auth/popup-blocked',
      severity: 'warning',
    };
  }

  if (has('auth/popup-closed-by-user')) {
    return {
      title: 'Sign-in popup closed',
      message: 'The Google sign-in window closed before finishing. Please try again.',
      code: 'auth/popup-closed-by-user',
      severity: 'warning',
    };
  }

  if (has('auth/cancelled-popup-request')) {
    return {
      title: 'Previous sign-in cancelled',
      message: 'Another sign-in attempt interrupted this popup. Please click once and wait for the Google window.',
      code: 'auth/cancelled-popup-request',
      severity: 'warning',
    };
  }

  if (has('auth/operation-not-allowed')) {
    return {
      title: 'Google provider not enabled',
      message:
        'Enable Google under Firebase Console → Authentication → Sign-in method to allow sign-ins.',
      code: 'auth/operation-not-allowed',
      severity: 'error',
    };
  }

  if (has('auth/network-request-failed')) {
    return {
      title: 'Network error during sign-in',
      message: 'Could not reach Google Authentication servers. Check your internet connection or VPN and retry.',
      code: 'auth/network-request-failed',
      severity: 'error',
    };
  }

  if (has('auth/user-disabled')) {
    return {
      title: 'Account disabled',
      message: 'This Google account has been disabled for this application. Contact the administrator.',
      code: 'auth/user-disabled',
      severity: 'error',
    };
  }

  if (has('auth/account-exists-with-different-credential')) {
    return {
      title: 'Account exists with another sign-in method',
      message: 'An account with this email already exists using a different provider.',
      code: 'auth/account-exists-with-different-credential',
      severity: 'warning',
    };
  }

  if (has('auth/web-storage-unsupported')) {
    return {
      title: 'Browser storage blocked',
      message: 'Enable cookies or site storage (or disable strict incognito blocking) to complete Google Sign-In.',
      code: 'auth/web-storage-unsupported',
      severity: 'warning',
    };
  }

  if (has('auth/invalid-api-key') || has('auth/configuration-not-found')) {
    return {
      title: 'Firebase Auth configuration issue',
      message: 'Firebase Authentication is not fully configured for this project. Verify Firebase Console settings.',
      code: rawCode || 'auth/configuration-not-found',
      severity: 'error',
    };
  }

  if (has('permission-denied') || has('PERMISSION_DENIED') || has('Missing or insufficient permissions')) {
    return {
      title: 'Profile sync permission issue',
      message: 'You signed in, but saving your user profile was rejected. Ensure your Google email is verified and retry.',
      code: 'firestore/permission-denied',
      severity: 'warning',
    };
  }

  return {
    title: 'Google Sign-In failed',
    message: 'Unable to complete sign-in right now. Please try again or continue as Guest while browsing.',
    code: rawCode || null,
    severity: 'error',
  };
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

let connectionChecked = false;
export async function testConnection(): Promise<boolean> {
  if (connectionChecked) return true;
  connectionChecked = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
      return false;
    }
    return true;
  }
}

testConnection();
