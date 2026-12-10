const http = require('node:http');

const cache = new Map();
const apiKey = process.env.SERPAPI_KEY;

if (!apiKey) {
    console.error('Lipseste cheia SERPAPI_KEY');
    process.exit(1);
}

// Brandurile accesibile, cautate pe DM
const dmBrands = [
    'essence',
    'catrice',
    'loreal',
    'maybelline',
    'nyx',
    'trend it up',
    'alverde',
    'balea',
    'rimmel',
    'revolution',
    'max factor'
];

function normalize(value) {
    return String(value || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/['’]/g, '');
}

// Alegem automat site-ul in functie de brand
function getWebsite(brand) {
    const normalized = normalize(brand);

    return dmBrands.some(item =>
        normalized.includes(item)
    ) ? 'dm.ro' : 'sephora.com';
}

// Verificam provenienta rezultatului
function isValidSource(link, website) {
    try {
        const host = new URL(link).hostname;

        return host === website ||
            host.endsWith('.' + website);

    } catch {
        return false;
    }
}

http.createServer(async (req, res) => {

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json');

    const url = new URL(
        req.url,
        'http://localhost:3001'
    );

    if (url.pathname !== '/api/product-image') {
        res.statusCode = 404;

        return res.end(JSON.stringify({
            error: 'Not found'
        }));
    }

    const brand = url.searchParams.get('brand') || '';
    const name = url.searchParams.get('name') || '';

    if (!brand || !name || brand.length + name.length > 200) {
        res.statusCode = 400;

        return res.end(JSON.stringify({
            image: null
        }));
    }

    const website = getWebsite(brand);
    const key = `${website}:${brand}:${name}`;

    try {
        if (!cache.has(key)) {

            const request = (async () => {

                const params = new URLSearchParams({
                    engine: 'google_images',
                    q: `site:${website} ${brand} ${name}`,
                    hl: website === 'dm.ro' ? 'ro' : 'en',
                    gl: website === 'dm.ro' ? 'ro' : 'us',
                    api_key: apiKey
                });

                const response = await fetch(
                    `https://serpapi.com/search.json?${params}`,
                    {
                        signal: AbortSignal.timeout(20000)
                    }
                );

                if (!response.ok) {
                    throw new Error(
                        `API error: ${response.status}`
                    );
                }

                const data = await response.json();

                if (data.error) {
                    throw new Error(data.error);
                }

                const result = (data.images_results || [])
                    .find(item =>
                        isValidSource(item.link, website) &&
                        /^https:\/\//i.test(item.original)
                    );

                console.log(
                    `${brand} | ${name} | ${website} | ${
                        result ? 'Imagine gasita' : 'Negasita'
                    }`
                );

                return {
                    image: result?.original || null,
                    source: result?.link || null,
                    website: website
                };

            })();

            cache.set(key, request);
        }

        const result = await cache.get(key);

        res.end(JSON.stringify(result));

    } catch (error) {

        cache.delete(key);

        console.error('Eroare:', error.message);

        res.statusCode = 502;

        res.end(JSON.stringify({
            image: null
        }));
    }

}).listen(3001, '127.0.0.1', () => {

    console.log('API imagini pornit pe portul 3001');
    console.log('Surse disponibile: DM si Sephora');

});