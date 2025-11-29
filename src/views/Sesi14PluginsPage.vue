<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-back-button default-href="/home"></ion-back-button>
        <ion-title>Sesi 14: Advanced Plugins</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Advanced Plugins Overview</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Sesi 14: Advanced Plugins</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Learn to integrate advanced Capacitor plugins for native device features.
              This session covers Camera API, Geolocation API, and advanced plugin patterns.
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
              @click="navigateTo('/sesi14-camera')"
              class="ion-margin-bottom"
            >
              📷 Camera Plugin
            </ion-button>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi14-geolocation')"
              class="ion-margin-bottom"
            >
              📍 Geolocation Plugin
            </ion-button>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi14-advanced')"
            >
              ⚙️ Advanced Patterns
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
              <li><strong>Capacitor Plugins:</strong> Native bridge for device features</li>
              <li><strong>Permissions:</strong> Requesting and handling user permissions</li>
              <li><strong>Error Handling:</strong> Graceful fallbacks for unavailable features</li>
              <li><strong>Async Operations:</strong> Handling promises and async/await</li>
              <li><strong>Platform Detection:</strong> Web vs native behavior</li>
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
              <li>Understand Capacitor plugin architecture</li>
              <li>Implement Camera API with image capture and gallery access</li>
              <li>Use Geolocation API for location tracking</li>
              <li>Handle permissions and error scenarios</li>
              <li>Build responsive UI for plugin interactions</li>
              <li>Implement advanced patterns like retry logic and caching</li>
            </ol>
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
              href="https://capacitorjs.com/docs/apis/camera"
              target="_blank"
              class="ion-margin-bottom"
            >
              Capacitor Camera API
            </ion-button>
            <ion-button
              expand="block"
              fill="outline"
              href="https://capacitorjs.com/docs/apis/geolocation"
              target="_blank"
              class="ion-margin-bottom"
            >
              Capacitor Geolocation API
            </ion-button>
            <ion-button
              expand="block"
              fill="outline"
              href="https://id.scribd.com/document/443666604/Modul-Hybrid-Mobile-Programming-1"
              target="_blank"
            >
              Modul Hybrid Mobile Programming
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
</style>
