'use client'

import SectionReveal from '@/components/SectionReveal'
import { motion } from 'framer-motion'
import { useState } from 'react'

const images = [
  '/assets/images/farmhouse-main.jpg',
  '/assets/images/farmhouse-small.jpg',
  '/assets/images/gallery1.jpg',
  '/assets/images/gallery2.jpg',
  '/assets/images/gallery3.jpg',
]

export default function Gallery() {
  return (
    <div className="max-w-7xl mx-auto px-5 py-24 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {images.map((src, i) => (
        <GalleryImage key={i} src={src} />
      ))}
    </div>
  )
}

function GalleryImage({ src }: { src: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <img
        src={src}
        onClick={() => setOpen(true)}
        className="cursor-pointer w-full h-64 object-cover rounded-md hover:scale-105 transition-transform duration-300"
      />
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
        >
          <img src={src} className="max-h-[90vh] max-w-[90vw] rounded-md" />
        </div>
      )}
    </>
  )
}
