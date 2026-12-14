import { bindings, defineConfig } from 'cf/config';

/**
 * Secret-like files were detected but not read or migrated: .env, .svelte-kit/cloudflare/worker/.dev.vars, .svelte-kit/output/server/.dev.vars. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig({
  worker: {
    name: 'wordlettuce',
    compatibilityDate: '2026-08-04',
    compatibilityFlags: ['nodejs_compat'],
    placement: {
      mode: 'off',
    },
    env: {
      NODE_VERSION: bindings.text('24'),
      PUBLIC_API_WORDLETTUCE_HOST: bindings.text('https://api.word.lettucebowler.net'),
      AUTH_HOST: bindings.text('https://auth.lettucebowler.net'),
      API_WORDLETTUCE_TOKEN: bindings.secret(),
      lettuce_auth_signing_keys: bindings.kv({
        id: '31a684ad1101462c9f76deb754fc92fe',
      }),
      lettuce_auth: bindings.worker({
        worker: 'lettuce-auth',
      }),
      ASSETS: bindings.assets(),
    },
  },
});
