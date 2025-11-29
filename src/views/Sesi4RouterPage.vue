<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 4: Vue Router</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Vue Router Fundamentals</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Vue Router Topics</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Vue Router is the official router for Vue.js. It deeply integrates with Vue core to make building Single Page Applications with Vue effortless.
            </p>
            <ion-list>
              <ion-item>
                <ion-label>✓ Route Definition</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>✓ Navigation Methods</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>✓ Route Parameters</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>✓ Query Strings</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>✓ Lazy Loading</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>✓ Nested Routes</ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Navigation Examples</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi4-basic')"
              class="ion-margin-bottom"
            >
              1. Basic Routing
            </ion-button>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi4-params/123')"
              class="ion-margin-bottom"
            >
              2. Route Parameters
            </ion-button>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi4-query?name=Vue&version=3')"
              class="ion-margin-bottom"
            >
              3. Query Strings
            </ion-button>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi4-lazy')"
            >
              4. Lazy Loading
            </ion-button>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Current Route Info</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>Path:</ion-label>
                <ion-text slot="end">{{ $route.path }}</ion-text>
              </ion-item>
              <ion-item>
                <ion-label>Name:</ion-label>
                <ion-text slot="end">{{ $route.name || 'N/A' }}</ion-text>
              </ion-item>
              <ion-item>
                <ion-label>Full Path:</ion-label>
                <ion-text slot="end">{{ $route.fullPath }}</ion-text>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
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
  IonButton,
  IonList,
  IonItem,
  IonLabel,
  IonText,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

const navigateTo = (path: string) => {
  router.push(path);
};
</script>

<style scoped></style>
