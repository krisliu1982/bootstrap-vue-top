import { createApp } from 'vue'
import App from './App.vue'

import '@lib/styles/index.scss'
import BootstrapVueTop from '@lib'

const app = createApp(App)
app.use(BootstrapVueTop)
app.mount('#app')