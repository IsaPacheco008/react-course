import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react-swc';

// https://vite.dev/config/
export default defineConfig({
  // @ts-expect-error - plugin type mismatch in Vitest config
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
  },
});