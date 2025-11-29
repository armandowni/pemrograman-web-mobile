<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Tab 2: Search</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Tab 2 Content</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Welcome to Tab 2</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              This is the second tab. Each tab can have its own independent state, 
              routes, and components.
            </p>
            <p class="ion-margin-top">
              <strong>Current Route:</strong> {{ currentRoute }}
            </p>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Search Example</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-input
              v-model="searchQuery"
              placeholder="Search items..."
            ></ion-input>
            <ion-list class="ion-margin-top">
              <ion-item v-for="item in filteredItems" :key="item">
                <ion-label>{{ item }}</ion-label>
              </ion-item>
            </ion-list>
            <p v-if="filteredItems.length === 0" class="ion-margin-top">
              No items found
            </p>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Tab State Persistence</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              <strong>Try this:</strong>
            </p>
            <ol>
              <li>Type something in the search box</li>
              <li>Switch to Tab 1 or Tab 3</li>
              <li>Come back to Tab 2</li>
              <li>Your search query is still there!</li>
            </ol>
          </ion-card-content>
        </ion-card>

        <ion-button expand="block" @click="goToTab3">
          Go to Tab 3 →
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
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
  IonInput,
  IonList,
  IonItem,
  IonLabel,
} from '@ionic/vue';

const router = useRouter();
const route = useRoute();

const searchQuery = ref('');
const currentRoute = ref(route.path);
const allItems = ref([
  'Vue 3',
  'Ionic 8',
  'Vue Router',
  'TypeScript',
  'Vite',
  'Capacitor',
  'Tailwind CSS',
]);

const filteredItems = computed(() => {
  if (!searchQuery.value) return allItems.value;
  return allItems.value.filter(item =>
    item.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const goToTab3 = () => {
  router.push('/sesi8-tabs/tab3');
};
</script>

<style scoped></style>
