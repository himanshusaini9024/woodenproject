// utils/toastUtils.ts
import CustomLink from "@/components/CustomLink";
import { toast, Slide, Bounce } from "react-toastify"

export const showCustomSuccessToast = (message: string) => {
  toast.success(
    <div className="bg-black text-white rounded shadow-md px-4 py-1 w-fit">
      <span className="text-font15 text-left font-pangramregular">
        {message}
      </span>
    </div>,
    {
      position: "bottom-center",
      closeButton: false,
      autoClose: 3000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: 'dark',
      transition: Slide,
      bodyClassName: "flex justify-center items-center !grow-0 gap-1 !m-auto",
      style: {
        margin: '12px',
        padding: '0',
        borderRadius: '8px'
      }
    }
  )
}


export const showCustomSuccessToastDesktop = (message: string) => {
  toast.success(
    <div className='flex items-start'>
      <div>
        <span className='block'>{message}</span>
        <CustomLink href="/cart" className='mt-2 block underline'>Go to cart</CustomLink>
      </div>
    </div>,
    {
      position: 'top-right',
      autoClose: 2000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: 'dark',
      transition: Bounce,
    }
  );
}
