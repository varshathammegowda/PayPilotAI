require('dotenv').config()

const { MongoClient } = require('mongodb')

const client = new MongoClient(process.env.MONGODB_URI)

const products = [
  // =========================
  // LAPTOPS
  // =========================

  {
    name: 'ASUS Vivobook 15',
    category: 'Laptop',
    brand: 'ASUS',
    price: 55999,
    description: '15.6-inch laptop suitable for programming and everyday work',
    stock: 10,
    specifications: 'Intel Core i5, 16GB RAM, 512GB SSD',
  },
  {
    name: 'Lenovo IdeaPad Slim 5',
    category: 'Laptop',
    brand: 'Lenovo',
    price: 57999,
    description: 'Slim laptop with strong performance and good battery life',
    stock: 8,
    specifications: 'AMD Ryzen 5, 16GB RAM, 512GB SSD',
  },
  {
    name: 'Acer Aspire 5',
    category: 'Laptop',
    brand: 'Acer',
    price: 49999,
    description: 'Affordable laptop for students and programming',
    stock: 12,
    specifications: 'Intel Core i5, 16GB RAM, 512GB SSD',
  },
  {
    name: 'HP Victus Gaming',
    category: 'Laptop',
    brand: 'HP',
    price: 59999,
    description: 'Gaming laptop suitable for coding, gaming and video editing',
    stock: 6,
    specifications: 'AMD Ryzen 5, 16GB RAM, 512GB SSD, RTX 3050',
  },

  // =========================
  // HEADPHONES
  // =========================

  {
    name: 'Sony WH-CH720N',
    category: 'Headphones',
    brand: 'Sony',
    price: 8999,
    description: 'Wireless noise cancelling headphones',
    stock: 15,
    specifications: 'Noise Cancellation, Bluetooth, 35-hour battery',
  },
  {
    name: 'JBL Tune 770NC',
    category: 'Headphones',
    brand: 'JBL',
    price: 6999,
    description: 'Wireless over-ear headphones with active noise cancellation',
    stock: 20,
    specifications: 'ANC, Bluetooth 5.3, 70-hour battery',
  },

  // =========================
  // KEYBOARDS
  // =========================

  {
    name: 'Logitech MX Mechanical',
    category: 'Keyboard',
    brand: 'Logitech',
    price: 9999,
    description: 'Premium mechanical keyboard for programmers',
    stock: 7,
    specifications: 'Mechanical switches, Wireless, Backlit',
  },
  {
    name: 'Keychron K2',
    category: 'Keyboard',
    brand: 'Keychron',
    price: 7499,
    description: 'Compact wireless mechanical keyboard',
    stock: 10,
    specifications: '75% Layout, Mechanical, Bluetooth, Backlit',
  },

  // =========================
  // SMARTPHONES
  // =========================

  {
    name: 'Samsung Galaxy A55',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 29999,
    description: 'Balanced smartphone with a bright display and capable cameras',
    stock: 15,
    specifications: '8GB RAM, 128GB Storage, 50MP Camera, 5000mAh Battery',
  },
  {
    name: 'OnePlus Nord 4',
    category: 'Smartphone',
    brand: 'OnePlus',
    price: 29999,
    description: 'Performance-focused smartphone with fast charging',
    stock: 12,
    specifications: '8GB RAM, 128GB Storage, Snapdragon, 5500mAh Battery',
  },
  {
    name: 'Google Pixel 8a',
    category: 'Smartphone',
    brand: 'Google',
    price: 36999,
    description: 'Compact smartphone with excellent computational photography',
    stock: 9,
    specifications: '8GB RAM, 128GB Storage, 64MP Camera, AI Features',
  },
  {
    name: 'Nothing Phone 2a',
    category: 'Smartphone',
    brand: 'Nothing',
    price: 23999,
    description: 'Stylish smartphone with clean software and distinctive design',
    stock: 14,
    specifications: '8GB RAM, 128GB Storage, 50MP Camera, AMOLED Display',
  },
  {
    name: 'iPhone 15',
    category: 'Smartphone',
    brand: 'Apple',
    price: 54999,
    description: 'Premium smartphone with strong performance and camera system',
    stock: 8,
    specifications: '128GB Storage, 48MP Camera, A16 Bionic, OLED Display',
  },
  {
    name: 'Samsung Galaxy S24 FE',
    category: 'Smartphone',
    brand: 'Samsung',
    price: 49999,
    description: 'Premium-feeling smartphone with strong performance and cameras',
    stock: 7,
    specifications: '8GB RAM, 128GB Storage, AMOLED, 50MP Camera',
  },
  {
    name: 'OnePlus 12R',
    category: 'Smartphone',
    brand: 'OnePlus',
    price: 39999,
    description: 'High-performance smartphone for gaming and everyday use',
    stock: 11,
    specifications: '8GB RAM, 128GB Storage, Snapdragon, 5500mAh Battery',
  },
  {
    name: 'Motorola Edge 50 Fusion',
    category: 'Smartphone',
    brand: 'Motorola',
    price: 22999,
    description: 'Slim smartphone with a smooth display and capable camera',
    stock: 16,
    specifications: '8GB RAM, 128GB Storage, 50MP Camera, 5000mAh Battery',
  },
  {
    name: 'Redmi Note 14 Pro',
    category: 'Smartphone',
    brand: 'Redmi',
    price: 24999,
    description: 'Feature-rich budget smartphone with a high-resolution camera',
    stock: 18,
    specifications: '8GB RAM, 256GB Storage, 200MP Camera, AMOLED Display',
  },
  {
    name: 'Realme GT 6T',
    category: 'Smartphone',
    brand: 'Realme',
    price: 30999,
    description: 'Performance-oriented smartphone with fast charging',
    stock: 13,
    specifications: '8GB RAM, 128GB Storage, Snapdragon, 5500mAh Battery',
  },
  {
    name: 'Vivo V40',
    category: 'Smartphone',
    brand: 'Vivo',
    price: 34999,
    description: 'Camera-focused smartphone with a premium curved display',
    stock: 10,
    specifications: '8GB RAM, 128GB Storage, 50MP Camera, AMOLED Display',
  },

  // =========================
  // SMARTWATCHES
  // =========================

  {
    name: 'Apple Watch SE',
    category: 'Smartwatch',
    brand: 'Apple',
    price: 29999,
    description: 'Smartwatch for fitness tracking, notifications and everyday use',
    stock: 8,
    specifications: 'Fitness Tracking, GPS, Heart Rate, Water Resistant',
  },
  {
    name: 'Samsung Galaxy Watch 7',
    category: 'Smartwatch',
    brand: 'Samsung',
    price: 29999,
    description: 'Premium smartwatch with advanced health and fitness tracking',
    stock: 9,
    specifications: 'AMOLED, GPS, Heart Rate, Sleep Tracking',
  },
  {
    name: 'Google Pixel Watch 3',
    category: 'Smartwatch',
    brand: 'Google',
    price: 34999,
    description: 'Smartwatch with advanced fitness and health features',
    stock: 6,
    specifications: 'AMOLED, GPS, Heart Rate, Fitness Tracking',
  },
  {
    name: 'Garmin Forerunner 165',
    category: 'Smartwatch',
    brand: 'Garmin',
    price: 29999,
    description: 'Running-focused smartwatch designed for fitness enthusiasts',
    stock: 7,
    specifications: 'GPS, AMOLED, Running Metrics, Heart Rate',
  },
  {
    name: 'Amazfit GTR Mini',
    category: 'Smartwatch',
    brand: 'Amazfit',
    price: 9999,
    description: 'Affordable smartwatch with long battery life and fitness tracking',
    stock: 20,
    specifications: 'AMOLED, GPS, 14-Day Battery, Health Tracking',
  },
  {
    name: 'Noise ColorFit Pro 5',
    category: 'Smartwatch',
    brand: 'Noise',
    price: 3999,
    description: 'Budget smartwatch with a large display and health tracking',
    stock: 25,
    specifications: 'AMOLED, Bluetooth Calling, SpO2, Heart Rate',
  },
  {
    name: 'boAt Ultima Chronos',
    category: 'Smartwatch',
    brand: 'boAt',
    price: 2999,
    description: 'Affordable smartwatch for everyday fitness and notifications',
    stock: 30,
    specifications: 'AMOLED, Bluetooth Calling, SpO2, Activity Tracking',
  },
  {
    name: 'Fossil Gen 6',
    category: 'Smartwatch',
    brand: 'Fossil',
    price: 17999,
    description: 'Stylish smartwatch combining traditional watch design with smart features',
    stock: 5,
    specifications: 'AMOLED, GPS, Heart Rate, Google Wear OS',
  },
]

async function seedDatabase() {
  try {
    await client.connect()

    const db = client.db('paypilot')
    const collection = db.collection('products')

    await collection.deleteMany({})
    await collection.insertMany(products)

    console.log('Products added successfully!')
    console.log(`${products.length} products inserted.`)
  } catch (error) {
    console.error('Database error:', error)
  } finally {
    await client.close()
  }
}

seedDatabase()