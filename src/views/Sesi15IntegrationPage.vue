<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-back-button default-href="/home"></ion-back-button>
        <ion-title>Sesi 15: Full App Integration</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Full App Integration</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Sesi 15: Full App Integration</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Build a complete application integrating Vue 3, Ionic, backend API, and deployment.
              Learn CRUD operations, backend integration, PWA setup, and production deployment.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Navigation Buttons -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Topics</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi15-crud')"
              class="ion-margin-bottom"
            >
              📝 CRUD Operations
            </ion-button>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi15-api')"
              class="ion-margin-bottom"
            >
              🔌 Backend Integration
            </ion-button>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi15-pwa')"
              class="ion-margin-bottom"
            >
              📱 PWA & Deployment
            </ion-button>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi15-project')"
            >
              🚀 Sample Project
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Key Concepts -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Key Concepts</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ul>
              <li><strong>CRUD Operations:</strong> Create, Read, Update, Delete patterns</li>
              <li><strong>API Integration:</strong> REST API communication with backend</li>
              <li><strong>State Management:</strong> Managing global application state</li>
              <li><strong>Error Handling:</strong> Comprehensive error management</li>
              <li><strong>PWA:</strong> Progressive Web App capabilities</li>
              <li><strong>Deployment:</strong> Building and deploying to production</li>
            </ul>
          </ion-card-content>
        </ion-card>

        <!-- Learning Objectives -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Learning Objectives</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ol>
              <li>Implement CRUD operations in Vue components</li>
              <li>Integrate with REST API backend</li>
              <li>Handle API errors and loading states</li>
              <li>Manage global state with Pinia or Vuex</li>
              <li>Build Progressive Web App features</li>
              <li>Configure production builds</li>
              <li>Deploy to Netlify, Vercel, or similar</li>
              <li>Optimize performance for mobile</li>
            </ol>
          </ion-card-content>
        </ion-card>

        <!-- Architecture Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Application Architecture</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <pre><code>{{ architectureCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Resources -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Resources</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-button
              expand="block"
              fill="outline"
              href="https://santrikoding.com/tutorial-vuejs-dan-expressjs-4-menampilkan-data-di-vuejs"
              target="_blank"
              class="ion-margin-bottom"
            >
              Vue + Express Tutorial
            </ion-button>
            <ion-button
              expand="block"
              fill="outline"
              href="https://expressjs.com/en/advanced/best-practice-performance.html#deployment"
              target="_blank"
              class="ion-margin-bottom"
            >
              Express Deployment Best Practices
            </ion-button>
            <ion-button
              expand="block"
              fill="outline"
              href="https://ionicframework.com/docs/vue/pwa#production-build"
              target="_blank"
            >
              Ionic PWA Production Build
            </ion-button>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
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
  IonButton,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

const architectureCode = `Frontend (Vue 3 + Ionic)
├── Components
│   ├── CRUD Components
│   ├── Forms
│   └── Lists
├── Services
│   ├── API Service
│   ├── Auth Service
│   └── Storage Service
├── Store (Pinia/Vuex)
│   ├── User State
│   ├── Data State
│   └── UI State
└── Router
    └── Protected Routes

Backend (Express.js)
├── Routes
│   ├── /api/items (CRUD)
│   ├── /api/auth (Authentication)
│   └── /api/users (User Management)
├── Controllers
├── Models (Database)
└── Middleware
    ├── Authentication
    ├── Validation
    └── Error Handling`;

const navigateTo = (path: string) => {
  router.push(path);
};
</script>

<style scoped>
ul, ol {
  padding-left: 1.5rem;
}

li {
  margin-bottom: 0.5rem;
}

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
</style>
