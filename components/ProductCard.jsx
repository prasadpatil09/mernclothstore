'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function ProductCard({ product }) {
  const [imageIndex, setImageIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  const mainImage = product.images[imageIndex]

  return (
    <Link href={`/product/${product.id}`}>
      <div
        className="bg-neutral-light rounded-lg overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-lg"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          className="relative h-64 bg-neutral overflow-hidden"
          onMouseMove={(e) => {
            if (!isHovered) return
            const rect = e.currentTarget.getBoundingClientRect()
            const x = e.clientX - rect.left
            const nextIndex = x > rect.width / 2 ? 1 : 0
            if (nextIndex < product.images.length) {
              setImageIndex(nextIndex)
            }
          }}
        >
          <img
            src={mainImage || "/placeholder.svg"}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />

          {product.images.length > 1 && (
            <div className="absolute bottom-3 right-3 flex gap-1">
              {product.images.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === imageIndex ? 'bg-primary w-6' : 'bg-neutral'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="p-4">
          <h3 className="font-serif font-bold text-lg mb-2 text-primary-dark text-balance">
            {product.title}
          </h3>

          <p className="text-neutral-700 text-sm mb-3 line-clamp-2">
            {product.description}
          </p>

          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-primary">
              ${product.price}
            </span>

            <div className="flex gap-2">
              {product.variants
                .slice(0, 2)
                .map((v) => (
                  <div
                    key={`${v.size}-${v.color}`}
                    className="w-3 h-3 rounded-full border border-neutral-700"
                    title={`${v.color}`}
                    style={{
                      backgroundColor: v.color.toLowerCase().includes('black')
                        ? '#000'
                        : v.color.toLowerCase().includes('brown')
                          ? '#8b6f47'
                          : v.color.toLowerCase().includes('blue')
                            ? '#4a5f99'
                            : '#d4cfc3',
                    }}
                  />
                ))}
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
