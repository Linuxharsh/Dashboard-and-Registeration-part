// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBdJaf2kASYLJpueIPwmt0IdsWb4xUFsmU",
  authDomain: "e-gram-panchayet.firebaseapp.com",
  projectId: "e-gram-panchayet",
  storageBucket: "e-gram-panchayet.firebasestorage.app",
  messagingSenderId: "546331149186",
  appId: "1:546331149186:web:2ca7f2512a023d53fec59b",
  measurementId: "G-LGN116N2DH"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize services
window.auth = firebase.auth();
window.db = firebase.firestore();