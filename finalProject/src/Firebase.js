// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB8tB92CuqY8jomiK1KhZkxx8r48DmoXQk",
  authDomain: "placement-management-32d17.firebaseapp.com",
  projectId: "placement-management-32d17",
  storageBucket: "placement-management-32d17.firebasestorage.app",
  messagingSenderId: "625488667525",
  appId: "1:625488667525:web:f7eec45a0c5b957ee95aec",
  measurementId: "G-GG7TVGSX13"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
try {
  getAnalytics(app);
} catch {
  // Analytics optional in restricted environments
}
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export const waitForAuth = () =>
  new Promise((resolve) => {
    if (auth.currentUser) {
      resolve(auth.currentUser);
      return;
    }
    const unsubscribe = auth.onAuthStateChanged((user) => {
      unsubscribe();
      resolve(user);
    });
  });