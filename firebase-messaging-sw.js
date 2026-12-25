importScripts('https://www.gstatic.com/firebasejs/12.6.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/12.6.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBU11V6dWbxGi1bsouLO1iMXwg50oS1020",
  authDomain: "findmate-12b87.firebaseapp.com",
  projectId: "findmate-12b87",
  storageBucket: "findmate-12b87.firebasestorage.app",
  messagingSenderId: "232494945021",
  appId: "1:232494945021:web:0e776c8f7b11407e382494"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "FINDMATE";
  const options = {
    body: payload.notification?.body || "You have a new FINDMATE update.",
    icon: "/favicon.ico"
  };

  self.registration.showNotification(title, options);
});
