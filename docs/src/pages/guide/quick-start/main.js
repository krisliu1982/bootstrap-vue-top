// main.js
import { createApp } from 'vue';
import App from './App.vue';

// 导入 Bootstrap CSS 或者 SCSS
import 'bootstrap/dist/css/bootstrap.css';

// 导入 BootstrapVueTop CSS
import 'bootstrap-vue-top/style.css';
// 导入 BootstrapVueTop 插件
import BootstrapVueTop from 'bootstrap-vue-top';

const app = createApp(App);
app.use(BootstrapVueTop);
app.mount('#app');
