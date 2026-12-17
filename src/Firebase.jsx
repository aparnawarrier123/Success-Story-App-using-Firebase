import{ initializeApp }from "firebase/app";
import{ getDatabase }from "firebase/database";

const firebaseConfig={
  apiKey: "AIzaSyByGM963CVDbmK_ZouKxSocFRd4t01U7FI",
  authDomain: "successstory-c324a.firebaseapp.com",
  databaseURL: "https://successstory-c324a-default-rtdb.firebaseio.com",
  projectId: "successstory-c324a",
  storageBucket: "successstory-c324a.firebasestorage.app",
  messagingSenderId: "362181797937",
  appId: "1:362181797937:web:db45acad5a7dd9e2d60d10"
};


const app=initializeApp(firebaseConfig);
const db=getDatabase(app);
export default db;
