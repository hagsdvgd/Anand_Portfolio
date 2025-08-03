import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',  // This is essential for deployment to Netlify/Vercel (relative paths)
});
