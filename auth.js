import {initializeApp} from "https://www.gstatic.com/firebasejs/9.22.1/firebase-app.js";

import {
  getAuth, 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
         
} from "https://www.gstatic.com/firebasejs/9.22.1/firebase-auth.js";

import{getFirestore,doc, setDoc} from "https://www.gstatic.com/firebasejs/9.22.1/firebase-firestore.js";


 const firebaseConfig = {
    apiKey: "AIzaSyDZgSWAroy-nUTwgM_i78fmilQxcnDjOOM",
    authDomain: "library2-60d65.firebaseapp.com",
    projectId: "library2-60d65",
    storageBucket: "library2-60d65.firebasestorage.app",
    messagingSenderId: "921006866775",
    appId: "1:921006866775:web:0403785c62240def07be12",
    measurementId: "G-FR3MZKLXLG"
  };
  const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


const signupButton = document.getElementById("signup");
const logOutButton = document.getElementById("logOut");

if (signupButton){
  signupButton.addEventListener('click',signup);
}
if(logOutButton){
  logOutButton.addEventListener('click', logOut);
}
onAuthStateChanged(auth,(user)=>{
  if(user){
    console.log("user is logged in:")
    if(user.email==="admin@gmail.com"){
      console.log("logged")

    }else{
      
    }

  }else{
    console.log("user is logged out")
  }
})


function signup(){
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

   

    createUserWithEmailAndPassword(auth, email, password).then(async(userCredential) => {
      const user = userCredential.user;
      await setDoc(doc(db, "users", user.uid),{
       
        email: email,
      });
      alert("Sign Up Successful");

      window.location.href = "login.html";

    }).catch((error)=>{
      const errorCode = error.code;
      const errorMessage = error.message;
      console.error('Error during sign up:', errorCode, errorMessage);
    })
};


const signinButton = document.getElementById("signin");

if (signinButton){
  signinButton.addEventListener('click',signin);
}
async function logOut(){
 await signOut(auth);
 window.location.href="login.html";
}
function signin(){
const email = document.getElementById("emailsignin").value;
const password = document.getElementById("passwordsignin").value;

signInWithEmailAndPassword(auth, email, password).then(()=>{
  if (email === "admin@gmail.com"){
    alert("Admin Login Successful")
    window.location.href = "admindash.html";
  }
  else if (email === email){
    alert("User Login Successful")
    window.location.href = "studenthomepage2.html";
  }
}).catch((error)=>{
  const errorCode = error.code;
  alert("Error: " + errorCode);
})
}