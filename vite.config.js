import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Vite transforma los archivos .jsx para que el navegador entienda React.
export default defineConfig({ plugins: [react()] });
