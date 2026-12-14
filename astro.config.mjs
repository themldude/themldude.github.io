import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://themldude.com',
  build: { format: "file" },
  devToolbar: { enabled: false },
  server: { port: 4001 },
});
