importScripts("https://www.gstatic.com/firebasejs/9.6.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.6.1/firebase-messaging-compat.js");

// Cấu hình Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBuPIJ7pHc0YhAw7Y3oB-9jKF-LHyErR-o",
  authDomain: "unistream-af780.firebaseapp.com",
  projectId: "unistream-af780",
  storageBucket: "unistream-af780.firebasestorage.app",
  messagingSenderId: "519038396106",
  appId: "1:519038396106:web:d33ec80e07039570f6f633",
  measurementId: "G-XD1ZW61J31"
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

// Xử lý thông báo khi app ở chế độ background
messaging.onBackgroundMessage((payload) => {
  console.log('FCM background:', payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: "/firebase-logo.png",
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
