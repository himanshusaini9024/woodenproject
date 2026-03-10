// import WsButton from '@/components/common/WsButton';
import WsStaticImage from '@/components/common/WsStaticImage';

export function NoProducts() {
  // const pathName = usePathname();
  return (

    <div className="col_main FilterResul">
      <article id="article" className='not-found px-5 py-5 bg-white text-center min-h-screen pt-14'>
        <WsStaticImage
          className="mx-auto block mb-3"
          src={'/images/not-found-category.svg'}
          alt="No Product"
          width={100}
          height={100}
        />
        <p className='font-pangrammedium text-font15 text-secondarytext tracking-wide mb-4'>We don't have any items that match your filters.</p>
        {/* <WsButton className="clearFilter" onClick={() => pathName}>
          Clear All Filters
        </WsButton> */}
      </article>
    </div>
  );
}

export function Loading() {
  return (
    <div
      style={{
        display: 'flex',
        minHeight: '400px',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div style={{ width: '160px', height: '30px', position: 'relative' }}>
        <div className='Wsloader'>
          <div className='loader'>

          </div>
        </div>
      </div>
    </div>
  );
}
