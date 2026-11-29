import { createApp } from 'vue'
import App from './App.vue'

// 导入 Bootstrap CSS 或者 SCSS
import 'bootstrap/dist/css/bootstrap.css';

import '@lib/styles/index.scss'
import BootstrapVueTop from '@lib'

const app = createApp(App)
app.use(BootstrapVueTop)
app.mount('#app')