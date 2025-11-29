<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-back-button default-href="/sesi15-integration"></ion-back-button>
        <ion-title>Backend Integration</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">🔌 Backend Integration</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Backend Integration Overview</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Learn how to connect your Vue + Ionic frontend to a backend API server.
              This includes authentication, data synchronization, and error handling.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Express.js Backend Setup -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Express.js Backend Setup</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Basic Express Server:</strong></p>
            <pre><code>{{ expressSetupCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- CORS Configuration -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>CORS Configuration</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Enabling CORS for Frontend:</strong></p>
            <pre><code>{{ corsCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- API Routes -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>API Routes</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>RESTful API Endpoints:</strong></p>
            <pre><code>{{ routesCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Authentication -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Authentication</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>JWT Authentication Pattern:</strong></p>
            <pre><code>{{ authCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Frontend API Client -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Frontend API Client</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Axios/Fetch Configuration:</strong></p>
            <pre><code>{{ clientCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Error Handling -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Error Handling</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Comprehensive Error Handling:</strong></p>
            <pre><code>{{ errorHandlingCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Database Integration -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Database Integration</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>MongoDB/SQLite Example:</strong></p>
            <pre><code>{{ databaseCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Deployment -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Backend Deployment</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Popular Hosting Options:</strong></p>
            <ul>
              <li><strong>Heroku:</strong> Easy deployment with git push</li>
              <li><strong>Railway:</strong> Modern alternative to Heroku</li>
              <li><strong>Render:</strong> Free tier with auto-deploy from GitHub</li>
              <li><strong>AWS/GCP/Azure:</strong> Enterprise-grade solutions</li>
              <li><strong>DigitalOcean:</strong> Affordable VPS hosting</li>
            </ul>
          </ion-card-content>
        </ion-card>

        <!-- Best Practices -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Best Practices</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ol>
              <li>Use environment variables for configuration</li>
              <li>Implement proper authentication/authorization</li>
              <li>Validate all input on both frontend and backend</li>
              <li>Use HTTPS in production</li>
              <li>Implement rate limiting</li>
              <li>Log errors for debugging</li>
              <li>Use database transactions for data integrity</li>
              <li>Implement proper error responses</li>
            </ol>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonBackButton,
} from '@ionic/vue';

const expressSetupCode = `// server.js
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.get('/api/items', (req, res) => {
  res.json({ items: [] });
});

app.post('/api/items', (req, res) => {
  const item = req.body;
  res.status(201).json(item);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});`;

const corsCode = `const cors = require('cors');

// Allow specific origins
const corsOptions = {
  origin: [
    'http://localhost:3000',
    'http://localhost:5173',
    'https://yourdomain.com'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));`;

const routesCode = `// GET all items
GET /api/items
Response: { items: [...] }

// GET single item
GET /api/items/:id
Response: { id, name, description }

// CREATE item
POST /api/items
Body: { name, description }
Response: { id, name, description }

// UPDATE item
PUT /api/items/:id
Body: { name, description }
Response: { id, name, description }

// DELETE item
DELETE /api/items/:id
Response: { success: true }`;

const authCode = `// Backend - Generate JWT
const jwt = require('jsonwebtoken');

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  // Validate credentials
  if (email && password) {
    const token = jwt.sign(
      { email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.json({ token });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Middleware - Verify JWT
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Protected route
app.get('/api/protected', verifyToken, (req, res) => {
  res.json({ user: req.user });
});`;

const clientCode = `// services/api.ts
// Using Fetch API (no external dependencies)

const API_BASE = process.env.VUE_APP_API_URL || 'http://localhost:5000/api';

async function apiCall(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = 'Bearer ' + token;
  }

  try {
    const response = await fetch(API_BASE + endpoint, {
      ...options,
      headers,
      timeout: 10000,
    });

    if (response.status === 401) {
      // Token expired, redirect to login
      window.location.href = '/login';
    }

    if (!response.ok) {
      throw new Error('API Error: ' + response.statusText);
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

export { apiCall };`;

const errorHandlingCode = `// Frontend error handling
async function fetchItems() {
  try {
    const response = await fetch('/api/items');
    
    if (response.status === 401) {
      // Unauthorized
      console.error('Please login');
      window.location.href = '/login';
    } else if (response.status === 404) {
      // Not found
      console.error('Items not found');
    } else if (response.status === 500) {
      // Server error
      console.error('Server error');
    }
    
    if (!response.ok) {
      throw new Error('HTTP ' + response.status);
    }
    
    return await response.json();
  } catch (error: any) {
    if (error instanceof TypeError) {
      // Network error
      console.error('Network error:', error.message);
    } else {
      console.error('Request error:', error.message);
    }
    throw error;
  }
}`;

const databaseCode = `// MongoDB example
const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  createdAt: { type: Date, default: Date.now }
});

const Item = mongoose.model('Item', itemSchema);

// Create
const newItem = new Item({ name: 'Test', description: 'Test item' });
await newItem.save();

// Read
const items = await Item.find();
const item = await Item.findById(id);

// Update
await Item.findByIdAndUpdate(id, { name: 'Updated' });

// Delete
await Item.findByIdAndDelete(id);`;
</script>

<style scoped>
pre {
  background-color: #f5f5f5;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  font-size: 0.85rem;
}

code {
  font-family: 'Courier New', monospace;
}

ol, ul {
  padding-left: 1.5rem;
}

li {
  margin-bottom: 0.5rem;
}
</style>
