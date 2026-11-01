import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyBuPIJ7pHc0YhAw7Y3oB-9jKF-LHyErR-o",
  authDomain: "unistream-af780.firebaseapp.com",
  projectId: "unistream-af780",
  storageBucket: "unistream-af780.firebasestorage.app",
  messagingSenderId: "519038396106",
  appId: "1:519038396106:web:d33ec80e07039570f6f633",
  measurementId: "G-XD1ZW61J31"
};

// Khởi tạo Firebase App
const app = initializeApp(firebaseConfig);

// Khởi tạo Cloud Messaging
const messaging = getMessaging(app);

// Request notification permission from user.
export const requestPermission = async () => {
    try {
        const currentToken = await getToken(messaging, {
            vapidKey: "BApQ3rXEToSBvGQqLug738yJMwJXYVWYuco3Fw-qM9SwAzEcy9S9K-Wp6LdKE8zod1Wz8RHKDMtHJmppZJ1tne4",
          });
        return currentToken;
    } catch (error) {
        console.error("Cannot get token: :", error);
    }
};

// Listen for messages from FCM while the page is open
export const onMessageListener = () =>
    new Promise((resolve) => {
      onMessage(messaging, (payload) => {
        console.log("Message received:", payload);
        resolve(payload);
      });
    });

// Export messing as use.
export { app, messaging };