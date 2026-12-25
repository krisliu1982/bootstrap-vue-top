import { ViteSSG } from 'vite-ssg';
import app_ from './app.vue';

// Import all of Bootstrap’s CSS
import 'bootstrap/dist/css/bootstrap.css';
import './assets/docs.css';

import BootstrapVueTop from 'bootstrap-vue-top';

//import { createWebHistory } from 'vue-router';
//import NProgress from 'nprogress';
//import 'nprogress/nprogress.css';

//NProgress.configure({ showSpinner: false });

import { flatDocPages } from '@/assets/data.js';
const docModules = import.meta.glob('./docs/**/index.vue');

const routes = [
  {
    path: '/',
    component: () => import('./home.vue')
  }
];

const docsRoute = {
  path: '/docs',
  component: () => import('./docs.vue'),
children: [
  { path: '', redirect: flatDocPages[0].path },
  ...flatDocPages.map((page) => ({
    path: page.path,
    component: docModules[`./docs/${page.groupSlug}/${page.pageSlug}/index.vue`]
  }))
]
};
routes.push(docsRoute);



export const createApp = ViteSSG(
  // the root component
  app_,
  // vue-router options
  {   base: import.meta.env.BASE_URL,
  routes: routes,
  /*scrollBehavior(to, from, savedPosition) {
    // 处理锚点
    if (to.hash) {
      // 返回一个 Promise，确保等待 DOM 更新
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            el: to.hash,
            top: remToPx(4.5) // 考虑固定导航栏高度
          });
        }, 300); // 等待时间，根据页面复杂度调整
      });
    }

    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  },*/
  // 全局移除 router-link-active
  linkActiveClass: '',
  // 全局移除 router-link-exact-active
  linkExactActiveClass: '' },
  // function to have custom setups
  ({ app, router }) => {
    app.use(BootstrapVueTop);

router.beforeEach((to, from) => {
  if (to.hash) return;
  //NProgress.start();
});

router.afterEach((to, from) => {
  //NProgress.done();
});

router.onError((error) => {
  //NProgress.done();
  console.error('路由导航错误:', error);
});
  },
)


function remToPx(remValue) {
  const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
  return remValue * rootFontSize;
}