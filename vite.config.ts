import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { FAQ } from './src/lib/faq';

/** Crawlers that do not run JavaScript still read the FAQ from the head. */
const faqStructuredData = (): Plugin => ({
  name: 'faq-structured-data',
  transformIndexHtml: () => [
    {
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      }),
      injectTo: 'head',
    },
  ],
});

export default defineConfig({
  plugins: [tailwindcss(), react(), faqStructuredData()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  build: {
    target: 'esnext',
  },
});
