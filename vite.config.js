import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiProxy = {
    target: `http://127.0.0.1:${env.PORT || '5000'}`,
    changeOrigin: true,
    configure(proxy) {
      proxy.on('proxyReq', (proxyReq) => proxyReq.removeHeader('origin'));
    },
  };

  return {
    base: '/',
    server: {
      proxy: {
        '/api': apiProxy,
        '/health': apiProxy,
      },
    },
  };
});