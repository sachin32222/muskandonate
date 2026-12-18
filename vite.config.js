import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

function localReferenceImages() {
  return {
    name: 'local-reference-image-route',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const requestUrl = new URL(req.url || '/', 'http://localhost');
        if (requestUrl.pathname !== '/_next/image') return next();
        const source = requestUrl.searchParams.get('url') || '';
        if (!/^\/(?:gallery\/[a-z0-9-]+\.(?:jpg|png)|hero-[a-z]+\.jpg)$/.test(source)) {
          res.statusCode = 404;
          return res.end('Image not found');
        }
        const localPath = path.join(process.cwd(), 'public', source.slice(1));
        if (!fs.existsSync(localPath)) {
          res.statusCode = 404;
          return res.end('Image not found');
        }
        res.statusCode = 200;
        res.setHeader('Content-Type', source.endsWith('.png') ? 'image/png' : 'image/jpeg');
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        fs.createReadStream(localPath).pipe(res);
      });
    },
  };
}

export default defineConfig({
  plugins: [localReferenceImages()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: ['3000-i691bmt2rs2zfryqgd8u1-99fb3fe3.sg1.manus.computer'],
  },
});
