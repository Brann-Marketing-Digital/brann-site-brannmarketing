// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://brannmarketing.com.br',
  integrations: [
    icon(),
    sitemap({
      i18n: undefined,
      serialize(item) {
        // A home é a porta de entrada; as páginas de serviço vêm logo atrás.
        if (item.url === 'https://brannmarketing.com.br/') {
          item.priority = 1.0;
          item.changefreq = 'weekly';
        } else if (item.url.includes('/servicos/')) {
          item.priority = 0.8;
          item.changefreq = 'monthly';
        } else if (item.url.endsWith('/blog/')) {
          // A listagem muda a cada post novo; os posts em si não mudam.
          item.priority = 0.7;
          item.changefreq = 'weekly';
        } else if (item.url.includes('/blog/')) {
          item.priority = 0.6;
          item.changefreq = 'monthly';
        } else {
          item.priority = 0.3;
          item.changefreq = 'yearly';
        }
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
