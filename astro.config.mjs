// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Set this to the live domain before launch (used for canonical/OG URLs).
  // site: 'https://foreseez.app',
  vite: {
    plugins: [tailwindcss()],
  },
});
