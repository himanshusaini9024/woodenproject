import React from 'react';
import CustomLink from '../CustomLink';
import WsHttpsImage from '../common/WsStaticImage/WsHttpsImage';
import { ArrowRight } from 'lucide-react';

// Dummy Blog Data
const BlogData = [
  {
    title: 'Top 10 Elegant Wardrobe Colour Combinations For Your Bedroom',
    image:
      'https://blog.woodenstreet.com/images/data/image_upload/1729166992wardrobe-colour-combination.jpg',
    alt: 'Top 10 Elegant Wardrobe Colour Combinations For Your Bedroom',
    href: 'https://www.woodenstreet.com/blog/wardrobe-colour-combinations',
  },
  {
    title:
      'Almirah vs. Cupboard vs. Wardrobe: Making the Right Choice for Your Home',
    image:
      'https://blog.woodenstreet.com/images/data/image_upload/1696566079Banner.jpg',
    alt: 'Almirah vs. Cupboard vs. Wardrobe: Making the Right Choice for Your Home',
    href: 'https://www.woodenstreet.com/blog/what-is-the-difference-between-wardrobe-cupboard-and-almirah',
  },
  {
    title: 'Wardrobe Direction As per Vastu - 6 Tips on Maintaining Vastu',
    image:
      'https://blog.woodenstreet.com/images/data/image_upload/1746615599Banner%20Image_11zon.jpg',
    alt: 'Wardrobe Direction As per Vastu',
    href: 'https://www.woodenstreet.com/blog/wardrobe-direction-as-per-vastu',
  },
];

const BlogCategory = () => {
  return (
    <section className="w-full py-5 md:py-10 border-b border-secondary200 bg-white md:mb-8 ">
      <div className="container-fluid ">
        {/* Header */}

        <h2 className="text-xl md:text-2xl font-redhatMedium text-center tracking-wide text-secondarytext">
          Top Blogs
        </h2>
        <p className="text-font15 font-redhatRegular tracking-wide text-secondarytext text-center pt-1">
          Connect Deep with Wardrobe World
        </p>

        {/* Blog Cards Grid */}
        <div className="block md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 whitespace-nowrap md:whitespace-normal overflow-auto md:overflow-hidden">
          {BlogData.map((article, index) => (
            <CustomLink
              key={index}
              href={article.href}
              target="_blank"
              className="group inline-block w-80 mr-3 md:mr-0 md:w-auto md:block whitespace-normal rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-md transition"
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-t-lg">
                <WsHttpsImage
                  src={article.image}
                  alt={article.alt}
                  width={600}
                  height={400}
                  className="w-full h-48 md:h-auto object-cover transform group-hover:scale-105 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-4 text-center">
                <p className="text-sm md:text-base font-redhatMedium tracking-wide text-secondarytext group-hover:text-gray-600 line-clamp-2">
                  {article.title}
                </p>
              </div>
            </CustomLink>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="text-center mx-auto mt-8">
          <CustomLink
            href="/blog"
            target="_blank"
            className="inline-flex items-center gap-2 tracking-wide   font-redhatMedium text-base text-secondarytext mx-auto uppercase underline "
          >
            View All <ArrowRight className="w-4 h-4 text-gray-600" />
          </CustomLink>
        </div>
      </div>
    </section>
  );
};

export default BlogCategory;
