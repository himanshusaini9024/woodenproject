import { apiService } from '@/services/ApiService';
import { SitemapStream, streamToPromise } from 'sitemap';

// List of possible sitemap files
export const sitemapFiles = [
  'sitemap.xml',
  'bingsiteauth.xml',
  'blog.xml',
  'categories.xml',
  'products.xml',
  'information.xml',
  'collections.xml',
  'images.xml',
  'under-categories.xml',
  'web-stories.xml',
];

const buildSitemapIndex = (
  sitemaps: any,
  formattedDate: string,
  baseUrl: any
) => {
  const xmlParts = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];

  sitemaps.forEach((site: string) => {
    xmlParts.push(
      `<sitemap><loc>${baseUrl}/${site}</loc><lastmod>${formattedDate}</lastmod></sitemap>`
    );
  });

  xmlParts.push(
    `<sitemap><loc>${baseUrl}/blog/sitemap.xml</loc><lastmod>${formattedDate}</lastmod></sitemap>`
  );

  xmlParts.push('</sitemapindex>');
  return xmlParts.join('');
};

export default async function handler(req: any, res: any) {
  const { filename } = req.query;

  if (!sitemapFiles.includes(filename)) {
    return res.status(404).send('Sitemap not found');
  }

  const formattedDate = new Date().toLocaleDateString('en-CA');
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  if (filename === 'sitemap.xml') {
    const sitemapIndexXML = buildSitemapIndex(
      sitemapFiles.slice(3),
      formattedDate,
      baseUrl
    );
    res.setHeader('Content-Type', 'application/xml');
    return res.status(200).send(sitemapIndexXML);
  }

  if (filename === 'bingsiteauth.xml') {
    res.setHeader('Content-Type', 'application/xml');
    return res.status(200).send(`<users>
            <user>7F762C06323514E4EA99795EF2C3DDEB</user>
            </users>`);
  }

  const data: any = await getDataFromAPI(filename.replace('.xml', ''));

  const sitemap = new SitemapStream({ hostname: baseUrl });

  const priorityMap: Record<string, number> = {
    'blog.xml': 0.7,
    'products.xml': 0.8,
  };
  const priority = priorityMap[filename] || 0.9;

  data.forEach((item: any) => {
    const itemPriority = parseFloat(item?.priority);
    const validPriority = isNaN(itemPriority) ? priority : itemPriority;

    if (filename == 'images.xml') {
      sitemap.write({
        url: item?.href,
        img: [
          {
            url: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${item.image}`,
            title: item.title,
          },
        ],
      });
    } else if (filename == 'blog.xml') {
      sitemap.write({
        url: item?.href,
        priority: validPriority,
      });
    } else if (filename == 'web-stories.xml') {
      sitemap.write({
        url: item.loc,
        lastmod: item.lastmod,
        img: [
          {
            url: item.image.loc,
            title: item.image.title,
            caption: item.image.caption,
          },
        ],
      });
    } else {
      sitemap.write({
        url: item?.href,
        changefreq: 'daily',
        priority: validPriority,
        lastmod: formattedDate,
      });
    }
  });

  sitemap.end();
  try {
    const xmlContent = await streamToPromise(sitemap).then((sm) =>
      sm.toString()
    );
    res.setHeader('Content-Type', 'application/xml');
    res.status(200).send(xmlContent);
  } catch (error) {
    res.status(500).send('Error generating sitemap');
  }
}

export const getDataFromAPI = async (endpoint: string) => {
  try {
    const res: any = await apiService.get(`sitemap/${endpoint}`, '', '', false);
    const data = await res.data;

    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
};
