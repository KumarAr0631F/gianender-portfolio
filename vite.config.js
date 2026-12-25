import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// For GitHub Pages, build with BASE=/your-repo-name/
export default defineConfig({ base: process.env.BASE || '/', plugins: [react()] });
