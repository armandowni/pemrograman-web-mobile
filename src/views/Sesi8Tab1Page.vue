<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Tab 1: Home</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Tab 1 Content</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Welcome to Tab 1</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              This is the first tab in a tab-based navigation structure. 
              Each tab maintains its own state and can have nested routes.
            </p>
            <p class="ion-margin-top">
              <strong>Current Route:</strong> {{ currentRoute }}
            </p>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Tab Features</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>Persistent State</strong><br/>
                  <small>Tab content is cached when switching</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Swipe Navigation</strong><br/>
                  <small>Swipe left/right to change tabs</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Lazy Loading</strong><br/>
                  <small>Components load only when tab is active</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Icon & Label</strong><br/>
                  <small>Tab bar shows both icon and text</small>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Interactive Content</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Click Count:</strong> {{ clickCount }}</p>
            <ion-button @click="clickCount++">Increment</ion-button>
            <ion-button @click="clickCount = 0" color="secondary">Reset</ion-button>
            <p class="ion-margin-top"><small>This state persists when you switch tabs!</small></p>
          </ion-card-content>
        </ion-card>

        <ion-button expand="block" @click="goToTab2">
          Go to Tab 2 →
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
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
} from '@ionic/vue';

const router = useRouter();
const route = useRoute();

const clickCount = ref(0);
const currentRoute = ref(route.path);

const goToTab2 = () => {
  router.push('/sesi8-tabs/tab2');
};
</script>

<style scoped></style>
