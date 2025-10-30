
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
  import { getAuth , createUserWithEmailAndPassword , signInWithEmailAndPassword ,  signInWithPopup , GoogleAuthProvider ,  signOut , 
 onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBsLaQSi0wUITwlQ6oh1DiYOONWoSKIz1c",
    authDomain: "authentication-f6121.firebaseapp.com",
    projectId: "authentication-f6121",
    storageBucket: "authentication-f6121.firebasestorage.app",
    messagingSenderId: "437278778677",
    appId: "1:437278778677:web:7c7de602ab6f0c9fce587c",
    measurementId: "G-2HS66B1TJV"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const auth = getAuth(app);
  const provider = new GoogleAuthProvider()

  //signUp code
  document.getElementById('sigup-btn')?.addEventListener('click', ()=>{
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    createUserWithEmailAndPassword(auth , email,password)
    .then(()=>{
        alert('SignUp Successfully')
        window.location.href = 'welcome.html';
    })
    .catch((error)=>{
        alert(error.message)
    })
  })

  //login code
   document.getElementById('logoin-btn')?.addEventListener('click', ()=>{
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    signInWithEmailAndPassword(auth , email,password)
    .then(()=>{
        alert('Login Successfully')
        window.location.href = 'welcome.html';
    })
    .catch((error)=>{
        alert(error.message)
    })
  })

  // Google code
  document.getElementById('google-bth')?.addEventListener('click' , ()=> {
    signInWithPopup(auth, provider)
    .then(()=>{
        alert('Login Successfully')
        window.location.href = 'welcome.html'
    })
    .catch((error)=>{
        alert((error.message))
    })
   
  })
 //logout code

 document.getElementById('logout-btn')?.addEventListener('click' , ()=>{
  signOut(auth)
  .then(()=>{
    alert('LogOut Successfully')
    window.location.href = 'index.html'
  })
  .catch((error)=>{
    alert(error.message)
  })
 })
 
 //show user email on welcome page

 onAuthStateChanged(auth, (user) => {
  if (user && window.location.pathname.includes('welcome.html')){
     document.getElementById('user-email').textContent = user.email
  }else if(!user && window.location.pathname.includes('welcome.html')){
    window.location.href = 'index.html'
  }

 })



























