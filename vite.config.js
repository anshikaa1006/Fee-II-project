import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  const tmdbApiKey = env.TMDB_API_KEY?.trim()
  const serpApiKey = env.SERPAPI_API_KEY?.trim()

  return {
    plugins: [
      react(),
      {
        name: 'tmdb-api-key-check',
        configureServer(server) {
          server.middlewares.use('/tmdb-api', (_request, response, next) => {
            if (tmdbApiKey) return next()

            response.statusCode = 500
            response.setHeader('Content-Type', 'application/json')
            response.end(JSON.stringify({
              status_message: 'TMDB_API_KEY is missing from the project .env file.',
            }))
          })
        },
      },
      {
        name: 'serpapi-api-key-check',
        configureServer(server) {
          server.middlewares.use('/serp-api', (_request, response, next) => {
            if (serpApiKey) return next()

            response.statusCode = 500
            response.setHeader('Content-Type', 'application/json')
            response.end(JSON.stringify({
              status_message: 'SERPAPI_API_KEY is missing from the project .env file.',
            }))
          })
        },
      },
    ],

    server: {
      proxy: {
        '/tmdb-api': {
          target: 'https://api.themoviedb.org',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/tmdb-api/, ''),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyRequest) => {
              const url = new URL(proxyRequest.path, 'https://api.themoviedb.org')
              url.searchParams.set('api_key', tmdbApiKey)
              proxyRequest.path = `${url.pathname}${url.search}`
            })
          },
        },

        '/serp-api': {
          target: 'https://serpapi.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/serp-api/, ''),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyRequest) => {
              const url = new URL(proxyRequest.path, 'https://serpapi.com')
              url.searchParams.set('api_key', serpApiKey)
              proxyRequest.path = `${url.pathname}${url.search}`
            })
          },
        },
      },
    },
  }
})