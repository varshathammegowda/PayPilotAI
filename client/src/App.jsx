import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import './App.css'

function App() {
  const [query, setQuery] = useState('')
  const [response, setResponse] = useState('')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [cart, setCart] = useState([])

  // ===============================
  // ASK PAYPILOT
  // ===============================

  const handleAskPayPilot = async () => {
    if (query.trim() === '') {
      setResponse('Please tell me what you are looking for.')
      return
    }

    try {
      setLoading(true)
      setResponse('')
      setProducts([])

      const res = await fetch(
        'https://paypilotai.onrender.com/api/ask',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            query,
          }),
        }
      )

      const data = await res.json()

      if (!res.ok) {
        setResponse(data.message || 'Something went wrong.')
        return
      }

      setResponse(data.message)
      setProducts(data.products || [])
    } catch (error) {
      console.error('Error:', error)
      setResponse('Unable to connect to PayPilot server.')
    } finally {
      setLoading(false)
    }
  }

  // ===============================
  // ADD TO CART
  // ===============================

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => item._id === product._id
      )

      if (existingProduct) {
        return currentCart.map((item) =>
          item._id === product._id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        )
      }

      return [
        ...currentCart,
        {
          ...product,
          quantity: 1,
        },
      ]
    })
  }

  // ===============================
  // INCREASE QUANTITY
  // ===============================

  const increaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item._id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    )
  }

  // ===============================
  // DECREASE QUANTITY
  // ===============================

  const decreaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item._id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  // ===============================
  // REMOVE FROM CART
  // ===============================

  const removeFromCart = (id) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item._id !== id)
    )
  }

  // ===============================
  // CART TOTAL
  // ===============================

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  // ===============================
  // TOTAL ITEMS
  // ===============================

  const cartItemCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (
    <div className="app">

      {/* ===============================
          NAVIGATION
      =============================== */}

      <nav className="navbar">
        <div className="logo">
          PayPilot AI
        </div>

        <div className="nav-links">
          <a href="#">
            Home
          </a>

          <a href="#products">
            Products
          </a>

          <a href="#cart">
            🛒 My Cart ({cartItemCount})
          </a>
        </div>
      </nav>

      {/* ===============================
          HERO SECTION
      =============================== */}

      <main className="hero-section">
        <div className="hero-content">

          <p className="tagline">
            AI-POWERED COMMERCE
          </p>

          <h1>
            Your Personal
            <span> AI Shopping Agent</span>
          </h1>

          <p className="description">
            Tell PayPilot what you're looking for.
            Our AI searches available products and helps
            you make a smarter shopping decision.
          </p>

          {/* SEARCH */}

          <div className="search-box">

            <input
              type="text"
              placeholder="What are you looking for?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleAskPayPilot()
                }
              }}
            />

            <button
              onClick={handleAskPayPilot}
              disabled={loading}
            >
              {loading
                ? 'Thinking...'
                : 'Ask PayPilot'}
            </button>

          </div>

          {/* AI RESPONSE */}

          {response && (
            <div className="response-box">
              <ReactMarkdown>
                {response}
              </ReactMarkdown>
            </div>
          )}

        </div>
      </main>

      {/* ===============================
          PRODUCTS
      =============================== */}

      {products.length > 0 && (

        <section
          id="products"
          className="products-section"
        >

          <h2>
            Recommended Products
          </h2>

          <div className="products">

            {products.map((product) => (

              <div
                className="product-card"
                key={product._id}
              >

                {/* PRODUCT ICON */}

                <div className="product-icon">

                  {product.category === 'Laptop'
                    ? '💻'
                    : product.category === 'Headphones'
                    ? '🎧'
                    : product.category === 'Smartphone'
                    ? '📱'
                    : product.category === 'Smartwatch'
                    ? '⌚'
                    : '⌨️'}

                </div>

                {/* PRODUCT NAME */}

                <h3>
                  {product.name}
                </h3>

                {/* DESCRIPTION */}

                <p>
                  {product.description}
                </p>

                {/* BRAND */}

                <p>
                  <strong>
                    Brand:
                  </strong>{' '}
                  {product.brand}
                </p>

                {/* SPECIFICATIONS */}

                <p>
                  <strong>
                    Specs:
                  </strong>{' '}
                  {product.specifications}
                </p>

                {/* PRICE */}

                <strong className="price">
                  ₹
                  {product.price.toLocaleString(
                    'en-IN'
                  )}
                </strong>

                {/* STOCK */}

                <p>
                  <strong>
                    Stock:
                  </strong>{' '}
                  {product.stock}
                </p>

                {/* ADD TO CART */}

                <button
                  className="add-cart-button"
                  onClick={() =>
                    addToCart(product)
                  }
                >
                  🛒 Add to Cart
                </button>

                {/* AMAZON BUTTON */}

                {product.amazonUrl && (
                  <a
                    href={product.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="amazon-button"
                  >
                    🛒 Buy on Amazon
                  </a>
                )}

              </div>

            ))}

          </div>

        </section>

      )}

      {/* ===============================
          CART
      =============================== */}

      {cart.length > 0 && (

        <section
          id="cart"
          className="cart-section"
        >

          <h2>
            🛒 Your Cart
          </h2>

          <div className="cart-items">

            {cart.map((item) => (

              <div
                className="cart-item"
                key={item._id}
              >

                <div className="cart-item-info">

                  <h3>
                    {item.name}
                  </h3>

                  <p>
                    ₹
                    {item.price.toLocaleString(
                      'en-IN'
                    )}
                  </p>

                  {/* QUANTITY CONTROLS */}

                  <div className="quantity-controls">

                    <button
                      onClick={() =>
                        decreaseQuantity(
                          item._id
                        )
                      }
                    >
                      −
                    </button>

                    <span>
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(
                          item._id
                        )
                      }
                    >
                      +
                    </button>

                  </div>

                  {/* REMOVE */}

                  <button
                    className="remove-button"
                    onClick={() =>
                      removeFromCart(item._id)
                    }
                  >
                    🗑️ Remove
                  </button>

                </div>

                {/* ITEM TOTAL */}

                <strong className="cart-item-total">
                  ₹
                  {(
                    item.price *
                    item.quantity
                  ).toLocaleString('en-IN')}
                </strong>

              </div>

            ))}

          </div>

          {/* CART SUMMARY */}

          <div className="cart-summary">

            <h3>
              Cart Total
            </h3>

            <strong>
              ₹
              {cartTotal.toLocaleString(
                'en-IN'
              )}
            </strong>

            <button className="checkout-button">
              Proceed to Checkout
            </button>

          </div>

        </section>

      )}

    </div>
  )
}

export default App