'use client'

import SectionReveal from '@/components/SectionReveal'
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Home() {
  const images = [
    '/assets/images/farmhouse-main.jpg',
    '/assets/images/farmhouse-small.jpg',
    '/assets/images/gallery1.jpg',
    '/assets/images/gallery2.jpg',
  ]

  return (
    <div className="flex flex-col gap-24">
      {/* Hero Section */}
      <SectionReveal>
        <section className="relative h-[600px] w-full">
          <img
            src="/assets/images/farmhouse-main.jpg"
            alt="Hero"
            className="object-cover w-full h-full"
          />
          <div className="absolute inset-0 flex flex-col justify-center items-center bg-black/40 text-white">
            <h1 className="text-4xl md:text-6xl font-bold text-center">Stay Together. Play Together. Recharge Together.</h1>
            <p className="mt-4 text-lg md:text-2xl text-center max-w-2xl">
              Our newly updated Farmhouse sleeps up to 23 guests.
            </p>
          </div>
        </section>
      </SectionReveal>

      {/* Gallery Section */}
      <SectionReveal>
        <section className="max-w-7xl mx-auto px-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((src, i) => (
            <GalleryImage key={i} src={src} />
          ))}
        </section>
      </SectionReveal>
    </div>
  )
}

// Gallery Popover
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
