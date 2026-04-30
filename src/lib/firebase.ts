import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

// Initialize Firebase with the provided configuration
const app = initializeApp(firebaseConfig);

// Use the database level ID from config or default
const dbId = (firebaseConfig as any).firestoreDatabaseId || '(default)';

export const db = getFirestore(app, dbId === '(default)' ? undefined : dbId);
export const auth = getAuth(app);
