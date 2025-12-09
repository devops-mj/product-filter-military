import { useState } from 'react'
import './App.css'

function App() {
  // Mock product data - Military Goods
  const [products] = useState([
    { id: 1, name: "Combat Tactical Boots", price: 149.99, category: "Footwear", rating: 4.8 },
    { id: 2, name: "Military BDU Uniform Set", price: 89.99, category: "Uniforms", rating: 4.6 },
    { id: 3, name: "Tactical Parachute Pack", price: 899.99, category: "Parachutes", rating: 4.9 },
    { id: 4, name: "Ballistic Safety Glasses", price: 34.99, category: "Eyewear", rating: 4.5 },
    { id: 5, name: "Boonie Hat - Woodland Camo", price: 24.99, category: "Headgear", rating: 4.3 },
    { id: 6, name: "MOLLE Tactical Backpack", price: 129.99, category: "Bags", rating: 4.7 },
    { id: 7, name: "Military Surplus Duffle Bag", price: 49.99, category: "Bags", rating: 4.4 },
    { id: 8, name: "Rugged Field Watch", price: 199.99, category: "Watches", rating: 4.8 },
    { id: 9, name: "Tactical Phone Case - Shockproof", price: 29.99, category: "Accessories", rating: 4.5 },
    { id: 10, name: "Desert Camo Uniform", price: 94.99, category: "Uniforms", rating: 4.6 },
    { id: 11, name: "Pilot Aviator Sunglasses", price: 59.99, category: "Eyewear", rating: 4.7 },
    { id: 12, name: "Military Cap - Adjustable", price: 19.99, category: "Headgear", rating: 4.2 },
    { id: 13, name: "Cargo Pants - Ripstop", price: 64.99, category: "Uniforms", rating: 4.5 },
    { id: 14, name: "Tactical Vest with Pouches", price: 119.99, category: "Gear", rating: 4.8 },
    { id: 15, name: "Emergency Parachute - Compact", price: 449.99, category: "Parachutes", rating: 4.6 },
    { id: 16, name: "Field Utility Belt", price: 39.99, category: "Accessories", rating: 4.3 },
    { id: 17, name: "Tactical Gloves - All Weather", price: 44.99, category: "Gear", rating: 4.6 },
    { id: 18, name: "Military Diver Watch", price: 249.99, category: "Watches", rating: 4.9 },
  ])

  // Filter states
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [priceRange, setPriceRange] = useState('All')
  const [sortBy, setSortBy] = useState('name-asc')

  // Get unique categories
  const categories = ['All', ...new Set(products.map(p => p.category))]

  // Filter and sort products
  const getFilteredProducts = () => {
    let filtered = products

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory)
    }

    // Filter by price range
    if (priceRange === 'Under $50') {
      filtered = filtered.filter(product => product.price < 50)
    } else if (priceRange === '$50 - $100') {
      filtered = filtered.filter(product => product.price >= 50 && product.price <= 100)
    } else if (priceRange === 'Over $100') {
      filtered = filtered.filter(product => product.price > 100)
    }

    // Sort products
    if (sortBy === 'name-asc') {
      filtered.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortBy === 'name-desc') {
      filtered.sort((a, b) => b.name.localeCompare(a.name))
    } else if (sortBy === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price)
    }

    return filtered
  }

  const filteredProducts = getFilteredProducts()

  return (
    <div className="App">
      <header className="header">
        <h1>🎖️ Military Supply Depot</h1>
        <p>Premium Military Gear & Equipment - One Stop Shop</p>
      </header>

      <div className="container">
        {/* Filters Sidebar */}
        <aside className="filters">
          <h2>Filters</h2>

          {/* Search */}
          <div className="filter-group">
            <label>Search</label>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Category Filter */}
          <div className="filter-group">
            <label>Category</label>
            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          {/* Price Range Filter */}
          <div className="filter-group">
            <label>Price Range</label>
            <select value={priceRange} onChange={(e) => setPriceRange(e.target.value)}>
              <option value="All">All Prices</option>
              <option value="Under $50">Under $50</option>
              <option value="$50 - $100">$50 - $100</option>
              <option value="Over $100">Over $100</option>
            </select>
          </div>

          {/* Sort */}
          <div className="filter-group">
            <label>Sort By</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name-asc">Name (A-Z)</option>
              <option value="name-desc">Name (Z-A)</option>
              <option value="price-asc">Price (Low to High)</option>
              <option value="price-desc">Price (High to Low)</option>
            </select>
          </div>

          {/* Clear Filters */}
          <button 
            className="clear-btn"
            onClick={() => {
              setSearchTerm('')
              setSelectedCategory('All')
              setPriceRange('All')
              setSortBy('name-asc')
            }}
          >
            Clear All Filters
          </button>
        </aside>

        {/* Products Grid */}
        <main className="products">
          <div className="products-header">
            <h2>Products</h2>
            <span className="product-count">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
            </span>
          </div>

          <div className="products-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-image">
                    <span className="product-category">{product.category}</span>
                  </div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <div className="product-rating">
                      ⭐ {product.rating}
                    </div>
                    <div className="product-price">${product.price}</div>
                    <button className="add-to-cart">Add to Cart</button>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-products">
                <p>No products found matching your filters.</p>
                <button onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('All')
                  setPriceRange('All')
                }}>Clear Filters</button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App