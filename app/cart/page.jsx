'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useCart } from '@/context/CartContext'
import Link from 'next/link'

export default function Cart() {
  const { state, dispatch } = useCart()
  const [showCheckout, setShowCheckout] = useState(false)

  const subtotal = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  const shipping = subtotal > 100 ? 0 : 10
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-serif font-bold mb-8 text-primary-dark">
          Shopping Cart
        </h1>

        {state.items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-neutral-700 text-lg mb-6">Your cart is empty</p>
            <Link
              href="/"
              className="px-6 py-3 bg-primary hover:bg-primary-dark text-neutral-light rounded transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-neutral-light rounded-lg overflow-hidden">
                {state.items.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="flex gap-4 p-6 border-b border-neutral last:border-b-0"
                  >
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-24 h-24 object-cover rounded"
                    />

                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                      <p className="text-sm text-neutral-700 mb-2">
                        Size: {item.size} | Color: {item.color}
                      </p>
                      <p className="text-primary font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-4">
                      <button
                        onClick={() =>
                          dispatch({
                            type: 'REMOVE_FROM_CART',
                            payload: item.cartItemId,
                          })
                        }
                        className="text-error hover:text-red-700 font-semibold"
                      >
                        Remove
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            dispatch({
                              type: 'UPDATE_QUANTITY',
                              payload: {
                                cartItemId: item.cartItemId,
                                quantity: Math.max(1, item.quantity - 1),
                              },
                            })
                          }
                          className="px-2 py-1 border border-neutral rounded"
                        >
                          −
                        </button>
                        <span className="w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() =>
                            dispatch({
                              type: 'UPDATE_QUANTITY',
                              payload: {
                                cartItemId: item.cartItemId,
                                quantity: item.quantity + 1,
                              },
                            })
                          }
                          className="px-2 py-1 border border-neutral rounded"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-neutral-light rounded-lg p-6 sticky top-20">
                <h2 className="font-serif text-2xl font-bold mb-6 text-primary-dark">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6 pb-6 border-b border-neutral">
                  <div className="flex justify-between">
                    <span className="text-neutral-700">Subtotal</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-700">
                      Shipping {subtotal > 100 && '(FREE)'}
                    </span>
                    <span className="font-semibold">${shipping.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-700">Tax</span>
                    <span className="font-semibold">${tax.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-between mb-6">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-2xl font-bold text-primary">
                    ${total.toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={() => setShowCheckout(!showCheckout)}
                  className="w-full py-3 bg-primary hover:bg-primary-dark text-neutral-light font-semibold rounded transition-colors mb-3"
                >
                  {showCheckout ? 'Hide Checkout' : 'Proceed to Checkout'}
                </button>

                <Link
                  href="/"
                  className="w-full block text-center py-3 border border-primary text-primary hover:bg-primary hover:text-neutral-light rounded transition-colors"
                >
                  Continue Shopping
                </Link>

                {showCheckout && (
                  <div className="mt-6 pt-6 border-t border-neutral">
                    <form className="space-y-4">
                      <input
                        type="email"
                        placeholder="Email"
                        className="w-full px-4 py-2 border border-neutral rounded text-foreground"
                      />
                      <input
                        type="text"
                        placeholder="Full Name"
                        className="w-full px-4 py-2 border border-neutral rounded text-foreground"
                      />
                      <input
                        type="text"
                        placeholder="Address"
                        className="w-full px-4 py-2 border border-neutral rounded text-foreground"
                      />
                      <input
                        type="text"
                        placeholder="Card Number"
                        className="w-full px-4 py-2 border border-neutral rounded text-foreground"
                      />
                      <button
                        type="submit"
                        className="w-full py-2 bg-success hover:bg-green-700 text-white rounded transition-colors font-semibold"
                      >
                        Complete Purchase
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
