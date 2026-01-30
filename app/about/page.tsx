'use client'

import SectionReveal from '@/components/SectionReveal'

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-5 py-24 flex flex-col gap-12">
      <SectionReveal>
        <h2 className="text-3xl md:text-5xl font-bold">About Marshall Mountain</h2>
        <p className="text-gray-600 text-lg md:text-xl mt-4">
          Experience the ultimate farmhouse getaway. Perfect for family gatherings, corporate retreats, and events.
        </p>
      </SectionReveal>

      <SectionReveal>
        <div className="grid md:grid-cols-2 gap-8">
          <img src="/assets/images/farmhouse-main.jpg" className="w-full h-96 object-cover rounded-md" />
          <p className="text-gray-600 text-lg md:text-xl">
            Our property features a game room, full kitchen, outdoor fire pit, and mountain views. Dog-friendly accommodations available.
          </p>
        </div>
      </SectionReveal>
    </div>
  )
}
