// Fortuna Website — registered Firebase Web app configuration.
// This public source snapshot deliberately omits the Firebase Web API key.
// Configure a restricted client key from your own Firebase project only in a
// local/deployment-specific copy. Do not commit the key to this public repo.
// The production Firebase app may still serve its browser configuration.
// Source: Firebase Console > Project settings > Your apps > SDK setup.
// The included App Check site key is public-facing (not a private secret).
// Without an authorized Web API key, inference stays unavailable.
window.FORTUNA_FIREBASE_CONFIG = {
  apiKey: "AIzaSyCLk_TV_JjpOGM1jWjE10H6E2n00MW2fTg",
  authDomain: "fortuna-website-d0154.firebaseapp.com",
  projectId: "fortuna-website-d0154",
  storageBucket: "fortuna-website-d0154.firebasestorage.app",
  messagingSenderId: "464058102123",
  appId: "1:464058102123:web:359dad56cfa8862d52dc2e",
  measurementId: "G-1CVXD7YXY8"
};
// This value is *not* the above Firebase Web API key. It is the Web
// reCAPTCHA Enterprise key configured under Security > App Check.
window.FORTUNA_APPCHECK_SITE_KEY = "6Le3bzouAAAAAHrX3TA30dXE62u7NFUu71q4Nz5T";

// Explicit safety interlock. Keep false until Firebase App Check registration,
// authorized production origin, Firebase AI Logic enablement and Spark
// no-linked-billing status have been positively verified. SDK values alone do
// not authorize cloud inference.
// Set true only after verification and operator approval for a real request.
window.FORTUNA_FIREBASE_INFERENCE_APPROVED = false;

// P0 gates: verify no-linked-billing Spark plan and Gemini Developer API
// free-tier eligibility; configure allowed production web domain and App Check
// before a genuine request. Do not add App Check debug tokens to source.
// Analytics is optional and is not initialized by firebase-poc.html.
