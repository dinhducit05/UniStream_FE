import './assets/main.css'
import '../public/output.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import vue3GoogleLogin from "vue3-google-login";

import VueSocketIO from 'vue-3-socket.io'; // Vue 3 compatible plugin
import SocketIO from 'socket.io-client';

const app = createApp(App)

app.use(router)

app.mount('#app')

app.use(vue3GoogleLogin, {
  clientId: "19947129411-nl7l96c3oimne6q6qlo3k3f78is7fnmp.apps.googleusercontent.com",
});

app.use(new VueSocketIO({
    debug: true,
    connection: SocketIO("http://127.0.0.1:3000"),
    options: {
        path: "/socket.io"
    }
}));


