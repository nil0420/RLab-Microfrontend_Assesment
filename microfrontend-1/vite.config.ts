import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'mf1',
      filename: 'remoteEntry.js',
      exposes: {
        './AccountOverview': './src/App.tsx',
      },
      
      remotes: {
        'ui-kit': 'http://localhost:3005/dist/assets/remoteEntry.js',
        
      },
     
      shared: ['react', 'react-dom', 'react-native', 'react-native-web'],
    }),
  ],
  resolve: {
    alias: {
      'react-native': 'react-native-web',
    },
  },
  server: {
    port: 8081,
  },
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
});
