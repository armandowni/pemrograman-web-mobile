<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/sesi4-router"></ion-back-button>
        </ion-buttons>
        <ion-title>Lazy Loading</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <div class="ion-padding">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Lazy Loading Routes</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Lazy loading (code splitting) allows you to load route components only when they're needed. This reduces the initial bundle size and improves app performance.
            </p>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Benefits of Lazy Loading</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>✓ Smaller initial bundle</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>✓ Faster app startup</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>✓ Better performance on slow networks</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>✓ Load components on demand</ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Implementation Methods</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>Dynamic Import</strong>
                  <p>Using ES6 import() syntax</p>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>defineAsyncComponent()</strong>
                  <p>Vue 3 async component API</p>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Webpack Magic Comments</strong>
                  <p>Control chunk naming and preloading</p>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Code Examples</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p style="font-weight: bold; margin-bottom: 10px">Method 1: Dynamic Import</p>
            <pre><code>const routes = [
  {
    path: '/about',
    component: () => import('../views/About.vue')
  }
]
</code></pre>

            <p style="font-weight: bold; margin-bottom: 10px; margin-top: 15px">Method 2: defineAsyncComponent</p>
            <pre><code>import { defineAsyncComponent } from 'vue';

const About = defineAsyncComponent(() =>
  import('../views/About.vue')
);
</code></pre>

            <p style="font-weight: bold; margin-bottom: 10px; margin-top: 15px">Method 3: Webpack Magic Comments</p>
            <pre><code>const routes = [
  {
    path: '/about',
    component: () => import(
      /* webpackChunkName: "about" */
      '../views/About.vue'
    )
  }
]
</code></pre>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Performance Tips</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>Group related routes</strong>
                  <p>Use webpackChunkName for logical grouping</p>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Preload critical routes</strong>
                  <p>Use webpackPrefetch for routes likely to be visited</p>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Monitor bundle size</strong>
                  <p>Use webpack-bundle-analyzer</p>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';
</script>

<style scoped>
pre {
  background-color: #f5f5f5;
  padding: 10px;
  border-radius: 4px;
  overflow-x: auto;
}

code {
  font-family: 'Courier New', monospace;
  font-size: 12px;
}
</style>
