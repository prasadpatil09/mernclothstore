const PRODUCTS_KEY = 'products'

const defaultProducts = [
  {
    id: 'prod-1',
    title: 'Classic Denim Western Jacket',
    description: 'Premium denim jacket with authentic western styling, perfect for any adventure.',
    price: 149.99,
    category: 'Jackets',
    images: [
      '/denim-western-jacket.jpg',
      '/western-jacket-detail.jpg',
    ],
    variants: [
      { size: 'S', color: 'Black', stock: 5 },
      { size: 'M', color: 'Black', stock: 12 },
      { size: 'L', color: 'Black', stock: 8 },
      { size: 'XL', color: 'Black', stock: 3 },
      { size: 'S', color: 'Brown', stock: 4 },
      { size: 'M', color: 'Brown', stock: 10 },
      { size: 'L', color: 'Brown', stock: 6 },
    ],
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'prod-2',
    title: 'Heritage Plaid Shirt',
    description: 'Comfortable heritage plaid shirt, ideal for outdoor enthusiasts.',
    price: 79.99,
    category: 'Shirts',
    images: [
      '/plaid-western-shirt.jpg',
      '/shirt-back-view.jpg',
    ],
    variants: [
      { size: 'M', color: 'Red', stock: 15 },
      { size: 'L', color: 'Red', stock: 12 },
      { size: 'M', color: 'Blue', stock: 10 },
      { size: 'L', color: 'Blue', stock: 8 },
    ],
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'prod-3',
    title: 'Leather Cowboy Hat',
    description: 'Authentic leather cowboy hat with premium quality craftsmanship.',
    price: 99.99,
    category: 'Hats',
    images: [
      '/leather-cowboy-hat.jpg',
      '/hat-side-view.jpg',
    ],
    variants: [
      { size: 'OneSize', color: 'Brown', stock: 20 },
      { size: 'OneSize', color: 'Black', stock: 15 },
    ],
    createdAt: new Date().toISOString(),
  },
]

export function getProducts() {
  if (typeof window === 'undefined') {
    return defaultProducts
  }

  const stored = localStorage.getItem(PRODUCTS_KEY)
  if (!stored) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(defaultProducts))
    return defaultProducts
  }
  return JSON.parse(stored)
}

export function getProductById(id) {
  const products = getProducts()
  return products.find(p => p.id === id)
}

export function saveProduct(product) {
  const products = getProducts()
  const index = products.findIndex(p => p.id === product.id)

  if (index >= 0) {
    products[index] = product
  } else {
    products.push(product)
  }

  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products))
  return product
}

export function deleteProduct(id) {
  const products = getProducts()
  const filtered = products.filter(p => p.id !== id)
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(filtered))
}
