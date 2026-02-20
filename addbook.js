import {initializeApp} from "https://www.gstatic.com/firebasejs/9.22.1/firebase-app.js" ;

import {collection,addDoc ,getFirestore ,getDocs,updateDoc,increment,getDoc , doc,setDoc, deleteDoc}
 from "https://www.gstatic.com/firebasejs/9.22.1/firebase-firestore.js";


 const firebaseConfig = {
    apiKey: "AIzaSyDZgSWAroy-nUTwgM_i78fmilQxcnDjOOM",
    authDomain: "library2-60d65.firebaseapp.com",
    projectId: "library2-60d65",
    storageBucket: "library2-60d65.firebasestorage.app",
    messagingSenderId: "921006866775",
    appId: "1:921006866775:web:0403785c62240def07be12",
    measurementId: "G-FR3MZKLXLG", 
  };

const app=initializeApp(firebaseConfig);
const db = getFirestore(app);

if(document.getElementById("addbtn"))
document.getElementById("addbtn").addEventListener('click', addbtn);

 async function addbtn(){

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const isbn = document.getElementById("isbn").value;
  const category = document.getElementById("category").value;
  const desc = document.getElementById("desc").value;
  const totalCopies = Number(document.getElementById("copies").value);
  if(!title || !author || !isbn || !category ||!copies || !desc || !totalCopies){
    alert("Please fill in all fields");
    return;
  }

  await addDoc(collection(db,"books"),{
    author:author,
    title:title,
    isbn:isbn,
    category:category,
    totalCopies:Number(totalCopies),
    desc:desc,
    availableCopies:totalCopies,

  })
  alert("book added successfully")

}
async function getBooks(){
   try{
    const firebooks= await getDocs(collection(db,"books"));
    console.log(firebooks)
    const books=[];
    firebooks.forEach((doc)=>{
        books.push({
            id:doc.id,
            ...doc.data()
        })

    });
   


    console.log(books);
    const library=document.getElementById("booksGrid");
    library.innerHTML="";
    books.forEach((book)=>{
      const div =document.createElement("div");
      div.innerHTML=`${book.title}<br> by${book.author} <br>
       category: ${book.category} <br> copies: ${book.availableCopies} <br> 
       isbn: ${book.isbn}<br> <button class="borrowBooks" data-id="${book.id}" id="borrowBook">borrow</button><br>
       <button id="returnBook" data-id="${book.id}">return</button>
       <button id="deleteBook" data-id="${book.id}">delete</button>
       <button id="editBook" data-id="${book.id}">edit</button>`
       
      library.appendChild(div);
     document.querySelectorAll("#deleteBook").forEach(btn=>{
      btn.addEventListener("click",()=> deleteBook(btn.dataset.id));
     });
     document.querySelectorAll(".edit-btn").forEach(btn=>{
      btn.addEventListener("click",(book)=>editBook(btn.dataset.id));
     });  

    })
    let total=0;
    books.forEach(book=>{
      total+= parseInt(book.totalCopies) || 0;
  
    });
    document.getElementById("total").innerHTML = total;
     
   } catch(error){

   }
   

  

document.querySelectorAll("#borrowBook").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const bookId = e.target.getAttribute("data-id");
        borrowbook(bookId);
        getBooks()
      });
    });

    

    document.querySelectorAll("#returnBook").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const bookId = e.target.getAttribute("data-id");
        returnBook(bookId);
        getBooks()
      });
    });


async function borrowbook(bookId){
  console.log(bookId)
   const bookRef = doc(db,"books" , bookId )

   //fetch BOOK;
const book=await getDoc(bookRef);
const bookSnap=book.data();
saveBookDetails(bookSnap,bookId)

if (bookSnap.availableCopies > 0){
//Decrease available copies
await updateDoc(bookRef,{
  availableCopies:increment(-1)
})

}
else{
  alert("no copies available")
}

}






async function returnBook(bookId) {
    const bookRef = doc(db, "books", bookId);
    const book = await getDoc(bookRef)
    const bookSnap = book.data();
    if (bookSnap.availableCopies === bookSnap.totalCopies){
        alert("All copies are already in the library")
    }else {
//Decrease available copies
    await updateDoc(bookRef, {
        availableCopies: increment(+1)
    })
    }
    //Fetch Book;
    //Update status if copies are available
    if (bookSnap.availableCopies > 0) {
        await updateDoc(bookRef, {
            status: "UnAvailable"
        })
    }
    deleteBooksDetails(bookId)

}


 }
getBooks();
//has to work with user
function saveBookDetails (bookSnap,bookId){
  const bookRef= doc(db ,"users", "fbGsB4la8iWpBJdydfdqhxssHDo2");
  const collectionRef=doc(bookRef,"borrowedBooks", bookId);

  setDoc(collectionRef,{
    title:bookSnap.title,
    author:bookSnap.author,
    isbn :bookSnap.isbn,
    
  })
}
  function deleteBooksDetails(bookId){
    const bookRef=doc(db,"users","fbGsB4la8iWpBJdydfdqhxssHDo2");
    deleteDoc(doc(bookRef,"borrowedBooks", bookId))
  }
  
  async function deleteBook(bookId) {
    const docRef = doc(db, "books", bookId);
  await deleteDoc(docRef);
  console.log("Document successfully deleted!");
  }
  

  //edit book 
  function editBook(id){
    id = Number(id);
    const book = books.find(b => b.id === id);
    const list = document.getElementById("books");
    list.innerList ="";

    book.forEach(b =>{
      const div = document.createElement('div');
      div.className ='book';
    })
  }
 
  
































