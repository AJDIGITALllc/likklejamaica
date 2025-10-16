importScripts("https://www.gstatic.com/firebasejs/10.14.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: self.CONFIG_API_KEY,
  authDomain: self.CONFIG_AUTH_DOMAIN,
  projectId: self.CONFIG_PROJECT_ID,
  messagingSenderId: self.CONFIG_MESSAGING_SENDER_ID,
  appId: self.CONFIG_APP_ID,
});

const messaging = firebase.messaging();
