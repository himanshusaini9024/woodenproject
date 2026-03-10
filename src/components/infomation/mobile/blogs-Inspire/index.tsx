import WsStaticImage from '@/components/common/WsStaticImage';
import Link from 'next/link';
import React from 'react';
import blogStyle from './style.module.scss';

interface BlogItem {
  title: string;
  image: string;
  alt: string;
  href: string;
}

interface BlogInspireProps {
  items: {
    title: string;
    description?: string;
    items: BlogItem[];
  };
}

const BlogInspireMobile: React.FC<BlogInspireProps> = ({ items }) => {
  return (
    <section
      className={`${blogStyle['categories-section']} ${blogStyle['sofasize-section']} ${blogStyle['blog-section']}`}
    >
      <div className="container-1600 px-sm-0">
        <h2 className={blogStyle['section-title']}>{items?.title}</h2>
        <p className={blogStyle['sub-title']}>{items?.description}</p>

        <div className={blogStyle['categories-card-wrapper']}>
          {items?.items?.map((item, index) => (
            <div className={blogStyle['categories-card']} key={index}>
              <Link href={item.href}>
                <figure>
                  <WsStaticImage
                    src={item.image}
                    width={496}
                    height={298}
                    quality={100}
                    alt={item.alt}
                    // loading="lazy"
                  />
                </figure>
                <p className={blogStyle['categories-card-text']}>
                  {item.title}
                </p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogInspireMobile;
