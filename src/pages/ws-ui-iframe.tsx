// File: pages/ws-ui-iframe.tsx

import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/router';
import Options from '@/components/product-detail/main/options';
import { toast } from 'react-toastify';

export default function WsUiIframe() {
    const { query } = useRouter();
    const { product_id, variant } = query;

    const [productData, setProductData] = useState<null | {
        productList: any;
        productOption: any;
    }>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const fetchData = useCallback(async () => {
        if (!product_id || variant !== 'true') return;
        setLoading(true);
        setError(null);

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/ws-iframe/variant-options/${product_id}`);
            if (!res.ok) throw new Error(`API responded with ${res.status}`);
            const data = await res.json();
            setProductData(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [product_id, variant]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleRefreshClick = async () => {
        if (!product_id) return;
        const url = `${process.env.NEXT_PUBLIC_PHP_URL}/index.php?route=product/product/getAllOptionApp&product_id=${product_id}`;
        try {
            await fetch(url);
        } catch (err: any) {
            console.error("🚀 ~ handleRefreshClick ~ err.message:", err.message)
        }
        toast.success("Options refreshed successfully!");
        // await fetchData(); // refetch updated variant options
    };


    if (!product_id || variant !== 'true') return null;
    if (error) return <p className="text-red-600">{error}</p>;
    if (loading || !productData) return <p>Loading...</p>;

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium">Product variant</h2>
                <button
                    onClick={handleRefreshClick}
                    className="bg-blue-600 text-white px-4 py-1.5 rounded hover:bg-blue-700 transition"
                >
                    Refresh Options
                </button>
            </div>

            {productData ? (
                <Options product={productData} />
            ) : (
                <p className="text-gray-600">No variant data available.</p>
            )}
        </div>);
}