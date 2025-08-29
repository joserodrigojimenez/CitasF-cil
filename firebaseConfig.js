// Importar Firebase
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Configuración de tu proyecto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCqMcZ194usQa1zcUH_G0bSaDwoQS6lWTg",
  authDomain: "reservascitasapp.firebaseapp.com",
  projectId: "reservascitasapp",
  storageBucket: "reservascitasapp.firebasestorage.app",
  messagingSenderId: "560350902411",
  appId: "1:560350902411:web:61fb434e3090cc03ebfc8e"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar servicios que usarás
export const auth = getAuth(app);
export const db = getFirestore(app);
