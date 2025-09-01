import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  "projectId": "aerogenie",
  "appId": "1:839143160176:web:2d69a1ae4cda6ea70437b5",
  "storageBucket": "aerogenie.firebasestorage.app",
  "apiKey": "AIzaSyBOML-iCq8mC0YoCXI8EOLI7CRTmlq6gvk",
  "authDomain": "aerogenie.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "839143160176"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
