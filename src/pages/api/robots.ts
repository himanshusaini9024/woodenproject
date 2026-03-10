import { sitemapFiles } from './sitemap/[filename]';

export default function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'text/plain');
  res.setHeader(
    'Cache-Control',
    'no-store, no-cache, must-revalidate, proxy-revalidate'
  );
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('Surrogate-Control', 'no-store');

  // pages/api/robots.js
  const liveRules = [
    {
      userAgent: '*',
      disallow: [
        '/private/',
        '/administrator/',
        '/api/',
        '/bin/',
        '/cache/',
        '/cli/',
        '/components/',
        '/includes/',
        '/installation/',
        '/language/',
        '/layouts/',
        '/libraries/',
        '/logs/',
        '/modules/',
        '/plugins/',
        '/tmp/',
        '/job/autocomplete',
        '/countryArray.php',
        '/*&currencies',
        '/*&page',
        '/*&lavel',
        '/*&dayslise',
        '/*&limit',
        '/*&sort',
        '/*?route=checkout/',
        '/*?route=account/',
        '/*?route=affiliate/',
        '/*?route=product/search',
        '/*?page',
        '/*?pages',
        '/*?route',
        '/*?sort',
        '/*?filter',
        '/*?option_value',
        '/*?type',
        '/*?ref',
        //'/*?',
        '/login',
        '/specials',
        '/specials*',
        '/login*',
        '/staging/',
        '/360ar.php',
        '/mobilear.php',
        '/search&search',
      ],
      disallowUserAgents: [
        'Scrapy',
        'Teleport',
        'TeleportPro',
        'EmailCollector',
        'EmailSiphon',
        'WebBandit',
        'WebZIP',
        'WebReaper',
        'WebStripper',
        'Web Downloader',
        'WebCopier',
        'Offline Explorer Pro',
        'HTTrack Website Copier',
        'Offline Commander',
        'Leech',
        'WebSnake',
        'BlackWidow',
        'HTTP Weazel',
        'Extreme Picture Finder',
        'OmniExplorer_Bot',
        'FreeFind',
        'BecomeBot',
        'Nutch',
        'Jetbot/1.0',
        'Jetbot',
        'WebVac',
        'naver',
        'dumbot',
        'Hatena Antenna',
        'grub-client',
        'grub',
        'larbin',
        'b2w/0.1',
        'Copernic',
        'psbot',
        'Python-urllib',
        'NetMechanic',
        'URL_Spider_Pro',
        'CherryPicker',
      ],
      sitemap: [
        ...sitemapFiles.filter((f: string) => f !== 'blog.xml'),
        'blog/sitemap.xml',
      ],
    },
  ];

  const betaRules = [
    {
      userAgent: 'Screaming Frog SEO Spider',
      allow: ['/'],
    },
    {
      userAgent: 'SiteAuditBot',
      allow: ['/'],
    },
    {
      userAgent: '*',
      disallow: ['/'],
    },
  ];

  const rules: any =
    process.env.NEXT_PUBLIC_APP_MODE === 'production' ? liveRules : betaRules;

  let robotsContent = '';

  rules.forEach((rule: any) => {
    robotsContent += `User-agent: ${rule.userAgent}\n`;
    if (rule.sitemap) {
      rule.sitemap.forEach((path: any) => {
        robotsContent += `Sitemap: ${process.env.NEXT_PUBLIC_BASE_URL}/${path}\n`;
      });
    }
    if (rule.disallow) {
      rule.disallow.forEach((path: any) => {
        robotsContent += `Disallow: ${path}\n`;
      });
    }

    if (rule.disallowUserAgents) {
      robotsContent += `\n\n#Robots User-agent Disallow \n`;
      rule.disallowUserAgents.forEach((path: any) => {
        robotsContent += `User-agent: ${path}\n`;
      });

      robotsContent += `Disallow: /\n`;
    }

    if (rule.allow) {
      rule.allow.forEach((path: any) => {
        robotsContent += `Allow: ${path}\n`;
      });
    }
  });

  res.status(200).send(robotsContent);
}
