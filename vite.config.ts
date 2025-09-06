import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunk for React and related
          vendor: ['react', 'react-dom', 'react-router-dom'],
          // UI libraries chunk
          ui: ['lucide-react'],
          // Three.js chunk (loaded separately when needed)
          three: ['three'],
        }
      }
    },
    chunkSizeWarningLimit: 600, // Increase warning limit slightly
    sourcemap: false, // Disable sourcemaps for production
    minify: 'terser', // Use terser for better minification
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.log statements
        drop_debugger: true, // Remove debugger statements
      }
    }
  },
  // Enable tree shaking for better bundle optimization
  optimizeDeps: {
    include: ['react', 'react-dom', 'lucide-react']
  }
}) 