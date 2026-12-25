import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import Icons from 'unplugin-icons/vite';
import IconsResolver from 'unplugin-icons/resolver';
import Components from 'unplugin-vue-components/vite';

import { cloudflare } from '@cloudflare/vite-plugin';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const plugins = [
    vue(),
    Icons({
      compiler: 'vue3',
      scale: 1,
      defaultClass: 'bi'
    }),
    Components({
      resolvers: [IconsResolver({ prefix: false, enabledCollections: ['bi'] })]
    })
  ];

  if (mode !== 'ssg') plugins.push(cloudflare());

  return {
    plugins,
    base: '/',
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        'bootstrap-vue-top': fileURLToPath(new URL('../src/index.js', import.meta.url))
      }
    },
    server: {
      port: 8888,
      host: '0.0.0.0',
      open: true
    },
    build: {
      target: 'es2015'
    }
  };
});
