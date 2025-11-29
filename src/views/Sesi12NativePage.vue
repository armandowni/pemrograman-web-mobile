<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 12: Native APIs</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Capacitor Native APIs</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Capacitor Native APIs</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Capacitor provides a bridge between web code and native APIs. 
              Access device features like camera, geolocation, and storage.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Camera API -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Camera API</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Capture photos and videos from device camera.</p>
            <ion-button
              expand="block"
              @click="goToCamera"
              class="ion-margin-top"
            >
              View Camera Examples →
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Geolocation API -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Geolocation API</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Get device location (latitude, longitude, altitude).</p>
            <ion-button
              expand="block"
              @click="goToGeolocation"
              class="ion-margin-top"
            >
              View Geolocation Examples →
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Preferences API -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Preferences API</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Store and retrieve key-value data persistently.</p>
            <ion-button
              expand="block"
              @click="goToPreferences"
              class="ion-margin-top"
            >
              View Preferences Examples →
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Available APIs -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Available Capacitor APIs</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>Camera</strong><br/>
                  <small>Take photos and videos</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Geolocation</strong><br/>
                  <small>Get device location</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Preferences</strong><br/>
                  <small>Store persistent data</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Device</strong><br/>
                  <small>Get device information</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Network</strong><br/>
                  <small>Check network status</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Filesystem</strong><br/>
                  <small>Read/write files</small>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Installation -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Installation</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Install Capacitor plugins:</strong></p>
            <div class="code-block">
              npm install @capacitor/camera<br/>
              npm install @capacitor/geolocation<br/>
              npm install @capacitor/preferences
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToCamera"
        >
          Start: Camera API →
        </ion-button>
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
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

const goToCamera = () => {
  router.push('/sesi12-camera');
};

const goToGeolocation = () => {
  router.push('/sesi12-geolocation');
};

const goToPreferences = () => {
  router.push('/sesi12-preferences');
};
</script>

<style scoped>
.code-block {
  background-color: #1e1e1e;
  color: #d4d4d4;
  padding: 12px;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 12px;
  overflow-x: auto;
  margin: 10px 0;
}
</style>
