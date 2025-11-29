<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 7: Buttons & FAB</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Buttons & Floating Action Button</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Button Sizes -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Button Sizes</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-button size="small">Small Button</ion-button>
            <ion-button>Default Button</ion-button>
            <ion-button size="large">Large Button</ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Button Fills -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Button Fills</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Solid (default):</strong></p>
            <ion-button>Solid Button</ion-button>
            
            <p class="ion-margin-top"><strong>Outline:</strong></p>
            <ion-button fill="outline">Outline Button</ion-button>
            
            <p class="ion-margin-top"><strong>Clear:</strong></p>
            <ion-button fill="clear">Clear Button</ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Button Colors -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Button Colors</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-button color="primary">Primary</ion-button>
            <ion-button color="secondary">Secondary</ion-button>
            <ion-button color="tertiary">Tertiary</ion-button>
            <ion-button color="success">Success</ion-button>
            <ion-button color="warning">Warning</ion-button>
            <ion-button color="danger">Danger</ion-button>
            <ion-button color="light">Light</ion-button>
            <ion-button color="medium">Medium</ion-button>
            <ion-button color="dark">Dark</ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Button Expand -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Button Expand</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Block (full width):</strong></p>
            <ion-button expand="block">Block Button</ion-button>
            
            <p class="ion-margin-top"><strong>Full (full width + padding):</strong></p>
            <ion-button expand="full">Full Button</ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Button States -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. Button States</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Disabled:</strong></p>
            <ion-button disabled>Disabled Button</ion-button>
            
            <p class="ion-margin-top"><strong>Loading:</strong></p>
            <ion-button :disabled="isLoading">
              <ion-spinner v-if="isLoading" name="crescent"></ion-spinner>
              <span v-else>Load Data</span>
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Icon Buttons -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>6. Icon Buttons</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>With Icons:</strong></p>
            <ion-button>
              <ion-icon slot="start" :icon="heart"></ion-icon>
              Like
            </ion-button>
            <ion-button>
              Share
              <ion-icon slot="end" :icon="share"></ion-icon>
            </ion-button>
            
            <p class="ion-margin-top"><strong>Icon Only:</strong></p>
            <ion-button>
              <ion-icon slot="icon-only" :icon="settings"></ion-icon>
            </ion-button>
            <ion-button>
              <ion-icon slot="icon-only" :icon="search"></ion-icon>
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Floating Action Button (FAB) -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>7. Floating Action Button (FAB)</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>FAB is typically positioned at the bottom-right of the screen.</p>
            <ion-button @click="showFabMessage" color="primary">
              Simulate FAB Click
            </ion-button>
            <p class="ion-margin-top" v-if="fabMessage" style="color: green">
              {{ fabMessage }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Button Groups -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>8. Button Groups</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Horizontal Group:</strong></p>
            <div style="display: flex; gap: 10px;">
              <ion-button expand="block">Yes</ion-button>
              <ion-button expand="block" fill="outline">No</ion-button>
            </div>
            
            <p class="ion-margin-top"><strong>Vertical Group:</strong></p>
            <ion-button expand="block">Option 1</ion-button>
            <ion-button expand="block" fill="outline">Option 2</ion-button>
            <ion-button expand="block" fill="outline">Option 3</ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToLayout"
        >
          Next: Layout & Grid →
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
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
  IonIcon,
  IonSpinner,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';
import { heart, share, settings, search } from 'ionicons/icons';

const router = useRouter();

const isLoading = ref(false);
const fabMessage = ref('');

const showFabMessage = () => {
  fabMessage.value = '✓ FAB clicked! This would typically trigger an action.';
};

const goToLayout = () => {
  router.push('/sesi7-layout');
};
</script>

<style scoped></style>
