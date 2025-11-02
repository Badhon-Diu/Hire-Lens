// Import the functions you need from the SDKs you need
import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC3Nnd2zPKAEX2FA9OF7wM9rFpwd2Z5oA4",
  authDomain: "hirelens-be973.firebaseapp.com",
  projectId: "hirelens-be973",
  storageBucket: "hirelens-be973.firebasestorage.app",
  messagingSenderId: "323597091432",
  appId: "1:323597091432:web:238b4f11d5e5ca9f5ab1dd",
  measurementId: "G-2DED85GH76",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// eslint-disable-next-line no-unused-vars
const analytics = getAnalytics(app);

export { app };
