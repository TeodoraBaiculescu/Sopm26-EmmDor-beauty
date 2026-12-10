const names = {
    1: 'milky glazed',
    2: 'brow lifting gel',
    3: 'silky blur hydra',
    4: 'jelly grip',
    13: 'sculpt charm',
    14: 'grip aqua splash',
    23: 'infaillible 3 second',
    24: 'true match',
    32: 'lash sensational sky high',
    37: 'superstay vinyl ink',
    101: 'forever skin perfect',
    102: 'rouge dior on stage',
    104: 'easy bake loose baking setting powder',
    106: 'soft pinch liquid blush',
    107: 'chocolate soleil stick',
    108: 'gloss bomb stix',
    112: 'all hours foundation',
    201: 'rouge g',
    202: 'eaze blurring skin tint',
    206: 'nude obsessions',
    208: 'unreal skin sheer glow tint'
};

const cache = new Map();

export function getProductImage(product) {
    const name = names[product.id] || product.name;
    const key = `${product.brand}:${name}`;

    if (!cache.has(key)) {
        const params = new URLSearchParams({
            brand: product.brand,
            name: name
        });

        const request = fetch(
            `http://localhost:3001/api/product-image?${params}`
        )
            .then(response => {
                if (!response.ok) {
                    throw new Error('API error');
                }

                return response.json();
            })
            .then(data => data.image || null)
            .catch(() => {
                cache.delete(key);
                return null;
            });

        cache.set(key, request);
    }

    return cache.get(key);
}