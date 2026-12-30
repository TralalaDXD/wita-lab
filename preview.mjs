import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat, realpath } from 'node:fs/promises';
import { resolve, relative, isAbsolute, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = await realpath(fileURLToPath(new URL('./dist/', import.meta.url)));
const port = Number(process.env.PORT || 8000);
const types = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.ico': 'image/x-icon',
    '.woff2': 'font/woff2'
};

// Pastikan berkas berada di dalam root dan bukan berkas tersembunyi.
function allowed(path) {
    const rel = relative(root, path);
    return !isAbsolute(rel) && !rel.split(sep).some(part => part === '..' || part.startsWith('.'));
}


// Layani situs statis tanpa cache selama pengembangan.
const server = createServer(async (req, res) => {
    try {
        if (!['GET', 'HEAD'].includes(req.method)) {
            res.writeHead(405, { Allow: 'GET, HEAD' }).end();
            return;
        }
        const url = new URL(req.url, 'http://localhost');
        const pathname = decodeURIComponent(url.pathname);
        if (pathname === '/') {
            res.writeHead(302, { Location: '/home/' }).end();
            return;
        }
        let path = resolve(root, '.' + pathname);
        if (!allowed(path)) {
            res.writeHead(403).end();
            return;
        }
        path = await realpath(path);
        if (!allowed(path)) {
            res.writeHead(403).end();
            return;
        }
        if ((await stat(path)).isDirectory()) {
            if (!url.pathname.endsWith('/')) {
                res.writeHead(302, { Location: url.pathname + '/' + url.search }).end();
                return;
            }
            path = await realpath(resolve(path, 'index.html'));
        }
        if (!allowed(path) || !(await stat(path)).isFile()) {
            res.writeHead(404).end();
            return;
        }
        res.writeHead(200, {
            'Content-Type': types[extname(path).toLowerCase()] || 'application/octet-stream',
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff'
        });
        if (req.method === 'HEAD') {
            res.end();
            return;
        }
        const stream = createReadStream(path);
        stream.on('error', () => res.destroy());
        stream.pipe(res);
    } catch (error) {
        if (!res.headersSent) res.writeHead(error instanceof URIError ? 400 : 404);
        res.end('Berkas tidak ditemukan');
    }
});

server.listen(port, '127.0.0.1', () => {
    console.log('Wita-lab preview: http://localhost:' + port + '/home/');
});
