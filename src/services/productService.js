
const API_URL = 'https://dummyjson.com/products/category/laptops?limit=12'

export async function getProducts() {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('No se pudieron cargar los productos')
  }

  const data = await response.json()

  return data.products.map((product) => ({
  id: product.id,
  title: product.title,
  category: 'PCs y notebooks',
  type: 'notebooks',
  description: product.description,
  price: product.price,
  thumbnail: product.thumbnail
}))
}
