import WsStaticImage from "@/components/common/WsStaticImage"
import { Button } from "@/components/ui/button"
import React from 'react'

export default function Socials() {
  return (
    <div className="px-3 pb-2 flex justify-center items-center gap-2 text-secondarytext">
      <Button
        variant="outline"
        className="w-full rounded-sm text-base uppercase"
      >
        <WsStaticImage
          src={'/images/login/googleplus.svg'}
          alt="Google"
          width={20}
          height={20}
        />
        google
      </Button>
      <Button
        variant="outline"
        className="w-full rounded-sm text-base uppercase"
      >
        <WsStaticImage
          src={'/images/login/facebook.svg'}
          alt="Facebook"
          width={20}
          height={20}
        />
        facebook
      </Button>
    </div>
  )
}
