import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'lettuce-home',
    compatibilityDate: '2026-08-04',
    compatibilityFlags: ['nodejs_als', 'nodejs_compat'],
    workersDev: true,
    previewUrls: true,
    observability: {
      logs: {
        enabled: false,
        invocationLogs: false,
      },
    },
    env: {
      ASSETS: bindings.assets(),
    },
  },
});
