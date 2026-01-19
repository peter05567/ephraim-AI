// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import {  getFirestore } from "firebase/firestore";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDJ1V-nQRNHAhQERkVLt-uaUU1mOobgSvQ",
  authDomain: "ephraim-ai.firebaseapp.com",
  projectId: "ephraim-ai",
  storageBucket: "ephraim-ai.firebasestorage.app",
  messagingSenderId: "700804979485",
  appId: "1:700804979485:web:6916ee8b32614c16c1dff4",
  measurementId: "G-ZHPH01VD0H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});
export const db = getFirestore(app)