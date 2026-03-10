import WsCampion from '@/components/feedback/WsCampion'
import HocHead from '@/components/HOC/HocHead'
import React from 'react'

export default function campion() {
  const hocHeadData = {
    meta: {
      title: "Campion | Wooden Street",
      description: "Campion",
    },
  };
  return (
    <>
      <HocHead seo={hocHeadData} />
      <WsCampion />
    </>
  )
}
