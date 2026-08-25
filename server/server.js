const express = require('express')
const cors = require('cors')
require('dotenv').config()

const { GoogleGenAI } = require('@google/genai')
const { MongoClient } = require('mongodb')

const app = express()

app.use(cors())
app.use(express.json())

// ===============================
// GEMINI AI
// ===============================

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
})

// ===============================
// MONGODB
// ===============================

const mongoClient = new MongoClient(process.env.MONGODB_URI, {
  tls: true,
  family: 4,
  serverSelectionTimeoutMS: 10000,
})

let db

async function connectDatabase() {
  try {
    await mongoClient.connect()

    db = mongoClient.db('paypilot')

    await db.command({ ping: 1 })

    console.log('MongoDB connected successfully')
  } catch (error) {
    console.error('MongoDB connection error:', error)
  }
}

// ===============================
// HOME ROUTE
// ===============================

app.get('/', (req, res) => {
  res.json({
    message: 'PayPilot AI server is running!',
  })
})

// ===============================
// GET ALL PRODUCTS
// ===============================

app.get('/api/products', async (req, res) => {
  try {
    const products = await db
      .collection('products')
      .find({})
      .toArray()

    res.json(products)
  } catch (error) {
    console.error('Product search error:', error)

    res.status(500).json({
      message: 'Unable to fetch products.',
    })
  }
})

// ===============================
// AI SHOPPING ROUTE
// ===============================

app.post('/api/ask', async (req, res) => {
  const { query } = req.body

  if (!query || query.trim() === '') {
    return res.status(400).json({
      message: 'Please provide a shopping request.',
    })
  }

  try {
    const searchText = query.toLowerCase()

    // -------------------------------
    // BUILD MONGODB FILTER
    // -------------------------------

    const filter = {}

    // Category detection
    if (
      searchText.includes('laptop') ||
      searchText.includes('notebook')
    ) {
      filter.category = 'Laptop'
    } else if (
      searchText.includes('headphone') ||
      searchText.includes('headphones')
    ) {
      filter.category = 'Headphones'
    } else if (
      searchText.includes('keyboard')
    ) {
      filter.category = 'Keyboard'
    }

    // Budget detection
    const budgetMatch = searchText.match(
      /(?:under|below|less than|within)\s*[₹rs.]?\s*([0-9,]+)/
    )

    if (budgetMatch) {
      const budget = Number(
        budgetMatch[1].replace(/,/g, '')
      )

      filter.price = {
        $lte: budget,
      }
    }

    // -------------------------------
    // SEARCH MONGODB
    // -------------------------------

    const products = await db
      .collection('products')
      .find(filter)
      .toArray()

    // No matching products
    if (products.length === 0) {
      return res.json({
        message:
          'Sorry, I could not find any products matching your requirements.',
        products: [],
      })
    }

    // -------------------------------
    // PREPARE PRODUCTS FOR GEMINI
    // -------------------------------

    const productList = products
      .map(
        (product) => `
Name: ${product.name}
Category: ${product.category}
Brand: ${product.brand}
Price: ₹${product.price}
Description: ${product.description}
Stock: ${product.stock}
Specifications: ${product.specifications}
`
      )
      .join('\n')

    // -------------------------------
    // ASK GEMINI
    // -------------------------------

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',

      contents: `
You are PayPilot AI, an intelligent shopping assistant.

Customer request:
"${query}"

These are the matching products currently available in the PayPilot database:

${productList}

Recommend the most suitable products from this list.

Rules:
- ONLY recommend products from the provided list.
- NEVER invent products.
- NEVER invent prices.
- Use the exact prices provided.
- Consider the customer's budget.
- Mention important specifications.
- Mention stock availability.
- Give the best options first.
- Keep the answer concise and easy to read.
`,
    })

    // -------------------------------
    // SEND RESPONSE
    // -------------------------------

    res.json({
      message: response.text,
      products: products,
    })

  } catch (error) {
    console.error('Gemini error:', error)

    res.status(500).json({
      message:
        'Sorry, PayPilot AI could not process your request.',
    })
  }
})

// ===============================
// START SERVER
// ===============================

const PORT = process.env.PORT || 5000
async function startServer() {
  await connectDatabase()

  app.listen(PORT, () => {
    console.log(
      `PayPilot AI server running on http://localhost:${PORT}`
    )
  })
}

startServer()