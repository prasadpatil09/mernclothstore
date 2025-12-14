'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-serif font-bold mb-8 text-primary-dark">
          About Western Heritage
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
          <div>
            <img
              src="/western-heritage-team.jpg"
              alt="Western Heritage Team"
              className="rounded-lg shadow-lg"
            />
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold mb-4 text-primary-dark">
              Our Story
            </h2>
            <p className="text-neutral-700 mb-4 leading-relaxed">
              Western Heritage Outfitters was founded with a simple mission: to bring
              authentic western and outdoor clothing to adventurers around the world.
            </p>
            <p className="text-neutral-700 mb-4 leading-relaxed">
              With over two decades of craftsmanship experience, we source only the finest
              materials and work with skilled artisans to create clothing that stands the
              test of time.
            </p>
            <p className="text-neutral-700 leading-relaxed">
              Every piece in our collection tells a story of heritage, quality, and a deep
              respect for the outdoor lifestyle.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-neutral-light rounded-lg p-8 text-center">
            <h3 className="font-serif text-2xl font-bold mb-3 text-primary-dark">
              Quality First
            </h3>
            <p className="text-neutral-700">
              Premium materials and meticulous craftsmanship in every piece
            </p>
          </div>

          <div className="bg-neutral-light rounded-lg p-8 text-center">
            <h3 className="font-serif text-2xl font-bold mb-3 text-primary-dark">
              Authentic Design
            </h3>
            <p className="text-neutral-700">
              True western heritage meets modern comfort and style
            </p>
          </div>

          <div className="bg-neutral-light rounded-lg p-8 text-center">
            <h3 className="font-serif text-2xl font-bold mb-3 text-primary-dark">
              Customer Focused
            </h3>
            <p className="text-neutral-700">
              Your satisfaction is our top priority, always and forever
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
