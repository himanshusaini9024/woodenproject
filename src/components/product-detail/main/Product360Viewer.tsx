import React from 'react';

interface Product360ViewerProps {
    productId: number | string;
    title: string;
    width?: number;
    height?: number;
}

const Product360Viewer: React.FC<Product360ViewerProps> = ({
    productId,
    title,
    width = 690,
    height = 600,
}) => {
    return (
        <figure>
            <iframe
                width={width}
                height={height}
                src={`/360ar/${productId}`}
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
            ></iframe>
        </figure>
    );
};

export default Product360Viewer;
