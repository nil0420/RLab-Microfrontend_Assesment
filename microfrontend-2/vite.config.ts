
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';


export default defineConfig({
  server: {
    port: 3002,
  },
  resolve: {
    alias: {
      'react-native': 'react-native-web',
    },
  },
  plugins: [
    react(),
    federation({
      name: 'microfrontend2',
      filename: 'remoteEntry.js',
      exposes: {
        './TransactionHistory': './src/App.tsx',
      },
  
      remotes: {
        'ui-kit': 'http://localhost:3005/dist/assets/remoteEntry.js',
      },
  
      shared: ['react', 'react-dom', 'react-native', 'react-native-web'],
    }),
  ],
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
});