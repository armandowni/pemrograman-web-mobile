<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Tab 3: Settings</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Tab 3 Content</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Welcome to Tab 3</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              This is the third tab. Tabs are ideal for organizing related content 
              into separate views that users can quickly switch between.
            </p>
            <p class="ion-margin-top">
              <strong>Current Route:</strong> {{ currentRoute }}
            </p>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Settings Example</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-item>
              <ion-label>Dark Mode</ion-label>
              <ion-toggle v-model="settings.darkMode"></ion-toggle>
            </ion-item>
            <ion-item>
              <ion-label>Notifications</ion-label>
              <ion-toggle v-model="settings.notifications"></ion-toggle>
            </ion-item>
            <ion-item>
              <ion-label>Sound</ion-label>
              <ion-toggle v-model="settings.sound"></ion-toggle>
            </ion-item>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Current Settings</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <pre>{{ JSON.stringify(settings, null, 2) }}</pre>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Tab Navigation Tips</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>Tab Bar Position</strong><br/>
                  <small>Bottom on mobile, top on larger screens</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Swipe Gestures</strong><br/>
                  <small>Swipe left/right to navigate between tabs</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Badge Support</strong><br/>
                  <small>Show notification badges on tab buttons</small>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <ion-button expand="block" @click="goToTab1">
          Back to Tab 1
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
  IonToggle,
  IonItem,
  IonLabel,
  IonList,
} from '@ionic/vue';

const router = useRouter();
const route = useRoute();

const currentRoute = ref(route.path);
const settings = ref({
  darkMode: false,
  notifications: true,
  sound: true,
});

const goToTab1 = () => {
  router.push('/sesi8-tabs/tab1');
};
</script>

<style scoped>
pre {
  background-color: #f5f5f5;
  padding: 10px;
  border-radius: 4px;
  font-size: 12px;
  overflow-x: auto;
}
</style>
