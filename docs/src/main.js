import { createApp } from 'vue';
import app_ from './app.vue';
import router from './router/index.js';

// Import all of Bootstrap’s CSS
import 'bootstrap/dist/css/bootstrap.css';
import './assets/docs.css';

import BootstrapVueTop from 'bootstrap-vue-top';

import { createHead } from '@unhead/vue/client';

const app = createApp(app_);
app.use(router);
app.use(createHead());
app.use(BootstrapVueTop);
app.mount('#app');
