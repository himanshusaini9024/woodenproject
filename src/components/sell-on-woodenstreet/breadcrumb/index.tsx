import React from 'react';
import Link from 'next/link'; // Import the Link component
import Style from './style.module.scss';

const Breadcrumb = () => {
  return (
    <>
      <div className={Style['breadcrumbs']}>
        <section className="container-1200">
          <ul className={Style['clearfix']}>
            <li>
              <Link href="#">Home</Link>
            </li>
            <li className={Style['active']}>
              <Link href="#">Sell On Woodenstreet</Link>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
};

export default Breadcrumb;
