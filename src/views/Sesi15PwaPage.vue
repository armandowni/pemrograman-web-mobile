<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-back-button default-href="/sesi15-integration"></ion-back-button>
        <ion-title>PWA & Deployment</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">📱 PWA & Deployment</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>PWA & Deployment Overview</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Progressive Web Apps (PWA) enable your web app to work offline, load faster,
              and be installable on devices like native apps.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- PWA Features -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>PWA Features</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ul>
              <li><strong>Service Workers:</strong> Enable offline functionality</li>
              <li><strong>Web App Manifest:</strong> Make app installable</li>
              <li><strong>HTTPS:</strong> Secure connection required</li>
              <li><strong>Responsive Design:</strong> Works on all devices</li>
              <li><strong>App Shell:</strong> Fast loading experience</li>
              <li><strong>Push Notifications:</strong> Engage users</li>
            </ul>
          </ion-card-content>
        </ion-card>

        <!-- Service Worker -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Service Worker</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Basic Service Worker:</strong></p>
            <pre><code>{{ serviceWorkerCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Web App Manifest -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Web App Manifest</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>manifest.json Configuration:</strong></p>
            <pre><code>{{ manifestCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Production Build -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Production Build</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Building for Production:</strong></p>
            <pre><code>{{ buildCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Vite Configuration -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Vite Configuration</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>vite.config.ts Optimization:</strong></p>
            <pre><code>{{ viteConfigCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Deployment Platforms -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Deployment Platforms</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Netlify Deployment:</strong></p>
            <pre><code>{{ netlifyCode }}</code></pre>
            <p class="ion-margin-top"><strong>Vercel Deployment:</strong></p>
            <pre><code>{{ vercelCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Performance Optimization -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Performance Optimization</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ol>
              <li><strong>Code Splitting:</strong> Load only needed code</li>
              <li><strong>Lazy Loading:</strong> Defer non-critical resources</li>
              <li><strong>Image Optimization:</strong> Compress and resize images</li>
              <li><strong>Minification:</strong> Reduce file sizes</li>
              <li><strong>Caching:</strong> Cache static assets</li>
              <li><strong>CDN:</strong> Serve from edge locations</li>
              <li><strong>Gzip Compression:</strong> Compress responses</li>
            </ol>
          </ion-card-content>
        </ion-card>

        <!-- Monitoring & Analytics -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Monitoring & Analytics</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ul>
              <li><strong>Google Analytics:</strong> Track user behavior</li>
              <li><strong>Sentry:</strong> Error tracking and reporting</li>
              <li><strong>Lighthouse:</strong> Performance auditing</li>
              <li><strong>Web Vitals:</strong> Monitor core metrics</li>
              <li><strong>Datadog:</strong> Full-stack monitoring</li>
            </ul>
          </ion-card-content>
        </ion-card>

        <!-- Deployment Checklist -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Pre-Deployment Checklist</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ul>
              <li>✅ All tests passing</li>
              <li>✅ No console errors</li>
              <li>✅ Environment variables configured</li>
              <li>✅ HTTPS enabled</li>
              <li>✅ Service worker registered</li>
              <li>✅ Manifest.json valid</li>
              <li>✅ Performance optimized</li>
              <li>✅ SEO meta tags added</li>
              <li>✅ Error tracking configured</li>
              <li>✅ Database backups ready</li>
            </ul>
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

const serviceWorkerCode = `// public/service-worker.js
const CACHE_NAME = 'v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/css/style.css',
  '/js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => response || fetch(event.request))
      .catch(() => caches.match('/offline.html'))
  );
});`;

const manifestCode = `{
  "name": "Ionic Vue App",
  "short_name": "App",
  "description": "A Progressive Web App",
  "start_url": "/",
  "scope": "/",
  "display": "standalone",
  "orientation": "portrait-primary",
  "background_color": "#ffffff",
  "theme_color": "#3880ff",
  "icons": [
    {
      "src": "/img/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/img/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any"
    }
  ]
}`;

const buildCode = `# Build for production
npm run build

# Output in dist/ directory
# Optimized and minified files
# Ready for deployment

# Preview production build locally
npm run preview

# Check build size
npm run build -- --report`;

const viteConfigCode = `// vite.config.ts
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  build: {
    target: 'esnext',
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          'ionic': ['@ionic/vue'],
          'vue': ['vue', 'vue-router']
        }
      }
    }
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
});`;

const netlifyCode = `# netlify.toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[context.production]
  environment = { NODE_ENV = "production" }

[context.deploy-preview]
  environment = { NODE_ENV = "staging" }`;

const vercelCode = `# vercel.json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "env": {
    "VITE_API_URL": "@api_url"
  },
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}`;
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
