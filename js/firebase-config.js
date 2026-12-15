// Firebase Web Configuration for "The History of Life"
// Paste your project's public web config from:
// Firebase Console -> Project Settings -> General -> Your apps -> Web app
// (Note: Firebase web config keys are public identifiers; data security is enforced by firestore.rules)

export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyDHfjQDQwty-MDveq_NrDLIfOl-yPif9Ac',
  authDomain: 'history-of-life-70dc1.firebaseapp.com',
  projectId: 'history-of-life-70dc1',
  storageBucket: 'history-of-life-70dc1.firebasestorage.app',
  messagingSenderId: '755106397872',
  appId: '1:755106397872:web:8c19dbf43ce4672b31c575',
  measurementId: 'G-X2LEWBELP8'
};

export function isFirebaseConfigured() {
  return Boolean(
    FIREBASE_CONFIG.apiKey &&
    !FIREBASE_CONFIG.apiKey.startsWith('REPLACE_') &&
    FIREBASE_CONFIG.projectId &&
    !FIREBASE_CONFIG.projectId.startsWith('REPLACE_')
  );
}
