import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { deploymentMode } from './config/deployment';
export default defineConfig(({ mode }) => {
  const { portfolio, base } = deploymentMode(mode);
  return {
    plugins: [react()],
    base,
    resolve: {
      alias: {
        '@marketlens/analysis-client': fileURLToPath(
          new URL(
            portfolio ? './src/lib/ai/public-client.ts' : './src/lib/ai/live.ts',
            import.meta.url,
          ),
        ),
      },
    },
    server: portfolio ? {} : { proxy: { '/api': 'http://127.0.0.1:3002' } },
    build: { sourcemap: false },
    test: { include: ['tests/**/*.test.ts'] },
  };
});
