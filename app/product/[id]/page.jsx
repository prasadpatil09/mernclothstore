'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { getProductById } from '@/services/productService'
import { useCart } from '@/context/CartContext'

export default function ProductDetail() {
  const params = useParams()
  const [product, setProduct] = useState(null)
  const [selectedSize, setSelectedSize] = useState(null)
  const [selectedColor, setSelectedColor] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const { dispatch } = useCart()

  useEffect(() => {
    const data = getProductById(params.id)
    if (data) {
      setProduct(data)
      if (data.variants.length > 0) {
        setSelectedSize(data.variants[0].size)
        setSelectedColor(data.variants[0].color)
      }
    }
    setLoading(false)
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
          <p className="mt-4 text-neutral-700">Loading...</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl font-bold mb-4">Product not found</h1>
          <a href="/" className="text-primary hover:text-primary-dark">
            Back to shop
          </a>
        </div>
        <Footer />
      </div>
    )
  }

  const selectedVariant = product.variants.find(
    v => v.size === selectedSize && v.color === selectedColor
  )

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      setMessage('Please select size and color')
      setTimeout(() => setMessage(''), 3000)
      return
    }

    if (!selectedVariant || selectedVariant.stock < quantity) {
      setMessage('Not enough stock')
      setTimeout(() => setMessage(''), 3000)
      return
    }

    dispatch({
      type: 'ADD_TO_CART',
      payload: {
        cartItemId: `${product.id}-${selectedSize}-${selectedColor}-${Date.now()}`,
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.images[0],
        size: selectedSize,
        color: selectedColor,
        quantity,
      },
    })

    setMessage('Added to cart!')
    setTimeout(() => setMessage(''), 3000)
  }

  const sizes = [...new Set(product.variants.map(v => v.size))]
  const colors = [...new Set(product.variants.filter(v => v.size === selectedSize).map(v => v.color))]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <a href="/" className="text-primary hover:text-primary-dark mb-6 inline-block">
          ← Back to Shop
        </a>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <div className="bg-neutral-light rounded-lg overflow-hidden mb-4">
              <img
                src={product.images[0] || "/placeholder.svg"}
                alt={product.title}
                className="w-full h-96 object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((img, i) => (
                <img
                  key={i}
                  src={img || "/placeholder.svg"}
                  alt={`${product.title} ${i}`}
                  className="w-full h-20 object-cover rounded cursor-pointer border-2 border-transparent hover:border-primary"
                />
              ))}
            </div>
          </div>

          <div>
            <h1 className="font-serif text-4xl font-bold mb-2 text-primary-dark">
              {product.title}
            </h1>
            <p className="text-neutral-700 mb-4">{product.category}</p>

            <div className="mb-6">
              <span className="text-3xl font-bold text-primary">${product.price}</span>
              {selectedVariant && (
                <p className="text-sm text-neutral-700 mt-2">
                  {selectedVariant.stock > 0
                    ? `${selectedVariant.stock} in stock`
                    : 'Out of stock'}
                </p>
              )}
            </div>

            <div className="mb-6">
              <p className="text-neutral-700">{product.description}</p>
            </div>

            <div className="mb-8">
              <div className="mb-4">
                <label className="block font-semibold mb-3 text-foreground">Size</label>
                <div className="flex gap-2">
                  {sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border rounded transition-colors ${
                        selectedSize === size
                          ? 'bg-primary text-neutral-light border-primary'
                          : 'border-neutral hover:border-primary'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <label className="block font-semibold mb-3 text-foreground">Color</label>
                <div className="flex gap-3">
                  {colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-full border-2 transition-transform ${
                        selectedColor === color
                          ? 'border-foreground scale-110'
                          : 'border-neutral-700'
                      }`}
                      style={{
                        backgroundColor: color.toLowerCase().includes('black')
                          ? '#000'
                          : color.toLowerCase().includes('brown')
                            ? '#8b6f47'
                            : color.toLowerCase().includes('blue')
                              ? '#4a5f99'
                              : '#d4cfc3',
                      }}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className="block font-semibold mb-3 text-foreground">Quantity</label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 border border-neutral rounded hover:bg-neutral-light"
                  >
                    −
                  </button>
                  <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 border border-neutral rounded hover:bg-neutral-light"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {message && (
              <div className={`p-3 rounded mb-4 text-center ${
                message.includes('not found') || message.includes('Not enough')
                  ? 'bg-error text-white'
                  : 'bg-success text-white'
              }`}>
                {message}
              </div>
            )}

            <button
              onClick={handleAddToCart}
              className="w-full py-3 bg-primary hover:bg-primary-dark text-neutral-light font-semibold rounded transition-colors"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
