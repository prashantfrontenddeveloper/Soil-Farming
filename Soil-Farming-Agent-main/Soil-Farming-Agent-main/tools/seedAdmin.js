/*
  Usage:
    1) Create a Firebase service account JSON in GCP and download it locally
    2) Set env var: GOOGLE_APPLICATION_CREDENTIALS=/path/to/serviceAccountKey.json
    3) Run: node tools/seedAdmin.js --uid=<AUTH_UID> --email=<email> --name="Admin Name"

  This script uses the Firebase Admin SDK to write a user document with role 'admin'.
*/

import admin from 'firebase-admin';
import fs from 'fs';
import path from 'path';

const args = Object.fromEntries(process.argv.slice(2).map(a => a.split('=')));
const uid = (args['--uid'] || args['uid'] || args['--u']);
const email = (args['--email'] || args['email'] || args['--e']);
const name = (args['--name'] || args['name'] || args['--n']) || 'Admin';

if (!uid || !email) {
  console.error('Usage: node tools/seedAdmin.js --uid=<AUTH_UID> --email=<email> [--name="Admin Name"]');
  process.exit(1);
}

try {
  // Initialize admin SDK using GOOGLE_APPLICATION_CREDENTIALS
  if (!admin.apps.length) {
    const credPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;
    if (!credPath) throw new Error('Set env var GOOGLE_APPLICATION_CREDENTIALS to service account JSON path');
    const serviceAccount = JSON.parse(fs.readFileSync(path.resolve(credPath), 'utf8'));

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
  }

  const db = admin.firestore();
  await db.doc(`users/${uid}`).set({
    uid,
    email,
    fullName: name,
    role: 'admin',
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  }, { merge: true });

  console.log('Admin user seeded:', uid);
} catch (err) {
  console.error('Failed to seed admin:', err.message);
  process.exit(1);
}