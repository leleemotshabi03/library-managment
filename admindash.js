import {initializeApp} from "https://www.gstatic.com/firebasejs/9.22.1/firebase-app.js" ;

import {collection,addDoc ,getFirestore ,getDocs} from "https://www.gstatic.com/firebasejs/9.22.1/firebase-firestore.js";


 const firebaseConfig = {
    apiKey: "AIzaSyDZgSWAroy-nUTwgM_i78fmilQxcnDjOOM",
    authDomain: "library2-60d65.firebaseapp.com",
    projectId: "library2-60d65",
    storageBucket: "library2-60d65.firebasestorage.app",
    messagingSenderId: "921006866775",
    appId: "1:921006866775:web:0403785c62240def07be12",
    measurementId: "G-FR3MZKLXLG", 
  };
//Initialize Firebase
const app=initializeApp(firebaseConfig);
const db = getFirestore(app);

    console.log(books);
    const library=document.getElementById("dash");
    library.innerHTML="";
    books.forEach((book)=>{
      const div =document.createElement("div");
      div.innerHTML=`${book.title}<br> by${book.author} <br> categorie: ${book.category} <br> copie: ${book.availableCopies} <br> isbn: ${book.isbn}<br> <button >borrow</button>`
      library.appendChild(div);
    })
