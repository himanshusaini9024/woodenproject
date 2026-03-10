// utils/categoryHelpers.ts

import { decodeHTMLEntities } from './common';
import {
  generateBreadcumbSchema,
  generateFaqSchema,
  generateListItemSchema,
} from './schema';

export const getMetaDescription = (data: any) => {
  if (data.category_description?.meta_description?.trim() !== '') {
    return data.category_description.meta_description;
  }
  return `Discover ${decodeHTMLEntities(data.name)} at Wooden Street. Shop now and save up to 55% on your favorite products.`;
};

export const getMetaTitle = (data: any) => {
  if (data.category_description?.meta_title?.trim() !== '') {
    return data.category_description.meta_title;
  }
  return `Buy ${decodeHTMLEntities(data.name)} Online | Wooden Street`;
};

export const extractAndParseSchemas = (
  rawSchemas: string,
  category_id: number
) => {
  const schemaRegex =
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  const matchedSchemas = [];
  let match;

  while ((match = schemaRegex.exec(decodeHTMLEntities(rawSchemas))) !== null) {
    matchedSchemas.push(match[1]);
  }

  return matchedSchemas
    .map((rawSchema) => {
      try {
        const sanitizedSchema = rawSchema
          .replace(/__data\[object Object\]/g, '{}')
          .replace(/[\r\n\t]+/g, ' ')
          .trim();
        return JSON.parse(decodeHTMLEntities(sanitizedSchema));
      } catch (error: any) {
        console.error('Error parsing schema:', category_id, error.message);
        return null;
      }
    })
    .filter(Boolean);
};

export const getBreadcrumbSchema = (
  parsedSchemas: any[],
  dataBreadcrumb: any
) => {
  const breadcrumb = parsedSchemas.find(
    (schema) => schema['@type'] === 'BreadcrumbList'
  );
  if (breadcrumb) return JSON.stringify(breadcrumb, null, 2);
  if (dataBreadcrumb?.length) {
    return generateBreadcumbSchema(JSON.parse(dataBreadcrumb));
  }
  return null;
};

export function buildHocHeadData(data: any) {
  const desc = getMetaDescription(data);
  const title = getMetaTitle(data);
  const faqSchema = generateFaqSchema(data?.category_faq);
  const parsedSchemas = extractAndParseSchemas(
    data?.category_description?.schema_gtm,
    data?.category_id
  );
  const productSchema =
    parsedSchemas.find((schema) => schema['@type'] === 'Product') || null;
  const listItemSchema = generateListItemSchema(data?.topProducts);
  const collectionPageSchema =
    parsedSchemas.find((schema) => schema['@type'] === 'CollectionPage') ||
    null;
  const breadcrumbSchema = getBreadcrumbSchema(parsedSchemas, data?.breadcrumb);

  // Patch productSchema description
  if (productSchema?.description) {
    productSchema.description = desc;
  }

  return {
    meta: {
      title: title,
      robots: data?.category_description?.nofollow,
      keyword: data?.category_description?.meta_keyword,
      description: desc,
      image: data?.products[0]?.image ?? null,
    },
    jsonLdData: {
      faqSchema: faqSchema,
      listItemSchema: listItemSchema,
      breadcrumbSchema: breadcrumbSchema,
      productSchema: productSchema ? JSON.stringify(productSchema) : null,
      CollectionPage: collectionPageSchema
        ? JSON.stringify(collectionPageSchema)
        : null,
    },
  };
}
