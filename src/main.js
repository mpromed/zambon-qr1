import { createApp } from 'vue'
import App from './App.vue'
// import router from './router'
import store from './store'
import "@/fonts.css"
import "@/main.css"
import "@/newstyle.css"
import setupGlobalEventHandlers from './globalEventHandlers'; 

setupGlobalEventHandlers(store); 

// createApp(App).use(store).use(router).mount('#app')
createApp(App).use(store).mount('#app')
