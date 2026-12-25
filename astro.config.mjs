import { defineConfig } from 'astro/config';

const pages = process.env.PACE_PAGES === '1';
export default defineConfig({
  site: pages ? 'https://scooorpion.github.io' : 'https://pace.xiaoo.me',
  base: pages ? '/pace/' : '/',
  outDir: pages ? './pages-dist' : './dist',
});
