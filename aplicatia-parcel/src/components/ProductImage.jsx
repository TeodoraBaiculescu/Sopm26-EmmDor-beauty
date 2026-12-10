import { useEffect, useState } from 'react';
import { getProductImage } from '../api/productImages';

export default function ProductImage({
    product,
    fallback = product.img,
    alt = product.name,
    ...props
}) {
    const [image, setImage] = useState(null);

    useEffect(() => {
        let active = true;

        setImage(null);

        getProductImage(product).then(url => {
            if (active && url) {
                setImage(url);
            }
        });

        return () => {
            active = false;
        };

    }, [product.id, product.brand, product.name]);

    return (
        <img
            {...props}
            src={image || fallback}
            alt={alt}
           data-image-source={image ? 'Sephora' : 'local'}
            onError={() => {
                if (image) {
                    setImage(null);
                }
            }}
        />
    );
}