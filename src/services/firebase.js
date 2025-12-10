import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyCAfOQ2rdU0ufX2uVTl4DgfoSNRKWDgvzM",
  authDomain: "apploginsenha-131ad.firebaseapp.com",
  projectId: "apploginsenha-131ad",
  storageBucket: "apploginsenha-131ad.firebasestorage.app",
  messagingSenderId: "189417148417",
  appId: "1:189417148417:web:a7b5471e1748cefb047000",
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
