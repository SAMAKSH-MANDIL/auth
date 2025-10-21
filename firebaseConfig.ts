import { initializeApp } from '@react-native-firebase/app';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBE4m-WcVnNeuh_cgKmLz7e_WFnAr2G5QY",
  authDomain: "kisanone-68e82.firebaseapp.com",
  projectId: "kisanone-68e82",
  storageBucket: "kisanone-68e82.firebasestorage.app",
  messagingSenderId: "536322116685",
  appId: "1:536322116685:android:840ab6f662096d4224e004",
  databaseURL: "https://kisanone-68e82-default-rtdb.firebaseio.com" // ✅ Add this line
};

const app = initializeApp(firebaseConfig);

export { app, auth, firestore, storage };
