const products = [
  {
    name: 'Laptop HP Essentials 255 G8 AMD',
    price: 289,
    stars: 4,
    reviews: 250,
    seller: 'Hewlett-Packard',
    image: 'img/hpe.jpeg'
  },
  {
    name: 'Logitech MX Master 3S',
    price: 99,
    stars: 5,
    reviews: 870,
    seller: 'Logitech',
    image: 'img/lmxm.jpeg'
  },
  {
    name: 'Monitor LG UltraGear 27"',
    price: 219,
    stars: 4,
    reviews: 600,
    seller: 'LG Official',
    image: 'img/mlgug.jpeg'
  },
  {
    name: 'Teclado Mecánico Keychron K2',
    price: 89,
    stars: 5,
    reviews: 320,
    seller: 'Keychron',
    image: 'img/kk2t.jpeg'
  },
  {
    name: 'Auriculares Sony WH-1000XM5',
    price: 349,
    stars: 5,
    reviews: 1200,
    seller: 'Sony',
    image: 'img/swh.jpeg'
  },
  {
    name: 'Disco SSD Samsung 980 PRO 1TB',
    price: 129,
    stars: 5,
    reviews: 760,
    seller: 'Samsung',
    image: 'img/dsp.jpeg'
  },
  {
    name: 'Apple iPad Air 2022',
    price: 659,
    stars: 5,
    reviews: 2000,
    seller: 'Apple',
    image: 'img/aia.jpeg'
  },
  {
    name: 'Cámara Canon EOS 250D',
    price: 589,
    stars: 4,
    reviews: 450,
    seller: 'Canon',
    image: '/img/ceos.jpeg'
  },
  {
    name: 'Smartwatch Amazfit GTR 4',
    price: 179,
    stars: 4,
    reviews: 950,
    seller: 'Amazfit',
    image: 'img/agtr4.jpeg'
  },
  {
    name: 'Consola Nintendo Switch OLED',
    price: 349,
    stars: 5,
    reviews: 3000,
    seller: 'Nintendo',
    image: 'img/nsoled.jpeg'
  }
]

const productList = document.getElementById('product-list')

function renderProducts(list) {
  productList.innerHTML = ''
  list.forEach((product) => {
    const card = document.createElement('article')
    card.classList.add('product-card')
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="price">${product.price} €</p>
        <p>⭐ ${product.stars} | ${product.reviews} reseñas</p>
        <small>Vendido por: ${product.seller}</small>
      </div>
    `
    productList.appendChild(card)
  })
}

renderProducts(products)

const searchInput = document.getElementById('search')
const sortSelect = document.getElementById('sort')

searchInput.addEventListener('input', () => {
  const searchTerm = searchInput.value.toLowerCase()
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm)
  )
  renderProducts(filtered)
})

sortSelect.addEventListener('change', () => {
  let sorted = [...products]
  switch (sortSelect.value) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price)
      break
    case 'stars':
      sorted.sort((a, b) => b.stars - a.stars)
      break
    default:
      sorted = products
  }
  renderProducts(sorted)
})
