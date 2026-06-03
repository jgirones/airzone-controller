import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { request as httpRequest } from 'node:http'
import { request as httpsRequest } from 'node:https'

const AIRZONE_DEFAULT_PORT = 3000
const PROXY_PREFIX = '/airzone-api'

function airzoneProxyPlugin(): Plugin {
  return {
    name: 'airzone-dynamic-proxy',
    configureServer(server) {
      server.middlewares.use(PROXY_PREFIX, (req, res) => {
        const rawTarget = req.headers['x-airzone-ip']
        const targetHeader = Array.isArray(rawTarget) ? rawTarget[0] : rawTarget

        if (!targetHeader) {
          res.statusCode = 400
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Missing x-airzone-ip header' }))
          return
        }

        let parsed: URL
        try {
          parsed = new URL(
            targetHeader.includes('://') ? targetHeader : `http://${targetHeader}`,
          )
        } catch {
          res.statusCode = 400
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Invalid x-airzone-ip header' }))
          return
        }

        const isHttps = parsed.protocol === 'https:'
        const host = parsed.hostname
        const port = parsed.port
          ? Number.parseInt(parsed.port, 10)
          : isHttps
            ? 443
            : AIRZONE_DEFAULT_PORT

        const forwardHeaders: Record<string, string | string[] | undefined> = {
          ...req.headers,
          host: `${host}:${port}`,
        }
        delete forwardHeaders['x-airzone-ip']
        delete forwardHeaders['origin']
        delete forwardHeaders['referer']

        const requester = isHttps ? httpsRequest : httpRequest

        const proxyReq = requester(
          {
            host,
            port,
            method: req.method,
            path: req.url || '/',
            headers: forwardHeaders,
            rejectUnauthorized: false,
          },
          (proxyRes) => {
            res.writeHead(proxyRes.statusCode ?? 502, proxyRes.headers)
            proxyRes.pipe(res, { end: true })
          },
        )

        proxyReq.on('error', (err) => {
          res.statusCode = 502
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: `Proxy error: ${err.message}` }))
        })

        req.pipe(proxyReq, { end: true })
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), airzoneProxyPlugin()],
})
