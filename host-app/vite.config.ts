// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
// import federation from '@originjs/vite-plugin-federation';

// export default defineConfig({
//   plugins: [
//     react(),
//     federation({
//       name: 'host',
//       remotes: {
//         // Load mf1 from its dev server
//         mf1: 'http://localhost:8081/dist/assets/remoteEntry.js',
//          mf2: 'http://localhost:3002/dist/assets/remoteEntry.js'
//       },
//       shared: ['react', 'react-dom'],
//     }),
//   ],
//   server: {
//     port: 8080,
//   },
// });
// host-app/vite.config.ts

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'host',
      remotes: {
        mf1: 'http://localhost:8081/dist/assets/remoteEntry.js',
        mf2: 'http://localhost:3002/dist/assets/remoteEntry.js',
        'ui-kit': 'http://localhost:3005/dist/assets/remoteEntry.js', // <--- ADDED UI-KIT REMOTE
      },
      
      shared: ['react', 'react-dom'],
    }),
  ],
  resolve: {
    alias: {
      'react-native$': 'react-native-web',
    },
  },
  server: {
    port: 8080, 
  },
  build: {
    target: 'esnext',     
    minify: false,        
    cssCodeSplit: false,
  },
});