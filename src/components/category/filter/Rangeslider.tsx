// import { Slider } from '@/components/ui/slider';
// import React, { useState } from 'react'


// const Rangeslider = () => {
//     const [values, setValues] = useState([0, 100]);
//     return (
//         <div className="w-full px-10">
//             <Slider defaultValue={[33]} max={100} step={1} />
//         </div>
//     )
// }

// export default Rangeslider


import { cn } from "@/lib/utils"
import { Slider } from "@/components/ui/slider"

type SliderProps = React.ComponentProps<typeof Slider>

export function Rangeslider({ className, ...props }: SliderProps) {
  return (
    <Slider
      defaultValue={[50]}
      max={100}
      step={1}
      className={cn("w-[60%]", className)}
      {...props}
    />
  )
}
