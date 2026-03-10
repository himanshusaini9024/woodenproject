import Link from 'next/link';
import React from 'react';

const ContentCms = () => {
  return (
    <div className="container-fluid pb-20">
      <h2 className='font-redhatMedium text-secondarytext text-sm md:text-xl tracking-wide pb-2'>Buy Furniture Online in India to Redefine your Homes!</h2>
      <p className='font-redhatRegular text-font12 md:text-sm tracking-wider md:tracking-wide text-secondary600'>
        Getting the wooden furniture online, which perfectly blends with your
        home decor is now easy. Wooden Street provides you with ready-made and
        customized solid wood furniture online. At WoodenStreet, we are
        committed to serve our customers the exclusive range in home furniture
        products like sofa sets, coffee tables, wardrobes, dining tables, all
        crafted from premium-quality solid-wood. Along with this, you can
        explore our home decor range which includes wall art, photo frames,
        indoor plants, tableware, glassware, kitchen organizer and many more are
        just few clicks away from you. We offer you a huge variety of online
        furniture to choose from. You can browse among various designs,
        dimensions, colors and finish options, all at your convenience. From
        modern to traditional styles, contemporary to loft ones, space-saving
        furniture pieces to huge ones, we provide every type of furniture online
        to match your home needs. Take a pick from the exquisite collection of
        home furniture or get it customized as per your requirements, all possible at  WoodenStreet.
        <Link href={""} className='font-redhatMedium text-font12 md:text-font15 tracking-wide text-primaryBg'> Read More</Link>
      </p>
    </div>
  );
};

export default ContentCms;
