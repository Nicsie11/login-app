// Import Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword }
  from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

// ✅ Replace this with your Firebase Config
const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_FIREBASE_PROJECT.firebaseapp.com",
  projectId: "YOUR_FIREBASE_PROJECT_ID",
  storageBucket: "YOUR_FIREBASE_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Elements
const loginContainer = document.querySelector('.login-container');
const registerContainer = document.querySelector('.register-container');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const registerLink = document.getElementById('registerLink');
const loginLink = document.getElementById('loginLink');

// Switch screens
registerLink.onclick = () => {
  loginContainer.classList.add('hidden');
  registerContainer.classList.remove('hidden');
};
loginLink.onclick = () => {
  registerContainer.classList.add('hidden');
  loginContainer.classList.remove('hidden');
};

// Register
registerBtn.onclick = async () => {
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;

  try {
    await createUserWithEmailAndPassword(auth, email, password);
    alert("✅ Account created successfully!");
    registerContainer.classList.add('hidden');
    loginContainer.classList.remove('hidden');
  } catch (error) {
    alert(error.message);
  }
};

// Login
loginBtn.onclick = async () => {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    alert("🎉 Login successful!");
    window.location = "dashboard.html"; // Redirect to dashboard (create later)
  } catch (error) {
    alert("❌ " + error.message);
  }
};
