import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Port 4200 bleibt bewusst gleich wie bei Angular: Die CORS-Regeln im Spring-Boot-Backend erlauben diesen Port bereits.
export default defineConfig({
  plugins: [react()],
  server: { port: 4200, host: true },
  preview: { port: 4200 },
  test: { environment: 'node' },
});
