import React from 'react';
import blogStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';

const Blog = () => {
  return (
    <>
      <section
        className={`${blogStyle['categories-section']} ${blogStyle['sofasize-section']} ${blogStyle['blog-section']}`}
      >
        <div className="container-fluid px-sm-0">
          <div className={blogStyle['section-title']}>
            <h2>Top Blogs That Inspire</h2>
            <p>Connect Deep With Sofa World</p>
          </div>
          <div className={blogStyle['categories-inner']}>
            <div className={blogStyle['categories-card']}>
              <a>
                <div className={blogStyle['categories-card-img']}>
                  <WsStaticImage
                    src={'/images/sofa-sets/blog-img1.png'}
                    width={412}
                    height={241}
                    alt="Picture of the author"
                  />
                </div>
                <div className={blogStyle['categories-card-text']}>
                  <h6>
                    Do’s and Don’ts For the Sofa Sets Arrangement in Living Room
                  </h6>
                </div>
              </a>
            </div>
            <div className={blogStyle['categories-card']}>
              <a>
                <div className={blogStyle['categories-card-img']}>
                  <WsStaticImage
                    src={'/images/sofa-sets/blog-img2.png'}
                    width={300}
                    height={247}
                    alt="Picture of the author"
                  />
                </div>
                <div className={blogStyle['categories-card-text']}>
                  <h6>
                    Top 10 Budget-Friendly Sofa Cum Beds for Small Apartments{' '}
                  </h6>
                </div>
              </a>
            </div>
            <div className={blogStyle['categories-card']}>
              <a>
                <div className={blogStyle['categories-card-img']}>
                  <WsStaticImage
                    src={'/images/sofa-sets/blog-img3.png'}
                    width={300}
                    height={247}
                    alt="Picture of the author"
                  />
                </div>
                <div className={blogStyle['categories-card-text']}>
                  <h6>
                    Unwind in Style with Our Top 10 Wooden Sofas for Cozy Living
                    Rooms
                  </h6>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
