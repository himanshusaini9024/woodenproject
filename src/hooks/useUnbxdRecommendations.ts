// hooks/useUnbxdRecommendations.ts
import { useEffect, useState } from 'react';
import { fetchUnbxd } from '@/lib/fetchUnbxd';

export const useUnbxdRecommendations = (options: Parameters<typeof fetchUnbxd>[0]) => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const load = async () => {
            try {
                setLoading(true);
                const result = await fetchUnbxd(options);
                const groupedWidgets = result?.response?.widgets
                    .filter((w: any) => Array.isArray(w.recommendations) && w.recommendations.length > 0)
                    .map((widget: any): any => ({
                        widgetId: widget.widgetId,
                        widgetTitle: widget.widgetTitle,
                        count: widget.count,
                        products: widget.recommendations.map((product: any): any => ({
                            product_id: Number(product.uniqueId),
                            url: product.productUrl?.replace('https://www.woodenstreet.com/product/', '') ?? '',
                            brand: product.brand?.[0] ?? '',
                            image: product.imageUrl[0],
                            special_price: Number(product.sellingPrice),
                            price: Number(product.price),
                            flat_off: Number(product.flat_off),
                            offper: parseInt((((product.price - product.sellingPrice) / product.price) * 100).toFixed(0)),
                            name: product.title ?? '',
                        }))
                    }));
                setData(groupedWidgets);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        load();
    }, [JSON.stringify(options)]); // ensures re-run if options change

    return { data, loading, error };
};
