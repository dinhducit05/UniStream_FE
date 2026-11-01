import './assets/main.css'
import '../public/output.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import vue3GoogleLogin from "vue3-google-login";

const app = createApp(App)

app.use(router)

app.mount('#app')

app.use(vue3GoogleLogin, {
  clientId: "19947129411-nl7l96c3oimne6q6qlo3k3f78is7fnmp.apps.googleusercontent.com",
});
