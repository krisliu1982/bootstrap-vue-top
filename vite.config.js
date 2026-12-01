import { fileURLToPath, URL } from 'node:url'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import Icons from 'unplugin-icons/vite'
import IconsResolver from 'unplugin-icons/resolver'
import Components from 'unplugin-vue-components/vite'

export default defineConfig({
  plugins: [
    vue(),
    Icons({
      compiler: 'vue3',
      scale: 1, // SVG缩放比例
      defaultClass: 'bv-bi' // 默认 class
    }),
    Components({
      resolvers: [IconsResolver({ prefix: false, enabledCollections: ['bi'] })]
    })
  ],
  resolve: {
    alias: {
      '@lib': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: [
          'import',
          'mixed-decls',
          'color-functions',
          'global-builtin',
          'if-function'
        ],
      },
    },
  },
  build: {
    target: 'es2015',
    lib: {
      entry: resolve(import.meta.dirname, 'src/index.js'),
      name: 'BootstrapVueTop',
      fileName: (format) => format === 'umd' ? 'bootstrap-vue-top.umd.js' : 'bootstrap-vue-top.js',
      formats: ['es', 'umd'],

    },
    rolldownOptions: {
      external: ['vue', 'bootstrap'],
      output: {
        name: 'BootstrapVueTop',
        globals: {
          vue: 'Vue',
          bootstrap: 'bootstrap'
        },
        exports: 'named'
      }
    }
  }
})