<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/sesi8-structure"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 8: Tabs Navigation</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-tabs>
        <!-- Tab Bar -->
        <ion-tab-bar slot="bottom">
          <ion-tab-button tab="tab1" href="/sesi8-tabs/tab1">
            <ion-icon :icon="home"></ion-icon>
            <ion-label>Tab 1</ion-label>
          </ion-tab-button>

          <ion-tab-button tab="tab2" href="/sesi8-tabs/tab2">
            <ion-icon :icon="search"></ion-icon>
            <ion-label>Tab 2</ion-label>
          </ion-tab-button>

          <ion-tab-button tab="tab3" href="/sesi8-tabs/tab3">
            <ion-icon :icon="settings"></ion-icon>
            <ion-label>Tab 3</ion-label>
          </ion-tab-button>
        </ion-tab-bar>

        <!-- Tab Content -->
        <router-view />
      </ion-tabs>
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
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';
import { home, search, settings } from 'ionicons/icons';
</script>

<style scoped></style>
