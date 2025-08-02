
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'ui-kit',
      filename: 'remoteEntry.js',
      exposes: {
        './Navbar': './src/components/Navbar',
        './Footer': './src/components/Footer',
        './CustomText': './src/components/CustomText.tsx',
       
        './CustomButton': './src/components/CustomButton.tsx', 
        './Button': './src/components/CustomButton.tsx',    
                                                              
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
    port: 3005,
  },
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
});