// mock-server.js
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3001;
const collectionPath = path.join(__dirname, 'src', 'mocks', 'instulearn-collection.json.json');
const collection = JSON.parse(fs.readFileSync(collectionPath, 'utf-8'));

// Klasörler içindeki tüm endpoint'leri tek bir düz listeye çıkarır
const endpoints = [];

function collectItems(items) {
    for (const item of items) {
        if (item.item) {
            collectItems(item.item); // Alt klasör varsa içine gir
        } else if (item.request && Array.isArray(item.response) && item.response.length > 0) {
            endpoints.push(item);
        }
    }
}
collectItems(collection.item || []);

// URL'deki {{base_url}} ve sayısal ID'leri esnek eşleştirmek için normalize eder
function normalizePath(rawUrl) {
    const cleaned = rawUrl
        .replace('{{base_url}}', '')
        .split('?')[0]
        .replace(/\/+$/, '');
    return cleaned.startsWith('/') ? cleaned : '/' + cleaned;
}

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');

    const reqMethod = req.method.toUpperCase();
    const reqPath = req.url.split('?')[0].replace(/\/+$/, '');

    // Body'yi oku (gerekirse negatif test eşleştirmesi için)
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
        // 1. Önce exact path + method eşleşmesi ara
        let matchedItem = endpoints.find(item => {
            const itemMethod = item.request.method.toUpperCase();
            const itemPath = normalizePath(item.request.url?.raw || '');
            return itemMethod === reqMethod && itemPath === reqPath;
        });

        // 2. Bulamazsa /884 gibi ID'leri Joker ([^/]+) kabul ederek eşleştir
        if (!matchedItem) {
            matchedItem = endpoints.find(item => {
                const itemMethod = item.request.method.toUpperCase();
                const pattern = normalizePath(item.request.url?.raw || '')
                    .replace(/\/\d+/g, '/[^/]+')
                    .replace(/\/\{\{[^}]+\}\}/g, '/[^/]+');
                const regex = new RegExp(`^${pattern}$`);
                return itemMethod === reqMethod && regex.test(reqPath);
            });
        }

        if (!matchedItem) {
            res.writeHead(404);
            return res.end(JSON.stringify({ remark: 'failed', status: 404, message: `Mock bulunamadi: ${reqMethod} ${reqPath}` }));
        }

        // Postman'deki "Unauthenticated" kontrolü (Authorization veya x-api-key yoksa 401 dön)
        const hasAuth = req.headers['authorization'] || req.headers['x-api-key'];
        const unauthExample = matchedItem.response.find(r => r.code === 401);
        if (!hasAuth && unauthExample) {
            res.writeHead(401);
            return res.end(unauthExample.body);
        }

        // Varsayılan olarak ilk "success" (200) yanıtını, yoksa ilk yanıtı dön
        const successExample =
            matchedItem.response.find(r => r.code === 200) ||
            matchedItem.response[0];

        res.writeHead(successExample.code || 200);
        return res.end(successExample.body || '{}');
    });
});

server.listen(PORT, () => {
    console.log(`Mock server calisiyor: http://localhost:${PORT} (${endpoints.length} endpoint yuklendi)`);
});