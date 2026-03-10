import WsStaticImage from '@/components/common/WsStaticImage';
import CustomLink from '@/components/CustomLink';
// import { useZendesk } from "react-use-zendesk";


export default function ThankyouKitchen() {
  // const { open } = useZendesk();
  return (

    <div className='bg-lightgrayColor py-8 px-2 md:p-10 Thankyoupage-wrpr'>
      <div className='container mx-auto'>
        <div className='flex justify-evenly gap-5 flex-col-reverse md:flex-row items-center bg-white p-5 md:px-14 md:pt-14 rounded-[17px] shadow-md text-center md:text-left'>
          <div className='left-block'>
            <h1 className='text-font28 font-pangrammedium md:text-font40 text-successColor tracking-wider md:font-pangramregular mb-2'>Thank You!</h1>
            <p className='text-font15 font-pangramregular text-secondarytext tracking-wide leading-6'>
              We’ve received your submission and will get<br /> back to you shortly.
            </p>
            <span className='border-secondary200 w-52 pt-5 border-b block mb-7 mx-auto md:ml-0'></span>
            <p className='text-font15 font-pangramregular text-secondarytext tracking-wide leading-6 mb-5'>
              If you have any urgent questions, feel free to <br />reach out to us at
            </p>

            <ul className='bg-lightgrayColor flex gap-10 p-5 rounded-radius5 flex-col md:flex-row'>
              <li>
                <CustomLink href='tel:9314444747' className='flex gap-1 items-center group justify-center'>
                  <WsStaticImage
                    src={'/images/common/call.svg'}
                    width={40}
                    height={40}
                    alt="Phone icon"
                  />
                  <p>
                    <span className='text-font13 font-robotoregular text-secondarytext tracking-wide text-left block'>Call Us</span>
                    <span className='text-font19 font-robotomedium text-secondarytext tracking-wide block group-hover:text-primaryBg transition-all'>
                      +91-9314444747
                    </span>
                  </p>
                </CustomLink>
              </li>
              <li>
                <CustomLink href='tel:9314444747' className='flex gap-1 items-center group justify-center'>
                  <WsStaticImage
                    src={'/images/common/chatcircle.svg'}
                    width={40}
                    height={40}
                    alt="Chat Icon"
                  />
                  <p>
                    <span className='text-font13 font-robotoregular text-secondarytext tracking-wide text-left block'>Live Chat</span>
                    <button
                      // onClick={() => open()}
                      className='text-font19 font-robotomedium text-secondarytext tracking-wide block group-hover:text-primaryBg transition-all'>
                      Talk to Experts
                    </button>
                  </p>
                </CustomLink>
              </li>
            </ul>

            <CustomLink
              href='/'
              className='mt-9 mb-9 border border-primaryBg text-font14 font-pangrammedium tracking-wide rounded-full px-4 py-2 text-primaryBg hover:bg-primaryBg hover:text-white transition-all inline-block'
            >
              Continue Shopping
            </CustomLink>
          </div>

          <WsStaticImage
            className='right-block w-36 md:w-auto'
            src={'/images/common/girl-with-mails.svg'}
            loading='eager'
            quality={75}
            alt='Thank You Page'
            title='Thank You Page'
            width={276}
            height={386}
          />
        </div>
      </div>
    </div>


  )
}
