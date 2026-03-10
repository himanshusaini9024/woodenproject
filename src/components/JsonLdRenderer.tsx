import React from 'react'
type JsonLdRendererProps = {
    jsonLdData?: Record<string, string | null | undefined>;
};
export default function JsonLdRenderer({ jsonLdData }: JsonLdRendererProps) {
    if (!jsonLdData) return null;

    return <>
        {Object.entries(jsonLdData).map(([key, schema]) => {
            if (!schema || schema === 'undefined' || schema === 'null') return null;

            return (
                <script
                    key={key}
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: schema }}
                />
            );
        })}</>
}
