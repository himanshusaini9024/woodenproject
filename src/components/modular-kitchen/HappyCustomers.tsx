import React from 'react';

const HappyCustomers = () => {
  return (
    <>
      <section className='py-7 md:py-14'>
        <div className='container-fluid mx-auto'>
          <p className='text-xl md:text-2xl text-secondarytext font-redhatMedium tracking-wide text-center mb-8'>Happy Customers, Happy Us</p>
          <div
            className={`block md:grid  grid-cols-2 items-start gap-5`}
          >
            <div className="md:h-full rounded-sm object-fill overflow-hidden mb-5">
              <video
                autoPlay
                loop
                controls
                muted
                playsInline
                poster='https://images.woodenstreet.de/image/data/ws-nextjs/kitchen-design/interior-video-thumb1.png?v=1'
                className='h-60 md:h-96 w-auto object-cover rounded-sm'
                title="Product Video"
                aria-hidden="true"
              >
                <source src='https://images.woodenstreet.de/image/data/ws-nextjs/kitchen-design/interior-video1.mp4' type="video/mp4" />
                <track kind="captions" src="" label="Captions" default />
              </video>
            </div>
            <div className="md:h-full rounded-sm object-fill overflow-hidden">
              <video
                autoPlay
                loop
                controls
                muted
                playsInline
                poster='https://images.woodenstreet.de/image/data/ws-nextjs/kitchen-design/interior-video-thumb2.png?v=1'
                className='h-60 md:h-96 w-auto object-cover rounded-sm'
                title="Product Video"
                aria-hidden="true"
              >
                <source src='https://images.woodenstreet.de/image/data/ws-nextjs/kitchen-design/interior-video2.mp4' type="video/mp4" />
                <track kind="captions" src="" label="Captions" default />
              </video>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HappyCustomers;
