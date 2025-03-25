import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 4000,
    host: '0.0.0.0', // Allow connections from all network interfaces
    watch: {
      usePolling: true, // Needed for Docker on some systems
      interval: 100, // Poll for changes more frequently
    },
    hmr: {
      overlay: true, // Show errors as overlay
      clientPort: 4000, // Ensure client uses correct port
      host: 'localhost', // Use localhost for HMR
    },
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
});
