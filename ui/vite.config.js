import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 4000,
  },
  build: {
    outDir: 'dist',
    rolldownOptions: {
      output: {
        // Split the vendor code into long-term cacheable chunks
        codeSplitting: {
          groups: [
            {
              name: 'vendor-react',
              test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-cookie|universal-cookie|cookie|set-cookie-parser)[\\/]/,
              priority: 20,
            },
            {
              name: 'vendor-mui',
              test: /node_modules[\\/](@mui|@emotion|@popperjs|tss-react|stylis|react-transition-group|react-is|@babel[\\/]runtime|hoist-non-react-statics|prop-types|clsx)[\\/]/,
              priority: 10,
            },
            {
              name: 'vendor',
              test: /node_modules[\\/]/,
              priority: 0,
            },
          ],
        },
      },
    },
  },
});
