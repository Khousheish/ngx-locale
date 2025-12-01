import { defineConfig } from 'vite';
import angular from '@analogjs/vite-plugin-angular';

export default defineConfig({
  plugins: [angular()],
  build: {
    lib: {
      entry: 'src/public-api.ts',
      name: 'LocaleData',
      fileName: (format) => `locale-data.${format}.js`,
      formats: ['es', 'cjs'],
    },
    rollupOptions: {
      external: ['@angular/core', '@angular/common', '@angular/forms', 'rxjs'],
      output: {
        globals: {
          '@angular/core': 'ng.core',
          '@angular/common': 'ng.common',
          '@angular/forms': 'ng.forms',
          rxjs: 'rxjs',
        },
      },
    },
  },
});
